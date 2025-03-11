import { prop } from '@typegoose/typegoose';

export class ParentDocument {
	@prop({ required: true, type: String })
	public commercialCircularDocument!: string;

	@prop({ required: true, type: String })
	public nationalId!: string;

	@prop({ required: true, type: String })
	public contractPaper!: string;
}
