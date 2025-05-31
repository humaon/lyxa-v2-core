import { Index, modelOptions, pre, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { PayoutStatus, PayoutType } from '../../../utilities/enum';
import { Duration } from './shared/duration.model';
import dayjs from 'dayjs';
import { PayoutModel } from '.';

@modelOptions({ schemaOptions: { collection: 'payouts', discriminatorKey: 'payoutType' } })
@pre<Payout>('save', async function (next) {
	if (this.invoiceNumber) return next(); // Skip if already has invoice number

	const now = dayjs();
	const year = now.format('YY'); // last two digits
	const month = now.format('MM');

	const startOfYear = now.startOf('year').toDate();
	const endOfYear = now.endOf('year').toDate();

	// Find last invoice in current year
	const lastPayout = await PayoutModel.findOne({
		createdAt: { $gte: startOfYear, $lte: endOfYear },
		invoiceNumber: { $regex: `^${month}${year}` },
	})
		.sort({ invoiceNumber: -1 })
		.select('invoiceNumber')
		.lean();

	let sequence = 1;
	if (lastPayout && lastPayout.invoiceNumber) {
		const lastSeq = parseInt(lastPayout.invoiceNumber.slice(4), 10);
		sequence = lastSeq + 1;
	}

	const invoiceNumber = `${month}${year}${sequence.toString().padStart(4, '0')}`;
	this.invoiceNumber = invoiceNumber;

	next();
})
@Index({ createdAt: 1, invoiceNumber: -1, deletedAt: 1 })
export class Payout extends TimeStamps {
	@prop({ type: String, index: true, unique: true })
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
