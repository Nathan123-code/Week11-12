import { z, ZodType } from "zod";

export class CustomerValidation {
    static readonly CREATE: ZodType = z.object({
        nama: z.string().min(1, "Nama tidak boleh kosong"),
        phoneNumber: z.string().min(10, "Nomor telepon minimal 10 karakter"),
    });

    static readonly UPDATE: ZodType = z.object({
        nama: z.string().min(1).optional(),
        phoneNumber: z.string().min(10).optional(),
    });
}

