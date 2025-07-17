import { z } from 'zod';
import { BaseEvent } from '../BaseEvent';
import { PublishEventEnums } from '../EventEnums';
import { DTO } from '../../../utilities/validation/global-validation';

export const ShopActiveTimingsBatchProcessInputSchema = z.object({})

export type ShopActiveTimingsBatchProcessDTO = DTO<typeof ShopActiveTimingsBatchProcessInputSchema>;

export class ShopActiveTimingsBatchProcessEvent extends BaseEvent<Record<string, unknown>> {
    constructor(payload: ShopActiveTimingsBatchProcessDTO) {
        super(PublishEventEnums.SHOP_ACTIVE_TIMINGS_BATCH_PROCESS_EVENT, payload as Record<string, unknown>);
    }
}