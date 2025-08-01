import { modelOptions, prop, Ref } from "@typegoose/typegoose";
import { User } from "./user.model";
import { Vendor } from "./vendor.model";
import { ServicePackage } from "./service-package.model";
import { PaymentMethod, ServiceOrderPriority, ServiceOrderStatus } from "../../../utilities/enum";
import { Professional } from "./professional.model";
import { ServiceTimer } from "./embedded/service-timer.model";
import { ServiceOrderFlag } from "./embedded/service-order-flag.model";
import { ServiceCart } from "./service-cart.model";
import { PaymentInformation } from "./embedded/payment-infromation.model";

@modelOptions({
    schemaOptions: {
        collection: "serviceOrder"
    }
})
export class ServiceOrder {
    @prop({ type: String, required: true, unique: true })
    public orderId!: string

    @prop({ ref: () => User, required: true })
    public user!: Ref<User>

    @prop({ ref: () => Vendor, required: true })
    public vendor!: Ref<Vendor>

    @prop({ ref: () => ServiceCart, required: true })
    public cart!: Ref<ServiceCart>

    @prop({ ref: () => ServicePackage, required: true })
    public package!: Ref<ServicePackage>

    @prop({ enum: ServiceOrderStatus, default: ServiceOrderStatus.PENDING })
    status!: ServiceOrderStatus

    @prop({ enum: ServiceOrderPriority, default: ServiceOrderPriority.NORMAL })
    public priority!: ServiceOrderPriority

    @prop({ required: true })
    public scheduledDateTime!: Date

    @prop({ type: Number })
    public hoursRequired?: number;

    @prop({ type: String })
    public userNotes?: string;

    @prop({ type: String })
    public vendorNotes?: string;

    @prop({ ref: () => Professional })
    public assignedProfessional?: Ref<Professional>

    @prop({ type: () => ServiceTimer })
    public serviceTimer?: ServiceTimer

    @prop({ type: () => ServiceOrderFlag })
    public flag?: ServiceOrderFlag

    @prop()
    public confirmedAt?: Date;

    @prop()
    public autoConfirmedAt?: Date;

    @prop({ default: false })
    public isUrgent!: boolean;

    @prop()
    public urgentAt?: Date;

    @prop({ default: false })
    public isOverdue!: boolean;

    @prop()
    public overdueAt?: Date;

   // @prop({type: ServiceOrderFinance})       // financials service will be added later
   // public finance: ServiceOrderFinance   

    @prop({ default: false })
	public isPaid!: boolean;

    @prop({ enum: PaymentMethod, type: String })
    public paymentMethod?: PaymentMethod;

    @prop({ type: () => PaymentInformation })
    public paymentInformation?: PaymentInformation;

}