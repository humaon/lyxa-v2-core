import { Index, modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { RatingAccountType } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'ratingSettings' } })
@Index(
	{ rating: 1, accountType: 1 },
	{
		unique: true,
		partialFilterExpression: { deletedAt: null },
	}
)
export class RatingSetting extends TimeStamps {
	@prop({ required: false, type: String })
	public title: string;

	@prop({ required: true, type: Number, min: 1, max: 5 })
	public rating!: number;

	@prop({ required: true, type: () => [String] })
	public tags!: string[];

	@prop({ required: true, type: String, enum: RatingAccountType })
	public accountType!: RatingAccountType;
}
