import { getDiscriminatorModelForClass, prop, ReturnModelType } from '@typegoose/typegoose';
import { MarketingType } from '../../../../utilities/enum';
import { Marketing, MarketingModel } from '../marketing.model';

export class FeaturedMarketing extends Marketing {
	public marketingType = MarketingType.FEATURED as const;

	@prop({ type: Number })
	public amount?: number;
}

export const FeaturedMarketingModel: ReturnModelType<typeof FeaturedMarketing> =
	getDiscriminatorModelForClass(MarketingModel, FeaturedMarketing, MarketingType.FEATURED);
