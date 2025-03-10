import { prop } from "@typegoose/typegoose";
import { GeoLocationType } from "../../../../utilities/enum";

export class Address {
  @prop({ required: true, type: String })
  public address!: string;

  @prop({ type: String })
  public description?: string;

  @prop({ required: true, type: String })
  public city!: string;

  @prop({ required: true, type: String })
  public state!: string;

  @prop({ required: true, type: String })
  public country!: string;

  @prop({ type: String, enum: GeoLocationType, default: GeoLocationType.POINT })
  public geoLocationType!: GeoLocationType;

  @prop({ required: true, type: () => [Number] })
  public coordinates!: number[];

  @prop({ required: true, type: Number })
  public latitude!: number;

  @prop({ required: true, type: Number })
  public longitude!: number;
}

export class UserAddress extends Address {
  @prop({ required: true, type: String })
  public addressLabel!: string;

  @prop({ required: true, type: String })
  public apartment!: string;

  @prop({ required: true, type: String })
  public buildingName!: string;

  @prop({ type: String })
  public deliveryOption?: string;

  @prop({ type: String })
  public instructions?: string;
}
