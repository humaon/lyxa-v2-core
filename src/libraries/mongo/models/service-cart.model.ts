import { Index, modelOptions, prop, Ref, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { User } from './user.model';
import { Vendor } from './vendor.model';
import { ServiceCartStatus } from '../../../utilities/enum';
import { ServiceLineItem } from './service-line-item.model';
import { UserAddress } from './shared/address.model';

@modelOptions({
	schemaOptions: {
		collection: 'serviceCarts',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	},
	options: {
		allowMixed: Severity.ALLOW,
	},
})
@Index({ user: 1 })
@Index({ vendor: 1 })
@Index({ status: 1 })
@Index(
	{ user: 1, vendor: 1 },
	{
		unique: true,
		partialFilterExpression: {
			status: { $in: [ServiceCartStatus.ACTIVE, ServiceCartStatus.LOCKED] },
			deletedAt: null,
		},
	}
)
export class ServiceCart extends TimeStamps {
	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ required: true, ref: () => Vendor })
	public vendor!: Ref<Vendor>;

	@prop({ required: false, type: UserAddress })
	public deliveryAddress?: UserAddress;

	@prop({
		enum: ServiceCartStatus,
		type: String,
		default: ServiceCartStatus.ACTIVE,
		required: true,
	})
	public status!: ServiceCartStatus;

	@prop({
		ref: () => ServiceLineItem,
		foreignField: 'cart',
		localField: '_id',
	})
	public serviceLineItems: Ref<ServiceLineItem>[];
}
