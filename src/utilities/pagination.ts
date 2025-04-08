import { DocumentType, ReturnModelType } from '@typegoose/typegoose';
import { FilterQuery, PopulateOptions } from 'mongoose';
import { z } from 'zod';
import { AnyParamConstructor } from '@typegoose/typegoose/lib/types';
import { FilterDTO, PaginatedResponse } from './validation';

/**
 * A helper to create a paginated Zod schema for an item type.
 */
export function createPaginatedSchema<ItemType extends z.ZodTypeAny>(itemSchema: ItemType) {
	return z.object({
		metadata: z.object({
			page: z.number(),
			size: z.number(),
			totalElements: z.number(),
			totalPages: z.number(),
		}),
		items: z.array(itemSchema),
	});
}

export interface RawPaginatedResult<T extends AnyParamConstructor<any>> {
	metadata: {
		page: number;
		size: number;
		totalElements: number;
		totalPages: number;
	};
	documents: DocumentType<T>[];
}

/**
 * The common pagination options.
 */
export interface PaginatorOptions<TClass extends AnyParamConstructor<any>> {
	query?: FilterQuery<DocumentType<TClass>>;
	page?: number;
	size?: number;
	sort?: Record<string, 1 | -1>;
	select?: string | string[] | Record<string, 0 | 1>;
	populate?: PopulateOptions | (PopulateOptions | string)[];
}

/**
 * This internal function wraps the common query logic:
 *  - filter, page, size, sort, populate
 *  - fetch documents, count documents
 *  - compute totalPages
 * Returns a standard object with `metadata` & `documents`.
 */
async function _basePaginate<T extends AnyParamConstructor<any>>(
	model: ReturnModelType<T>,
	options: PaginatorOptions<T>
): Promise<RawPaginatedResult<T>> {
	const { query = {}, page = 1, size = 10, sort = {}, select, populate } = options;

	const skip = (page - 1) * size;

	let result = model.find(query).sort(sort).skip(skip).limit(size);

	if (select) {
		result = result.select(select) as any;
	}
	if (populate) {
		result = result.populate(populate);
	}

	const [documents, totalElements] = await Promise.all([result.exec(), model.countDocuments(query)]);

	const totalPages = Math.ceil(totalElements / size);

	return {
		metadata: {
			page,
			size,
			totalElements,
			totalPages,
		},
		documents: documents as unknown as DocumentType<T>[],
	};
}

/**
 * Creates a paginator returning raw documents.
 *
 * @param model The Typegoose model
 * @returns A function that, when passed `PaginatorOptions`, returns raw docs + metadata.
 */
export function createRawDocumentPaginatorObject<T extends AnyParamConstructor<any>>(
	model: ReturnModelType<T>
) {
	return async function paginate(options: PaginatorOptions<T>): Promise<RawPaginatedResult<T>> {
		const { metadata, documents } = await _basePaginate(model, options);

		return {
			metadata,
			documents,
		};
	};
}

/**
 * Creates a paginator that returns Zod-validated items.
 *
 * @param model       The Typegoose model
 * @param itemSchema  A Zod schema describing the shape of each item
 * @param transformFn Optional transform function to convert raw doc -> item
 */
export function createPaginatorObject<T extends AnyParamConstructor<any>>(
	model: ReturnModelType<T>,
	itemSchema: z.ZodTypeAny,
	transformFn?: (doc: DocumentType<T>) => z.infer<typeof itemSchema>
) {
	const PaginatedSchema = createPaginatedSchema(itemSchema);

	return async function paginate(options: PaginatorOptions<T>) {
		const { metadata, documents } = await _basePaginate(model, options);

		const items = transformFn ? documents.map(transformFn) : documents;

		const paginatedResult = {
			metadata,
			items,
		};

		return PaginatedSchema.parse(paginatedResult);
	};
}
export async function aggregateWithPagination<T>(
	Model: any,
	aggregationPipeline: any[], // This will allow us to pass custom aggregation pipelines
	query?: Partial<FilterDTO>
): Promise<PaginatedResponse<T>> {
	const limit: number = query?.size ?? 10;
	const skip: number = query?.page && query?.size ? query.page * query.size : 0;
	const searchQuery = query?.query || {};

	// Pagination Logic: Create a basic pipeline for pagination and counting
	const dataPipeline = [
		...aggregationPipeline,
		{ $sort: query?.sort || { createdAt: -1 } },
		{ $skip: skip },
		{ $limit: limit },
	];

	const countPipeline = aggregationPipeline.some(stage => stage.$group || stage.$unwind)
		? [...aggregationPipeline, { $count: 'total' }]
		: [...aggregationPipeline, { $count: 'total' }];

	try {
		// Execute the aggregation pipeline for both data and count
		const [data, countResult] = await Promise.all([
			Model.aggregate(dataPipeline).exec(),
			Model.aggregate(countPipeline).exec(),
		]);

		// Calculate pagination metadata
		const totalElements = countResult.length > 0 ? countResult[0].total : 0;
		const page = Math.floor(skip / limit) + 1;
		const totalPages = Math.ceil(totalElements / limit);

		return {
			metadata: {
				page,
				size: limit,
				totalElements,
				totalPages,
			},
			documents: data,
		};
	} catch (error) {
		console.error('Error during aggregation:', error);
		throw new Error('Failed to fetch paginated data');
	}
}
