import { prop, Ref } from '@typegoose/typegoose';
import { DeliveryStatus, OrderStatus } from '../../../../utilities/enum';
import { Admin } from '../admin.model';

class StatusTimeline {
	@prop()
	timestamp: Date; // scope for discussion to change the name to date

	@prop({ ref: () => Admin })
	updatedBy?: Ref<Admin>;

	@prop()
	notes?: string;
}

export class OrderStatusTimeline extends StatusTimeline {
	@prop({
		required: true,
		type: String,
		enum: OrderStatus,
		default: OrderStatus.PLACED,
	})
	status: string;
}

export class DeliveryStatusTimeline extends StatusTimeline {
	@prop({
		required: true,
		type: String,
		enum: DeliveryStatus,
		default: DeliveryStatus.PENDING,
	})
	status: string;
}
