import {modelOptions, prop, Ref} from "@typegoose/typegoose";
import {TimeStamps} from "@typegoose/typegoose/lib/defaultClasses";
import {Rider} from "./rider.model";

@modelOptions({
    schemaOptions: {
        collection: 'rider_tracking',
        timestamps: true
    }
})
export class RiderTracking extends TimeStamps {
    @prop({ ref: () => Rider, required: true })
    public delivery!: Ref<Rider>;

    @prop({ type: Number })
    public latitude?: number;

    @prop({ type: Number })
    public longitude?: number;

    @prop({ type: String })
    public status?: string;

    @prop({ type: Date })
    public time?: Date;
}
