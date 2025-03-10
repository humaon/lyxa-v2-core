import {
	getDiscriminatorModelForClass,
	getModelForClass,
	modelOptions,
	prop,
	Ref,
	ReturnModelType,
} from '@typegoose/typegoose';
import { AuthIdentityType } from '../../../utilities/enum';
import { User } from './user.model';
import { OTPFields } from './embedded/otp-fields.model';

@modelOptions({ schemaOptions: { collection: 'auth_identities', discriminatorKey: 'type' } })
export class AuthIdentity {
	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ required: true, type: String, enum: AuthIdentityType })
	public type!: AuthIdentityType;
}

export const AuthIdentityModel: ReturnModelType<typeof AuthIdentity> = getModelForClass(AuthIdentity);

export class AppleAuthIdentity extends AuthIdentity {
	@prop({ required: true, type: String })
	public token!: string;
}

export const CoreAppleAuthIdentityModel: ReturnModelType<typeof AppleAuthIdentity> =
	getDiscriminatorModelForClass(AuthIdentityModel, AppleAuthIdentity, AuthIdentityType.APPLE);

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

export class GoogleAuthIdentity extends AuthIdentity {
	@prop({ required: true, type: String })
	public token!: string;
}

export const GoogleAuthIdentityModel: ReturnModelType<typeof GoogleAuthIdentity> =
	getDiscriminatorModelForClass(AuthIdentityModel, GoogleAuthIdentity, AuthIdentityType.GOOGLE);

export class PhoneAuthIdentity extends AuthIdentity {
	@prop({ required: true, type: String })
	public phoneNumber!: string;

	@prop({ required: true, type: OTPFields })
	public otp!: OTPFields;
}

export const CorePhoneAuthIdentityModel: ReturnModelType<typeof PhoneAuthIdentity> =
	getDiscriminatorModelForClass(AuthIdentityModel, PhoneAuthIdentity, AuthIdentityType.PHONE);
