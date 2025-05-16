import { modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';

@modelOptions({ schemaOptions: { collection: 'default-chat', timestamps: true } })
export class DefaultChat extends TimeStamps {
	@prop({ required: true, type: String })
	public text: string;
}
