import { prop, modelOptions, index } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ChatParticipant } from './embedded/chat-participant.model';
import { ChatroomType } from '../../../utilities/enum';

@modelOptions({
	schemaOptions: {
		collection: 'chatrooms',
		timestamps: true,
	},
})
@index({ type: 1, isActive: 1 })
@index({ 'participants.ref': 1, 'participants.type': 1 })
@index({ ticket: 1 })
@index({ createdAt: -1 })
@index({ messageCount: -1 })
@index({ 'participants.lastReadAt': 1 })
export class Chatroom extends TimeStamps {
	@prop({ enum: ChatroomType, required: true })
	type!: ChatroomType;

	@prop({ type: () => [ChatParticipant], required: true })
	participants!: ChatParticipant[];

	@prop({ type: Boolean, default: true })
	isActive?: boolean;

	@prop({ type: Date })
	lastMessageAt?: Date;

	@prop({ type: Number, default: 0 })
	messageCount?: number;
}
