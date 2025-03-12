import { getDiscriminatorModelForClass, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { CouponType } from '../../../../utilities/enum';
import { CoreUser } from '../core-user.model';
import { Coupon, CouponModel } from '../coupon.model';

export class ReferralCodeCoupon extends Coupon {
	public couponType = CouponType.REFERRAL_CODE as const;

	public orderLimitPerUser = 1 as const;

	@prop({ required: true, ref: () => CoreUser })
	public referralUser!: Ref<CoreUser>;
}

export const ReferralCodeCouponModel: ReturnModelType<typeof ReferralCodeCoupon> =
	getDiscriminatorModelForClass(CouponModel, ReferralCodeCoupon, CouponType.REFERRAL_CODE);
