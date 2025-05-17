import { prop, Ref } from '@typegoose/typegoose';
import { Coupon } from '../coupon.model';

export class CompanyCut {
	@prop({ type: Number, default: 0 })
	public companyCut?: number;

	@prop({ type: Number, default: 0 })
	public secondaryCompanyCut?: number;
}
export class MarketingCut extends CompanyCut {
	@prop({ type: Number, default: 0 })
	public shopCut?: number;

	@prop({ type: Number, default: 0 })
	public secondaryShopCut?: number;
}

export class LoyaltyPoint extends CompanyCut {
	@prop({ type: Number, default: 0 })
	public redeemCashback?: number;

	@prop({ type: Number, default: 0 })
	public secondaryRedeemCashback?: number;

	@prop({ type: Number, default: 0 })
	public points?: number;
}

export class CouponDetails extends MarketingCut {
	@prop({ ref: () => Coupon, default: 0 })
	public coupon?: Ref<Coupon>;

	@prop({ type: Object, default: {} })
	public snap?: object;
}
