import { modelOptions, mongoose, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Order } from './order.model';
import { Rider } from './rider.model';
import { RiderAssignment } from './embedded/rider-assignment-model';
import { TripLeg } from './embedded/trip-leg.mode';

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

	@prop({ type: String })
	pin?: string;
}
