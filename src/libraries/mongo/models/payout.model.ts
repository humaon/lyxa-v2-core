import { Index, modelOptions, pre, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CounterType, PayoutStatus, PayoutType } from '../../../utilities/enum';
import { Duration } from './shared/duration.model';
import dayjs from 'dayjs';
import { CounterModel } from '.';

@modelOptions({ schemaOptions: { collection: 'payouts', discriminatorKey: 'payoutType' } })
@Index({ createdAt: -1, invoiceNumber: -1, deletedAt: 1 })
@Index({ shop: 1, deletedAt: 1 })
@Index({ rider: 1, deletedAt: 1 })
@Index({ payoutType: 1, deletedAt: 1 })
@Index({ invoiceNumber: 1 }, { unique: true })
@pre<Payout>('save', async function (next) {
	if (this.invoiceNumber) return next(); // Skip if already has invoice number

	const now = dayjs();
	const year = now.format('YY'); // last two digits
	const month = now.format('MM');
	const key = `${month}${year}`;

	const counter = await CounterModel.findOneAndUpdate(
		{ counterType: CounterType.PAYOUT },
		{ $inc: { value: 1 } },
		{ new: true, upsert: true }
	);

	const sequence = counter.value;
	this.invoiceNumber = `${key}${sequence.toString().padStart(4, '0')}`;

	next();
})
export class Payout extends TimeStamps {
	@prop({ type: String })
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
