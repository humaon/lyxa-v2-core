import { modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';

@modelOptions({
	schemaOptions: {
		collection: 'terms-conditions',
		timestamps: true,
	},
})
export class TermConditions extends TimeStamps {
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
