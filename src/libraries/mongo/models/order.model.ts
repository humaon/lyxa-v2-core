import { prop, Ref, modelOptions, Severity, index } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { LateOrderReason, OrderType, UrgentOrderReason } from '../../../utilities/enum';
import { OrderCancel } from './embedded/order-cancel.model';
import { User } from './user.model';
import { Rider } from './rider.model';
import { DeliveryFeeInformation } from './embedded/order-delivery-information.model';

@modelOptions({
	schemaOptions: {
		collection: 'orders',
		discriminatorKey: 'orderType',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	},
	options: { allowMixed: Severity.ALLOW },
})
@index({ 'deliveryAddress.location': '2dsphere' })
@index({ user: 1 })
@index({ processedAt: 1 })
@index({ status: 1, processedAt: 1 })
@index({ shop: 1, status: 1, processedAt: 1 })
@index({ parent: 1, status: 1, processedAt: 1 })
@index({ status: 1, processedAt: 1, orderType: 1, itemType: 1 })
@index({ shop: 1, status: 1, isLateOrder: 1, lateOrderReasons: 1, processedAt: 1 })
@index({ status: 1, isLateOrder: 1, lateOrderReasons: 1, processedAt: 1 })
@index({ status: 1, isEndorseLossApplied: 1, processedAt: 1 })
@index({ orderType: 1, status: 1, isEndorseLossApplied: 1, processedAt: 1 })
@index({ shop: 1, status: 1, isReplacementOrder: 1, processedAt: 1 })
@index({ orderType: 1, status: 1, isReplacementOrder: 1, processedAt: 1 })
@index({ shop: 1, status: 1, marketings: 1, processedAt: 1 })
@index({ rider: 1, status: 1, isEndorseLossApplied: 1, processedAt: 1 })
@index({
	shop: 1,
	status: 1,
	'statusTimeline.status': 1,
	'statusTimeline.timestamp': 1,
})
@index({
	parent: 1,
	status: 1,
	'statusTimeline.status': 1,
	'statusTimeline.timestamp': 1,
})
export class Order extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	public orderId: string;

	@prop({ type: String, enum: OrderType, default: OrderType.REGULAR })
	public orderType?: OrderType;

	@prop({ required: true, ref: () => User })
	public user: Ref<User>;

	@prop({ ref: () => Rider, index: true })
	public rider?: Ref<Rider>;

	@prop({ type: () => DeliveryFeeInformation })
	public deliveryFeeInformation?: DeliveryFeeInformation;

	@prop({ type: Number })
	public estimatedDeliveredTimeInMinutes: number;

	@prop({ type: Number })
	public deliveredTimeInMinutes: number;

	@prop({ type: String })
	public instruction?: string;

	@prop({ type: String })
	public note?: string;

	@prop({ type: Date })
	public scheduledFor?: Date;

	@prop({ type: () => OrderCancel })
	public orderCancel?: OrderCancel;

	@prop({ type: Boolean, default: false })
	public isLateOrder?: boolean;

	@prop({
		type: [String],
		enum: LateOrderReason,
		default: [],
	})
	public lateOrderReasons?: LateOrderReason[];

	@prop({ type: Boolean, default: false })
	public isUrgentOrder?: boolean;

	@prop({
		type: [String],
		enum: UrgentOrderReason,
		default: [],
	})
	public urgentOrderReasons?: UrgentOrderReason[];

	@prop({ type: Date, default: new Date() })
	public processedAt?: Date;

	@prop({ type: Boolean, default: false })
	public isOrderReviewed?: boolean;
}
