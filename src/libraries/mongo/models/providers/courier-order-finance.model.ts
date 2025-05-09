import { prop } from '@typegoose/typegoose';
import { OrderFinance } from '../order-finance.model';
import { OrderType } from '../../../../utilities/enum';
import { CourierOrderProfit } from '../embedded/profit.model';

export class CourierOrderFinance extends OrderFinance {
	public orderType = OrderType.COURIER as const;

	@prop({ type: () => CourierOrderProfit })
	public companyProfit?: CourierOrderProfit;
}
