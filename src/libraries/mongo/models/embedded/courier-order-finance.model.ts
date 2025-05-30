import { prop } from '@typegoose/typegoose';
import { OrderFinance } from './order-finance.model';
import { CourierOrderProfit } from '../embedded/profit.model';
import { OrderPricing } from './order-pricing.model';

export class CourierOrderFinance extends OrderFinance {
	@prop({ required: true, type: () => OrderPricing })
	public pricing: OrderPricing;

	@prop({ type: () => CourierOrderProfit })
	public companyProfit?: CourierOrderProfit;
}
