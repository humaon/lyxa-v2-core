import { prop } from '@typegoose/typegoose';
import { LogUser, ReplacementReason, ReplacementType } from '../../../../utilities/enum';

export class ReplacementOrder {
	@prop({
		type: [String],
		enum: LogUser,
		default: [],
	})
	logUsers!: LogUser[];

	@prop({ required: true, type: String, enum: ReplacementReason })
	reason: ReplacementReason;

	@prop({ required: true, type: String, enum: ReplacementType })
	type?: ReplacementType;

	@prop({ type: Number, required: true, default: 0 })
	deliveryFee!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryDeliveryFee!: number;

	@prop({ type: Number, required: true, default: 0 })
	replacementByShopForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryReplacementByShopForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	replacementByCompanyForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryReplacementByCompanyForItems!: number;

	@prop({ type: Number, required: true, default: 0 })
	replacementByCompanyForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryReplacementCompanyForDelivery!: number;

	@prop({ type: Number, required: true, default: 0 })
	totalAmount!: number;

	@prop({ type: Number, required: true, default: 0 })
	secondaryTotalAmount!: number;
}
