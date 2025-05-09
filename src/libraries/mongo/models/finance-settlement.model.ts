import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Order } from './order.model';
import { number } from 'zod';
import { Shop } from './shop.model';
import { Rider } from './rider.model';
import { SettlementType } from '../../../utilities/enum';
import { User } from './user.model';
import { Admin } from './admin.model';

@modelOptions({ schemaOptions: { collection: 'financeSettlements' } })
export class FinanceSettlement extends TimeStamps {
	@prop({ ref: () => Order, index: true })
	public order?: Ref<Order>;

	@prop({ ref: () => Shop, index: true })
	public shop?: Ref<Shop>;

	@prop({ ref: () => Rider, index: true })
	public rider?: Ref<Rider>;

	@prop({ ref: () => User, index: true })
	public user?: Ref<User>;

	@prop({ type: String, enum: SettlementType })
	public settlementType: SettlementType;

	@prop({ type: number, default: 0 })
	public amount: number;

	@prop({ type: number, default: 0 })
	public secondaryAmount: number;

	@prop({ ref: () => Admin })
	public settleBy: Ref<Admin>;
}
