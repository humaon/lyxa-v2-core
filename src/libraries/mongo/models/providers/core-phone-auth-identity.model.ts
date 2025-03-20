import { prop } from '@typegoose/typegoose';
import { CoreAuthIdentity } from '../core-auth-identity.model';
import { OTPFields } from '../embedded/otp-fields.model';

export class CorePhoneAuthIdentity extends CoreAuthIdentity {
	@prop({ required: true, type: String })
	public phoneNumber!: string;

	@prop({ required: true, type: OTPFields })
	public otp!: OTPFields;
}
