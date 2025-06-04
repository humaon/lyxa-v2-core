import { prop } from '@typegoose/typegoose';
import { Order } from '../order.model';
import { CourierOrderStatus, CourierServiceType, OrderType } from '../../../../utilities/enum';
import { CourierAddress } from '../shared/address.model';
import { CourierOrderStatusTimeline } from '../embedded/status-timeline.model';
import { CourierOrderFinance } from '../embedded/courier-order-finance.model';
import { OrderCancel } from '../embedded/order-cancel.model';

class CourierItem {
	@prop({ required: true })
	public productName: string;

	@prop()
	public productImage?: string;

	@prop({ required: true, min: 1 })
	public quantity: number;

	@prop()
	public unitPrice?: number;

	@prop()
	public secondaryUnitPrice?: number;

	@prop()
	public totalPrice?: number;

	@prop()
	public secondaryTotalPrice?: number;
}

export class CourierOrder extends Order {
	public orderType = OrderType.COURIER as const;

	@prop({ type: String, enum: CourierOrderStatus, default: CourierOrderStatus.PLACED })
	public status: CourierOrderStatus;

	@prop({ type: () => [CourierOrderStatusTimeline], default: [] })
	public statusTimeline: CourierOrderStatusTimeline[];

	@prop({ type: String })
	public description: string;

	@prop({ required: true, type: String, enum: CourierServiceType })
	public courierType!: CourierServiceType;

	@prop({ required: true, type: () => CourierAddress })
	public pickupAddress!: CourierAddress;

	@prop({ required: true, type: CourierAddress })
	public deliveryAddress!: CourierAddress;

	@prop({ type: () => [CourierItem], default: [] })
	public items?: CourierItem[];

	@prop({ required: true, type: CourierOrderFinance })
	public finance: CourierOrderFinance;

	@prop({ type: CourierOrderFinance })
	public adjustedFinance?: CourierOrderFinance;

	@prop({ type: () => OrderCancel })
	public orderCancel?: OrderCancel;
}
