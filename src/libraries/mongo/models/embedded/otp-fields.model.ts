import { prop } from '@typegoose/typegoose';

export class OTPFields {
	@prop({ required: false, type: String })
	public otp?: string;

	@prop({ required: false, type: Date })
	public otpExpirationDate?: Date;

	@prop({ required: false, type: Date })
	public lastSentOtpDate?: Date;
}
