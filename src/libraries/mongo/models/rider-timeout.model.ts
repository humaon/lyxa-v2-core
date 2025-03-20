import {modelOptions, prop, Ref} from "@typegoose/typegoose";
import {TimeStamps} from "@typegoose/typegoose/lib/defaultClasses";
import {Rider} from "./rider.model";

@modelOptions({
    schemaOptions: {
        collection: 'rider_timeout',
        timestamps: true
    }
})
export class RiderTimeout extends TimeStamps {
    @prop({ ref: () => Rider, required: true })
    public delivery!: Ref<Rider>;

    @prop({ type: Date })
    public Date?: Date;

    @prop({ type: Date })
    public timeIn?: Date;

    @prop({ type: Date })
    public timeOut?: Date;

    @prop({ type: Number, default: 0 })
    public activeTotal?: number;
}
