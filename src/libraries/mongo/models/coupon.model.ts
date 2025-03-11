import {
	getDiscriminatorModelForClass,
	getModelForClass,
	modelOptions,
	prop,
	Ref,
	ReturnModelType,
} from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CouponExpirationReason, CouponType, ItemType, Status, ValueType } from '../../../utilities/enum';
import { Duration } from './shared/duration.model';
import { Shop } from './shop.model';
import { User } from './user.model';
import { Order } from './order.model';

@modelOptions({ schemaOptions: { collection: 'coupons', discriminatorKey: 'couponType' } })
export class Coupon extends TimeStamps {
	@prop({ required: true, uppercase: true, trim: true, type: String })
	public code!: string;

	@prop({ required: true, type: String, enum: CouponType })
	public couponType!: CouponType;

	@prop({ type: Number, default: null })
	public orderLimitPerUser?: number | null;
}

export class BaseCoupon extends Coupon {
	@prop({ required: true, type: String, enum: ValueType })
	public valueType!: ValueType;

	@prop({ required: true, type: Number })
	public value!: number;

	@prop({ type: Number, default: null }) // applicable when valueType percentage
	public maxDiscountLimit?: number | null;

	@prop({ required: true, type: Duration })
	public duration!: Duration;

	@prop({ type: Number, default: null })
	public spendLimit?: number | null;

	@prop({ type: Number, default: null })
	public totalOrderLimit?: number | null;

	@prop({ type: Number, default: null })
	public minOrderValue?: number | null;

	@prop({ type: Boolean, default: false })
	public forNewUserOnly?: boolean;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: String, enum: CouponExpirationReason })
	public expirationReason?: CouponExpirationReason;
}

export class GlobalCoupon extends BaseCoupon {
	public couponType = CouponType.GLOBAL as const;
}

export class IndividualStoreCoupon extends BaseCoupon {
	public couponType = CouponType.INDIVIDUAL_STORE as const;

	@prop({ type: [String], enum: ItemType, default: [] })
	public itemTypes?: ItemType[];

	@prop({ ref: () => Shop, default: [] })
	public shops?: Ref<Shop>[];

	@prop({ type: Boolean, default: false })
	public isShopCoverExpenses?: boolean;
}

export class IndividualUserCoupon extends BaseCoupon {
	public couponType = CouponType.INDIVIDUAL_USER as const;

	@prop({ required: true, ref: () => User })
	public users!: Ref<User>[];

	@prop({ type: [String], enum: ItemType, default: [] })
	public itemTypes?: ItemType[];

	@prop({ ref: () => Shop, default: [] })
	public shops?: Ref<Shop>[];
}

export class CustomCoupon extends BaseCoupon {
	public couponType = CouponType.CUSTOM_COUPON as const;

	@prop({ required: true, ref: () => User })
	public influencer!: Ref<User>;

	@prop({ type: [String], enum: ItemType, default: [] })
	public itemTypes?: ItemType[];

	@prop({ ref: () => Shop, default: [] })
	public shops?: Ref<Shop>[];
}

export class ReferralCodeCoupon extends Coupon {
	public couponType = CouponType.REFERRAL_CODE as const;

	public orderLimitPerUser = 1 as const;

	@prop({ required: true, ref: () => User })
	public referralUser!: Ref<User>;
}

export class ReferralRewardCoupon extends BaseCoupon {
	public couponType = CouponType.REFERRAL_REWARD as const;

	@prop({ required: true, ref: () => User })
	public users!: Ref<User>[];

	@prop({ required: true, ref: () => User })
	public referralCodeUsedBy!: Ref<User>;

	@prop({ required: true, ref: () => Order })
	public referralCodeUsedOnOrder!: Ref<Order>;
}

export const CouponModel: ReturnModelType<typeof Coupon> = getModelForClass(Coupon);

export const GlobalCouponModel: ReturnModelType<typeof GlobalCoupon> = getDiscriminatorModelForClass(
	CouponModel,
	GlobalCoupon,
	CouponType.GLOBAL
);
export const IndividualStoreCouponModel: ReturnModelType<typeof IndividualStoreCoupon> =
	getDiscriminatorModelForClass(CouponModel, IndividualStoreCoupon, CouponType.INDIVIDUAL_STORE);
export const IndividualUserCouponModel: ReturnModelType<typeof IndividualUserCoupon> =
	getDiscriminatorModelForClass(CouponModel, IndividualUserCoupon, CouponType.INDIVIDUAL_USER);
export const CustomCouponModel: ReturnModelType<typeof CustomCoupon> = getDiscriminatorModelForClass(
	CouponModel,
	CustomCoupon,
	CouponType.CUSTOM_COUPON
);
export const ReferralCodeCouponModel: ReturnModelType<typeof ReferralCodeCoupon> =
	getDiscriminatorModelForClass(CouponModel, ReferralCodeCoupon, CouponType.REFERRAL_CODE);
export const ReferralRewardCouponModel: ReturnModelType<typeof ReferralRewardCoupon> =
	getDiscriminatorModelForClass(CouponModel, ReferralRewardCoupon, CouponType.REFERRAL_REWARD);
