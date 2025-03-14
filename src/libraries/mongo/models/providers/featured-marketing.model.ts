import { prop } from "@typegoose/typegoose";
import { MarketingType } from "../../../../utilities/enum";
import { Marketing } from "../marketing.model";

export class FeaturedMarketing extends Marketing {
  public marketingType = MarketingType.FEATURED as const;

  @prop({ type: Number })
  public amount?: number;
}
