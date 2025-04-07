import { modelOptions, prop, Ref, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { HolidayWorkStatus, ItemType, ShopOnlineStatus, Status, WeekDay, WorkStatus } from '../../../utilities/enum';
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
		let finalOutput = false;	
		const globalAppSetting = await SettingModel.findOne().exec();
		if (globalAppSetting) {
			const currentDate = new Date(); // format: "2025-04-07T09:32:15.123Z"
			const dayIndex: number = currentDate.getUTCDay();
			const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
			const currentDay: string = daysOfWeek[dayIndex];
			// const currentDay =  WeekDay[dayIndex];
			const currentTimeInHHMM = currentDate.getHours() * 100 + currentDate.getMinutes();

			const globalHolidayTimings = globalAppSetting.workHourSetting?.holidayHours;
			const globalNormalWorkingTimings = globalAppSetting.workHourSetting?.normalHours;

			const shopHolidayTimings = this.workHourSetting?.holidayHours;
			const shopNormalWorkingTimings = this.workHourSetting?.normalHours;

			let proceedToGlobalNormalWorkingHours = false;

			let proceedToShopHolidayWorkingHours = false;
			let proceedToShopNormalWorkingHours = false;

			globalHolidayTimings?.find(timing => {
				if (timing.date === currentDate) {
					if (timing.status === HolidayWorkStatus.CLOSED) {
						if (timing?.closingHour?.start != null && timing?.closingHour.end != null) {
							if (currentTimeInHHMM >= Number(timing.closingHour.start) && currentTimeInHHMM <= Number(timing.closingHour.end)) {
								finalOutput = false;
							} else {
								proceedToGlobalNormalWorkingHours = true;
							}
						}
					} else if (timing.status === HolidayWorkStatus.FULL_DAY) {
						finalOutput = false;
					}
				}
			});
			if (proceedToGlobalNormalWorkingHours) {
				globalNormalWorkingTimings?.find(timing => {
					if (timing.day === WeekDay["Monday"]) { // Todo
						if (timing.status === WorkStatus.CLOSED) {
							finalOutput = false;
						} else if (timing.status === WorkStatus.OPEN) {
							timing?.openingHours?.find(openingHour => {
								if (openingHour?.start != null && openingHour.end != null) {
									if (currentTimeInHHMM >= Number(openingHour?.start) && currentTimeInHHMM <= Number(openingHour?.end)) {
										proceedToShopHolidayWorkingHours = true;
									} else {
										finalOutput = false;
									}
								}
							});
						} else if (timing.status === WorkStatus.FULL_DAY) {
							// do nothing
						}
					}
				});
			}

			if (proceedToShopHolidayWorkingHours) {
				shopHolidayTimings?.find(timing => {
					if (timing.date === currentDate) {
						if (timing.status === HolidayWorkStatus.CLOSED) {
							if (timing?.closingHour?.start != null && timing?.closingHour.end != null) {
								if (currentTimeInHHMM >= Number(timing.closingHour.start) && currentTimeInHHMM <= Number(timing.closingHour.end)) {
									finalOutput = false;
								} else {
									proceedToShopNormalWorkingHours = true;
								}
							}
						} else if (timing.status === HolidayWorkStatus.FULL_DAY) {
							finalOutput = false;
						}
					}
				})
			}

			if (proceedToShopNormalWorkingHours) {
				shopNormalWorkingTimings?.find(timing => {
					if (timing.day === WeekDay["Monday"]) { // Todo
						if (timing.status === WorkStatus.CLOSED) {
							finalOutput = false;
						} else if (timing.status === WorkStatus.OPEN) {
							timing?.openingHours?.find(openingHour => {
								if (openingHour?.start != null && openingHour.end != null) {
									if (currentTimeInHHMM >= Number(openingHour?.start) && currentTimeInHHMM <= Number(openingHour?.end)) {
										proceedToShopHolidayWorkingHours = true;
									} else {
										finalOutput = false;
									}
								}
							});
						} else if (timing.status === WorkStatus.FULL_DAY) {
						}
					}
				});
			}
		}

		return finalOutput;
	}
}