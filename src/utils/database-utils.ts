// Impor langsung dari paket, bukan dari folder generated
import { PrismaClient } from '@prisma/client';

export const prismaClient = new PrismaClient();