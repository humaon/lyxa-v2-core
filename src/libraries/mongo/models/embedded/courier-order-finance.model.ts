import { prop } from '@typegoose/typegoose';
import { OrderFinance } from './order-finance.model';
import { CourierOrderProfit } from '../embedded/profit.model';
import { OrderPricing } from './order-pricing.model';
import { CourierOrderPaymentFrom } from '../../../../utilities/enum';

export class CourierOrderFinance extends OrderFinance {
	@prop({ type: String, enum: CourierOrderPaymentFrom, default: CourierOrderPaymentFrom.SENDER })
	public paymentFrom?: CourierOrderPaymentFrom;

	@prop({ required: true, type: () => OrderPricing })
	public pricing: OrderPricing;

	@prop({ type: () => CourierOrderProfit })
	public companyProfit?: CourierOrderProfit;
}
