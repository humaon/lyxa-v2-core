import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { OrderPricing } from './embedded/order-pricing.model';
import { Order } from './order.model';
import { OrderType } from '../../../utilities/enum';
import { RiderProfit } from './embedded/profit.model';

@modelOptions({ schemaOptions: { collection: 'orderFinances' } })
export class OrderFinance extends TimeStamps {
	@prop({ required: true, ref: () => Order, index: true, unique: true })
	public order!: Ref<Order>;

	@prop({ type: String, enum: OrderType, default: OrderType.REGULAR })
	public orderType?: OrderType;

	@prop({ type: () => OrderPricing })
	public pricing?: OrderPricing;

	@prop({ type: () => RiderProfit })
	public riderProfit?: RiderProfit;
}
