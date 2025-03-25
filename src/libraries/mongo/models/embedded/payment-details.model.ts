import { prop, Ref } from '@typegoose/typegoose';
import { Transaction } from '../transaction.model';
import { PaymentMethod, PaymentStatus } from '../../../../utilities/enum';

export class PaymentDetails {
	@prop({
		type: String,
		enum: PaymentMethod,
		required: true,
	})
	method: string;

	@prop({
		type: String,
		enum: Object.values(PaymentStatus),
		default: PaymentStatus.PENDING,
	})
	status: string;

	@prop({ ref: () => Transaction })
	transaction?: Ref<Transaction>;

	@prop()
	paymentReference?: string;

	@prop()
	receiptUrl?: string;
}
