import { prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { OrderPricing } from './order-pricing.model';
import { PaymentInformation } from './payment-infromation.model';
import { PaymentMethod } from '../../../../utilities/enum';
import { RiderProfit } from './profit.model';

export class OrderFinance extends TimeStamps {
	@prop({ type: Number, default: 1 })
	public exchangeRate?: number;

	@prop({ type: String, enum: PaymentMethod, default: PaymentMethod.CASH })
	public paymentMethod?: PaymentMethod;

	@prop({ type: () => PaymentInformation })
	paymentInformation?: PaymentInformation;

	@prop({ type: () => OrderPricing })
	public pricing?: OrderPricing;

	@prop({ type: () => RiderProfit })
	public riderProfit?: RiderProfit;

	@prop({ type: Date })
	public processedAt?: Date;
}
