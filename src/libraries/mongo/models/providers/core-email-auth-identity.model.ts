import { getDiscriminatorModelForClass, prop, ReturnModelType } from '@typegoose/typegoose';
import { CoreAuthIdentity, CoreAuthIdentityModel } from '../core-auth-identity.model';
import { OTPFields } from '../embedded/otp-fields.model';
import { CoreAuthIdentityType } from '../../../../utilities/enum';

export class CoreEmailAuthIdentity extends CoreAuthIdentity {
	@prop({ required: true, type: String })
	public email!: string;

	@prop({ required: true, type: String })
	public password!: string;

	@prop({ required: true, type: OTPFields })
	public otp!: OTPFields;
}

export const CoreEmailAuthIdentityModel: ReturnModelType<typeof CoreEmailAuthIdentity> =
	getDiscriminatorModelForClass(CoreAuthIdentityModel, CoreEmailAuthIdentity, CoreAuthIdentityType.EMAIL);
