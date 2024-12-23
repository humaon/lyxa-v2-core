import {MessageInstance} from "twilio/lib/rest/api/v2010/account/message";
import {Service} from "typedi";
import {Twilio} from "twilio";

@Service()
export class TwilioService {

    private _client: Twilio;

    constructor() {
        this._client = new Twilio(
            process.env.TWILIO_ACCOUNT_SID,
            process.env.TWILIO_AUTH_TOKEN
        );
    }

    public async sendWhatsappOTP(toNumber: number, otp: string): Promise<MessageInstance | null> {
        try {
            return await this._client.messages.create({
                from: process.env.TWILIO_FROM_NUMBER,
                to: `whatsapp:${toNumber}`,
                messagingServiceSid: 'MG7388a0916945dcd333451f22f9f723f7',
                contentSid: 'HXbd364741884cfdbbfd7dd38ce7f6b5d3',
                contentVariables: JSON.stringify({
                    "1": otp
                })
            });
        } catch (error) {
            //todo log error in logger
            return null;
        }
    };
}
