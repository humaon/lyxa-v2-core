import { getModelForClass, modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { AuthIdentityType } from '../../../utilities/enum';
import { User } from './user.model';

@modelOptions({ schemaOptions: { collection: 'auth_identities', discriminatorKey: 'type' } })
export class AuthIdentity {
	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ required: true, type: String, enum: AuthIdentityType })
	public type!: AuthIdentityType;
}

export const AuthIdentityModel: ReturnModelType<typeof AuthIdentity> = getModelForClass(AuthIdentity);
