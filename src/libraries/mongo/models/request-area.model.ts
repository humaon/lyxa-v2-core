import { getModelForClass, modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CoreUser } from './core-user.model';
import { Address } from './shared/address.model';

@modelOptions({ schemaOptions: { collection: 'requestAreas' } })
export class RequestArea extends TimeStamps {
	@prop({ ref: () => CoreUser })
	public user?: Ref<CoreUser>;

	@prop({ required: true, type: Address })
	public location!: Address;
}

export const RequestAreaModel: ReturnModelType<typeof RequestArea> = getModelForClass(RequestArea);
