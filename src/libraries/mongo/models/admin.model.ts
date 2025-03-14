import {
  modelOptions,
  prop,
  Ref,
} from "@typegoose/typegoose";
import { TimeStamps } from "@typegoose/typegoose/lib/defaultClasses";
import { Status } from "../../../utilities/enum";
import { AdminAccessControl } from "./admin-access-control.model";

@modelOptions({
  schemaOptions: {
    collection: "admins",
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    id: false
  },
})
export class Admin extends TimeStamps {
  @prop({ required: true, type: String })
  public name!: string;

  @prop({ type: String })
  public profilePhoto?: string;

  @prop({ required: true, type: String })
  public phoneNumber!: string;

  @prop({ type: String, enum: Status, default: Status.ACTIVE })
  public status?: string;

  @prop({
    ref: () => AdminAccessControl,
    foreignField: "admin",
    localField: "_id",
    justOne: true, 
  })
  public accessControl: Ref<AdminAccessControl>;
}