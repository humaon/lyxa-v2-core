import { prop } from '@typegoose/typegoose';

export class CustomerSupportBatchesSettings {
	@prop({ type: String })
	public phoneNumber?: string;

	@prop({ type: String })
	public whatsAppNumber?: string;
}
