import { DocumentType } from '@typegoose/typegoose';
import Container, { Service } from 'typedi';
import { z } from 'zod';

/**
 * GlobalTransformer provides a reusable way to transform Mongoose documents
 * into DTOs using Zod schemas for validation and type safety.
 *
 * @template ModelType - The Mongoose model type
 * @template DTOType - The output DTO type
 */
@Service()
export class GlobalTransformer<ModelType, DTOType> {
	/**
	 * Creates a new GlobalTransformer
	 *
	 * @param {z.ZodType<any>} schema - Zod schema used for validation and transformation
	 */
	constructor(private schema: z.ZodType<any>) {}

	/**
	 * Transforms a single document to a DTO
	 *
	 * @param {DocumentType<ModelType>} record - The document to transform
	 * @returns {DTOType} The transformed DTO
	 * @throws {Error} When record is not found
	 */
	public transformToBasicView(record: DocumentType<ModelType> | DTOType): DTOType {
		if (!record) {
			throw new Error('Record not found');
		}

		return this.schema.parse(record) as DTOType;
	}

	/**
	 * Transforms an array of documents to DTOs
	 *
	 * @param {DocumentType<ModelType>[]} records - Array of documents to transform
	 * @returns {DTOType[]} Array of transformed DTOs
	 */
	public transformToBasicViewArray<T>(records: DocumentType<ModelType>[] | DTOType[] | any): DTOType[] {
		console.log(records);
		if (Array.isArray(records)) {
			// Case 1: If `records` is an array, process it directly
			if (records.length === 0) return [];
			return records?.map(record => this.transformToBasicView(record));
		}

		if ('metadata' in records && 'documents' in records) {
			// Case 2: If `records` is a PaginatedResponse, extract and process `documents`
			if (records?.documents.length === 0) return [];
			return records.documents?.map((record: DocumentType<ModelType> | DTOType) =>
				this.transformToBasicView(record)
			);
		}

		// Fallback for unexpected input
		throw new Error('Invalid input type for transformToBasicViewArray');
	}

	/**
	 * Creates a partial view with only the specified fields
	 *
	 * @param {DocumentType<ModelType>} record - The document to transform
	 * @param {(keyof DTOType)[]} fields - Fields to include in the output
	 * @returns {Partial<DTOType>} Partial DTO with only the specified fields
	 */
	public transformToPartialView(
		record: DocumentType<ModelType>,
		fields: (keyof DTOType)[]
	): Partial<DTOType> {
		const fullView = this.transformToBasicView(record);
		const partialView: Partial<DTOType> = {};

		fields.forEach(field => {
			const dto = fullView as Record<keyof DTOType, any>;
			partialView[field] = dto[field];
		});

		return partialView;
	}

	/**
	 * Creates partial views for an array of documents
	 *
	 * @param {DocumentType<ModelType>[]} records - Array of documents to transform
	 * @param {(keyof DTOType)[]} fields - Fields to include in the output
	 * @returns {Partial<DTOType>[]} Array of partial DTOs
	 */
	public transformToPartialViewArray(
		records: DocumentType<ModelType>[],
		fields: (keyof DTOType)[]
	): Partial<DTOType>[] {
		if (records.length === 0) {
			return [];
		}
		return records.map(record => this.transformToPartialView(record, fields));
	}

	/**
	 * Transforms a document and adds additional computed fields
	 *
	 * @param {DocumentType<ModelType>} record - The document to transform
	 * @param {Partial<Record<string, any>>} additionalData - Additional fields to add
	 * @returns {DTOType & Record<string, any>} DTO with additional fields
	 */
	public transformWithAdditionalData(
		record: DocumentType<ModelType>,
		additionalData: Partial<Record<string, any>>
	): DTOType & Record<string, any> {
		const basicView = this.transformToBasicView(record);
		return { ...basicView, ...additionalData };
	}

	/**
	 * Transforms a document using a custom mapping function
	 *
	 * @template OutputType - The output type after mapping
	 * @param {DocumentType<ModelType>} record - The document to transform
	 * @param {(input: DTOType) => OutputType} mapFn - Mapping function for custom transformation
	 * @returns {OutputType} Custom transformed output
	 */
	public transformWithMapping<OutputType = DTOType>(
		record: DocumentType<ModelType>,
		mapFn: (input: DTOType) => OutputType
	): OutputType {
		const basicView = this.transformToBasicView(record);
		return mapFn(basicView);
	}

	/**
	 * Transforms a nested property of the document
	 *
	 * @template NestedType - The type of the nested property
	 * @param {DocumentType<ModelType>} record - The document to transform
	 * @param {string} path - Dot-notation path to the nested property
	 * @param {z.ZodType<any>} nestedSchema - Zod schema for the nested property
	 * @returns {NestedType} The transformed nested property
	 * @throws {Error} When path is not found in record
	 */
	public transformNestedProperty<NestedType>(
		record: DocumentType<ModelType>,
		path: string,
		nestedSchema: z.ZodType<any>
	): NestedType {
		if (!record) {
			throw new Error('Record not found');
		}

		const parts = path.split('.');
		let current: any = record;

		for (const part of parts) {
			if (current && part in current) {
				current = current[part];
			} else {
				throw new Error(`Path ${path} not found in record`);
			}
		}

		return nestedSchema.parse(current) as NestedType;
	}

	/**
	 * Transforms a document with default values for missing fields
	 *
	 * @param {DocumentType<ModelType>} record - The document to transform
	 * @param {Partial<DTOType>} defaults - Default values for fields
	 * @returns {DTOType} DTO with defaults applied
	 */
	public transformWithDefaults(record: DocumentType<ModelType>, defaults: Partial<DTOType>): DTOType {
		const transformed = this.transformToBasicView(record);
		return { ...defaults, ...transformed };
	}
}

/**
 * Creates a transformer instance for the given schema.
 * Uses dependency injection if available, falls back to creating a new instance.
 *
 * @template ModelType - The Mongoose model type
 * @template DTOType - The output DTO type
 * @param {z.ZodType<any>} schema - Zod schema for validation and transformation
 * @returns {GlobalTransformer<ModelType, DTOType>} Instance of GlobalTransformer
 */
export function createTransformer<ModelType, DTOType>(
	schema: z.ZodType<any>
): GlobalTransformer<ModelType, DTOType> {
	try {
		return Container.get(GlobalTransformer) as GlobalTransformer<ModelType, DTOType>;
	} catch (error) {
		return new GlobalTransformer<ModelType, DTOType>(schema);
	}
}
