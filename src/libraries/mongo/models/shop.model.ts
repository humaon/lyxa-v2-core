import {
	prop,
	modelOptions,
	Ref,
	mongoose,
	Severity,
	ReturnModelType,
	getModelForClass,
} from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Parent } from './parent.model';
import { ItemType, ShopOnlineStatus, Status } from '../../../utilities/enum';
import { Brand } from './brand.model';
import { Address } from './shared/address.model';
import { ShopDocument } from './embedded/shop-document.model';
import { WorkHourSetting } from './shared/work-hour.model';
import { Tag } from './tag.model';
import { Zone } from './zone.model.';

@modelOptions({ schemaOptions: { collection: 'shops' }, options: { allowMixed: Severity.ALLOW } })
export class Shop extends TimeStamps {
	@prop({ required: true, unique: true, type: String })
	public slug!: string;

	@prop({ required: true, ref: () => Parent })
	public parent: Ref<Parent>;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, ref: () => Brand })
	public brand: Ref<Brand>;

	@prop({ required: true, type: String })
	public ownerName!: string;

	@prop({ required: true, type: String })
	public email!: string;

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

	@prop({ required: true, type: String })
	public logo!: string;

	@prop({ required: true, type: String })
	public banner!: string;

	@prop({ required: true, type: ShopDocument })
	public document!: ShopDocument;

	@prop({ required: true, type: Boolean })
	public isBeirutAuthentic!: boolean;

	@prop({ required: true, type: Boolean })
	public isVisibleToUser!: boolean;

	@prop({ required: true, type: String, enum: Status, default: Status.ACTIVE })
	public status!: Status;

	@prop({ type: String, enum: ShopOnlineStatus, default: ShopOnlineStatus.OFFLINE })
	public onlineStatus?: ShopOnlineStatus;

	// Setting
	@prop({ type: Boolean, default: false })
	public allowSpecialInstructions?: boolean;

	@prop({ type: Boolean, default: false })
	public isRiderNoteVisible?: boolean;

	@prop({ type: String })
	public riderNote?: string;

	@prop({ type: Number, default: 1, min: 1, max: 4 })
	public priceRange?: number;

	@prop({ type: () => [String], default: [] })
	public dietaries?: string[];

	@prop({ ref: () => Tag, default: [] })
	public tags?: Ref<Tag>[];

	@prop({ type: Boolean, default: false })
	public isSelfDelivery?: boolean;

	@prop({ type: Number })
	public deliveryFee?: number;

	@prop({ type: Number, default: 0 })
	public minimumOrderAmount?: number;

	@prop({ type: Number, default: Infinity })
	public orderCapacity?: number;

	@prop({ type: Number, default: 10 })
	public defaultPreparationTime?: number;

	@prop({ type: Number, default: null })
	exchangeRate?: number;

	@prop({ type: WorkHourSetting })
	public workHourSetting?: WorkHourSetting;

	@prop({ required: false, type: () => Boolean })
	public isFavouriteCategoryVisible?: boolean;

	@prop({ required: false, type: () => String })
	public favouriteCategoryTitle?: string;

	@prop({ required: false, type: () => Boolean })
	public isBestSellerCategoryVisible?: boolean;

	@prop({ required: false, type: () => String })
	public bestSellerCategoryTitle?: string;

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;
}

export const ShopModel: ReturnModelType<typeof Shop> = getModelForClass(Shop);
