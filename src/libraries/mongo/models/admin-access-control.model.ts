import { modelOptions, prop, getModelForClass, pre, ReturnModelType, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import bcrypt from 'bcryptjs';
import { AdminRole } from '../../../utilities/enum';
import { Admin } from './admin.model';

@pre<AdminAccessControl>('save', async function (next) {
	if (this.isModified('password')) {
		const salt = await bcrypt.genSalt(10);
		this.password = await bcrypt.hash(this.password, salt);
	}
	next();
})
@modelOptions({ schemaOptions: { collection: 'adminAccessControls' } })
export class AdminAccessControl extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	public email!: string;

	@prop({ required: true, type: String })
	public password!: string;

	@prop({ required: true, ref: () => Admin })
	public admin!: Ref<Admin>;

	@prop({ required: true, type: String, enum: AdminRole })
	public role!: AdminRole;
}

export const AdminAccessControlModel: ReturnModelType<typeof AdminAccessControl> =
	getModelForClass(AdminAccessControl);
