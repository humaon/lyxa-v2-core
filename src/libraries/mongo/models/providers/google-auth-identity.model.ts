import { getDiscriminatorModelForClass, prop, ReturnModelType } from '@typegoose/typegoose';
import { AuthIdentity, AuthIdentityModel } from '../auth-identity.model';
import { AuthIdentityType } from '../../../../utilities/enum';

export class GoogleAuthIdentity extends AuthIdentity {
	@prop({ required: true, type: String })
	public token!: string;
}

export const GoogleAuthIdentityModel: ReturnModelType<typeof GoogleAuthIdentity> =
	getDiscriminatorModelForClass(AuthIdentityModel, GoogleAuthIdentity, AuthIdentityType.GOOGLE);
