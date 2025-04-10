import { prop, Ref } from '@typegoose/typegoose';
import { Admin } from '../admin.model';
import { CourierOrderStatus, RegularOrderStatus } from '../../../../utilities/enum';

class StatusTimeline {
	@prop()
	timestamp: Date; // scope for discussion to change the name to date

	@prop({ ref: () => Admin })
	updatedBy?: Ref<Admin>;

	@prop()
	notes?: string;
}

export class RegularOrderStatusTimeline extends StatusTimeline {
	@prop({
		required: true,
		type: String,
		enum: RegularOrderStatus,
		default: RegularOrderStatus.PLACED,
	})
	status: string;
}

export class CourierOrderStatusTimeline extends StatusTimeline {
	@prop({
		required: true,
		type: String,
		enum: CourierOrderStatus,
		default: CourierOrderStatus.PLACED,
	})
	status: string;
}
