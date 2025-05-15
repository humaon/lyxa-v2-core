import { prop } from '@typegoose/typegoose';

export class CustomerSupportBatchesSettings {
	@prop({ type: String, default: 0, min: 0 })
	phoneNumber?: string;

	@prop({ type: String, default: 0, min: 0 })
	whatsappNumber?: string;
}
