import { index, modelOptions, prop, Ref, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Order } from './order.model';
import { PaymentMethod, PaymentStatus } from '../../../utilities/enum';
import { PaymentInformation } from './embedded/payment-infromation.model';
import { PaymentAttempt } from './embedded/payment-attempt.model';

@modelOptions({
	schemaOptions: {
		timestamps: true,
		collection: 'orderPayments',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	},
	options: {
		allowMixed: Severity.ALLOW,
	},
})
@index({ order: 1 })
@index({ status: 1 })
@index({ paymentMethod: 1 })
@index({ createdAt: -1 })
export class OrderPayment extends TimeStamps {
	@prop({ required: true, ref: () => Order, index: true })
	order: Ref<Order>;

	@prop({ type: String, enum: PaymentMethod, default: PaymentMethod.CASH })
	paymentMethod?: PaymentMethod;

	@prop({ type: () => PaymentInformation })
	paymentInformation?: PaymentInformation;

	@prop({ type: String, enum: PaymentStatus, default: PaymentStatus.PENDING })
	status?: PaymentStatus;

	@prop()
	receiptUrl?: string;

	@prop({ type: [{ type: () => PaymentAttempt }], default: [] })
	attempts?: PaymentAttempt[];

	@prop({ type: String })
	currency: string;

	@prop({ required: true, type: Number })
	amount: number;

	@prop({ type: Number })
	secondaryAmount?: number;
}
