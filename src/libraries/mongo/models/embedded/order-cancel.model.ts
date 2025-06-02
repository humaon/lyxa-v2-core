import { prop, Ref } from '@typegoose/typegoose';
import { LogUser, OrderCancelBy } from '../../../../utilities/enum';
import { Admin } from '../admin.model';
import { LineItem } from '../line-item.model';

export class OrderCancel {

	@prop({
		type: [String],
		enum: LogUser,
		default: [],
	})
	logusers!: LogUser[];

	@prop({ type: Boolean, default: false })
	isEndorseLossApplicable: Boolean;

	@prop({ ref: () => LineItem, default: [] })
	selectedItemsForEndorsement?: Ref<LineItem>[];

	@prop({ type: Boolean, default: false })
	deliveryFeeIncludedInEndorsement?: Boolean;

	@prop({ type: String, enum: OrderCancelBy })
	canceledBy: string;

	@prop({ ref: () => Admin })
	admin?: Ref<Admin>;

	@prop({ type: String })
	cancelReason?: string;

	@prop({ type: Number, required: true, default: 0 })
	costAmountByShopForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryCostAmountByShopForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	costAmountByShopForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryCostAmountByShopForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	costAmountByCompanyForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryCostAmountByCompanyForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	costAmountByCompanyForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryCostAmountByCompanyForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	totalAmount!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryTotalAmount!: number;
}
