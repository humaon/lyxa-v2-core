import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { OrderPricing } from './embedded/order-pricing.model';
import { PaymentInformation } from './embedded/payment-infromation.model';
import { Order } from './order.model';
import { OrderFinanceStatus, OrderType, PaymentMethod } from '../../../utilities/enum';
import { RiderProfit } from './embedded/profit.model';
import { Rider } from './rider.model';
import { CashSettlement } from './embedded/cash-settlement.model';

@modelOptions({ schemaOptions: { collection: 'orderFinances' } })
export class OrderFinance extends TimeStamps {
	@prop({ required: true, ref: () => Order, index: true, unique: true })
	public order!: Ref<Order>;

	@prop({ ref: () => Rider, index: true })
	public rider?: Ref<Rider>;

	@prop({ type: String, enum: OrderType, default: OrderType.REGULAR })
	public orderType?: OrderType;

	@prop({ type: String, enum: OrderFinanceStatus, default: OrderFinanceStatus.PENDING })
	public status?: string;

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

	@prop({ type: () => CashSettlement })
	public cashSettlement?: CashSettlement;

	@prop({ type: Date })
	public processedAt?: Date;
}
