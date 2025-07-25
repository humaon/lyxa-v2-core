import { prop, Ref, modelOptions } from '@typegoose/typegoose';
import { Vendor } from './vendor.model';
import { ServicePackage } from './service-package.model';
import { ProfessionalStatus} from '../../../utilities/enum';


@modelOptions({ schemaOptions: { collection: 'professionals', timestamps: true } })
export class Professional {
  @prop({ required: true, trim: true })
  public name!: string;

  @prop({ required: true })
  public image!: string;

  @prop({ required: true, unique: true })
  public phoneNumber!: string;

  @prop({ required: true ,unique: true})
  public email!: string;

  @prop()
  public nationality?: string;

  @prop({ ref: () => Vendor, required: true })
  public vendor!: Ref<Vendor>;

  @prop({ ref: () => ServicePackage, default: [], type: [String] })
  public worksOn!: Ref<ServicePackage>[];

  @prop({ default: 0 })
  public averageRating?: number;

  @prop({ enum: ProfessionalStatus, default: ProfessionalStatus.AVAILABLE })
  public status?: string
}
