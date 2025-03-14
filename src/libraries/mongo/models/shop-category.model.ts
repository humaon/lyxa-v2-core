import { modelOptions, prop, Ref } from "@typegoose/typegoose";
import { TimeStamps } from "@typegoose/typegoose/lib/defaultClasses";
import { Status } from "../../../utilities/enum";
import { Category } from "./category.model";
import { Shop } from "./shop.model";

@modelOptions({ schemaOptions: { collection: "shopCategories" } })
export class ShopCategory extends TimeStamps {
  @prop({ required: true, ref: () => Shop })
  public shop!: Ref<Shop>;

  @prop({ required: true, ref: () => Category })
  public category!: Ref<Category>;

  @prop({ required: true, type: String, enum: Status, default: Status.ACTIVE })
  public status!: Status;

  @prop({ type: Number, default: 0 })
  public sortingOrder?: number;
}
