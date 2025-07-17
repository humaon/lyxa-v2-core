import { prop, Ref } from "@typegoose/typegoose";
import { TeamMember } from "./team-member.model";
import { User } from "./user.model";
import { ServiceOrder } from "./service-order.model";
import { ServicePackage } from "./service-package.model";


export class TeamMemberReview {
    @prop({ ref: () => TeamMember, required: true })
    public teamMember!: Ref<TeamMember>

    @prop({ ref: () => User, required: true })
    public user!: Ref<User>;

    @prop({ ref: () => ServiceOrder, required: true })
    public serviceOrder!: Ref<ServiceOrder>;

    @prop({ref:()=> ServicePackage,required: true})
    public servicePackage!: Ref<ServicePackage>

    @prop({ type: Number, min: 1, max: 5 })
    public rating!: number

    @prop({ type: String })
    public comment?: string;

    @prop({ default: true })
    public isVisible!: boolean;
}