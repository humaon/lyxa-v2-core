import { index, modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Order } from './order.model';
import { Shop } from './shop.model';
import { Rider } from './rider.model';
import { AccountType, ItemType, SettlementType } from '../../../utilities/enum';
import { User } from './user.model';
import { Admin } from './admin.model';
import { Parent } from './parent.model';

@modelOptions({ schemaOptions: { collection: 'financeSettlements' } })
@index({ settlementType: 1, createdAt: 1 })
@index({ accountType: 1, settlementType: 1, createdAt: 1 })
@index({ accountType: 1, rider: 1, settlementType: 1, createdAt: 1 })
@index({ accountType: 1, shop: 1, settlementType: 1, createdAt: 1 })
@index({ settlementType: 1, parent: 1, shop: 1, createdAt: 1 })
@index({ settlementType: 1, itemType: 1, createdAt: 1 })
export class FinanceSettlement extends TimeStamps {
	@prop({ required: true, type: String, enum: AccountType })
	public accountType!: AccountType;

	@prop({ ref: () => Order, index: true })
	public order?: Ref<Order>;

	@prop({ ref: () => Parent, index: true })
	public parent?: Ref<Parent>;

	@prop({ ref: () => Shop, index: true })
	public shop?: Ref<Shop>;

	@prop({ type: String, enum: ItemType, index: true })
	public itemType?: ItemType;

	@prop({ ref: () => Rider, index: true })
	public rider?: Ref<Rider>;

	@prop({ ref: () => User, index: true })
	public user?: Ref<User>;

	@prop({ required: true, type: String, enum: SettlementType })
	public settlementType!: SettlementType;

	@prop({ type: Number, default: 0 })
	public amount?: number;

	@prop({ type: Number, default: 0 })
	public secondaryAmount?: number;

	@prop({ type: Number, default: 0 })
	public amountFromItems?: number;

	@prop({ type: Number, default: 0 })
	public secondaryAmountFromItems?: number;

	@prop({ type: Number, default: 0 })
	public amountFromDelivery?: number;

	@prop({ type: Number, default: 0 })
	public secondaryAmountFromDelivery?: number;

	@prop({ type: String })
	public paymentIntentId?: string;

	@prop({ ref: () => Admin })
	public settleBy?: Ref<Admin>;

	@prop({ type: String, maxlength: 250 })
	public adminNote?: string;
}
