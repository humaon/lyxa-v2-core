import { prop, Ref } from "@typegoose/typegoose";
import { CouponType } from "../../../../utilities/enum";
import { CoreUser } from "../core-user.model";
import { Coupon } from "../coupon.model";

export class ReferralCodeCoupon extends Coupon {
  public couponType = CouponType.REFERRAL_CODE as const;

  public orderLimitPerUser = 1 as const;

  @prop({ required: true, ref: () => CoreUser })
  public referralUser!: Ref<CoreUser>;
}
