import { prop, Ref } from '@typegoose/typegoose';
import { Admin } from '../admin.model';
import { LogUser } from '../../../../utilities/enum';
import { LineItem } from '../line-item.model';

export class OrderRefund {
	@prop({
		type: [String],
		enum: LogUser,
		default: []
	})
	logUsers!: LogUser[];

	@prop({ ref: () => Admin })
	approvedBy: Ref<Admin>;

	@prop({ type: Boolean, default: true })
	isFullRefund?: boolean;

	@prop({ type: String })
	reason: string;

	@prop({ ref: () => LineItem, default: [] })
	selectedLineItems?: Ref<LineItem>[];

	@prop({ type: Number, required: true, default: 0 })
	refundedAmountByShopForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryRefundedAmountByShopForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	refundedAmountByShopForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryRefundedAmountByShopForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	refundedAmountByCompanyForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryRefundedAmountByCompanyForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	refundedAmountByCompanyForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryRefundedAmountByCompanyForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	totalRefund!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryTotalRefund!: number;
}
