import { getDiscriminatorModelForClass, ReturnModelType } from '@typegoose/typegoose';
import { CouponType } from '../../../../utilities/enum';
import { BaseCoupon } from '../base/base-coupon.model';
import { CouponModel } from '../coupon.model';

export class GlobalCoupon extends BaseCoupon {
	public couponType = CouponType.GLOBAL as const;
}

export const GlobalCouponModel: ReturnModelType<typeof GlobalCoupon> = getDiscriminatorModelForClass(
	CouponModel,
	GlobalCoupon,
	CouponType.GLOBAL
);
