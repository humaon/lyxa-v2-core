import { modelOptions, prop, Ref } from "@typegoose/typegoose";
import { TeamMember } from "./team-member.model";
import { TeamMemberRecurrencePattern } from "../../../utilities/enum";



@modelOptions({
    schemaOptions: {
        collection: "teamMemberBlockedTimes",
        timestamps: true
    }
})
export class TeamMemberBlockedTime {
    @prop({ ref: () => TeamMember, required: true })
    public professional!: Ref<TeamMember>

    @prop({ required: true })
    public startDate!: Date

    @prop({ required: true })
    public endDate!: Date

    @prop({ type: String })
    public startTime?: string

    @prop({ type: String })
    public endTime?: string

    @prop({ type: String })
    public reason?: string

    @prop({ default: false })
    public isRecurring!: boolean

    @prop({ enum: TeamMemberRecurrencePattern })
    public recurrencePattern?: TeamMemberRecurrencePattern

}