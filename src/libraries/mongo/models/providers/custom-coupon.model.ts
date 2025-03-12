import { getDiscriminatorModelForClass, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { CouponType, ItemType } from '../../../../utilities/enum';
import { BaseCoupon } from '../base/base-coupon.model';
import { CoreUser } from '../core-user.model';
import { Shop } from '../shop.model';
import { CouponModel } from '../coupon.model';

export class CustomCoupon extends BaseCoupon {
	public couponType = CouponType.CUSTOM_COUPON as const;

	@prop({ required: true, ref: () => CoreUser })
	public influencer!: Ref<CoreUser>;

	@prop({ type: [String], enum: ItemType, default: [] })
	public itemTypes?: ItemType[];

	@prop({ ref: () => Shop, default: [] })
	public shops?: Ref<Shop>[];
}

export const CustomCouponModel: ReturnModelType<typeof CustomCoupon> = getDiscriminatorModelForClass(
	CouponModel,
	CustomCoupon,
	CouponType.CUSTOM_COUPON
);
