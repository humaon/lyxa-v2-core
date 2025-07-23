import { modelOptions, prop, Ref } from "@typegoose/typegoose";
import { Professional } from "./professional.model";
import { ProfessionalRecurrencePattern, ProfessionalStatus, ServiceOrderStatus, Status } from "../../../utilities/enum";
import { ServiceOrder } from "./service-order.model";
import { ServicePackage } from "./service-package.model";


@modelOptions({
    schemaOptions: {
        collection: "professionalSchedules",
        timestamps: true
    }
})
export class ProfessionalSchedule {
    @prop({ ref: () => Professional, required: true })
    public professional!: Ref<Professional>

    @prop({ required: true })
    public timeFrom!: Date

    @prop({ required: true })
    public timeTo?: Date


    @prop({ type: String })
    public reason?: string

    @prop({ ref: () => ServiceOrder })
    public serviceOrder?: Ref<ServiceOrder>

    @prop({ ref: () => ServicePackage})
    public servicePackage?: Ref<ServicePackage>


    @prop({ default: false })
    public isRecurring!: boolean

    @prop({ enum: ProfessionalRecurrencePattern })
    public recurrencePattern?: ProfessionalRecurrencePattern

    @prop({ enum: ProfessionalStatus })
    public professionalStatus?: string

    @prop({ enum: ServiceOrderStatus, default: ServiceOrderStatus.PENDING })
    serviceOderStatus?: ServiceOrderStatus
}