import { prop } from '@typegoose/typegoose';
import { ProductType } from '../../../../utilities/enum';

export class ProductSnap {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public barcode?: string;

	@prop({ type: String, enum: ProductType })
	public productType?: ProductType;

	@prop({ type: String })
	public logo?: string;

	@prop({ type: [String], default: [] })
	public images?: string[];

	@prop({ type: String })
	public description?: string;

	@prop({ type: Boolean, default: false })
	public isDrinkIncluded?: boolean;
}
