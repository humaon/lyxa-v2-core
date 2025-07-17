import { prop, modelOptions } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';

@modelOptions({
	schemaOptions: {
		collection: 'ticket_actions',
		timestamps: true,
	},
})
export class TicketAction extends TimeStamps {
	@prop({ required: true, type: String })
	public text: string;
}
