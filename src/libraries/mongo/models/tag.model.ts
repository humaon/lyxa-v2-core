import { prop, getModelForClass, modelOptions, ReturnModelType } from '@typegoose/typegoose';
import { ItemType, Status } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'tags' } })
export class Tag {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public image?: string;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType?: ItemType;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Boolean, default: true })
	public isVisible?: boolean;

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;
}

export const TagModel: ReturnModelType<typeof Tag> = getModelForClass(Tag);
