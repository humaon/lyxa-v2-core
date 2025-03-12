import { getDiscriminatorModelForClass, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { CouponType, ItemType } from '../../../../utilities/enum';
import { BaseCoupon } from '../base/base-coupon.model';
import { CoreUser } from '../core-user.model';
import { Shop } from '../shop.model';
import { CouponModel } from '../coupon.model';

export class IndividualUserCoupon extends BaseCoupon {
	public couponType = CouponType.INDIVIDUAL_USER as const;

	@prop({ required: true, ref: () => CoreUser })
	public users!: Ref<CoreUser>[];

	@prop({ type: [String], enum: ItemType, default: [] })
	public itemTypes?: ItemType[];

	@prop({ ref: () => Shop, default: [] })
	public shops?: Ref<Shop>[];
}

export const IndividualUserCouponModel: ReturnModelType<typeof IndividualUserCoupon> =
	getDiscriminatorModelForClass(CouponModel, IndividualUserCoupon, CouponType.INDIVIDUAL_USER);
