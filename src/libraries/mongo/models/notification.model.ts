import { index, modelOptions, mongoose, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ClickType, NotificationAccountType } from '../../../utilities/enum';
import { Admin } from './admin.model';
import { BOBFinance } from './bob-finance.model';
import { ListContainer } from './list-container.model';
import { Order } from './order.model';
import { Parent } from './parent.model';
import { Payout } from './payout.model';
import { Product } from './product.model';
import { RequestArea } from './request-area.model';
import { Rider } from './rider.model';
import { Shop } from './shop.model';
import { User } from './user.model';
import { Zone } from './zone.model';

@modelOptions({ schemaOptions: { collection: 'notifications' } })
@index(
	{ isGlobal: 1, users: 1, createdAt: -1 },
	{ partialFilterExpression: { accountType: NotificationAccountType.USER, deletedAt: null } }
)
@index(
	{ isGlobal: 1, shops: 1, createdAt: -1 },
	{ partialFilterExpression: { accountType: NotificationAccountType.SHOP, deletedAt: null } }
)
@index(
	{ isGlobal: 1, riders: 1, createdAt: -1 },
	{ partialFilterExpression: { accountType: NotificationAccountType.RIDER, deletedAt: null } }
)
@index(
	{ isGlobal: 1, admins: 1, createdAt: -1 },
	{ partialFilterExpression: { accountType: NotificationAccountType.ADMIN, deletedAt: null } }
)
@index(
	{ isGlobal: 1, parents: 1, createdAt: -1 },
	{ partialFilterExpression: { accountType: NotificationAccountType.PARENT, deletedAt: null } }
)
export class Notification extends TimeStamps {
	@prop({ required: true, type: String, maxlength: 50 })
	public title!: string;

	@prop({ required: true, type: String, maxlength: 250 })
	public body!: string;

	@prop({ type: String })
	public image?: string;

	@prop({ type: String })
	public sound?: string;

	@prop({ ref: () => Zone, default: [] })
	public zones?: Ref<Zone>[];

	@prop({ required: true, type: String, enum: NotificationAccountType })
	public accountType!: NotificationAccountType;

	@prop({ required: true, type: Boolean })
	public isGlobal!: boolean;

	@prop({ ref: () => User, default: [] })
	public users?: Ref<User>[];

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
	public clickableBobFinance?: Ref<BOBFinance>;

	@prop({ ref: () => RequestArea })
	public clickableRequestArea?: Ref<RequestArea>;

	@prop({ type: Boolean, default: false })
	public isSendByAdmin?: boolean;

	@prop({ ref: () => Admin })
	public createdBy?: Ref<Admin>;

	@prop({ type: () => [mongoose.Types.ObjectId], default: [] })
	public seenBy?: mongoose.Types.ObjectId[];
}
