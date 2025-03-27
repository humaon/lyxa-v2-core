import { index, modelOptions, prop, Ref, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Order } from './order.model';
import { PaymentMethod, PaymentStatus } from '../../../utilities/enum';
import { Transaction } from './transaction.model';
import { Card } from './card.model';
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
	@prop({ ref: () => Order, required: true, index: true })
	order: Ref<Order>;

	@prop({ enum: PaymentMethod, type: String })
	paymentMethod?: PaymentMethod;

	@prop({ type: () => PaymentInformation })
	paymentInformation?: PaymentInformation;

	@prop({
		type: String,
		enum: Object.values(PaymentStatus),
		default: PaymentStatus.PENDING,
	})
	status: string;

	@prop({ ref: () => Transaction })
	transaction?: Ref<Transaction>;

	@prop({ ref: () => Card })
	card?: Ref<Card>;

	@prop()
	receiptUrl?: string;

	@prop({ type: [{ type: () => PaymentAttempt }], default: [] })
	attempts?: PaymentAttempt[];

	@prop({ type: Number, required: true })
	amount: number;

	@prop({
		type: String,
	})
	currency: string;

	@prop({ type: Number })
	secondaryAmount?: number;
}
