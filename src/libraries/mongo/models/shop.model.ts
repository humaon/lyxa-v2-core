import { modelOptions, prop, Ref, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { HolidayWorkStatus, ItemType, ShopOnlineStatus, Status } from '../../../utilities/enum';
import { Brand } from './brand.model';
import { ShopDocument } from './embedded/shop-document.model';
import { Parent } from './parent.model';
import { Address } from './shared/address.model';
import { WorkHourSetting } from './shared/work-hour.model';
import { Tag } from './tag.model';
import { Zone } from './zone.model';
import { SettingModel } from './setting.model';


@modelOptions({
	schemaOptions: { collection: 'shops', toJSON: { virtuals: true }, toObject: { virtuals: true } },
	options: { allowMixed: Severity.ALLOW },
})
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

	@prop({
		type: String,
		enum: ShopOnlineStatus,
		default: ShopOnlineStatus.OFFLINE,
	})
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

    public async isShopActive(): Promise<boolean> {
		const globalAppSetting = await SettingModel.findOne().exec();
		if(globalAppSetting) {
			const currentDate = new Date();
			const holdayTimings = globalAppSetting.workHourSetting?.holidayHours;
			const normalTimings = globalAppSetting.workHourSetting?.normalHours;

			const isDateExistsInHolday = holdayTimings?.find(timing => {				
				if(timing.date === currentDate) {
					if(timing.status === HolidayWorkStatus.CLOSED) {
						// if closed process:
							//  check if working hour is in current timing
								// if found return true
								// else return false
							//  if nothing found let it pass
					} else if(timing.status === HolidayWorkStatus.FULL_DAY) {
						// if full day shop open
					}
				}
			});
			if(!isDateExistsInHolday) {

			}
		}
        return false;
    }
}