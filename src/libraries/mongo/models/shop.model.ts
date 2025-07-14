import { modelOptions, prop, Ref, Severity, index, pre } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ItemType, ShopOnlineStatus, Status } from '../../../utilities/enum';
import { Brand } from './brand.model';
import { ShopDocument } from './embedded/shop-document.model';
import { Parent } from './parent.model';
import { Address } from './shared/address.model';
import { StartEndTime, WorkHourSetting } from './shared/work-hour.model';
import { Tag } from './tag.model';
import { Zone } from './zone.model';
import { DeliveryInfo } from './embedded/delivery-info.model';
import { ShopModel } from '.';
import slugify from 'slugify';

@modelOptions({
	schemaOptions: { collection: 'shops' },
	options: { allowMixed: Severity.ALLOW },
})
@index({ name: 1, itemType: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } })
@index({ parent: 1, status: 1, isVisibleToUser: 1 }, { partialFilterExpression: { deletedAt: null } })
@index({ status: 1, createdAt: -1 }, { partialFilterExpression: { deletedAt: null } })
@pre<Shop>('save', async function (next) {
	// Only set sortingOrder if it's a new document or sortingOrder is not set
	if (this.isNew || typeof this.sortingOrder === 'undefined') {
		try {
			// Find the maximum sortingOrder for shops with the same itemType that aren't deleted
			const maxSortingOrder = await ShopModel.aggregate<{ maxSortingOrder: number }>([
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
	try {
		if (this.isNew) {
			const baseSlug = slugify(this.name, { lower: true, strict: true });
			let slug = baseSlug;
			let count = 0;
			while (await ShopModel.exists({ slug })) {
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
export class Shop extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: String })
	public ownerName!: string;

	@prop({ required: true, type: String })
	public email!: string;

	@prop({ unique: true, type: String })
	public slug?: string;

	@prop({ required: true, ref: () => Parent })
	public parent: Ref<Parent>;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ required: true, type: String, enum: Status, default: Status.ACTIVE })
	public status!: Status;

	@prop({ required: true, ref: () => Brand })
	public brand: Ref<Brand>;

	@prop({ type: Number, default: 1, min: 1, max: 4 })
	public priceRange?: number;

	@prop({ required: true, type: String })
	public phoneNumber!: string;

	@prop({ required: true, type: String })
	public userPhoneNumber!: string;

	@prop({ type: () => [String], default: [] })
	public additionalPhoneNumbers?: string[];

	@prop({ required: true, type: Address })
	public address!: Address;

	@prop({ required: true, ref: () => Zone })
	public zone!: Ref<Zone>;

	@prop({ type: String })
	public logo?: string;

	@prop({ type: String })
	public banner?: string;

	@prop({ type: ShopDocument })
	public document?: ShopDocument;

	@prop({
		type: String,
		enum: ShopOnlineStatus,
		default: ShopOnlineStatus.OFFLINE,
	})
	public onlineStatus?: ShopOnlineStatus;

	@prop({ type: WorkHourSetting })
	public workHourSetting?: WorkHourSetting;

	@prop({ type: () => [String], default: [] })
	public dietaries?: string[];

	@prop({ ref: () => Tag, default: [] })
	public tags?: Ref<Tag>[];

	@prop({ required: true, type: Boolean })
	public isBeirutAuthentic!: boolean;

	@prop({ required: true, type: Boolean })
	public isVisibleToUser!: boolean;

	@prop({ type: Boolean, default: false })
	public isShopDelivery?: boolean;

	@prop({ type: Number })
	public deliveryFee?: number;

	@prop({ type: Number, default: 0 })
	public minimumOrderAmount?: number;

	@prop({ type: Number, default: Infinity })
	public orderCapacity?: number;

	@prop({ type: () => [StartEndTime], default: [] })
	public shopActiveTimingsOfCurrentDate?: StartEndTime[];

	@prop({ type: DeliveryInfo })
	public deliveryInfo?: DeliveryInfo;

	@prop({ type: Number })
	public sortingOrder?: number;

	// Setting
	@prop({ type: Boolean, default: false })
	public allowSpecialInstructions?: boolean;

	@prop({ type: Boolean, default: false })
	public isRiderNoteVisible?: boolean;

	@prop({ type: String })
	public riderNote?: string;

	@prop({ type: Number, default: 10 })
	public defaultPreparationTime?: number;

	@prop({ type: Number, default: null })
	exchangeRate?: number;

	@prop({ required: false, type: () => Boolean })
	public isFavouriteCategoryVisible?: boolean;

	@prop({ required: false, type: () => String })
	public favouriteCategoryTitle?: string;

	@prop({ required: false, type: () => Boolean })
	public isBestSellerCategoryVisible?: boolean;

	@prop({ required: false, type: () => String })
	public bestSellerCategoryTitle?: string;

	@prop({ required: true, type: () => Boolean })
	public orderCapacityEnabled!: boolean;

	@prop({ default: 0, type: () => Number })
	public avgRating?: number;

	@prop({ default: 0, type: () => Number })
	public ordersCount?: number;

	@prop({ default: 0, type: () => Number })
	public customersCount?: number;
}
