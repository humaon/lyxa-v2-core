import { prop, Ref, modelOptions, pre } from '@typegoose/typegoose';
import { Vendor } from './vendor.model';
import { ServicePackage } from './service-package.model';
import { ProfessionalStatus, Status } from '../../../utilities/enum';
import { hashPassword } from '../../../utilities/common/password';


@pre<Professional>('save', async function (next) {
  if (this.isModified('password')) {
    this.password = await hashPassword(this.password)
  }
  next()
})

@modelOptions({ schemaOptions: { collection: 'professionals', timestamps: true } })
export class Professional {
  @prop({ required: true, trim: true })
  public name!: string;

  @prop({ required: true })
  public image!: string;

  @prop({ required: true, unique: true })
  public phoneNumber!: string;

  @prop({ required: true, unique: true })
  public email!: string;

  @prop({ type: String })
  public password!: string;

  @prop()
  public nationality?: string;

  @prop({ ref: () => Vendor, required: true })
  public vendor!: Ref<Vendor>;

  @prop({ ref: () => ServicePackage, default: [] })
  public worksOn!: Ref<ServicePackage>[];

  @prop({ default: 0 })
  public averageRating?: number;

  @prop({ required: true, type: String, enum: Status, default: Status.ACTIVE })
  public status!: Status;
}
