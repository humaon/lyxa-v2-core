import { prop } from '@typegoose/typegoose';
import { Status } from '../../../../utilities/enum';

export class FeaturedItem {
	@prop({ required: true, type: Number })
	public durationInDays!: number;

	@prop({ required: true, type: Number })
	public amount!: number;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;
}
