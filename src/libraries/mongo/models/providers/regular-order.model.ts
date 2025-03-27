import { prop, Ref } from '@typegoose/typegoose';
import { Order } from '../order.model';
import { ItemType, OrderType } from '../../../../utilities/enum';
import { Parent } from '../parent.model';
import { Shop } from '../shop.model';
import { Cart } from '../cart.model';
import { Address, UserAddress } from '../shared/address.model';

export class RegularOrder extends Order {
	public orderType = OrderType.REGULAR as const;

	@prop({
		type: String,
		enum: ItemType,
		default: ItemType.FOOD, 
	})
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

	// Optional snapshot of the line items at time of order
	// This is useful if we need to reference order contents directly
	// without requiring a cart lookup, and protects against cart modifications
	@prop({ type: () => Object, default: {} })
	cartSnapshot?: Record<string, any>;

    @prop({ type: Boolean, default: false })
	public isShopDelivery?: boolean;

    @prop({ type: Number, default: 0 })
	public preparingTimeInMinutes?: number;
}
