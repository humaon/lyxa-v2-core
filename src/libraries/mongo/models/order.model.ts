import { prop, Ref, modelOptions, index, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CoreUser } from './core-user.model';
import { OrderStatus, OrderType } from '../../../utilities/enum';
import { Address, UserAddress } from './shared/address.model';
import { OrderCancel } from './embedded/order-cancel.model';
import { OrderStatusTimeline } from './embedded/status-timeline.model';
import { OrderPricing } from './embedded/order-pricing.model';

@modelOptions({
	schemaOptions: {
		timestamps: true,
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
		collection: 'orders',
		discriminatorKey: 'orderType',
	},
	options: {
		allowMixed: Severity.ALLOW,
	},
})
@index({ createdAt: -1 })
@index({ orderStatus: 1, createdAt: -1 })
@index({ cart: 1 })
@index({ user: 1, createdAt: -1 })
@index({ shop: 1, orderStatus: 1 })
@index({ rider: 1, orderStatus: 1 })
export class Order extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	orderId: string;

	@prop({
		required: true,
		type: String,
		enum: OrderType,
		default: OrderType.REGULAR,
	})
	public orderType!: OrderType;

	@prop({ required: true, ref: () => CoreUser })
	user: Ref<CoreUser>;

	@prop({
		required: true,
		type: String,
		enum: OrderStatus,
		default: OrderStatus.PLACED,
	})
	status: string;

	@prop({ type: () => [OrderStatusTimeline], default: [] })
	statusTimeline: OrderStatusTimeline[];

	@prop({ type: String })
	instruction?: string;

	@prop({ type: String })
	note?: string;

	@prop()
	scheduledFor?: Date;

	@prop({ type: () => OrderPricing })
	pricing: OrderPricing;

	// payment: OrderPayment;  This should be a virtual field to understand if the payment is done or not

	@prop({ type: () => OrderCancel })
	orderCancel: OrderCancel;

	@prop({ type: Boolean, default: false })
	isLateOrder?: boolean;

	@prop({ type: Boolean, default: false })
	isUrgentOrder?: boolean;

	@prop({ type: Boolean, default: false })
	isReplacementOrder?: boolean;

	@prop({ ref: () => Order })
	originalOrderForReplacement?: Ref<Order>;

	@prop({ type: Date, default: null })
	deletedAt?: Date;
}
