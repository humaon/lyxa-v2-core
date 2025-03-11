import { getModelForClass, modelOptions, mongoose, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { User } from './user.model';
import { FavouriteType } from '../../../utilities/enum';
import { Shop } from './shop.model';
import { Product } from './product.model';

@modelOptions({ schemaOptions: { collection: 'favourites' } })
export class Favourite extends TimeStamps {
	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ enum: FavouriteType, required: true })
	public favouriteType!: FavouriteType;

	@prop({ ref: () => Shop })
	public shop?: Ref<Shop>;

	@prop({ ref: () => Product })
	public product?: Ref<Product>;
}

export const FavouriteModel: ReturnModelType<typeof Favourite> = getModelForClass(Favourite);
