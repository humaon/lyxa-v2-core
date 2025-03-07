import { getModelForClass, index, modelOptions, mongoose, prop, ReturnModelType } from '@typegoose/typegoose';


export class Duration {
	@prop({ required: true, type: Date, default: new Date() })
	public start!: Date;

	@prop({ type: Date })
	public end?: Date;
}