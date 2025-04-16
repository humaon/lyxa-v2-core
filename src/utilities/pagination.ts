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
	select?: Record<string, 0 | 1>;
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
export async function paginateAggregation(
	model: any,
	pipeline: any[],
	page: number = 1,
	size: number = 10,
	sort: any = { createdAt: -1 }
) {
	// Calculate skip and limit based on the page and size
	const skip = (page - 1) * size;
	const limit = size;

	// Copy the pipeline to avoid mutation
	const pipelineWithCount = [...pipeline];

	// Step 1: Calculate total count
	pipelineWithCount.push({ $count: 'totalCount' });

	// Step 2: Execute to get total count
	const totalCountResult = await model.aggregate(pipelineWithCount).exec();
	const totalElements = totalCountResult?.[0]?.totalCount || 0;
	const totalPages = Math.ceil(totalElements / size);

	// Step 3: Apply pagination to the original pipeline
	const paginatedPipeline = [...pipeline];
	paginatedPipeline.push({ $sort: sort });
	paginatedPipeline.push({ $skip: skip });
	paginatedPipeline.push({ $limit: limit });

	// Step 4: Execute the paginated pipeline
	const data = await model.aggregate(paginatedPipeline).exec();

	// Return the paginated data with metadata
	return {
		metadata: {
			page,
			size,
			totalElements,
			totalPages,
		},
		documents: data,
	};
}
