import { getModelForClass, modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { Product } from './product.model';
import { Marketing } from './marketing.model';
import { ValueType } from '../../../utilities/enum';
import { LoyaltyPointCategory } from './loyalty-point-category.model';

@modelOptions({ schemaOptions: { collection: 'productMarketings' } })
export class ProductMarketing {
	@prop({ required: true, ref: () => Product })
	public product!: Ref<Product>;

	@prop({ required: true, ref: () => Marketing })
	public marketing!: Ref<Marketing>;

	@prop({ ref: () => LoyaltyPointCategory }) // this field only for loyalty marketing
	public loyaltyPointCategory?: Ref<LoyaltyPointCategory>;

	@prop({ type: String, enum: ValueType, default: ValueType.PERCENTAGE })
	public valueType?: ValueType;

	@prop({ required: true, type: Number })
	public value!: number;
}

export const ProductMarketingModel: ReturnModelType<typeof ProductMarketing> =
	getModelForClass(ProductMarketing);
