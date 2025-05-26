import { Index, modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';

@modelOptions({ schemaOptions: { collection: 'brands' } })
@Index({ name: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } })
export class Brand extends TimeStamps {
	@prop({ required: true, type: String, trim: true, maxlength: 50 })
	public name!: string;

	@prop({ type: String, maxlength: 250 })
	public description?: string;
}
