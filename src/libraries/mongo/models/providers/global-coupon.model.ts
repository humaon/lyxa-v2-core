import { CouponType } from "../../../../utilities/enum";
import { BaseCoupon } from "../base/base-coupon.model";

export class GlobalCoupon extends BaseCoupon {
  public couponType = CouponType.GLOBAL as const;
}
