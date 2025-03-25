import { prop, getModelForClass, Ref, modelOptions, index, Severity, mongoose } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Cart } from './cart.model';
import { CoreUser } from './core-user.model';
import { Shop } from './shop.model';
import { ItemType, PaymentMethod, PaymentStatus, ValueType } from '../../../utilities/enum';
import { Parent } from './parent.model';
import { Coupon } from './coupon.model';
import { Transaction } from './transaction.model';
import { Rider } from './rider.model';
import { UserAddress } from './shared/address.model';
import { Admin } from './admin.model';

export enum OrderStatus {
	SCHEDULED = 'schedule',
	PLACED = 'placed',
	ACCEPTED_BY_RIDER = 'accepted_by_rider',
	PREPARING = 'preparing',
	READY_FOR_PICKUP = 'ready_to_pickup',
	ON_THE_WAY = 'on_the_way',
	DELIVERED = 'delivered',
	CANCELLED = 'cancelled',
}

export enum OrderCancelBy {
	USER = 'user',
	ADMIN = 'admin',
	SHOP = 'shop',
}

class StatusTimeline {
	@prop({
		required: true,
		type: String,
		enum: OrderStatus,
		default: OrderStatus.PLACED,
	})
	status: string;

	@prop()
	timestamp: Date; // scope for discussion to change the name to date

	@prop({ ref: () => CoreUser })
	updatedBy?: Ref<CoreUser>;

	@prop()
	notes?: string;
}

class OrderPricing {
	@prop({ required: true, default: 0 })
	subtotal: number;

	@prop({ default: 0 })
	secondarySubtotal: number;

	@prop({ default: 0 })
	deliveryFee: number;

	@prop({ default: 0 })
	secondaryDeliveryFee: number;

	@prop({ default: 0 })
	vat: number;

	@prop({ default: 0 })
	secondaryVat: number;

	@prop({ ref: () => Coupon })
	appliedCoupon?: Ref<Coupon>;

	@prop({ default: 0 })
	discountValue: number;

	@prop({ default: 0 })
	secondaryDiscountValue: number;

	@prop({
		type: String,
		enum: ValueType,
		default: ValueType.PERCENTAGE,
	})
	discountValueType?: ValueType;

	@prop({ default: 0 })
	serviceCharge: number;

	@prop({ default: 0 })
	secondaryServiceCharge: number;

	@prop({ required: true, default: 0 })
	total: number;

	@prop({ default: 0 })
	secondaryTotal: number;
}

class PaymentDetails {
	@prop({
		type: String,
		enum: PaymentMethod,
		required: true,
	})
	method: string;

	@prop({
		type: String,
		enum: Object.values(PaymentStatus),
		default: PaymentStatus.PENDING,
	})
	status: string;

	@prop({ ref: () => Transaction })
	transaction?: Ref<Transaction>;

	@prop()
	paymentReference?: string;

	@prop()
	receiptUrl?: string;
}

class OrderCancel {
	@prop({ type: String, enum: OrderCancelBy })
	canceledBy: string;

	@prop({ ref: () => Admin })
	admin?: Ref<Admin>;

	@prop({ type: String })
	cancelReason?: string;
}

@modelOptions({
	schemaOptions: {
		timestamps: true,
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
		collection: 'orders',
	},
	options: {
		allowMixed: Severity.ALLOW,
	},
})
@index({ location: '2dsphere' })
@index({ createdAt: -1 })
@index({ orderStatus: 1, createdAt: -1 })
@index({ cart: 1 })
@index({ user: 1, createdAt: -1 })
@index({ shop: 1, orderStatus: 1 })
@index({ rider: 1, orderStatus: 1 })
export class Order extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	orderId: string;

	@prop({ required: true, ref: () => CoreUser })
	user: Ref<CoreUser>;

	@prop({ required: true, ref: () => CoreUser })
	rider: Ref<Rider>;

	@prop({
		required: true,
		type: String,
		enum: OrderStatus,
		default: OrderStatus.PLACED,
	})
	status: string;

	@prop({ type: () => [StatusTimeline], default: [] })
	statusTimeline: StatusTimeline[];

	@prop({ required: true, type: UserAddress })
	deliveryLocation: UserAddress;

	@prop({ type: String })
	public instruction?: string;

	@prop({ type: String })
	public note?: string;

	@prop()
	scheduledFor?: Date;

	@prop({ type: () => OrderPricing })
	pricing: OrderPricing;

	@prop({ type: () => PaymentDetails })
	payment: PaymentDetails;

	@prop({ type: () => OrderCancel })
	orderCancel: OrderCancel;
}
