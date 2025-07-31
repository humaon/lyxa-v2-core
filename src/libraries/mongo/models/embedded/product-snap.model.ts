import { prop } from '@typegoose/typegoose';
import { ProductDietaryType, ProductType } from '../../../../utilities/enum';
import { ProductNutrition } from './product-nutrition.model';

export class ProductSnap {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public barcode?: string;

	@prop({ type: String, enum: ProductType })
	public productType?: ProductType;

	@prop({ type: String })
	public logo?: string;

	@prop({ type: [String], default: [] })
	public images?: string[];

	@prop({ type: String })
	public description?: string;

	@prop({ type: Boolean, default: false })
	public isNutritionEnabled?: boolean;

	@prop({ type: Number })
	public nutritionPackSize?: number;

	@prop({ type: String })
	public nutritionPackSizeUnit?: string;

	@prop({ type: [ProductNutrition], default: [] })
	public nutritions?: ProductNutrition[];

	@prop({ type: [String], enum: ProductDietaryType, default: [] })
	public dietaryTypes?: ProductDietaryType[];

	@prop({ type: Number })
	public storedTemperature?: number;

	@prop({ type: Boolean, default: false })
	public isDrinkIncluded?: boolean;

	@prop({ type: Boolean, default: false })
	public isLargeItem?: boolean;

	@prop({ type: Boolean, default: false })
	public isPreOrderEnabled?: boolean;

	@prop({ type: Number })
	public numberOfPreparingHours?: number;

	@prop({ type: String })
	public note?: string;
}
