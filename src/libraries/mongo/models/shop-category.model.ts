import { Index, modelOptions, pre, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Status } from '../../../utilities/enum';
import { Category } from './category.model';
import { Shop } from './shop.model';
import { ShopCategoryModel } from '.';

@modelOptions({ schemaOptions: { collection: 'shopCategories' } })
@Index({ shop: 1, category: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } })
@Index({ shop: 1, deletedAt: 1 })
@pre<ShopCategory>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder for products with the same shop that aren't deleted
			const maxSortingOrder = await ShopCategoryModel.aggregate<{ maxSortingOrder: number }>([
				{
					$match: {
						shop: this.shop,
						deletedAt: null,
					},
				},
				{
					$group: {
						_id: null,
						maxSortingOrder: { $max: '$sortingOrder' },
					},
				},
			]).exec();

			// Set the new sortingOrder to max + 1 (or 0 if no items found)
			this.sortingOrder = (maxSortingOrder[0]?.maxSortingOrder ?? -1) + 1;
		} catch (error) {
			return next(error as Error);
		}
	}
	next();
})
export class ShopCategory extends TimeStamps {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, ref: () => Category })
	public category!: Ref<Category>;

	@prop({ required: true, type: String, enum: Status, default: Status.ACTIVE })
	public status!: Status;

	@prop({ type: String, maxlength: 250 })
	public note?: string;

	@prop({ type: Number })
	public sortingOrder?: number;
}
