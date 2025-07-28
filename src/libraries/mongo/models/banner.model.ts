import { modelOptions, pre, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { BannerClickType, BannerLinkType, BannerUserType, ItemType, Status, UserAppSectionItemType } from '../../../utilities/enum';
import { Shop } from './shop.model';
import { Product } from './product.model';
import { Zone } from './zone.model';
import { ListContainer } from './list-container.model';
import { BannerModel } from '.';

@modelOptions({ schemaOptions: { collection: 'banners' } })
@pre<Banner>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder that aren't deleted
			const maxSortingOrder = await BannerModel.aggregate<{ maxSortingOrder: number }>([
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
export class Banner extends TimeStamps {
	@prop({ required: true, type: String })
	public title!: string;

	@prop({ required: true, type: String })
	public image!: string;

	@prop({ required: true, type: String, enum: UserAppSectionItemType })
	public itemType!: UserAppSectionItemType;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: String, enum: BannerUserType, default: BannerUserType.ALL })
	public visibility?: BannerUserType;

	@prop({ type: Boolean, default: false })
	public isClickable?: boolean;

	@prop({ type: String, enum: BannerClickType })
	public clickType?: BannerClickType;

	@prop({ type: String, enum: BannerLinkType })
	public linkType?: BannerLinkType;

	@prop({ type: String, trim: true })
	public link?: string;

	@prop({ ref: () => Shop })
	public shop?: Ref<Shop>;

	@prop({ required: true, ref: () => Zone })
	public zones!: Ref<Zone>[];

	@prop({ ref: () => Product })
	public product?: Ref<Product>;

	@prop({ ref: () => ListContainer })
	public listContainer?: Ref<ListContainer>;

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;
}
