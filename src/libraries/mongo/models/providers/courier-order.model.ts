import { prop } from '@typegoose/typegoose';
import { Order } from '../order.model';
import { CourierServiceType, OrderType } from '../../../../utilities/enum';
import { CourierAddress } from '../shared/address.model';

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

	@prop({
		required: true,
		type: String,
		enum: CourierServiceType,
	})
	courierType: CourierServiceType;

	@prop({ type: () => CourierAddress, required: true })
	pickupLocation: CourierAddress;

	@prop({ required: true, type: CourierAddress })
	deliveryLocation: CourierAddress;

	@prop({ type: String })
	itemDescription?: string;

	@prop({ type: () => [CourierItem], default: [] })
	items?: CourierItem[];
}
