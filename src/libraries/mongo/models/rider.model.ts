import { index, modelOptions, pre, prop, Ref } from '@typegoose/typegoose';
import bcrypt from 'bcryptjs';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { GeoLocation } from './shared/geo-location.model';
import { RiderReview } from './rider-review.model';
import { Zone } from './zone.model';
import { Shop } from './shop.model';
import { CreatedBy, Language, LiveStatus, RiderBagSize, ShiftType, Status } from '../../../utilities/enum';
import { RiderEquipment } from './embedded/rider-equipment.model';
import { Query } from 'mongoose';
import { hashPassword } from '../../../utilities/common/password';

export class CashInHand {
	@prop({ type: Number, default: 0 })
	public amount?: number;

	@prop({ type: Number, default: 0 })
	public secondaryAmount?: number;
}

@pre<Rider>('save', async function (next) {
	if (this.isModified('password')) {
		this.password = await hashPassword(this.password);
	}
	next();
})
@pre<Query<any, Rider>>('findOneAndUpdate', async function (next) {
	const update = this.getUpdate() as Record<string, any>;
	if (update?.password) {
		update.password = await hashPassword(update.password);
		this.setUpdate(update);
	}
	next();
})
@modelOptions({ schemaOptions: { collection: 'riders', timestamps: true } })
@index({ location: '2dsphere' })
@index({ status: 1, createdAt: 1, location: 1 }, { partialFilterExpression: { deletedAt: null } })
export class Rider extends TimeStamps {
	@prop({ type: String, required: true })
	public name!: string;

	@prop({ type: String })
	public image?: string;

	@prop({ type: String, required: true })
	public email!: string;

	@prop({ type: String })
	public password!: string;

	@prop({ type: String })
	public countryCode?: string;

	@prop({ type: String, enum: Language, default: Language.EN })
	public language?: Language;

	@prop({ type: String })
	public number?: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Date })
	public dob?: Date;

	@prop({ type: Number, default: 0 })
	public totalOrder?: number;

	@prop({ type: String, enum: LiveStatus, default: LiveStatus.OFFLINE })
	public liveStatus?: LiveStatus;

	@prop({ type: () => [String], default: [] })
	public fcmToken?: string[];

	@prop({ type: Date })
	public lastLogin?: Date;

	@prop({ type: Date })
	public lastOnline?: Date;

	@prop({ type: Date })
	public lastActive?: Date;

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
	public avgRating?: number;

	@prop({ type: String, enum: ShiftType, default: ShiftType.DAY })
	public shift?: ShiftType;

	@prop({ type: Boolean, default: false })
	public fullTimeEmployee: boolean;

	@prop({ ref: () => Zone })
	public zone?: Ref<Zone>;

	@prop({ type: String, enum: RiderBagSize, default: RiderBagSize.REGULAR })
	public bagSize?: RiderBagSize;

	@prop({ type: String, ref: () => Shop })
	public shop?: Ref<Shop>;

	@prop({ type: String })
	public riderNationality?: string;

	@prop({
		type: CashInHand,
		default: () => ({
			amount: 0,
			secondaryAmount: 0,
		}),
	})
	public cashInHand?: CashInHand;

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
