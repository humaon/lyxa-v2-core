import { prop } from '@typegoose/typegoose';
import { OrderFinance } from './order-finance.model';
import { CourierOrderProfit } from '../embedded/profit.model';

export class CourierOrderFinance extends OrderFinance {
	@prop({ type: () => CourierOrderProfit })
	public companyProfit?: CourierOrderProfit;
}
