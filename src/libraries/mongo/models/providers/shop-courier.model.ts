import { prop, Ref } from '@typegoose/typegoose';

import { Order } from '../order.model';
import { ShopCourierOrderStatus, OrderType, OrderSize } from '../../../../utilities/enum';
import { CourierAddress } from '../shared/address.model';
import { CourierOrderStatusTimeline } from '../embedded/status-timeline.model';
import { CourierOrderFinance } from '../embedded/courier-order-finance.model';
import { Shop } from '../shop.model';
import { Rider } from '../rider.model';

export class Customer {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: String })
	public phoneNumber!: string;
}

export class ShopCourierOrder extends Order {
	public orderType = OrderType.SHOP_COURIER as const;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ ref: () => Rider })
	public supportRiders?: Ref<Rider>[];

	@prop({ type: Number, default: 0 })
	public supportRidersRequested?: number;

	@prop({ type: String, enum: ShopCourierOrderStatus, default: ShopCourierOrderStatus.PLACED })
	public status: ShopCourierOrderStatus;

	@prop({ required: true, type: Number, min: 0 })
	public amount!: number;

	@prop({ type: String, enum: OrderSize })
	public size?: OrderSize;

	@prop({ required: true, _id: false, type: () => Customer })
	public customer!: Customer;

	@prop({ type: () => [CourierOrderStatusTimeline], default: [] })
	public statusTimeline: CourierOrderStatusTimeline[];

	@prop({ type: String })
	public description?: string;

	@prop({ required: true, type: CourierAddress })
	public deliveryAddress!: CourierAddress;

	@prop({ required: true, type: CourierOrderFinance })
	public finance!: CourierOrderFinance;

	@prop({ type: CourierOrderFinance })
	public adjustedFinance?: CourierOrderFinance;
}
