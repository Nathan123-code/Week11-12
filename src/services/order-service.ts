import { ResponseError } from "../error/response-error";
import { CreateOrderRequest, OrderResponse } from "../models/order-model";
import { prismaClient } from "../utils/database-utils";
import { OrderValidation } from "../validations/order-validation";
import { Validation } from "../validations/validation";

export class OrderService {
    static async create(request: CreateOrderRequest): Promise<OrderResponse> {
        const createRequest = Validation.validate(OrderValidation.CREATE, request);

        const customer = await prismaClient.customer.findUnique({
            where: { id: createRequest.customerId }
        });
        if (!customer) throw new ResponseError(404, "Customer tidak ditemukan");

        const restaurant = await prismaClient.restaurant.findUnique({
            where: { id: createRequest.restaurantId }
        });
        if (!restaurant) throw new ResponseError(404, "Restoran tidak ditemukan");

        const orderTime = new Date();
        const totalMinutes = 10 + createRequest.itemCount * 10;
        const eta = new Date(orderTime.getTime() + totalMinutes * 60000);

        return prismaClient.order.create({
            data: {
                customerId: createRequest.customerId,
                restaurantId: createRequest.restaurantId,
                itemCount: createRequest.itemCount,
                orderTime,
                eta
            }
        });
    }

    static async list(filter: { customerId?: number; restaurantId?: number }): Promise<OrderResponse[]> {
        return prismaClient.order.findMany({
            where: {
                ...(filter.customerId !== undefined && { customerId: filter.customerId }),
                ...(filter.restaurantId !== undefined && { restaurantId: filter.restaurantId })
            },
            include: {
                customer: { select: { nama: true } },
                restaurant: { select: { name: true } }
            }
        });
    }
}