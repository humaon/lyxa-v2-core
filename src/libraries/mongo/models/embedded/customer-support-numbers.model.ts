import { prop } from '@typegoose/typegoose';

export class CustomerSupport {
	@prop({ type: String })
	phoneNumber?: string;

	@prop({ type: Number, default: 0, min: 0 })
	whatsAppNumber?: number; // in mins
}
