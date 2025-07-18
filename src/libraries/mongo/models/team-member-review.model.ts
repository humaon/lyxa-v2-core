import { modelOptions, prop, Ref, Severity } from "@typegoose/typegoose";
import { TeamMember } from "./team-member.model";
import { User } from "./user.model";
import { ServiceOrder } from "./service-order.model";
import { ServicePackage } from "./service-package.model";
import { TimeStamps } from "@typegoose/typegoose/lib/defaultClasses";
import mongoose from "mongoose";

@modelOptions({
    schemaOptions: {
        collection: "teamMemberReviews"
    },
    options: {
        allowMixed: Severity.ALLOW
    }
})
export class TeamMemberReview extends TimeStamps {
    @prop({ ref: () => TeamMember, required: true })
    public professional!: Ref<TeamMember>

    @prop({ ref: () => User, required: true })
    public user!: Ref<User>;

    @prop({ required: true, type: String })
    public description!: string;

    @prop({ required: true, type: Number, min: 1, max: 5 })
    public rating!: number

    @prop({ ref: () => ServiceOrder, required: true })
    public serviceOrder!: Ref<ServiceOrder>;

    @prop({ type: () => [String] })
    public tags?: string[];

    @prop({ default: true })
    public isVisible!: boolean;

    @prop({ type: mongoose.Types.ObjectId })
    public deletedBy?: mongoose.Types.ObjectId;

}