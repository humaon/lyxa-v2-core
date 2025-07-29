import { prop, Ref } from '@typegoose/typegoose';
import { CouponType, ItemType } from '../../../../utilities/enum';
import { BaseCoupon } from '../base/base-coupon.model';
import { Shop } from '../shop.model';
import { User } from '../user.model';

export class CustomCoupon extends BaseCoupon {
	public couponType = CouponType.CUSTOM_COUPON as const;

	@prop({ required: true, ref: () => User })
	public influencer!: Ref<User>;

	@prop({ type: [String], enum: ItemType, default: [] })
	public itemTypes?: ItemType[];

	@prop({ ref: () => Shop, default: [] })
	public shops?: Ref<Shop>[];
}
