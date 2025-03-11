import { getModelForClass, modelOptions, prop, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ItemType } from '../../../utilities/enum';
import { FeaturedItem } from './embedded/featured-item.mode';

@modelOptions({ schemaOptions: { collection: 'featuredSettings' } })
export class FeaturedSetting extends TimeStamps {
	@prop({ required: true, unique: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ type: () => [FeaturedItem], default: [] })
	public featuredItems?: FeaturedItem[];
}

export const FeaturedSettingModel: ReturnModelType<typeof FeaturedSetting> =
	getModelForClass(FeaturedSetting);
