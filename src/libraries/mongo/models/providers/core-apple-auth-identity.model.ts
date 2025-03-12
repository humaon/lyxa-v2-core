import { prop, ReturnModelType } from '@typegoose/typegoose';
import { CoreAuthIdentity, CoreAuthIdentityModel } from '../core-auth-identity.model';
import { CoreAuthIdentityType } from '../../../../utilities/enum';
import { createGlobalDiscriminatorModel } from '../../../mongo';

export class CoreAppleAuthIdentity extends CoreAuthIdentity {
	@prop({ required: true, type: String })
	public token!: string;
}

export const CoreAppleAuthIdentityModel: ReturnModelType<typeof CoreAppleAuthIdentity> =
	createGlobalDiscriminatorModel(CoreAuthIdentityModel, CoreAppleAuthIdentity, CoreAuthIdentityType.APPLE);
