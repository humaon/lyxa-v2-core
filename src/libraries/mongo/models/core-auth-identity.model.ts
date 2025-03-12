import { modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { CoreAuthIdentityType } from '../../../utilities/enum';
import { CoreUser } from './core-user.model';
import { createGlobalModel } from '../../mongo';

@modelOptions({ schemaOptions: { collection: 'authIdentities', discriminatorKey: 'type' } })
export class CoreAuthIdentity {
	@prop({ required: true, ref: () => CoreUser })
	public user!: Ref<CoreUser>;

	@prop({ required: true, type: String, enum: CoreAuthIdentityType })
	public type!: CoreAuthIdentityType;
}

export const CoreAuthIdentityModel: ReturnModelType<typeof CoreAuthIdentity> =
	createGlobalModel(CoreAuthIdentity);
