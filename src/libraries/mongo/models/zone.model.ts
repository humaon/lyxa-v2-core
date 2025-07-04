import { Index, modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ZoneStatus } from '../../../utilities/enum';
import { ZoneGeometry } from './embedded/zone-geometry.mode';

@modelOptions({ schemaOptions: { collection: 'zones' } })
@Index({ geometry: '2dsphere' })
export class Zone extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public area?: string;

	@prop({ required: true, type: ZoneGeometry })
	public geometry!: ZoneGeometry;

	@prop({ type: String, enum: ZoneStatus, default: ZoneStatus.ACTIVE })
	public status?: ZoneStatus;

	@prop({ type: String })
	public busyTitle?: string;

	@prop({ type: String })
	public busyDescription?: string;

	// Rider reward feature when he reached the target
	@prop({ type: Number, default: Infinity })
	public riderWeeklyTarget?: number;

	@prop({ type: Number, default: 0 })
	public riderWeeklyReward?: number;

	@prop({ type: Number, required: true })
	public areaSqKm!: number;

	// Rider reward are not be applied when isIncludedRewared false
	@prop({ type: Boolean, default: true })
	public isIncludedReward?: boolean;
}
