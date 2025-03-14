import { modelOptions, prop } from "@typegoose/typegoose";
import { TimeStamps } from "@typegoose/typegoose/lib/defaultClasses";
import { Status } from "../../../utilities/enum";

@modelOptions({ schemaOptions: { collection: "nutritions" } })
export class Nutrition extends TimeStamps {
  @prop({ required: true, type: String })
  public name!: string;

  @prop({ type: String, enum: Status, default: Status.ACTIVE })
  public status?: Status;
}
