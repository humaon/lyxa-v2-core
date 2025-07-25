import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { MediaType } from '../../../utilities/enum';
import { Category } from './category.model';

@modelOptions({ schemaOptions: { collection: 'galleries' } })
export class Gallery extends TimeStamps {
	@prop({ required: true, unique: true, type: String, maxlength: 50 })
	public title!: string;

	@prop({ type: String, enum: MediaType, default: MediaType.IMAGE })
	public mediaType?: MediaType;

	@prop({ required: true, type: [String] })
	public mediaUrls!: string[];

	@prop({ required: true, type: String })
	public logo?: string;

	@prop({ ref: () => Category })
	public category?: Ref<Category>;

	@prop({ type: String })
	public brand?: string;
}

// Apply this in mongodb atlas search index
// {
//   "mappings": {
//     "dynamic": false,
//     "fields": {
//       "title": {
//         "type": "string"
//       },
//       "tags": {
//         "type": "string"
//       },
//       "brands": {
//         "type": "string"
//       }
//     }
//   }
// }
