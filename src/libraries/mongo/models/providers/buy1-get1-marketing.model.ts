import { prop, Ref } from "@typegoose/typegoose";
import { MarketingType } from "../../../../utilities/enum";
import { Marketing } from "../marketing.model";
import { Product } from "../product.model";

export class Buy1Get1Marketing extends Marketing {
  public marketingType = MarketingType.BUY1GET1 as const;

  @prop({ type: Boolean, default: false })
  public isEntireMenu?: boolean;

  @prop({ ref: () => Product, default: [] })
  public products?: Ref<Product>[];

  @prop({ type: Number, default: 0 })
  public spendLimit?: number;

  @prop({ type: Boolean, default: false })
  public isOnlyForSubscriber?: boolean;
}
