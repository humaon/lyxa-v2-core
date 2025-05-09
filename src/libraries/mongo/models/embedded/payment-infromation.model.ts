import { prop } from '@typegoose/typegoose';
import { CardType } from '../../../../utilities/enum';

export class PaymentInformation {
	@prop({ required: true, type: String, enum: CardType, default: CardType.STRIPE })
	public cardType!: CardType;

	@prop({ type: String })
	public referenceId?: string;

	@prop({ type: String })
	public transactionId?: string;

	@prop({ type: () => Object })
	public metadata?: Record<string, any>;
}
