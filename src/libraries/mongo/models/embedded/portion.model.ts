import { prop } from '@typegoose/typegoose';

export class Portion {
	@prop({ required: true })
	public price!: number;

	@prop()
	public size?: string;

	@prop()
	public unit?: string;
}
