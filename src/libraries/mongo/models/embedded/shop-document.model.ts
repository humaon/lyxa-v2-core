import { prop } from '@typegoose/typegoose';

export class ShopDocument {
	@prop({ required: true, type: String })
	public commercialCircularDocument!: string;

	@prop({ required: true, type: String })
	public taxRegistration!: string;

	@prop({ required: true, type: String })
	public identityDoc!: string;
}
