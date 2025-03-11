import { modelOptions, prop, getModelForClass, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Status, SubscriptionPackage } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'subscriptionSettings' } })
export class SubscriptionSetting extends TimeStamps {
	@prop({ required: true, unique: true, type: String, enum: SubscriptionPackage })
	public package!: SubscriptionPackage;

	@prop({ required: true, type: Number })
	public amount!: number;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;
}

export const SubscriptionSettingModel: ReturnModelType<typeof SubscriptionSetting> =
	getModelForClass(SubscriptionSetting);
