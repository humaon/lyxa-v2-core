import { prop, Ref } from '@typegoose/typegoose';
import { LogUser, OrderCanceledBy } from '../../../../utilities/enum';
import { Admin } from '../admin.model';
import { LineItem } from '../line-item.model';


export class OrderCancel {
	@prop({
		type: [String],
		enum: LogUser,
		default: [],
	})
	logUsers?: LogUser[];

	@prop({ ref: () => Admin })
	admin?: Ref<Admin>;

	@prop({
		type: String,
		enum: OrderCanceledBy,
		required: true
	})
	canceledBy!: OrderCanceledBy;

	@prop({ type: String })
	cancelReason?: string;
}

class selectedLineItem {
	@prop({ required: true, ref: () => LineItem, default: [] })
	_id: Ref<LineItem>;

	@prop()
	quantity: number
}

export class EndorseLoss {
	@prop({ required: true, type: () => selectedLineItem })
	selectedLineItems: selectedLineItem[];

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
