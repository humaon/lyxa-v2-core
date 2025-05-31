import { prop, Ref } from '@typegoose/typegoose';
import { CouponType, ItemType } from '../../../../utilities/enum';
import { BaseCoupon } from '../base/base-coupon.model';
import { Shop } from '../shop.model';
import { User } from '../user.model';

export class IndividualUserCoupon extends BaseCoupon {
	public couponType = CouponType.INDIVIDUAL_USER as const;

	@prop({ required: true, ref: () => User })
	public users!: Ref<User>[];

	@prop({ type: [String], enum: ItemType, default: [] })
	public itemTypes?: ItemType[];

	@prop({ ref: () => Shop, default: [] })
	public shops?: Ref<Shop>[];
}
