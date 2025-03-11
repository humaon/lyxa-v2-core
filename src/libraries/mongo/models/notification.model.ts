import {
	getModelForClass,
	index,
	modelOptions,
	mongoose,
	prop,
	Ref,
	ReturnModelType,
} from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ClickType, NotificationAccountType } from '../../../utilities/enum';
import { CoreUser } from './core-user.model';
import { Parent } from './parent.model';
import { Shop } from './shop.model';
import { Admin } from './admin.model';
import { Product } from './product.model';
import { Rider } from './rider.model';
import { Order } from './order.model';
import { ListContainer } from './list-container.model';
import { Payout } from './payout.model';
import { BOBFinance } from './bob-finance.model';
import { RequestArea } from './request-area.model';

@modelOptions({ schemaOptions: { collection: 'notifications' } })
@index({ users: 1, accountType: 1, createdAt: 1 })
@index({ shops: 1, accountType: 1, createdAt: 1 })
@index({ riders: 1, accountType: 1, createdAt: 1 })
@index({ admins: 1, accountType: 1, createdAt: 1 })
@index({ parents: 1, accountType: 1, createdAt: 1 })
@index({ accountType: 1, type: 1, createdAt: 1 })
export class Notification extends TimeStamps {
	@prop({ required: true, type: String })
	public title!: string;

	@prop({ required: true, type: String })
	public body!: string;

	@prop({ type: String })
	public image?: string;

	@prop({ type: String })
	public sound?: string;

	@prop({ required: true, type: String, enum: NotificationAccountType })
	public accountType!: NotificationAccountType;

	@prop({ type: Boolean, default: false })
	public isGlobal?: boolean;

	@prop({ ref: () => CoreUser, default: [] })
	public users?: Ref<CoreUser>[];

	@prop({ ref: () => Parent, default: [] })
	public parents?: Ref<Parent>[];

	@prop({ ref: () => Shop, default: [] })
	public shops?: Ref<Shop>[];

	@prop({ ref: () => Rider, default: [] })
	public riders?: Ref<Rider>[];

	@prop({ ref: () => Admin, default: [] })
	public admins?: Ref<Admin>[];

	@prop({ type: Boolean, default: false })
	public isClickable?: boolean;

	@prop({ type: String, enum: ClickType })
	public clickType?: ClickType;

	@prop({ type: String, trim: true })
	public clickableUrl?: string;

	@prop({ ref: () => Order })
	public clickableOrder?: Ref<Order>;

	@prop({ ref: () => Shop })
	public clickableShop?: Ref<Shop>;

	@prop({ ref: () => Product })
	public clickableProduct?: Ref<Product>;

	@prop({ ref: () => ListContainer })
	public clickableListContainer?: Ref<ListContainer>;

	@prop({ ref: () => Payout })
	public clickablePayout?: Ref<Payout>;

	@prop({ ref: () => BOBFinance })
	public clickableBOBFinance?: Ref<BOBFinance>;

	@prop({ ref: () => RequestArea })
	public clickableRequestArea?: Ref<RequestArea>;

	@prop({ type: Boolean, default: false })
	public isSendByAdmin?: boolean;

	@prop({ type: () => [mongoose.Types.ObjectId], default: [] })
	public seenBy?: mongoose.Types.ObjectId[];
}

export const NotificationModel: ReturnModelType<typeof Notification> = getModelForClass(Notification);
