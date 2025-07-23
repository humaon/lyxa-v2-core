import { Index, modelOptions, prop, Ref, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ServiceCart } from './service-cart.model';
import { User } from './user.model';
import { Vendor } from './vendor.model';
import { ServiceParent } from './service-parent.model';
import { ServicePackage } from './service-package.model';
import { ServiceCategory } from './service-category.model';

/**
 * ServiceLineItem model - Represents individual items in a cart
 */

@modelOptions({
	schemaOptions: {
		collection: 'serviceLineItems',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	},
	options: {
		allowMixed: Severity.ALLOW,
	},
})
@Index({ cart: 1 })
@Index({ cart: 1, user: 1 })
@Index({ package: 1 })
@Index({ vendor: 1 })
export class ServiceLineItem extends TimeStamps {
	@prop({ require: true, ref: () => ServiceCart })
	public cart!: Ref<ServiceCart>;

	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ required: true, ref: () => Vendor })
	public vendor!: Ref<Vendor>;

	@prop({ required: true, ref: () => ServiceParent })
	public parent!: Ref<ServiceParent>;

	@prop({ required: true, ref: () => ServiceCategory })
	public category!: Ref<ServiceCategory>;

	@prop({ require: true, ref: () => ServicePackage })
	public package!: Ref<ServicePackage>;

	@prop({ min: 1, default: 1 })
	public quantity?: number;
}
