import { modelOptions, pre, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { FaqAccountType, Status } from '../../../utilities/enum';
import { FaqModel } from '.';

@modelOptions({ schemaOptions: { collection: 'faqs' } })
@pre<Faq>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder that aren't deleted
			const maxSortingOrder = await FaqModel.aggregate<{ maxSortingOrder: number }>([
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
export class Faq extends TimeStamps {
	@prop({ required: true, type: String })
	public question!: string;

	@prop({ required: true, type: String })
	public answer!: string;

	@prop({ required: true, enum: FaqAccountType })
	public accountType!: FaqAccountType;

	@prop({ enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number })
	public sortingOrder?: number;
}
