import { modelOptions, prop, getModelForClass, ReturnModelType, index, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Address } from './shared/address.model';
import { ChargeType, ItemType, Status } from '../../../utilities/enum';
import { Charge } from './embedded/charge.model';
import { Admin } from './admin.model';
import { ParentDocument } from './embedded/parent-document.model';

@index(
	{ companyName: 1, itemType: 1 },
	{ unique: true, partialFilterExpression: { deletedAt: null }, name: 'companyName_itemType_unique' }
)
@modelOptions({ schemaOptions: { collection: 'parents' } })
export class Parent extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: String })
	public phoneNumber!: string;

	@prop({ required: true, type: Address })
	public address!: Address;

	@prop({ required: true, type: String, enum: ChargeType })
	public chargeType!: ChargeType;

	@prop({ type: Charge })
	public charge?: Charge;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ required: true, type: Boolean, default: true })
	public isServiceFeeCharged!: boolean;

	@prop({ ref: () => Admin })
	public businessDevExecutive?: Ref<Admin>;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ required: true, type: String })
	public profilePhoto!: string;

	@prop({ required: true, type: ParentDocument })
	public document!: ParentDocument;
}

export const ParentModel: ReturnModelType<typeof Parent> = getModelForClass(Parent);
