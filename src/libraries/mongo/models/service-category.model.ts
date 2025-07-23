import { Index, modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Status } from '../../../utilities/enum';
import { Vendor } from './vendor.model';
import { Service } from './service.model';

@modelOptions({ schemaOptions: { collection: 'serviceCategories' } })
@Index(
	{ name: 1, vendor: 1 },
	{ unique: true, partialFilterExpression: { deletedAt: null } }
)
export class ServiceCategory extends TimeStamps {
	@prop({ required: true, type: String, trim: true, maxlength: 20 })
	public name!: string;

    @prop({ required: true, type:()=> Service })
	public service!: Ref<Service>

    @prop({ required: true, ref: () => Vendor })
    public vendor!: Ref<Vendor>;

	@prop({ type: String })
	public image?: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;
}
