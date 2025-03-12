import { prop, ReturnModelType } from '@typegoose/typegoose';
import { CoreAuthIdentity, CoreAuthIdentityModel } from '../core-auth-identity.model';
import { OTPFields } from '../embedded/otp-fields.model';
import { CoreAuthIdentityType } from '../../../../utilities/enum';
import { createGlobalDiscriminatorModel } from '../../../mongo';

export class CorePhoneAuthIdentity extends CoreAuthIdentity {
	@prop({ required: true, type: String })
	public phoneNumber!: string;

	@prop({ required: true, type: OTPFields })
	public otp!: OTPFields;
}

export const CorePhoneAuthIdentityModel: ReturnModelType<typeof CorePhoneAuthIdentity> =
	createGlobalDiscriminatorModel(CoreAuthIdentityModel, CorePhoneAuthIdentity, CoreAuthIdentityType.PHONE);
