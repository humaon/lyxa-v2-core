import { getModelForClass, modelOptions, prop, ReturnModelType, mongoose, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ItemType, Status } from '../../../utilities/enum';
import { Tag } from './tag.model';
import { Shop } from './shop.model';

@modelOptions({ schemaOptions: { collection: 'listContainers' } })
export class ListContainer extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: String })
	public image!: string;

	@prop({ required: true, type: String })
	public banner!: string;

	@prop({ type: () => [String], default: [] })
	public deals?: string[];

	@prop({ ref: () => Tag, default: [] })
	public tags?: Ref<Tag>[];

	@prop({ ref: () => Shop, default: [] })
	public shops?: Ref<Shop>[];

	@prop({ type: String, enum: ItemType })
	public itemType?: ItemType;

	@prop({ enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;
}

export const ListContainerModel: ReturnModelType<typeof ListContainer> = getModelForClass(ListContainer);
