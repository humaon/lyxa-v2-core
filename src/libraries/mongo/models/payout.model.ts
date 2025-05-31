import { Index, modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { PayoutStatus, PayoutType } from '../../../utilities/enum';
import { Duration } from './shared/duration.model';

@modelOptions({ schemaOptions: { collection: 'payouts', discriminatorKey: 'payoutType' } })
@Index({ createdAt: 1, invoiceNumber: -1, deletedAt: 1 })
@Index({ invoiceNumber: 1 }, { unique: true })
export class Payout extends TimeStamps {
	@prop({ required: true, type: String })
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
