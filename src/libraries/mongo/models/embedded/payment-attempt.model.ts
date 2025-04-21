import { prop } from '@typegoose/typegoose';
import { PaymentStatus } from '../../../../utilities/enum';
import { PaymentInformation } from './payment-infromation.model';

export class PaymentAttempt {
	@prop({ required: true, default: Date.now })
	timestamp: Date;

	@prop({
		type: String,
		enum: Object.values(PaymentStatus),
		required: true,
	})
	status: string;

	@prop({ type: Number, required: true })
	amount: number;

	@prop({
		type: String,
	})
	currency: string; // need to update with enum; discussion needed with shajeeb bhai

	@prop({ type: () => PaymentInformation })
	paymentInformation?: PaymentInformation;

	@prop()
	errorCode?: string;

	@prop()
	errorMessage?: string;
}
