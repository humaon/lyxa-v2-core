import { prop } from '@typegoose/typegoose';

export class Vat {
	@prop({ type: Number, default: 0 })
	public companyVat?: number;

	@prop({ type: Number, default: 0 })
	public secondaryCompanyVat?: number;
}
