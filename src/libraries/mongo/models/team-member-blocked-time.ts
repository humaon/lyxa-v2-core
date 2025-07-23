import { modelOptions, prop, Ref } from "@typegoose/typegoose";
import { TeamMember } from "./team-member.model";
import { TeamMemberRecurrencePattern } from "../../../utilities/enum";


// model name -> professionalSchedule
@modelOptions({
    schemaOptions: {
        collection: "teamMemberBlockedTimes",
        timestamps: true
    }
})
export class TeamMemberBlockedTime {
    @prop({ ref: () => TeamMember, required: true })
    public professional!: Ref<TeamMember>

    // rename startDate -> timeFrom
    @prop({ required: true })
    public startDate!: Date

    // rename endDate -> timeTo
    @prop({ required: true })
    public endDate: Date

    // If we are taking time for startDate and endDate, then we do not need startTime, endTime
    // @prop({ type: String })
    // public startTime?: string

    // @prop({ type: String })
    // public endTime?: string

    @prop({ type: String })
    public reason?: string

    // missing field (package -> Ref(Package), order -> Ref(Order), status, isFullDay)

    @prop({ default: false })
    public isRecurring!: boolean

    @prop({ enum: TeamMemberRecurrencePattern })
    public recurrencePattern?: TeamMemberRecurrencePattern
}