import { getDiscriminatorModelForClass, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { MarketingType, ValueType } from '../../../../utilities/enum';
import { Marketing, MarketingModel } from '../marketing.model';
import { LoyaltyPointCategory } from '../loyalty-point-category.model';
import { ProductMarketing } from '../product-marketing.model';

export class LoyaltyPointMarketing extends Marketing {
	public marketingType = MarketingType.LOYALTY_POINT as const;

	@prop({ type: Boolean, default: false })
	public isEntireMenu?: boolean;

	@prop({ type: String, enum: ValueType })
	public valueType?: ValueType;

	@prop({ type: Number })
	public value?: number;

	@prop({ ref: () => LoyaltyPointCategory })
	public category?: Ref<LoyaltyPointCategory>;

	@prop({ ref: () => ProductMarketing, default: [] })
	public products?: Ref<ProductMarketing>[];

	@prop({ type: Number, default: 0 })
	public spendLimit?: number;
}

export const LoyaltyPointMarketingModel: ReturnModelType<typeof LoyaltyPointMarketing> =
	getDiscriminatorModelForClass(MarketingModel, LoyaltyPointMarketing, MarketingType.LOYALTY_POINT);
