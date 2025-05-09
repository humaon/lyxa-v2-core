import { Index, modelOptions, pre, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { DishCategory } from '../../../utilities/enum';
import { Shop } from './shop.model';
import { DishModel } from '.';

@modelOptions({ schemaOptions: { collection: 'dishes' } })
@Index({ shop: 1, deletedAt: 1 })
@pre<Dish>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder for products with the same shop that aren't deleted
			const maxSortingOrder = await DishModel.aggregate<{ maxSortingOrder: number }>([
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
export class Dish extends TimeStamps {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public image?: string;

	@prop({ type: String })
	public description?: string;

	@prop({ required: true, type: String, enum: DishCategory })
	public category!: DishCategory;

	@prop({ type: () => [String], default: [] })
	public ingredients?: string[];

	@prop({ required: true, type: Number })
	public calories!: number;

	@prop({ required: true, type: Number })
	public fat!: number;

	@prop({ required: true, type: Number })
	public fibers!: number;

	@prop({ required: true, type: Number })
	public protein!: number;

	@prop({ required: true, type: () => [Number] })
	public portionPercentage!: number[];

	@prop({ type: Number })
	public sortingOrder?: number;
}
