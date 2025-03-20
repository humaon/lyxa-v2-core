import {prop} from "@typegoose/typegoose";

export class GeoLocation {
    @prop({ type: String, enum: ['Point'], default: 'Point' })
    public type?: string;

    @prop({ type: [Number], default: [0, 0] })
    public coordinates?: number[];
}
