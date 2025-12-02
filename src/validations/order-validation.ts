import { z, ZodType } from "zod";

export class OrderValidation {
    static readonly CREATE: ZodType = z.object({
        itemCount: z.number().min(1),
        customerId: z.number(),
        restaurantId: z.number(),
    });
}