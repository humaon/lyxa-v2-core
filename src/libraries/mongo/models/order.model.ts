import { prop, Ref, modelOptions, index, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { OrderType } from '../../../utilities/enum';
import { OrderCancel } from './embedded/order-cancel.model';
import { User } from './user.model';
import { Rider } from './rider.model';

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
@index({ rider: 1, orderStatus: 1 })
@index({ 'deliveryAddress.location': '2dsphere' })
export class Order extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	public orderId: string;

	@prop({ type: String, enum: OrderType, default: OrderType.REGULAR })
	public orderType?: OrderType;

	@prop({ required: true, ref: () => User })
	public user: Ref<User>;

	@prop({ ref: () => Rider, index: true })
	public rider?: Ref<Rider>;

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

	@prop({ type: Boolean, default: false })
	public isUrgentOrder?: boolean;
}
