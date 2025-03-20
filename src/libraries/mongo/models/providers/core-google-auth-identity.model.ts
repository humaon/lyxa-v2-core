import { prop } from '@typegoose/typegoose';
import { CoreAuthIdentity } from '../core-auth-identity.model';

export class CoreGoogleAuthIdentity extends CoreAuthIdentity {
	@prop({ required: true, type: String })
	public token!: string;
}
