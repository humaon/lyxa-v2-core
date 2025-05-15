import { prop } from '@typegoose/typegoose';

export class CustomerSupport {
	@prop({ type: String })
	phoneNumber?: string;

	@prop({ type: String, default: 0, min: 0 })
	whatsAppNumber?: string;
}
