import { Index, modelOptions, pre, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ItemType, Status, UserAppSectionItemType } from '../../../utilities/enum';
import { Shop } from './shop.model';
import { Tag } from './tag.model';
import { ListContainerModel } from '.';

@modelOptions({ schemaOptions: { collection: 'listContainers' } })
@Index({ itemType: 1, deletedAt: 1 })
@pre<ListContainer>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder for listContainers with the same itemType that aren't deleted
			const maxSortingOrder = await ListContainerModel.aggregate<{ maxSortingOrder: number }>([
				{
					$match: {
						itemType: this.itemType,
						deletedAt: null,
					},
				},
				{
					$group: {
						_id: null,
						maxSortingOrder: { $max: '$sortingOrder' },
					},
				},
			]).exec();

			// Set the new sortingOrder to max + 1 (or 0 if no items found)
			this.sortingOrder = (maxSortingOrder[0]?.maxSortingOrder ?? -1) + 1;
		} catch (error) {
			return next(error as Error);
		}
	}
	next();
})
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

	@prop({ type: String, enum: UserAppSectionItemType })
	public itemType?: UserAppSectionItemType;

	@prop({ enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number })
	public sortingOrder?: number;

	@prop({type: Boolean,default: true})
	public isVisible!: boolean
}
