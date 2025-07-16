import { prop, Ref } from "@typegoose/typegoose";
import { Vendor } from "../vendor.model";

export class ServiceOrderFlag {
    @prop({ required: true })
    public reason!: string;

    @prop({ ref: () => Vendor, required: true })
    public flaggedBy!: Ref<Vendor>

    @prop({ default: Date.now })
    public flaggedAt!: Date;

    @prop({ default: false })
    public isResolved!: boolean;
}