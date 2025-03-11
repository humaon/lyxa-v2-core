import { getModelForClass, modelOptions, mongoose, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import {
	BobAccountType,
	BobModel,
	BobSettlementStatus,
	BobSettlementType,
	BobType,
	PaidCurrency,
} from '../../../utilities/enum';
import { Admin } from './admin.model';
import { Rider } from './rider.model';
import { Payout } from './payout.model';
import { Shop } from './shop.model';

@modelOptions({ schemaOptions: { collection: 'bobFinances' } })
export class BOBFinance extends TimeStamps {
	@prop({ required: true, type: String })
	public referenceId!: string;

	@prop({ required: true, type: String, enum: BobAccountType })
	public accountType!: BobAccountType;

	@prop({ required: true, type: String, enum: BobSettlementType })
	public settlementType!: BobSettlementType;

	@prop({ type: Number, default: 0 })
	public amount?: number;

	@prop({ type: Number, default: 0 })
	public secondaryAmount?: number;

	@prop({ type: String, enum: BobSettlementStatus, default: BobSettlementStatus.NOT_PAID })
	public status?: BobSettlementStatus;

	@prop({ ref: () => Admin })
	public admin?: Ref<Admin>;

	@prop({ ref: () => Shop })
	public shop?: Ref<Shop>;

	@prop({ ref: () => Rider })
	public rider?: Ref<Rider>;

	@prop({ ref: () => Payout })
	public payout?: Ref<Payout>;

	@prop({ type: String, enum: BobModel, default: BobModel.C2B })
	public bobModel?: BobModel;

	@prop({ type: String, enum: BobType, default: BobType.INWARD })
	public bobType?: BobType;

	@prop({ type: String })
	public referenceNumber?: string;

	@prop({ type: String })
	public crmNumber?: string;

	@prop({ type: String })
	public bobLocation?: string;

	@prop({ type: Number })
	public riderTips?: number;

	@prop({ type: Number })
	public secondaryRiderTips?: number;

	@prop({ type: String, enum: PaidCurrency, default: PaidCurrency.BASE })
	public paidCurrency?: PaidCurrency;

	@prop({ type: Boolean, default: false })
	public isRiderSeen?: boolean;
}

export const BOBFinanceModel: ReturnModelType<typeof BOBFinance> = getModelForClass(BOBFinance);
