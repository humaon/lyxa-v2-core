import { prop } from '@typegoose/typegoose';

export class SupportReasonInfo {
	@prop({ type: String, maxlength: 200 })
	public question?: string;

	@prop({ type: String, maxlength: 200 })
	public answer?: string;
}
