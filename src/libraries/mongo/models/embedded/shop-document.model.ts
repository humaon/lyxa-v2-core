import { prop } from '@typegoose/typegoose';

export class ShopDocument {
	@prop({ type: String })
	public commercialCircularDocument?: string;

	@prop({ type: String })
	public taxRegistration?: string;

	@prop({ type: String })
	public identityDoc?: string;
}
