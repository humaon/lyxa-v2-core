import { modelOptions, mongoose, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Order } from './order.model';
import { Rider } from './rider.model';
import { RiderAssignmentStatus, FaqAccountType, ItemType, DeliveryStatus } from '../../../utilities/enum';
import { User } from './user.model';
import { Shop } from './shop.model';
import { IDistance, IDuration } from '../../map/interfaces/IMapService';

export class RiderAssignment {
	@prop({ ref: () => Rider, required: true })
	rider: mongoose.Types.ObjectId;

	@prop({
		type: String,
		enum: RiderAssignmentStatus,
		default: RiderAssignmentStatus.REQUESTED,
		required: true,
	})
	status: RiderAssignmentStatus;

	@prop({ required: true, default: Date.now })
	timestamp: Date;

	@prop()
	reason?: string;
}

export class TripLeg {
	@prop({ type: String })
	name?: string;

	@prop({ type: String })
	address?: string;

	@prop({ required: true, type: Number })
	latitude?: number;

	@prop({ required: true, type: Number })
	longitude?: number;

	@prop({
		type: String,
		enum: FaqAccountType,
		default: FaqAccountType.RIDER,
	})
	type?: FaqAccountType;

	@prop({ ref: () => Rider })
	rider?: Ref<Rider>;

	@prop({ ref: () => Order })
	orders?: mongoose.Types.ObjectId[];

	@prop({ ref: () => User })
	user?: Ref<User>;

	@prop({ ref: () => Shop })
	shop?: Ref<Shop>;

	@prop({
		type: String,
		enum: ItemType,
	})
	shopType?: ItemType;

	@prop({
		type: String,
		enum: DeliveryStatus,
		default: DeliveryStatus.PENDING,
		required: true,
	})
	status?: DeliveryStatus;

	@prop()
	totalDistance?: IDistance;

	@prop()
	totalDuration?: IDuration;

	@prop({ type: [[Number]] })
	totalOverviewPolyline?: number[][];

	@prop()
	distance?: IDistance;

	@prop()
	duration?: IDuration;

	@prop({
		type: [[Number]],
	})
	overviewPolyline?: number[][];
}

@modelOptions({
	schemaOptions: {
		timestamps: true,
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
		collection: 'orderDeliveries',
	},
})
export class OrderDelivery extends TimeStamps {
	@prop({ ref: () => Order, required: true, index: true, unique: true })
	order: Ref<Order>;

	@prop({ ref: () => Rider })
	rider?: Ref<Rider>;

	@prop({ type: () => [RiderAssignment], default: [] })
	riderAssignments: RiderAssignment[];

	@prop()
	estimatedPickupTime?: Date;

	@prop()
	actualPickupTime?: Date;

	@prop()
	estimatedDeliveryTime?: Date;

	@prop()
	actualDeliveryTime?: Date;

	@prop({ default: Date.now })
	searchingStartTime?: Date;

	@prop({ type: Number, default: 0 })
	totalSearchAttempts?: number;

	@prop({ type: Number, default: 0 })
	lastSearchRadiusInKm?: number;

	@prop({ type: String })
	note?: string;

	@prop({ type: () => [TripLeg], default: [] })
	tripSummary: TripLeg[];
	
	@prop({ type: String })
	image?: string;
}
