import { messaging } from 'firebase-admin';
import { getLibraries } from '../..';
import { Service } from 'typedi';
import { App } from 'firebase-admin/app';

export interface FCMNotificationPayload {
	title: string;
	body: string;
	data?: Record<string, string>;
}

export const FCMServiceForUser = 'fcm.service.user';
export const FCMServiceForRider = 'fcm.service.rider';
export const FCMServiceForShop = 'fcm.service.shop';

@Service()
export class FCMService {
	private messaging!: messaging.Messaging;

	constructor(app?: App) {
		const firebaseApp = app ?? getLibraries().getFirebaseService().superApp;
		this.messaging = messaging(firebaseApp);
	}

	/**
	 * Sends a push notification to multiple device tokens
	 * @param payload - Notification title, body, and optional data
	 * @param tokens - FCM device tokens
	 * @returns Object containing success and invalid tokens
	 */
	async sendNotification(
		payload: FCMNotificationPayload,
		tokens: string[]
	): Promise<{ successTokens: string[]; failedTokens: string[] }> {
		if (!tokens.length) return { successTokens: [], failedTokens: [] };

		const message = {
			notification: {
				title: payload.title,
				body: payload.body,
			},
			data: payload.data || {},
			tokens,
		};

		try {
			const response = await this.messaging.sendEachForMulticast(message);

			const successTokens: string[] = [];
			const failedTokens: string[] = [];

			response.responses.forEach((resp, idx) => {
				if (resp.success) {
					successTokens.push(tokens[idx]);
				} else {
					const errorCode = resp.error?.code;
					if (
						errorCode === 'messaging/invalid-argument' ||
						errorCode === 'messaging/registration-token-not-registered'
					) {
						failedTokens.push(tokens[idx]);
					}
					console.warn(`FCM Error for token ${tokens[idx]}:`, resp.error?.message);
				}
			});

			return { successTokens, failedTokens };
		} catch (err) {
			console.error('FCM sendNotification error:', err);
			throw err;
		}
	}
}
