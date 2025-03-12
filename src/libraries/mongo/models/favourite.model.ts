import { getModelForClass, modelOptions, mongoose, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CoreUser } from './core-user.model';
import { FavouriteType } from '../../../utilities/enum';
import { Shop } from './shop.model';
import { Product } from './product.model';

@modelOptions({ schemaOptions: { collection: 'favourites' } })
export class Favourite extends TimeStamps {
	@prop({ required: true, ref: () => CoreUser })
	public user!: Ref<CoreUser>;

	@prop({ enum: FavouriteType, required: true })
	public favouriteType!: FavouriteType;

	@prop({ ref: () => Shop })
	public shop?: Ref<Shop>;

	@prop({ ref: () => Product })
	public product?: Ref<Product>;
}

export const FavouriteModel: ReturnModelType<typeof Favourite> = getModelForClass(Favourite);
