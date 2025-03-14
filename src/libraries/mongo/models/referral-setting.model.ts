import { modelOptions, prop } from "@typegoose/typegoose";
import { TimeStamps } from "@typegoose/typegoose/lib/defaultClasses";
import { ReferralDiscountConfig } from "./embedded/referral-discount-config.model";

@modelOptions({ schemaOptions: { collection: "referralSettings" } })
export class ReferralSetting extends TimeStamps {
  @prop({ type: ReferralDiscountConfig })
  public sender?: ReferralDiscountConfig;

  @prop({ type: ReferralDiscountConfig })
  public receiver?: ReferralDiscountConfig;
}
