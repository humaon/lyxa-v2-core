import { prop } from '@typegoose/typegoose';
import { CoreAuthIdentity } from '../core-auth-identity.model';
import { OTPFields } from '../embedded/otp-fields.model';

export class CoreEmailAuthIdentity extends CoreAuthIdentity {
	@prop({ required: true, type: String })
	public email!: string;

	@prop({ required: true, type: String })
	public password!: string;

	@prop({ required: true, type: OTPFields })
	public otp!: OTPFields;
}
