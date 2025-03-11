import { getModelForClass, Index, modelOptions, prop, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ProductNutrition } from './embedded/product-nutrition.model';
import { FoodGroup, ItemType, ProductDietaryType, Status } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'products' } })
@Index(
	{ name: 1, itemType: 1 },
	{ unique: true, partialFilterExpression: { itemType: { $in: [ItemType.GROCERY, ItemType.PHARMACY] } } }
)
export class Product extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public barcode?: string;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ type: String, enum: FoodGroup })
	public foodGroup?: FoodGroup;

	@prop({ required: true, type: [String] })
	public images!: string[];

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number, min: 0 })
	public nutritionServingSize?: number;

	@prop({ type: String })
	public nutritionServingUnit?: string;

	@prop({ type: Number, min: 0 })
	public nutritionPerUnit?: number;

	@prop({ type: Number, min: 0 })
	public nutritionCalories?: number;

	@prop({ type: [ProductNutrition], default: [] })
	public nutritions?: ProductNutrition[];

	@prop({ type: [String], enum: ProductDietaryType, default: [] })
	public dietaryTypes?: ProductDietaryType[];

	@prop({ type: Number })
	public storingTemperature?: number;

	@prop({ type: String })
	public storingTemperatureUnit?: string;
}

export const ProductModel: ReturnModelType<typeof Product> = getModelForClass(Product);
