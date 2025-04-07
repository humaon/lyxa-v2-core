import { prop } from '@typegoose/typegoose';
import { CardType } from '../../../../utilities/enum';

export class PaymentInformation {
	@prop({
		required: true,
		enum: CardType,
		type: String,
		default: CardType.AREEBA,
	})
	public cardType!: CardType;

	@prop()
	public referenceId?: string;

	@prop()
	public transactionId?: string;

	@prop({ type: () => Object })
	public metadata?: Record<string, any>;
}
