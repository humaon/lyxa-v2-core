import { prop, Ref } from "@typegoose/typegoose";
import { CouponType } from "../../../../utilities/enum";
import { BaseCoupon } from "../base/base-coupon.model";
import { CoreUser } from "../core-user.model";
import { Order } from "../order.model";

export class ReferralRewardCoupon extends BaseCoupon {
  public couponType = CouponType.REFERRAL_REWARD as const;

  @prop({ required: true, ref: () => CoreUser })
  public users!: Ref<CoreUser>[];

  @prop({ required: true, ref: () => CoreUser })
  public referralCodeUsedBy!: Ref<CoreUser>;

  @prop({ required: true, ref: () => Order })
  public referralCodeUsedOnOrder!: Ref<Order>;
}
