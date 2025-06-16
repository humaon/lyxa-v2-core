import { prop, Ref } from '@typegoose/typegoose';
import { CouponType } from '../../../../utilities/enum';
import { Coupon } from '../coupon.model';
import { User } from '../user.model';

export class ReferralCodeCoupon extends Coupon {
	public couponType = CouponType.REFERRAL_CODE as const;

	public orderLimitPerUser = 1 as const;

	@prop({ required: true, ref: () => User })
	public referralUser!: Ref<User>;
}
