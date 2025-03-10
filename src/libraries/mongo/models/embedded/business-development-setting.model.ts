import { prop } from '@typegoose/typegoose';

export class BusinessDevelopmentSetting {
	@prop({ type: Number, default: Infinity, min: 0 })
	monthlyShopTarget?: number;

	@prop({ type: Number, default: 0, min: 0 })
	monthlyRewardPrize?: number;
}
