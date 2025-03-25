import { prop, Ref } from '@typegoose/typegoose';
import { CoreUser } from '../core-user.model';
import { OrderStatus } from '../../../../utilities/enum';

export class StatusTimeline {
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
