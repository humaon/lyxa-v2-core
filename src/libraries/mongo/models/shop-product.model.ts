import { getModelForClass, modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Product } from './product.model';
import { AttributeMap } from './embedded/attribute-map.model';
import { Price } from './embedded/price.model';
import { PriceType, Status } from '../../../utilities/enum';
import { Shop } from './shop.model';
import { ShopCategory } from './shop-category.model';

@modelOptions({ schemaOptions: { collection: 'shopProducts' } })
export class ShopProduct extends TimeStamps {
	@prop({ required: true, ref: () => Product })
	public product!: Ref<Product>;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ type: String, enum: PriceType, default: PriceType.PRICE })
	public priceType?: PriceType;

	@prop({ required: true, type: [Price], min: 1 })
	public prices?: Price[];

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

export const ShopProductModel: ReturnModelType<typeof ShopProduct> = getModelForClass(ShopProduct);
