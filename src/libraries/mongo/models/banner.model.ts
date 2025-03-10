import { modelOptions, prop, getModelForClass, ReturnModelType, mongoose, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { BannerClickType, BannerLinkType, BannerUserType, ItemType, Status } from '../../../utilities/enum';
import { Shop } from './shop.model';
import { Product } from './product.model';
import { ListContainer } from './list-container.model';

@modelOptions({ schemaOptions: { collection: 'banners' } })
export class Banner extends TimeStamps {
	@prop({ required: true, type: String })
	public title!: string;

	@prop({ required: true, type: String })
	public image!: string;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: String, enum: BannerUserType, default: BannerUserType.ALL })
	public visibility?: BannerUserType;

	@prop({ type: Boolean, default: false })
	public isClickable?: boolean;

	@prop({ type: String, enum: BannerClickType })
	public clickType?: BannerClickType;

	@prop({ type: String, enum: BannerLinkType })
	public linkType?: BannerLinkType;

	@prop({ type: String, trim: true })
	public link?: string;

	@prop({ ref: () => Shop })
	public shop?: Ref<Shop>;

	@prop({ ref: () => Product })
	public product?: Ref<Product>;

	@prop({ ref: () => ListContainer })
	public listContainer?: Ref<ListContainer>;

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;
}

export const BannerModel: ReturnModelType<typeof Banner> = getModelForClass(Banner);
