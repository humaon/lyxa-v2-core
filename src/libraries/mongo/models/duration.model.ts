import { getModelForClass, index, modelOptions, mongoose, prop, ReturnModelType } from '@typegoose/typegoose';


export class Duration {
	@prop({ type: Date, default: new Date(), required: true })
	public start!: Date;

	@prop({ type: Date })
	public end?: Date;
}