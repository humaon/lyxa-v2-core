import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Order } from './order.model';
import { Rider } from './rider.model';
import { RiderAssignmentStatus } from '../../../utilities/enum';

export class RiderAssignment {
	@prop({ ref: () => Rider, required: true })
	rider: Ref<Rider>;

	@prop({
		type: String,
		enum: RiderAssignmentStatus,
		default: RiderAssignmentStatus.REQUESTED,
		required: true,
	})
	status: string;

	@prop({ required: true, default: Date.now })
	timestamp: Date;

	@prop()
	reason?: string;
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
	@prop({ ref: () => Order, required: true, index: true })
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

	@prop({ type: Number, default: 0 })
	deliveryDistanceInKm?: number;

	@prop({ type: String })
	note?: string;
}
