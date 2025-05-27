import { prop, mongoose } from '@typegoose/typegoose';
import { Rider } from '../rider.model';
import { RiderAssignmentStatus } from '../../../../utilities/enum';

export class RiderAssignment {
	@prop({ ref: () => Rider, required: true })
	rider: mongoose.Types.ObjectId;

	@prop({
		type: String,
		enum: RiderAssignmentStatus,
		default: RiderAssignmentStatus.REQUESTED,
		required: true,
	})
	status: RiderAssignmentStatus;

	@prop({ required: true, default: Date.now })
	timestamp: Date;

	@prop()
	reason?: string;
}
