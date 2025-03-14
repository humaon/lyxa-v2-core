import { modelOptions, prop } from "@typegoose/typegoose";
import { TimeStamps } from "@typegoose/typegoose/lib/defaultClasses";

@modelOptions({ schemaOptions: { collection: "brands" } })
export class Brand extends TimeStamps {
  @prop({ required: true, unique: true, type: String })
  public name!: string;

  @prop({ type: String })
  public description?: string;
}
