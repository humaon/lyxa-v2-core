import { prop } from "@typegoose/typegoose";

export class ServiceTimer {
    @prop()
    public startTime?: Date

    @prop()
    public endTime?: Date

    @prop({ default: 0 })
    public totalDurationSeconds!: number;
}