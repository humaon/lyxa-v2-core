import { prop, Ref } from '@typegoose/typegoose';
import { Admin } from '../admin.model';

export class OrderRefund {
	@prop({ ref: () => Admin })
	approvedBy: Ref<Admin>;

    @prop({ type: Boolean, default: true })
	isFullRefund?: boolean;

	@prop({ type: String })
	reason: string;
}
