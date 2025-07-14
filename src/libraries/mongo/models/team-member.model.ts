import { prop, Ref, modelOptions } from '@typegoose/typegoose';
import { Vendor } from './vendor.model';
import { ServicePackage } from './service-package.model';
import { TeamMemberStatus } from '../../../utilities/enum';


@modelOptions({ schemaOptions: { collection: 'teamMembers', timestamps: true } })
export class TeamMember {
  @prop({ required: true, trim: true })
  public name!: string;

  @prop({ required: true })
  public image!: string;

  @prop({ required: true, unique: false })
  public phoneNumber!: string;

  @prop({ required: true })
  public email!: string;

  @prop()
  public nationality?: string;

  @prop({ ref: () => Vendor, required: true })
  public vendor!: Ref<Vendor>;

  @prop({ ref: () => ServicePackage, default: [], type: [String] })
  public worksOn!: Ref<ServicePackage>[];

  @prop({ default: false })
  public isResponsible!: boolean;

  @prop({ default: 0 })
  public averageRating?: number;

  @prop({ enum: TeamMemberStatus, default: 'available', })
  public status?: string
}
