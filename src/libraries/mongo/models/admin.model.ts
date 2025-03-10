import { modelOptions, prop, getModelForClass, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Status } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'admins' } })
export class Admin extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public profilePhoto?: string;

	@prop({ required: true, type: String })
	public phoneNumber!: string;

	@prop({ type: Boolean, default: false })
	public isPhoneVerified?: boolean;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: string;
}

export const AdminModel: ReturnModelType<typeof Admin> = getModelForClass(Admin);
