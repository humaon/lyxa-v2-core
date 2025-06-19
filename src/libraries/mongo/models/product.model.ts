import { Index, modelOptions, pre, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ProductType, ItemType, ProductDietaryType, Status, PriceOption } from '../../../utilities/enum';
import { ProductNutrition } from './embedded/product-nutrition.model';
import { Shop } from './shop.model';
import { PriceBreakdown } from './embedded/price-breakdown.model';
import { AttributeMap } from './embedded/attribute-map.model';
import { ShopCategory } from './shop-category.model';
import { ProductModel } from '.';

@modelOptions({ schemaOptions: { collection: 'products' } })
@Index({ name: 1, shop: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } })
@Index(
	{ barcode: 1, shop: 1 },
	{
		unique: true,
		partialFilterExpression: { barcode: { $exists: true, $nin: [null, '0000000'] }, deletedAt: null },
	}
)
@Index({ shop: 1, shopCategory: 1, deletedAt: 1 })
@Index({ shop: 1, isStockEnabled: 1, stockQuantity: 1, deletedAt: 1 })
@pre<Product>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder for products with the same shop and shopCategory that aren't deleted
			const maxSortingOrder = await ProductModel.aggregate<{ maxSortingOrder: number }>([
				{
					$match: {
						shop: this.shop,
						shopCategory: this.shopCategory,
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
export class Product extends TimeStamps {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, type: String, trim: true, maxlength: 100 })
	public name!: string;

	@prop({ type: String, default: '0000000', maxlength: 50 })
	public barcode?: string;

	@prop({ required: true, ref: () => ShopCategory })
	public shopCategory!: Ref<ShopCategory>;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ type: String, enum: ProductType, default: ProductType.OTHER })
	public productType?: ProductType;

	@prop({ type: String })
	public logo?: string;

	@prop({ type: [String], default: [] })
	public images?: string[];

	@prop({ type: String, enum: PriceOption, default: PriceOption.SINGLE_PRICE })
	public priceOption?: PriceOption;

	@prop({ required: true, type: [PriceBreakdown] })
	public priceBreakdowns?: PriceBreakdown[];

	@prop({ type: String, maxlength: 250 })
	public description?: string;

	@prop({ type: [AttributeMap], default: [] })
	public attributeMaps?: AttributeMap[];

	@prop({ ref: () => Product, default: [] })
	public addons?: Ref<Product>[];

	@prop({ type: Boolean, default: false })
	public isNutritionEnabled?: boolean;

	@prop({ type: Number, min: 0 })
	public nutritionPackSize?: number;

	@prop({ type: String })
	public nutritionPackSizeUnit?: string;

	@prop({ type: [ProductNutrition], default: [] })
	public nutritions?: ProductNutrition[];

	@prop({ type: [String], enum: ProductDietaryType, default: [] })
	public dietaryTypes?: ProductDietaryType[];

	@prop({ type: Number, min: -9999, max: 9999 })
	public storedTemperature?: number;

	@prop({ type: Boolean, default: false })
	public isStockEnabled?: boolean;

	@prop({ type: Number }) // isStockEnabled: true and stockQuantity < 1 means out of stock
	public stockQuantity?: number;

	@prop({ type: Boolean, default: false })
	public isDrinkIncluded?: boolean;

	@prop({ type: Boolean, default: false })
	public isLargeItem?: boolean;

	@prop({ type: Boolean, default: false })
	public isPreOrderEnabled?: boolean;

	@prop({ type: Number, min: 0 })
	public numberOfPreparingHours?: number;

	@prop({ type: Number, default: 0, min: 0, max: 999999999 }) // 0 means, it is disable
	public orderQuantityLimit?: number;

	@prop({ type: String, maxlength: 250 })
	public note?: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number })
	public sortingOrder?: number;
}
