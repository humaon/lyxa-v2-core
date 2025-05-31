import { prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { PaymentInformation } from './payment-infromation.model';
import { PaymentMethod } from '../../../../utilities/enum';
import { RiderProfit } from './profit.model';
import { CashSettlement } from './cash-settlement.model';

export class OrderFinance extends TimeStamps {
	@prop({ type: Number, default: 1 })
	public exchangeRate?: number;

	@prop({ type: String, enum: PaymentMethod, default: PaymentMethod.CASH })
	public paymentMethod?: PaymentMethod;

	@prop({ type: () => PaymentInformation })
	paymentInformation?: PaymentInformation;

	@prop({ type: () => RiderProfit })
	public riderProfit?: RiderProfit;

	@prop({ type: () => CashSettlement })
	public cashSettlement?: CashSettlement;

	@prop({ type: Date })
	public processedAt?: Date;
}
