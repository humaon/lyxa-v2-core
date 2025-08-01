import { prop, Ref, index, modelOptions, Severity, mongoose } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Cart } from './cart.model';
import { Product } from './product.model';
import { PriceBreakdown } from './embedded/price-breakdown.model';
import { ItemType, PriceOption } from '../../../utilities/enum';
import { LineItemAttribute } from './embedded/line-item-attribute.model';
import { User } from './user.model';
import { Shop } from './shop.model';
import { Parent } from './parent.model';
import { Category } from './category.model';
import { Marketing } from './marketing.model';
import { ProductSnap } from './embedded/product-snap.model';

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
@index({ shop: 1, deletedAt: 1 })
@index({ shop: 1, createdAt: 1 })
export class LineItem extends TimeStamps {
	@prop({ required: true, ref: () => Cart })
	public cart!: Ref<Cart>;

	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, ref: () => Parent })
	public parent: Ref<Parent>;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ required: true, ref: () => Category })
	public category!: Ref<Category>;

	@prop({ required: true, ref: () => Product })
	public product!: Ref<Product>;

	@prop({ type: ProductSnap })
	public productSnap?: ProductSnap;

	@prop({ ref: () => Marketing, default: [] })
	public marketings?: Ref<Marketing>[];

	@prop({ min: 1, default: 1 })
	public quantity?: number;

	@prop({ type: String, enum: PriceOption, default: PriceOption.SINGLE_PRICE })
	public priceOption?: PriceOption;

	@prop({ required: true, type: PriceBreakdown })
	public priceBreakdown: PriceBreakdown;

	@prop({ type: () => [LineItemAttribute], default: [] })
	public attributes?: LineItemAttribute[];

	@prop({ type: () => [String], default: [] })
	public removedIngredients?: string[];

	@prop({ type: String })
	public specialInstructions?: string;

	@prop({ type: mongoose.Schema.Types.Mixed })
	public calculationSnap?: Record<string, unknown>;
}
