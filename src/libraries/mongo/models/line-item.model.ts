import {
	prop,
	getModelForClass,
	Ref,
	index,
	modelOptions,
	Severity,
	ReturnModelType,
} from '@typegoose/typegoose';
import { CoreUser } from './core-user.model';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Cart } from './cart.model';
import { Product } from './product.model';
import { Portion } from './embedded/portion.model';
import { AddOn } from './embedded/addon.model';
import { Order } from './order.model';

/**
 * LineItem model - Represents individual items in a cart
 */
@modelOptions({
	schemaOptions: {
		collection: 'lineItems',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	},
	options: {
		allowMixed: Severity.ALLOW,
	},
})
@index({ cart: 1 })
@index({ cart: 1, user: 1 })
@index({ product: 1 })
export class LineItem extends TimeStamps {
	@prop({ required: true, ref: () => Cart })
	public cart!: Ref<Cart>;

	@prop({ ref: () => Order })
	public order?: Ref<Order>;

	@prop({ required: false, ref: () => CoreUser })
	public user?: Ref<CoreUser>;

	@prop({ required: true, ref: () => Product })
	public product!: Ref<Product>;

	@prop({ required: true, min: 1, default: 1 })
	public quantity!: number;

	@prop()
	public unitPrice!: number;

	@prop({ type: () => Portion })
	public portion?: Portion;

	@prop({ type: () => [AddOn], default: [] })
	public addOns?: AddOn[];

	@prop({ type: () => [String], default: [] })
	public removedIngredients?: string[];

	@prop()
	public specialInstructions?: string;
}