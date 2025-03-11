import { getDiscriminatorModelForClass, prop, ReturnModelType } from '@typegoose/typegoose';
import { AuthIdentity, AuthIdentityModel } from '../auth-identity.model';
import { AuthIdentityType } from '../../../../utilities/enum';

export class AppleAuthIdentity extends AuthIdentity {
	@prop({ required: true, type: String })
	public token!: string;
}

export const CoreAppleAuthIdentityModel: ReturnModelType<typeof AppleAuthIdentity> =
	getDiscriminatorModelForClass(AuthIdentityModel, AppleAuthIdentity, AuthIdentityType.APPLE);
