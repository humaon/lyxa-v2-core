import { modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';

@modelOptions({
	schemaOptions: {
		collection: 'terms-and-conditions',
		timestamps: true,
	},
})
export class TermsAndConditions extends TimeStamps {
	@prop({ default: '' })
	public privacyMessage: string;

	@prop({ default: '' })
	public userTermsAndConditions: string;

	@prop({ default: '' })
	public shopTermsAndConditions: string;

	@prop({ default: '' })
	public riderTermsAndConditions: string;

	@prop({ default: '' })
	public lyxaPlusTermsAndConditions: string;
}
