import { Index, modelOptions, pre, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ItemType, Status, UserAppSectionItemType } from '../../../utilities/enum';
import { FilterContainerModel } from '.';

@modelOptions({ schemaOptions: { collection: 'filterContainers' } })
@Index({ itemType: 1, deletedAt: 1 })
@pre<FilterContainer>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder for filterContainers with the same itemType that aren't deleted
			const maxSortingOrder = await FilterContainerModel.aggregate<{ maxSortingOrder: number }>([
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
export class FilterContainer extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: [String] })
	public deals!: string[]; // e.g., "5", "10", "20", "30", "double_menu"

	@prop({ type: String, enum: UserAppSectionItemType })
	public itemType?: UserAppSectionItemType;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number })
	public sortingOrder?: number;

	@prop({ type: Boolean, default: true })
	public isVisible!: boolean
}
