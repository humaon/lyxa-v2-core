import { prop, Ref } from '@typegoose/typegoose';
import { Order } from '../order.model';
import { ItemType, OrderType, RegularOrderStatus } from '../../../../utilities/enum';
import { Parent } from '../parent.model';
import { Shop } from '../shop.model';
import { Cart } from '../cart.model';
import { Address, UserAddress } from '../shared/address.model';
import { RegularOrderStatusTimeline } from '../embedded/status-timeline.model';

export class RegularOrder extends Order {
	public orderType = OrderType.REGULAR as const;

	@prop({ type: String, enum: RegularOrderStatus, default: RegularOrderStatus.PLACED })
	public status?: string;

	@prop({ type: () => [RegularOrderStatusTimeline], default: [] })
	public statusTimeline: RegularOrderStatusTimeline[];

	@prop({ type: String, enum: ItemType, default: ItemType.FOOD })
	itemType?: string;

	@prop({ required: true, type: Address })
	pickupLocation: Address;

	@prop({ required: true, type: UserAddress })
	deliveryLocation: UserAddress;

	@prop({ ref: () => Parent })
	parent?: Ref<Parent>;

	@prop({ ref: () => Shop })
	shop?: Ref<Shop>;

	@prop({ ref: () => Cart })
	cart?: Ref<Cart>;

	@prop({ type: Boolean, default: false })
	public isShopDelivery?: boolean;

	@prop({ type: Number, default: 0 })
	public preparingTimeInMinutes?: number;

	@prop({ type: Boolean, default: false })
	public isReplacementOrder?: boolean;

	@prop({ ref: () => Order })
	public originalOrderForReplacement?: Ref<Order>;
}
