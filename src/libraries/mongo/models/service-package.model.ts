import { Index, modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Service, Status } from '../../../utilities/enum';
import { Vendor } from './vendor.model';
import { ServiceCategory } from './service-category.model';

@modelOptions({ schemaOptions: { collection: 'servicePackages' } })
@Index(
	{ name: 1, vendor: 1 },
	{ unique: true, partialFilterExpression: { deletedAt: null } }
)
export class ServicePackage extends TimeStamps {
	@prop({ required: true, type: String, trim: true, maxlength: 20 })
	public name!: string;

    @prop({ required: true, ref: () => Vendor })
    public vendor!: Ref<Vendor>;

    @prop({ required: true, ref: () => ServiceCategory })
    public category!: Ref<ServiceCategory>;

    price!: number;

    secondaryPrice!: number;

    duration!: number;

    numberOfProfessionals!: number;

    description?: string

	@prop({ type: String })
	public image?: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;
}
