import { Index, modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';

@modelOptions({ schemaOptions: { collection: 'brands' } })
@Index({ name: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } })
export class Brand extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public description?: string;
}
