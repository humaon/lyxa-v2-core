import { modelOptions, pre, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ItemType, SectionType, Status } from '../../../utilities/enum';
import { AppScreenSettingModel } from '.';

@modelOptions({ schemaOptions: { collection: 'appScreenSettings' } })
@pre<AppScreenSetting>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder  that aren't deleted
			const maxSortingOrder = await AppScreenSettingModel.aggregate<{ maxSortingOrder: number }>([
				{
					$match: {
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
export class AppScreenSetting extends TimeStamps {
	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ required: true, type: String, enum: SectionType })
	public section!: SectionType;

	@prop({ required: true, type: String })
	public alias!: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number })
	public sortingOrder?: number;
}
