import { modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { PayoutStatus, PayoutType } from '../../../utilities/enum';
import { Duration } from './shared/duration.model';

@modelOptions({ schemaOptions: { collection: 'payouts', discriminatorKey: 'payoutType' } })
export class Payout extends TimeStamps {
	@prop({ required: true, type: String, index: true })
	public invoiceNumber!: string;

	@prop({ type: String, enum: PayoutType, default: PayoutType.SHOP })
	public payoutType?: PayoutType;

	@prop({ type: String, enum: PayoutStatus, default: PayoutStatus.UNPAID })
	public status?: PayoutStatus;

	@prop({ required: true, type: Duration })
	public billingPeriod!: Duration;

	@prop({ required: true, type: Date })
	public dueDate!: Date;

	@prop({ type: String })
	public revokedReason?: string;
}
