import { getModelForClass, modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { User } from './user.model';
import { Address } from './shared/address.model';

@modelOptions({ schemaOptions: { collection: 'requestAreas' } })
export class RequestArea extends TimeStamps {
	@prop({ ref: () => User })
	public user?: Ref<User>;

	@prop({ required: true, type: Address })
	public location!: Address;
}

export const RequestAreaModel: ReturnModelType<typeof RequestArea> = getModelForClass(RequestArea);
