import { Index, modelOptions, pre, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Status, UserAppSectionItemType, UserAppSectionType } from '../../../utilities/enum';
import { UserAppSectionSettingModel } from '.';

@modelOptions({ schemaOptions: { collection: 'userAppSectionSetting'} })
@Index(
	{ itemType: 1, section: 1 },
	{ unique: true }
)
@pre<UserAppSectionSetting>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder  that aren't deleted
			const maxSortingOrder = await UserAppSectionSettingModel.aggregate<{ maxSortingOrder: number }>([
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
export class UserAppSectionSetting extends TimeStamps {
	@prop({ required: true, type: String, enum: UserAppSectionItemType })
	public itemType!: UserAppSectionItemType;

	@prop({ required: true, type: String, enum: UserAppSectionType })
	public section!: UserAppSectionType;

	@prop({ required: true, type: String })
	public alias!: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number })
	public sortingOrder?: number;
}
