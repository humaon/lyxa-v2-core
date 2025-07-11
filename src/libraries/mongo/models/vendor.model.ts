import { modelOptions, prop, Ref, Severity, Index, pre } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Status } from '../../../utilities/enum';
import { ShopDocument } from './embedded/shop-document.model';
import { Parent } from './parent.model';
import { Address } from './shared/address.model';
import { WorkHourSetting } from './shared/work-hour.model';
import { Tag } from './tag.model';
import { Zone } from './zone.model';
import { ServiceParent, VendorModel } from '.';
import slugify from 'slugify';

@modelOptions({
	schemaOptions: { collection: 'vendors' },
	options: { allowMixed: Severity.ALLOW },
})
@Index({ name: 1, itemType: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } })
@Index({ parent: 1, status: 1, isVisibleToUser: 1, deletedAt: 1 })
@pre<Vendor>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder for shops with the same itemType that aren't deleted
			const maxSortingOrder = await VendorModel.aggregate<{ maxSortingOrder: number }>([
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
	try {
		if (this.isNew) {
			const baseSlug = slugify(this.name, { lower: true, strict: true });
			let slug = baseSlug;
			let count = 0;
			while (await VendorModel.exists({ slug })) {
				count++;
				slug = `${baseSlug}-${count}`;
			}
			this.slug = slug;
		}
		next();
	} catch (error) {
		next(error as Error);
	}
	next();
})
export class Vendor extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: String })
	public ownerName!: string;

	@prop({ required: true, type: String })
	public email!: string;

	@prop({ unique: true, type: String })
	public slug?: string;

	@prop({ required: true, ref: () => ServiceParent })
	public parent: Ref<ServiceParent>;

	@prop({ required: true, type: String, enum: Status, default: Status.ACTIVE })
	public status!: Status;

	@prop({ required: true, type: String })
	public phoneNumber!: string;

	@prop({ required: true, type: String })
	public userPhoneNumber!: string;

	@prop({ type: () => [String], default: [] })
	public additionalPhoneNumbers?: string[];

	@prop({ required: true, type: Address })
	public address!: Address;

	@prop({ required: true, ref: () => Zone, type: () => [String] })
	public zone!: Ref<Zone>[];
	
	@prop({ type: String })
	public logo?: string;

	@prop({ type: String })
	public banner?: string;

	@prop({ type: ShopDocument })
	public document?: ShopDocument;

	@prop({ type: WorkHourSetting })
	public workHourSetting?: WorkHourSetting;

	@prop({ ref: () => Tag, default: [] })
	public tags?: Ref<Tag>[];

	@prop({ required: true, type: Boolean })
	public isVisibleToUser!: boolean;

	@prop({ type: Number })
	public sortingOrder?: number;

	@prop({ required: false, type: () => Boolean })
	public isFavouriteCategoryVisible?: boolean;

	@prop({ required: false, type: () => String })
	public favouriteCategoryTitle?: string;

	@prop({ required: false, type: () => Boolean })
	public isBestSellerCategoryVisible?: boolean;

	@prop({ default: 0, type: () => Number})
	public avgRating?: number;

	@prop({default: 0,type: ()=> Number})
	public ordersCount?: number

	@prop({default: 0,type: ()=> Number})
	public customersCount?: number
}
