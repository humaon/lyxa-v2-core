import { getModelForClass, modelOptions, prop, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ItemType, SectionType, Status } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'appScreenSettings' } })
export class AppScreenSetting extends TimeStamps {
	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ required: true, type: String, enum: SectionType })
	public section!: SectionType;

	@prop({ required: true, type: String })
	public alias!: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;
}

export const AppScreenSettingModel: ReturnModelType<typeof AppScreenSetting> =
	getModelForClass(AppScreenSetting);
