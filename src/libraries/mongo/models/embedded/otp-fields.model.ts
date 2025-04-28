import { prop } from '@typegoose/typegoose';

export class OTPFields {
	@prop({
		required: true,
		type: String,
		enum: ['email_verification', 'reset_password', 'phone_verification'],
	})
	public type!: 'email_verification' | 'reset_password';

	@prop({ required: false, type: String })
	public otp?: string;

	@prop({ required: false, type: Date })
	public otpExpirationDate?: Date;

	@prop({ required: false, type: Date })
	public lastSentOtpDate?: Date;

	@prop({ required: false, type: Boolean, default: false })
	public isVerified?: boolean;
}
