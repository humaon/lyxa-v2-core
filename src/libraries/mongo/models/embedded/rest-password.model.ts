import { prop } from '@typegoose/typegoose';

export class ResetPasswordFields {
	@prop()
	public tokenHash!: string;

	@prop()
	public expiresAt!: Date;
}
