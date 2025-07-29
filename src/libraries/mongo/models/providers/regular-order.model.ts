import { prop, Ref } from '@typegoose/typegoose';
import { Order } from '../order.model';
import { ItemType, OrderType, RegularOrderStatus } from '../../../../utilities/enum';
import { Parent } from '../parent.model';
import { Shop } from '../shop.model';
import { Cart } from '../cart.model';
import { Address, UserAddress } from '../shared/address.model';
import { RegularOrderStatusTimeline } from '../embedded/status-timeline.model';
import { OrderRefund } from '../embedded/order-refund.model';
import { RegularOrderFinance } from '../embedded/regular-order-finance.model';
import { EndorseLoss } from '../embedded/order-cancel.model';
import { ReplacementOrder } from '../embedded/replacement-order.model';
import { LineItem } from '../line-item.model';
import { User } from '../user.model';
import { Rider } from '../rider.model';

export class RegularOrder extends Order {
	public orderType = OrderType.REGULAR as const;

	@prop({ required: true, ref: () => User })
	public user: Ref<User>;

	@prop({ ref: () => Rider })
	public supportRiders?: Ref<Rider>[];

	@prop({ type: Number, default: 0 })
	public supportRidersRequested?: number;

	@prop({ type: String, enum: RegularOrderStatus, default: RegularOrderStatus.PLACED })
	public status: RegularOrderStatus;

	@prop({ type: () => [RegularOrderStatusTimeline], default: [] })
	public statusTimeline: RegularOrderStatusTimeline[];

	@prop({ type: String, enum: ItemType, default: ItemType.FOOD })
	public itemType?: string;

	@prop({ required: true, type: Address })
	public pickupAddress: Address;

	@prop({ required: true, type: UserAddress })
	public deliveryAddress: UserAddress;

	@prop({ required: true, ref: () => Parent })
	public parent!: Ref<Parent>;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, ref: () => Cart, unique: true })
	public cart!: Ref<Cart>;

	@prop({ type: Boolean, default: false })
	public isShopDelivery?: boolean;

	@prop({ type: Number, default: 0 })
	public preparingTimeInMinutes?: number;

	@prop({ type: Boolean, default: false })
	public isReplacementOrder?: boolean;

	@prop({ ref: () => Order })
	public originalOrderForReplacement?: Ref<Order>;

	@prop({ type: () => ReplacementOrder })
	public replacementOrderInformation?: ReplacementOrder;

	@prop({ type: Boolean, default: false })
	public isRefunded?: boolean;

	@prop({ type: OrderRefund })
	public refundInformation?: OrderRefund;

	@prop({ type: Boolean, default: false })
	public isEndorseLossApplied?: boolean;

	@prop({ type: () => EndorseLoss })
	public endorseLossInformation?: EndorseLoss;

	@prop({ required: true, type: RegularOrderFinance })
	public finance: RegularOrderFinance;

	@prop({ type: RegularOrderFinance })
	public adjustedFinance?: RegularOrderFinance;

	@prop({ type: Number })
	public earnedLoyaltyPoints?: number;

	@prop({
		ref: () => LineItem,
		foreignField: 'cart',
		localField: 'cart',
	})
	public lineItems: Ref<LineItem>[];
}
