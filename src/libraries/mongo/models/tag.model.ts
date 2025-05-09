import { Index, modelOptions, pre, prop } from '@typegoose/typegoose';
import { ItemType, Status } from '../../../utilities/enum';
import { TagModel } from '.';

@modelOptions({ schemaOptions: { collection: 'tags' } })
@Index({ name: 1, itemType: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } })
@Index({ itemType: 1, deletedAt: 1 })
@pre<Tag>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder for tags with the same itemType that aren't deleted
			const maxSortingOrder = await TagModel.aggregate<{ maxSortingOrder: number }>([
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

	@prop({ type: Number })
	public sortingOrder?: number;
}
