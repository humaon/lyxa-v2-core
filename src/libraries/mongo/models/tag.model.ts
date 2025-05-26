import { Index, modelOptions, pre, prop } from '@typegoose/typegoose';
import { ItemType, Status } from '../../../utilities/enum';
import { TagModel } from '.';
import { Query } from 'mongoose';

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
						status: Status.ACTIVE,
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

	// Add this code to handle status change from inactive to active
	if (this.isModified('status') && this.status === Status.ACTIVE) {
		// Check if status was previously inactive
		const original = await TagModel.findById(this._id);
		if (original && original.status !== Status.ACTIVE) {
			try {
				// Find the maximum sortingOrder for active tags with the same itemType
				const maxSortingOrder = await TagModel.aggregate<{ maxSortingOrder: number }>([
					{
						$match: {
							itemType: this.itemType,
							status: Status.ACTIVE,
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

				// Set the sortingOrder to max + 1 (or 0 if no items found)
				this.sortingOrder = (maxSortingOrder[0]?.maxSortingOrder ?? -1) + 1;
			} catch (error) {
				return next(error as Error);
			}
		}
	}

	next();
})
@pre<Tag>('findOneAndUpdate', async function (this: Query<any, Tag>, next) {
	const update = this.getUpdate() as any;

	if (update?.status === Status.ACTIVE) {
		// Get current document (before update)
		const tag = await this.model.findOne(this.getQuery());

		if (tag && tag.status !== Status.ACTIVE) {
			// Find the maximum sortingOrder for active tags with the same itemType
			const maxSortingOrder = await TagModel.aggregate<{ maxSortingOrder: number }>([
				{
					$match: {
						itemType: tag.itemType,
						status: Status.ACTIVE,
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

			// Set the sortingOrder to max + 1 (or 0 if no items found)
			update.sortingOrder = (maxSortingOrder[0]?.maxSortingOrder ?? -1) + 1;

			// Inject the new sortingOrder into the update
			this.setUpdate(update);
		}
	}

	next();
})
export class Tag {
	@prop({ required: true, type: String, trim: true, maxlength: 30 })
	public name!: string;

	@prop({ required: true, type: String })
	public image!: string;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Boolean, default: true })
	public isVisible?: boolean;

	@prop({ type: Number })
	public sortingOrder?: number;
}
