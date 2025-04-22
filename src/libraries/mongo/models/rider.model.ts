import { index, modelOptions, pre, prop, Ref } from '@typegoose/typegoose';
import bcrypt from 'bcryptjs';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { GeoLocation } from './shared/geo-location.model';
import { RiderReview } from './rider-review.model';
import { Zone } from './zone.model';
import { Shop } from './shop.model';
import { CreatedBy, Language, LiveStatus, RiderType, ShiftType, Status } from '../../../utilities/enum';
import { RiderEquipment } from './embedded/rider-equipment.model';

@pre<Rider>('save', async function () {
	if (!this.isModified('password')) return;
	const salt = await bcrypt.genSalt(10);
	this.password = await bcrypt.hash(this.password as string, salt);
})
@index({ location: '2dsphere' })
@modelOptions({ schemaOptions: { collection: 'riders', timestamps: true } })
export class Rider extends TimeStamps {
	@prop({ type: String, required: true })
	public name!: string;

	@prop({ type: String })
	public image?: string;

	@prop({ type: String, required: true })
	public email!: string;

	@prop({ type: String })
	public password?: string;

	@prop({ type: String })
	public gender?: string;

	@prop({ type: String })
	public countryCode?: string;

	@prop({ type: String, enum: Language, default: Language.EN })
	public language?: Language;

	@prop({ type: String })
	public number?: string;

	@prop({ type: String, enum: Status, default: Status.INACTIVE })
	public status?: Status;

	@prop({ type: Date })
	public dob?: Date;

	@prop({ type: Number, default: 0 })
	public totalOrder?: number;

	@prop({ type: String, enum: LiveStatus, default: LiveStatus.OFFLINE })
	public liveStatus?: LiveStatus;

	@prop({ type: () => [String], default: [] })
	public fcmToken?: string[];

	@prop({ type: Date, default: Date.now })
	public lastLogin?: Date;

	@prop({ type: Date, default: Date.now })
	public lastOnline?: Date;

	@prop({ type: String })
	public nationalIdDocument?: string;

	@prop({ type: String })
	public vehicleRegistrationDocument?: string;

	@prop({ type: String })
	public vehicleType?: string;

	@prop({ type: String })
	public vehicleNumber?: string;

	@prop({ type: String })
	public address?: string;

	@prop({ type: GeoLocation })
	public location?: GeoLocation;

	@prop({ type: String })
	public forgetToken?: string;

	@prop({ type: Date })
	public forgetExpired?: Date;

	@prop({ type: Date })
	public lastLocationUpdateAt?: Date;

	@prop({ type: String })
	public contractImage?: string;

	@prop({ type: String, enum: CreatedBy, default: CreatedBy.ADMIN })
	public createdBy?: CreatedBy;

	@prop({ type: Boolean, default: false })
	public isLogin?: boolean;

	@prop({ type: String })
	public lastLoginDeviceId?: string;

	@prop({ type: () => [String], ref: () => RiderReview, default: [] })
	public reviews?: Ref<RiderReview>[];

	@prop({ type: Number, default: 0 })
	public rating?: number;

	@prop({ type: String, enum: ShiftType, default: ShiftType.DAY })
	public shift?: ShiftType;

	@prop({ type: String, ref: () => Zone })
	public zone?: Ref<Zone>;

	@prop({ type: String, enum: RiderType, default: RiderType.LYXA_RIDER })
	public riderType?: RiderType;

	@prop({ type: String, ref: () => Shop })
	public shop?: Ref<Shop>;

	@prop({ type: String })
	public riderNationality?: string;

	@prop({ type: Boolean, default: false })
	public isCashSettlementLimitReached?: boolean;

	@prop({ type: Date, default: null })
	public firstActiveAt?: Date | null;

	@prop({ type: () => [RiderEquipment], default: [] })
	public riderEquipments?: RiderEquipment[];

	@prop({ type: String })
	public insurance?: string;

	@prop({ type: String })
	public powerOfAttorney?: string;

	@prop({ type: String })
	public proofOfResidence?: string;
}
