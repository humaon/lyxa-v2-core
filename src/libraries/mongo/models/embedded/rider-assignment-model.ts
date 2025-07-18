import { prop, mongoose, Ref } from '@typegoose/typegoose';
import { Rider } from '../rider.model';
import { RiderAssignmentStatus } from '../../../../utilities/enum';

export class RiderAssignment {
	@prop({ required: true, ref: () => Rider })
	rider?: Ref<Rider>;

	@prop({
		required: true,
		type: String,
		enum: RiderAssignmentStatus,
		default: RiderAssignmentStatus.REQUESTED,
	})
	status: RiderAssignmentStatus;

	@prop({ required: true, default: Date.now })
	timestamp: Date;

	@prop()
	reason?: string;
}
