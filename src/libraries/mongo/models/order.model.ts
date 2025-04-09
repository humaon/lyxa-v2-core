import { prop, Ref, modelOptions, index, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { OrderType } from '../../../utilities/enum';
import { OrderCancel } from './embedded/order-cancel.model';
import { OrderPricing } from './embedded/order-pricing.model';
import { User } from './user.model';

@modelOptions({
	schemaOptions: {
		collection: 'orders',
		discriminatorKey: 'orderType',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	},
	options: { allowMixed: Severity.ALLOW },
})
@index({ createdAt: -1 })
@index({ orderStatus: 1, createdAt: -1 })
@index({ user: 1, createdAt: -1 })
@index({ shop: 1, orderStatus: 1 })
@index({ rider: 1, orderStatus: 1 })
export class Order extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	public orderId: string;

	@prop({ type: String, enum: OrderType, default: OrderType.REGULAR })
	public orderType?: OrderType;

	@prop({ required: true, ref: () => User })
	public user: Ref<User>;

	@prop({ type: String })
	public instruction?: string;

	@prop({ type: String })
	public note?: string;

	@prop({ type: Date })
	public scheduledFor?: Date;

	@prop({ type: () => OrderPricing })
	public pricing: OrderPricing;

	// payment: OrderPayment;  This should be a virtual field to understand if the payment is done or not

	@prop({ type: () => OrderCancel })
	public orderCancel: OrderCancel;

	@prop({ type: Boolean, default: false })
	public isLateOrder?: boolean;

	@prop({ type: Boolean, default: false })
	public isUrgentOrder?: boolean;
}
