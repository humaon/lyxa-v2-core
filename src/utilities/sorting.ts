import { ReturnModelType } from '@typegoose/typegoose';
import { UpdateSortingOrderDTO } from './validation';
import { AnyParamConstructor } from '@typegoose/typegoose/lib/types';

/**
 * Generic sorting order manager that updates `sortingOrder` field
 * in any Typegoose-based model.
 */
export class SortingService<T extends AnyParamConstructor<any>> {
	private model: ReturnModelType<T>;

	constructor(model: ReturnModelType<T>) {
		this.model = model;
	}

	/**
	 * Updates sorting order of a record and adjusts others accordingly.
	 * Supports an optional filter function to scope the sorting update.
	 *
	 * @param data - The DTO containing _id and newPosition
	 * @param getQueryFilters - Optional function to generate filters for scoped updates
	 * @returns Status message
	 */
	public async updateSortingOrder(
		data: UpdateSortingOrderDTO,
		getQueryFilters?: (record: any) => Record<string, any>
	): Promise<string> {
		const { _id, newPosition } = data;

		const record = await this.model.findById(_id);
		if (!record) {
			throw new Error('Record not found');
		}

		const oldPosition = (record as any).sortingOrder ?? 0;

		if (newPosition === oldPosition) {
			return 'Record already in desired position';
		}

		// Base sorting range query
		const rangeQuery =
			newPosition > oldPosition
				? { sortingOrder: { $gt: oldPosition, $lte: newPosition } }
				: { sortingOrder: { $gte: newPosition, $lt: oldPosition } };

		// Apply dynamic filters if provided
		const customFilters = getQueryFilters?.(record) ?? {};
		const finalQuery = { ...rangeQuery, ...customFilters };

		const direction = newPosition > oldPosition ? -1 : 1;

		await this.model.updateMany(finalQuery, { $inc: { sortingOrder: direction } });

		(record as any).sortingOrder = newPosition;
		await record.save();

		return 'Record updated successfully';
	}
}
