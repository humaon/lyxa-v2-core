import { getDiscriminatorModelForClass, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { MarketingType, ValueType } from '../../../../utilities/enum';
import { Marketing, MarketingModel } from '../marketing.model';
import { ProductMarketing } from '../product-marketing.model';

export class DiscountMarketing extends Marketing {
	public marketingType = MarketingType.DISCOUNT as const;

	@prop({ type: Boolean, default: false })
	public isEntireMenu?: boolean;

	@prop({ type: String, enum: ValueType })
	public valueType?: ValueType;

	@prop({ type: Number })
	public value?: number;

	@prop({ ref: () => ProductMarketing, default: [] })
	public products?: Ref<ProductMarketing>[];

	@prop({ type: Number, default: 0 })
	public maxDiscountPerOrder?: number;

	@prop({ type: Number, default: 0 })
	public spendLimit?: number;

	@prop({ type: Boolean, default: false })
	public isOnlyForSubscriber?: boolean;
}

export const DiscountMarketingModel: ReturnModelType<typeof DiscountMarketing> =
	getDiscriminatorModelForClass(MarketingModel, DiscountMarketing, MarketingType.DISCOUNT);
