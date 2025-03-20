import { modelOptions, prop, pre, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import bcrypt from 'bcryptjs';
import { AdminRole } from '../../../utilities/enum';
import { Admin } from './admin.model';
import { Query } from 'mongoose';




async function hashPassword(password: string): Promise<string> {
	const salt = await bcrypt.genSalt(10);
	return bcrypt.hash(password, salt);
}

@pre<AdminAccessControl>('save', async function (next) {
	if (this.isModified('password')) {
		this.password = await hashPassword(this.password);
	}
	next();
})

@pre<Query<any, AdminAccessControl>>('findOneAndUpdate', async function(next) {
	const update = this.getUpdate() as Record<string, any>;
	if (update?.password) {
	  update.password = await hashPassword(update.password);
	  this.setUpdate(update);
	}
	next();
  })
//   pre<AdminAccessControl>('save', async function (next) {
// 	if (this.isModified('password')) {
// 		const salt = await bcrypt.genSalt(10);
// 		this.password = await bcrypt.hash(this.password, salt);
// 	}
// 	next();
// })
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
