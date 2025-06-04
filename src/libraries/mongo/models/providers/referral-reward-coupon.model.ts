import { prop, Ref } from '@typegoose/typegoose';
import { CouponType } from '../../../../utilities/enum';
import { BaseCoupon } from '../base/base-coupon.model';
import { Order } from '../order.model';
import { User } from '../user.model';

export class ReferralRewardCoupon extends BaseCoupon {
	public couponType = CouponType.REFERRAL_REWARD as const;

	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ required: true, ref: () => User })
	public referralCodeUsedBy!: Ref<User>;

	@prop({ required: true, ref: () => Order })
	public referralCodeUsedOnOrder!: Ref<Order>;
}
