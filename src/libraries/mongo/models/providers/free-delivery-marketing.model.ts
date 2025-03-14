import { prop } from "@typegoose/typegoose";
import { MarketingType } from "../../../../utilities/enum";
import { Marketing } from "../marketing.model";

export class FreeDeliveryMarketing extends Marketing {
  public marketingType = MarketingType.FREE_DELIVERY as const;

  @prop({ type: Number, default: 0 })
  public spendLimit?: number;
}
