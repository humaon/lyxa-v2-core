import { getDiscriminatorModelForClass, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { CouponType, ItemType } from '../../../../utilities/enum';
import { Shop } from '../shop.model';
import { CouponModel } from '../coupon.model';
import { BaseCoupon } from '../base/base-coupon.model';

export class IndividualStoreCoupon extends BaseCoupon {
	public couponType = CouponType.INDIVIDUAL_STORE as const;

	@prop({ type: [String], enum: ItemType, default: [] })
	public itemTypes?: ItemType[];

	@prop({ ref: () => Shop, default: [] })
	public shops?: Ref<Shop>[];

	@prop({ type: Boolean, default: false })
	public isShopCoverExpenses?: boolean;
}

export const IndividualStoreCouponModel: ReturnModelType<typeof IndividualStoreCoupon> =
	getDiscriminatorModelForClass(CouponModel, IndividualStoreCoupon, CouponType.INDIVIDUAL_STORE);
