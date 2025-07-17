import { z } from 'zod';
import { BaseEvent } from '../BaseEvent';
import { PublishEventEnums } from '../EventEnums';
import { AdminLogsUpdatedFieldsType } from '../../../utilities/enum';
import { createSchemaBuilder, DTO, ZodValidation } from '../../../utilities/validation/global-validation';

const baseFields = {
	admin: ZodValidation.objectId('Admin'),
	updatedField: ZodValidation.enumType(AdminLogsUpdatedFieldsType, 'Updated Field'),
	oldDocument: z.any(),
	newDocument: z.any(),
};
const schemaBuilder = createSchemaBuilder(baseFields);
const {
	BaseSchema: ActivityLogValidationSchema,
} = schemaBuilder.getAllSchemas({ createdAt: true });

export type CreateActivityLogDTO = DTO<typeof ActivityLogValidationSchema>;

export class AdminActivityLogsEvent extends BaseEvent<Record<string, unknown>> {
	constructor(payload: CreateActivityLogDTO) {
		super(PublishEventEnums.ADMIN_ACTIVITY_LOGS_EVENT, payload as Record<string, unknown>);		
	}
}