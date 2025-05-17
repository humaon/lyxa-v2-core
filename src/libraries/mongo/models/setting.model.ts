import { modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { PaymentMethod } from '../../../utilities/enum';
import { BusinessDevelopmentSetting } from './embedded/business-development-setting.model';
import { DeliveryCharge } from './embedded/delivery-charge-setting.model';
import { CourierSetting } from './embedded/courier-setting.model';
import { CurrencySetting } from './embedded/currency-setting.model';
import { PayoutSetting } from './embedded/payout-setting.model';
import { RiderSetting } from './embedded/rider-setting.model';
import { ServiceFeeSetting } from './embedded/service-fee-setting.model';
import { WorkHourSetting } from './shared/work-hour.model';
import { RiderBatchesSettings } from './embedded/rider-batches.model';
import { CustomerSupport } from './embedded/customer-support-numbers.model';
import { CustomerSupportBatchesSettings } from './embedded/customer-support-batches.model';
import { PlusSettings } from './embedded/plus-settings.model';
import { ChargeSetting } from './embedded/charge-settings.model';

@modelOptions({ schemaOptions: { collection: 'settings' } })
export class Setting extends TimeStamps {
	@prop({ type: () => [DeliveryCharge] })
	public deliveryCharges: DeliveryCharge[];

	@prop({ type: ChargeSetting })
	public chargeSetting: ChargeSetting;

	@prop({ type: ServiceFeeSetting })
	public serviceFeeSetting?: ServiceFeeSetting;

	@prop({ type: PayoutSetting })
	public payoutSetting?: PayoutSetting;

	@prop({ type: WorkHourSetting })
	public workHourSetting?: WorkHourSetting;

	@prop({ type: CourierSetting })
	public courierSetting?: CourierSetting;

	@prop({ type: RiderSetting })
	public riderSetting?: RiderSetting;

	@prop({ type: BusinessDevelopmentSetting })
	public businessDevelopmentSetting?: BusinessDevelopmentSetting;

	@prop({ type: Number, default: Infinity })
	public payLimitForUser?: number;

	@prop({ type: Number, default: 0 })
	public vatPercentage?: number;

	@prop({ type: () => [Number], default: [] })
	public riderSearchRanges?: number[];

	@prop({ type: () => [RiderBatchesSettings], default: [] })
	public riderBatches?: RiderBatchesSettings[];

	@prop({ type: Number, default: Infinity })
	public nearByShopDistance?: number;

	@prop({ type: Number, default: Infinity })
	public nearByShopDistanceInHomeScreen?: number;

	@prop({ type: () => [String], default: [] })
	public units?: string[];

	@prop({ type: CurrencySetting })
	public currencySetting?: CurrencySetting;

	@prop({ type: () => [String], enum: PaymentMethod, default: [] })
	public paymentMethods?: PaymentMethod[];

	@prop({ type: Boolean, default: false })
	public isGroupOrderEnabled?: boolean;

	@prop({ type: CustomerSupport })
	public customerSupport?: CustomerSupport;

	@prop({ type: () => [CustomerSupportBatchesSettings], default: [] })
	public customerSupportBatches?: CustomerSupportBatchesSettings[];

	@prop({ type: () => [PlusSettings], default: [] })
	public plusSettings?: PlusSettings[];
}
