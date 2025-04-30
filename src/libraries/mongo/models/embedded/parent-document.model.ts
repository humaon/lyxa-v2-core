import { prop } from '@typegoose/typegoose';

export class ParentDocument {
	@prop({ type: String })
	public commercialCircularDocument?: string;

	@prop({ type: String })
	public nationalId?: string;

	@prop({ type: String })
	public contractPaper?: string;
}
