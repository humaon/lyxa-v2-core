import { index, modelOptions, prop, Ref, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ChargeType, ItemType, Status } from '../../../utilities/enum';
import { Admin } from './admin.model';
import { Charge } from './embedded/charge.model';
import { ParentDocument } from './embedded/parent-document.model';
import { Address } from './shared/address.model';
import { Duration } from './shared/duration.model';
import { Shop } from './shop.model';

@modelOptions({
	schemaOptions: { collection: 'parents', toJSON: { virtuals: true }, toObject: { virtuals: true } },
	options: {
		allowMixed: Severity.ALLOW,
	},
})
export class Parent extends TimeStamps {
	@prop({ required: true, type: String, maxlength: 50 })
	public name!: string;

	@prop({ required: true, type: String })
	public email!: string;

	@prop({ required: true, type: String })
	public phoneNumber!: string;

	@prop({ required: true, type: Address })
	public address!: Address;

	@prop({ required: true, type: String, enum: ChargeType, default: ChargeType.CUSTOM })
	public chargeType!: ChargeType;

	@prop({ required: true, type: Charge })
	public charge!: Charge;

	@prop({ required: true, type: Duration })
	public commissionDuration!: Duration;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ required: true, type: Boolean, default: true })
	public isServiceFeeCharged!: boolean;

	@prop({ ref: () => Admin })
	public businessDevExecutive?: Ref<Admin>;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: String })
	public profilePhoto?: string;

	@prop({ type: ParentDocument })
	public document?: ParentDocument;

	@prop({
		ref: () => Shop,
		foreignField: 'parent',
		localField: '_id',
		count: true,
		match: { deletedAt: null },
	})
	public shopCount?: number;

	@prop({ type: Boolean, default: false })
	public chargeServiceFee?: boolean;

	@prop({ type: Boolean, default: false })
	public allowTakingOrders?: boolean;

	@prop({ type: Boolean, default: false })
	public showCustomerNumber?: boolean;
}
