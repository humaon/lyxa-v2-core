import { getDiscriminatorModelForClass, prop, ReturnModelType } from '@typegoose/typegoose';
import { MarketingType } from '../../../../utilities/enum';
import { Marketing, MarketingModel } from '../marketing.model';

export class FreeDeliveryMarketing extends Marketing {
	public marketingType = MarketingType.FREE_DELIVERY as const;

	@prop({ type: Number, default: 0 })
	public spendLimit?: number;
}

export const FreeDeliveryMarketingModel: ReturnModelType<typeof FreeDeliveryMarketing> =
	getDiscriminatorModelForClass(MarketingModel, FreeDeliveryMarketing, MarketingType.FREE_DELIVERY);
