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

	@prop({ type: String, enum: OrderCancelBy })
	canceledBy: string;

	@prop({ ref: () => Admin })
	admin?: Ref<Admin>;

	@prop({ type: String })
	cancelReason?: string;
}

export class RegularOrderCancel extends OrderCancel {
	@prop({ type: Boolean, default: false })
	isEndorseLossApplicable: Boolean;

	@prop({ ref: () => LineItem, default: [] })
	selectedLineItems?: Ref<LineItem>[];

	@prop({ type: Boolean, default: false })
	deliveryFeeIncludedInEndorsement?: Boolean;

	@prop({ type: Number, required: true, default: 0 })
	endorseLossByShopForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryEndorseLossByShopForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	endorseLossByShopForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryEndorseLossByShopForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	endorseLossByCompanyForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryEndorseLossByCompanyForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	endorseLossByCompanyForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryEndorseLossByCompanyForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	totalAmount!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryTotalAmount!: number;
}
