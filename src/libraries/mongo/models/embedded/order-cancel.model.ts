import { prop, Ref } from '@typegoose/typegoose';
import { OrderCancelBy } from '../../../../utilities/enum';
import { Admin } from '../admin.model';

export class OrderCancel {
	@prop({ type: String, enum: OrderCancelBy })
	canceledBy: string;

	@prop({ ref: () => Admin })
	admin?: Ref<Admin>;

	@prop({ type: String })
	cancelReason?: string;
}
