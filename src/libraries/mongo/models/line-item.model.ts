import { prop, Ref, index, modelOptions, Severity } from '@typegoose/typegoose';
import { CoreUser } from './core-user.model';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Cart } from './cart.model';
import { Product } from './product.model';
import { Price } from './embedded/price.model';
import { PriceType } from '../../../utilities/enum';
import mongoose from 'mongoose';
import { LineItemAttribute } from './embedded/line-item-attribute.model';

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

	@prop({ required: true, ref: () => CoreUser })
	public user!: Ref<CoreUser>;

	@prop({ required: true, ref: () => Product })
	public product!: Ref<Product>;

	@prop({ min: 1, default: 1 })
	public quantity?: number;

	@prop({ type: String, enum: PriceType, default: PriceType.PRICE })
	public priceType?: PriceType;

	@prop({ required: true, type: Price })
	public price: Price;

	@prop({ type: () => [LineItemAttribute], default: [] })
	public attributes?: LineItemAttribute[];

	@prop({ type: () => [String], default: [] })
	public removedIngredients?: string[];

	@prop()
	public specialInstructions?: string;
}
