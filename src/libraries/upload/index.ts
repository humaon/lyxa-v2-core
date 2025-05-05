import axios from 'axios';
import sharp from 'sharp';
import moment from 'moment';
import path from 'path';
import { getLibraries } from '../../index';
import mime from 'mime-types';

function makeSlug(input: string): string {
	return input
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '');
}

export class UploadService {
	private bucket;
	private readonly websiteName;

	constructor(bucketName?: string) {
		if (!bucketName) {
			bucketName = 'lyxa-global';
		}

		this.bucket = getLibraries().getFirebaseService().superApp.storage().bucket(bucketName);
		this.websiteName = 'lyxa-' + getLibraries().getConfigurationService().options.tenet;
	}

	/**
	 * Generates a unique filename using the original filename.
	 */
	private generateFilename(originalFilename: string, extension?: string): string {
		const nameWithoutExt = path.parse(originalFilename).name;
		const newExtension = extension || path.extname(originalFilename);
		const timestamp = moment().format('DDMMYYHmmss');
		const randomId = Math.floor(Math.random() * 100);
		const baseName = `${makeSlug(nameWithoutExt)}-${this.websiteName}-${timestamp}-${randomId}`;
		return baseName + newExtension;
	}

	/**
	 * Uploads an image buffer after processing it with Sharp.
	 * An optional destinationPath can be provided (e.g., 'images/product.jpg').
	 */
	async uploadImage(buffer: Buffer, originalFilename: string): Promise<{ filename: string; url: string }> {
		const newFilename = this.generateFilename(originalFilename);
		const extension = path.extname(newFilename).toLowerCase();
		let processedImage: sharp.Sharp;
		let contentType: string;
		if (extension === '.png') {
			processedImage = sharp(buffer).png({ quality: 80 });
			contentType = 'image/png';
		} else if (extension === '.webp') {
			processedImage = sharp(buffer).webp({ quality: 80 });
			contentType = 'image/webp';
		} else {
			processedImage = sharp(buffer).jpeg({ quality: 80 });
			contentType = 'image/jpeg';
		}

		const file = this.bucket.file(newFilename);
		return new Promise((resolve, reject) => {
			const blobStream = file.createWriteStream({
				resumable: false,
				contentType,
			});

			blobStream.on('error', (err: Error) => {
				reject(err);
			});

			blobStream.on('finish', async () => {
				try {
					await file.makePublic();
					const publicUrl = `https://storage.googleapis.com/${this.bucket.name}/${file.name}`;
					resolve({ filename: file.name, url: publicUrl });
				} catch (err) {
					reject(err);
				}
			});

			processedImage.pipe(blobStream);
		});
	}

	/**
	 * Transcodes (resizes) an image buffer into multiple resolutions.
	 * An optional destinationPrefix can be provided to force a specific path or filename base.
	 *
	 * For example, if destinationPrefix is 'images/product', then the original might be
	 * uploaded as 'images/product.jpg' and the resized versions as 'images/product-480.jpg', etc.
	 */
	async transcodeImage(
		buffer: Buffer,
		originalFilename: string,
		resolutions: number[]
	): Promise<{
		originalUrl: string;
		resizedResults: Array<{ resolution: number; url: string }>;
	}> {
		const extension = path.extname(originalFilename);
		const contentType = `image/${extension.replace('.', '') || 'jpeg'}`;
		const timestamp = moment().format('DDMMYYHmmss');
		const randomId = Math.floor(Math.random() * 100);

		const baseFilename = `${makeSlug(path.parse(originalFilename).name)}-${this.websiteName}-${timestamp}-${randomId}`;

		const originalFileName = `${baseFilename}${extension}`;
		const originalUrl = await this.uploadBuffer(buffer, originalFileName, contentType);

		const metadata = await sharp(buffer).metadata();
		const isLandscape = metadata.width && metadata.height ? metadata.width > metadata.height : true;

		const resizedResults = await Promise.all(
			resolutions.map(async resolution => {
				const resizeOptions = isLandscape ? { width: resolution } : { height: resolution };
				const formatKey = (extension.replace('.', '') || 'jpeg') as keyof sharp.FormatEnum;
				const resizedBuffer = await sharp(buffer)
					.resize({
						...resizeOptions,
						withoutEnlargement: true,
					})
					.toFormat(formatKey, { quality: 80 })
					.toBuffer();
				const resizedFilename = `${baseFilename}-${resolution}${extension}`;
				const resizedUrl = await this.uploadBuffer(resizedBuffer, resizedFilename, contentType);
				return { resolution, url: resizedUrl };
			})
		);

		return { originalUrl, resizedResults };
	}

	/**
	 * Helper function to upload a buffer to a specified filename.
	 */
	private async uploadBuffer(buffer: Buffer, filename: string, contentType: string): Promise<string> {
		const file = this.bucket.file(filename);
		await file.save(buffer, {
			resumable: false,
			contentType,
		});
		await file.makePublic();
		return `https://storage.googleapis.com/${this.bucket.name}/${file.name}`;
	}

	async getListFiles(): Promise<Array<{ name: string; url: string }>> {
		const [files] = await this.bucket.getFiles();
		return files.map(file => ({
			name: file.name!,
			url: file.metadata.mediaLink!,
		}));
	}

	async downloadFile(filename: string): Promise<Buffer> {
		const file = this.bucket.file(filename);
		const [buffer] = await file.download();
		return buffer;
	}

	async deleteFile(filename: string): Promise<void> {
		const file = this.bucket.file(filename);
		const [exists] = await file.exists();
		if (!exists) {
			throw new Error('File does not exist.');
		}
		await file.delete();
	}

	private extractFilenameFromUrl(url: string): string {
		try {
			const urlObj = new URL(url);
			const pathParts = urlObj.pathname.split('/');
			return decodeURIComponent(pathParts[pathParts.length - 1]);
		} catch (err) {
			throw new Error(`Invalid URL: ${url}`);
		}
	}

	async deleteFileByUrl(url: string): Promise<void> {
		const filename = this.extractFilenameFromUrl(url);
		const file = this.bucket.file(filename);
		const [exists] = await file.exists();
		if (!exists) {
			throw new Error('File does not exist.');
		}
		await file.delete();
	}

	async downloadImage(url: string): Promise<Buffer> {
		const response = await axios.get(url, { responseType: 'arraybuffer' });
		return Buffer.from(response.data, 'binary');
	}

	/**
	 * Uploads a buffer to Google Cloud Storage and makes it public
	 */
	private async uploadToGCS(
		buffer: Buffer,
		filename: string,
		contentType: string
	): Promise<{ filename: string; url: string }> {
		const file = this.bucket.file(filename);

		return new Promise((resolve, reject) => {
			// Create a write stream to upload the file
			const blobStream = file.createWriteStream({
				resumable: false,
				contentType,
			});

			blobStream.on('error', reject);

			blobStream.on('finish', async () => {
				try {
					// Make the file publicly accessible
					await file.makePublic();
					const publicUrl = `https://storage.googleapis.com/${this.bucket.name}/${file.name}`;
					resolve({ filename: file.name, url: publicUrl });
				} catch (err) {
					reject(err);
				}
			});

			// Start uploading the buffer
			blobStream.end(buffer);
		});
	}

	/**
	 * Uploads and converts an image to WebP format, resizes if needed, and uploads to GCS
	 */
	async uploadProcessedImageToWebp(
		buffer: Buffer,
		originalFilename: string,
		options?: { quality?: number; width?: number; height?: number }
	): Promise<{ filename: string; url: string }> {
		const newFilename = this.generateFilename(originalFilename, '.webp');

		let width = options?.width;
		let height = options?.height;
		const quality = options?.quality ?? 80;

		// Get original image dimensions if width or height is missing
		if (!width || !height) {
			const imageMetadata = await sharp(buffer).metadata();
			width = width || imageMetadata.width;
			height = height || imageMetadata.height;
		}

		// Convert to WebP and resize
		const processedImage: sharp.Sharp = sharp(buffer)
			.resize(width, height, { fit: 'inside' })
			.webp({ quality });

		const file = this.bucket.file(newFilename);

		return new Promise((resolve, reject) => {
			const blobStream = file.createWriteStream({
				resumable: false,
				contentType: 'image/webp',
			});

			blobStream.on('error', (err: Error) => {
				reject(err);
			});

			blobStream.on('finish', async () => {
				try {
					await file.makePublic();
					const publicUrl = `https://storage.googleapis.com/${this.bucket.name}/${file.name}`;
					resolve({ filename: file.name, url: publicUrl });
				} catch (err) {
					reject(err);
				}
			});

			processedImage.pipe(blobStream);
		});
	}

	/**
	 * Uploads any supported file type to GCS and returns its public URL
	 */
	async uploadFile(
		buffer: Buffer,
		originalFilename: string,
		options?: { quality?: number; width?: number; height?: number; withExtension?: boolean }
	): Promise<{ filename: string; url: string }> {
		const newFilename = this.generateFilename(originalFilename);
		const extension = path.extname(newFilename).toLowerCase();

		// Guess the MIME type using the mime-types library
		const contentType = mime.lookup(extension) || 'application/octet-stream';

		// Special image handling (compression)
		if (contentType.startsWith('image/')) {
			if (options?.withExtension) {
				return this.uploadImage(buffer, originalFilename);
			} else {
				return this.uploadProcessedImageToWebp(buffer, originalFilename, options);
			}
		}

		return this.uploadToGCS(buffer, newFilename, contentType);
	}
}
