import amqp from 'amqplib';
import { BaseEvent } from './BaseEvent';
import { randomUUID } from 'crypto';
let connection: amqp.ChannelModel;
let channel: amqp.Channel;
let instanceId: string;
const EXCHANGE_NAME = 'lyxa.events';
export async function initEventBus(rabbitUrl: string) {
	connection = await amqp.connect(rabbitUrl);
	channel = await connection.createChannel();
	instanceId = randomUUID(); // or use uuidv7
	await channel.assertExchange(EXCHANGE_NAME, 'topic', { durable: true });
	console.log(`EventBus initialized with instance ID: ${instanceId}`);
}
export async function publishEvent<TPayload extends Record<string, unknown>>(
	event: BaseEvent<TPayload>
): Promise<void> {
	if (!channel) throw new Error('Channel not initialized. Call initEventBus first.');
	const messageBuffer = Buffer.from(JSON.stringify(event.payload));
	channel.publish(EXCHANGE_NAME, event.eventId, messageBuffer, {
		contentType: 'application/json',
	});
	console.log(`Published event [${event.eventId}] with payload`, event.payload);
}
export async function subscribeToEvent(
	eventId: string,
	onMessage: (payload: any) => Promise<void>
): Promise<void> {
	if (!channel) throw new Error('Channel not initialized. Call initEventBus first.');
	const queueName = `${eventId}-${instanceId}`;
	await channel.assertQueue(queueName, {
		durable: false,
		exclusive: true,
		autoDelete: true,
	});
	await channel.bindQueue(queueName, EXCHANGE_NAME, eventId);
	await channel.consume(
		queueName,
		async msg => {
			if (msg !== null) {
				const payloadString = msg.content.toString();
				const payload = JSON.parse(payloadString);
				try {
					await onMessage(payload);
					channel.ack(msg);
				} catch (err) {
					console.error(`Error handling event [${eventId}] on instance [${instanceId}]`, err);
				}
			}
		},
		{ noAck: false }
	);
	console.log(`Subscribed to event [${eventId}] on queue [${queueName}] for instance [${instanceId}]`);
}
export async function closeEventBus(): Promise<void> {
	if (channel) await channel.close();
	if (connection) await connection.close();
	console.log(`EventBus closed for instance [${instanceId}]`);
}
