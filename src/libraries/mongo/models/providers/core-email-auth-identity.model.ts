import { modelOptions, prop, pre, Ref } from '@typegoose/typegoose';
import { CoreAuthIdentity } from '../core-auth-identity.model';
import { OTPFields } from '../embedded/otp-fields.model';
import bcrypt from 'bcryptjs';
import { Query } from 'mongoose';
import { ResetPasswordFields } from '../embedded/rest-password.model';

async function hashPassword(password: string): Promise<string> {
	const salt = await bcrypt.genSalt(10);
	return bcrypt.hash(password, salt);
}
@pre<CoreEmailAuthIdentity>('save', async function (next) {
	if (this.isModified('password')) {
		this.password = await hashPassword(this.password);
	}
	next();
})
@pre<Query<any, CoreEmailAuthIdentity>>('findOneAndUpdate', async function (next) {
	const update = this.getUpdate() as Record<string, any>;
	if (update?.password) {
		update.password = await hashPassword(update.password);
		this.setUpdate(update);
	}
	next();
})
export class CoreEmailAuthIdentity extends CoreAuthIdentity {
	@prop({ required: true, type: String })
	public email!: string;

	@prop({ required: true, type: String })
	public password!: string;

	@prop({ type: OTPFields })
	public otps?: OTPFields[];

	@prop({ _id: false })
	public resetPassword?: ResetPasswordFields;
}
