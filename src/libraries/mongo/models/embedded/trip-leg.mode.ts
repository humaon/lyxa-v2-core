import { Ref, prop, mongoose } from '@typegoose/typegoose';
import { Order } from '../order.model';
import { Rider } from '../rider.model';
import { FaqAccountType, DeliveryStatus, ItemType } from '../../../../utilities/enum';
import { User } from '../user.model';
import { Shop } from '../shop.model';
import { IDistance, IDuration } from '../../../map/interfaces/IMapService';

export class TripLeg {
	@prop({ type: String })
	name?: string;

	@prop({ type: String })
	address?: string;

	@prop({ type: String })
	addressDescription?: string;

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
