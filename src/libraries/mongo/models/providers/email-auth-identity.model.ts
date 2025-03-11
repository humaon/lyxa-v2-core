import { getDiscriminatorModelForClass, prop, ReturnModelType } from '@typegoose/typegoose';
import { AuthIdentity, AuthIdentityModel } from '../auth-identity.model';
import { OTPFields } from '../embedded/otp-fields.model';
import { AuthIdentityType } from '../../../../utilities/enum';

export class EmailAuthIdentity extends AuthIdentity {
	@prop({ required: true, type: String })
	public email!: string;

	@prop({ required: true, type: String })
	public password!: string;

	@prop({ required: true, type: OTPFields })
	public otp!: OTPFields;
}

export const EmailAuthIdentityModel: ReturnModelType<typeof EmailAuthIdentity> =
	getDiscriminatorModelForClass(AuthIdentityModel, EmailAuthIdentity, AuthIdentityType.EMAIL);
