import { getDiscriminatorModelForClass, prop, ReturnModelType } from '@typegoose/typegoose';
import { AuthIdentity, AuthIdentityModel } from '../auth-identity.model';
import { OTPFields } from '../embedded/otp-fields.model';
import { AuthIdentityType } from '../../../../utilities/enum';

export class PhoneAuthIdentity extends AuthIdentity {
	@prop({ required: true, type: String })
	public phoneNumber!: string;

	@prop({ required: true, type: OTPFields })
	public otp!: OTPFields;
}

export const PhoneAuthIdentityModel: ReturnModelType<typeof PhoneAuthIdentity> =
	getDiscriminatorModelForClass(AuthIdentityModel, PhoneAuthIdentity, AuthIdentityType.PHONE);
