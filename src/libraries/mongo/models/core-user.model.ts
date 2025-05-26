import { modelOptions, prop, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Status } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'coreUsers' } })
export class CoreUser extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: String })
	public email!: string;

	@prop({ required: false, type: String })
	public gender?: string;

	@prop({ required: false, type: Date })
	public dob?: Date;

	@prop({ required: true, type: String })
	public countryISO2!: string;

	@prop({ type: () => [String], default: [] })
	public fcmTokens?: string[];

	@prop({ type: String })
	public profilePhoto?: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ required: true, type: () => [String] })
	public deviceIds!: string[];

	@prop({ type: String })
	public stripeCustomerId?: string;

	@prop({ type: Number, default: 0 })
	public RewardPoints?: number;

	public static async updateRewardPoints(
		this: ReturnModelType<typeof CoreUser>,
		userId: string,
		amount: number
	) {
		return this.findByIdAndUpdate(userId, { $inc: { RewardPoints: amount } }, { new: true });
	}
}
