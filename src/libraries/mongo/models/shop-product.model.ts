import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { PriceOption, Status } from '../../../utilities/enum';
import { AttributeMap } from './embedded/attribute-map.model';
import { PriceBreakdown } from './embedded/price-breakdown.model';
import { Product } from './product.model';
import { ShopCategory } from './shop-category.model';
import { Shop } from './shop.model';

@modelOptions({ schemaOptions: { collection: 'shopProducts' } })
export class ShopProduct extends TimeStamps {
	@prop({ required: true, ref: () => Product })
	public product!: Ref<Product>;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ type: String, enum: PriceOption, default: PriceOption.SINGLE_PRICE })
	public priceOption?: PriceOption;

	@prop({ required: true, type: [PriceBreakdown], min: 1 })
	public priceBreakdowns?: PriceBreakdown[];

	@prop({ type: String })
	public description?: string;

	@prop({ type: [AttributeMap], default: [] })
	public attributeMaps?: AttributeMap[];

	@prop({ ref: () => ShopProduct, default: [] })
	public addons?: Ref<ShopProduct>[];

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ required: true, ref: () => ShopCategory })
	public shopCategory!: Ref<ShopCategory>;

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;

	@prop({ type: Boolean, default: false })
	public isStockEnabled?: boolean;

	@prop({ type: Number })
	public stockQuantity?: number;

	@prop({ type: String })
	public note?: string;

	@prop({ type: Boolean, default: false })
	public isDrinkIncluded?: boolean;

	@prop({ type: Number, default: 0 })
	public orderQuantityLimit?: number;
}
