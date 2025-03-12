import { modelOptions, prop, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Status } from '../../../utilities/enum';
import { createGlobalModel } from '../../mongo';

@modelOptions({ schemaOptions: { collection: 'users' } })
export class CoreUser extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: String })
	public email!: string;

	@prop({ required: true, type: String })
	public gender!: string;

	@prop({ required: true, type: Date })
	public dob!: Date;

	@prop({ required: true, type: String })
	public countryISO2!: string;

	@prop({ type: () => [String], default: [] })
	public fcmTokens?: string[];

	@prop({ required: true, type: String })
	public profilePhoto!: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ required: true, type: () => [String] })
	public deviceIds!: string[];

	@prop({ required: true, type: String })
	public referral!: string;
}

export const CoreUserModel: ReturnModelType<typeof CoreUser> = createGlobalModel(CoreUser);
