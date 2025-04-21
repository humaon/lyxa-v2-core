import { Index, modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ProductType, ItemType, ProductDietaryType, Status, PriceOption } from '../../../utilities/enum';
import { ProductNutrition } from './embedded/product-nutrition.model';
import { Shop } from './shop.model';
import { PriceBreakdown } from './embedded/price-breakdown.model';
import { AttributeMap } from './embedded/attribute-map.model';
import { ShopCategory } from './shop-category.model';

@modelOptions({ schemaOptions: { collection: 'products' } })
@Index({ name: 1, shop: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } })
@Index(
	{ barcode: 1, shop: 1 },
	{
		unique: true,
		partialFilterExpression: { barcode: { $exists: true, $nin: [null, '0000000'] }, deletedAt: null },
	}
)
export class Product extends TimeStamps {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, type: String, maxlength: 50 })
	public name!: string;

	@prop({ type: String, default: '0000000' })
	public barcode?: string;

	@prop({ required: true, ref: () => ShopCategory })
	public shopCategory!: Ref<ShopCategory>;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ type: String, enum: ProductType, default: ProductType.OTHER })
	public productType?: ProductType;

	@prop({ required: true, type: String })
	public logo!: string;

	@prop({ required: true, type: [String] })
	public images!: string[];

	@prop({ type: String, enum: PriceOption, default: PriceOption.SINGLE_PRICE })
	public priceOption?: PriceOption;

	@prop({ required: true, type: [PriceBreakdown], min: 1 })
	public priceBreakdowns?: PriceBreakdown[];

	@prop({ type: String, maxlength: 250 })
	public description?: string;

	@prop({ type: [AttributeMap], default: [] })
	public attributeMaps?: AttributeMap[];

	@prop({ ref: () => Product, default: [] })
	public addons?: Ref<Product>[];

	@prop({ type: Number, min: 0 })
	public nutritionPackSize?: number;

	@prop({ type: String })
	public nutritionPackSizeUnit?: string;

	@prop({ type: Number, min: 0 })
	public nutritionServingSize?: number;

	@prop({ type: Number, min: 0 })
	public nutritionCalories?: number;

	@prop({ type: [ProductNutrition], default: [] })
	public nutritions?: ProductNutrition[];

	@prop({ type: [String], enum: ProductDietaryType, default: [] })
	public dietaryTypes?: ProductDietaryType[];

	@prop({ type: Number, max: 999999999 })
	public storedTemperature?: number;

	@prop({ type: Boolean, default: false })
	public isStockEnabled?: boolean;

	@prop({ type: Number })
	public stockQuantity?: number;

	@prop({ type: Boolean, default: false })
	public isDrinkIncluded?: boolean;

	@prop({ type: Number, default: Infinity, min: 0, max: 999999999 })
	public orderQuantityLimit?: number;

	@prop({ type: String })
	public note?: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;
}
