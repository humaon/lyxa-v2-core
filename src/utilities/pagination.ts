import {z} from "zod";

export function createPaginatedSchema<ItemType extends z.ZodTypeAny>(itemSchema: ItemType) {
    return z.object({
        metadata: z.object({
            page: z.number(),
            size: z.number(),
            totalElements: z.number(),
            totalPages: z.number()
        }),
        items: z.array(itemSchema),
    });
}
