import { mongoose, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CoreUser } from '../core-user.model';
import { Order } from '../order.model';

export class BaseReview extends TimeStamps {
	@prop({ required: true, ref: () => CoreUser })
	public user!: Ref<CoreUser>;

	@prop({ required: true, type: String })
	public description!: string;

	@prop({ required: true, type: Number, min: 1, max: 5 })
	public rating!: number;

	@prop({ required: true, ref: () => Order })
	public order!: Ref<Order>;

	@prop({ type: () => [String] })
	public tags?: string[];

	@prop({ type: Boolean, default: true })
	public isVisible?: boolean;

	@prop({ type: mongoose.Types.ObjectId })
	public deletedBy?: mongoose.Types.ObjectId;
}
