import { prop } from '@typegoose/typegoose';
import { Order } from '../order.model';
import { CourierOrderStatus, CourierServiceType, OrderType } from '../../../../utilities/enum';
import { CourierAddress } from '../shared/address.model';
import { CourierOrderStatusTimeline } from '../embedded/status-timeline.model';

class CourierItem {
	@prop({ required: true })
	productName: string;

	@prop()
	productImage?: string;

	@prop({ required: true, min: 1 })
	quantity: number;

	@prop()
	unitPrice?: number;

	@prop()
	secondaryUnitPrice?: number;

	@prop()
	totalPrice?: number;

	@prop()
	secondaryTotalPrice?: number;
}

export class CourierOrder extends Order {
	public orderType = OrderType.COURIER as const;

	@prop({ type: String, enum: CourierOrderStatus, default: CourierOrderStatus.PLACED })
	public status?: CourierOrderStatus;

	@prop({ type: () => [CourierOrderStatusTimeline], default: [] })
	public statusTimeline: CourierOrderStatusTimeline[];

	@prop({ required: true, type: String, enum: CourierServiceType })
	courierType!: CourierServiceType;

	@prop({ required: true, type: () => CourierAddress })
	pickupLocation!: CourierAddress;

	@prop({ required: true, type: CourierAddress })
	deliveryLocation!: CourierAddress;

	@prop({ type: () => [CourierItem], default: [] })
	items?: CourierItem[];
}
