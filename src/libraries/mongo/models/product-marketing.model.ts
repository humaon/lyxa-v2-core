import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { ValueType } from '../../../utilities/enum';
import { LoyaltyPointCategory } from './loyalty-point-category.model';
import { Marketing } from './marketing.model';
import { Product } from './product.model';
import { MicroPercentRange } from 'firebase-admin/lib/remote-config/remote-config-api';

@modelOptions({ schemaOptions: { collection: 'productMarketings' } })
export class ProductMarketing {
	@prop({ required: true, ref: () => Product })
	public product!: Ref<Product>;

	@prop({ required: true, ref: () => Marketing })
	public marketing!: Ref<Marketing>;

	@prop({ ref: () => LoyaltyPointCategory })
	public loyaltyPointCategory?: Ref<LoyaltyPointCategory>;

	@prop({ type: Boolean, default: false })
	public isBuy1Get1?: boolean;

	@prop({ type: String, enum: ValueType })
	public valueType?: ValueType;

	@prop({ type: Number })
	public value?: number;
}
