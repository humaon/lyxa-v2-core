import { Index, modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Status } from '../../../utilities/enum';
import { Vendor } from './vendor.model';
import { ServiceCategory } from './service-category.model';

@modelOptions({ schemaOptions: { collection: 'servicePackages', timestamps: true } })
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

    @prop({ required: true, type: Number, min: 1 })
    public price!: number;

    @prop({ required: true, type: Number, min: 1 })
    public secondaryPrice!: number;

    @prop({ required: true, type: Number, min: 0 })
    public duration!: number;  // in hours

    @prop({ required: true, type: Number, min: 1 })
    public numberOfProfessionals!: number;

    @prop({ type: String, trim: true })
    public description?: string;

    @prop({ type: String })
    public image!: string;

    @prop({ type: String, maxlength: 250})
    public vendorNotes?: string;

    @prop({ ref: () => ServicePackage, default: [], type: [String] })
    public addons?: Ref<ServicePackage>[];

    @prop({ type: String, enum: Status, default: Status.ACTIVE })
    public status?: Status;

    @prop({ type: Boolean, default: false })
    public includeMaterials!: boolean;

    @prop({ type: Number, default: 0, min: 0 })
    public materialsCost?: number;
}

