import { ResponseError } from "../error/response-error";
import { CreateRestaurantRequest, RestaurantResponse, UpdateRestaurantRequest } from "../models/restaurant-model";
import { prismaClient } from "../utils/database-utils";
import { RestaurantValidation } from "../validations/restaurant-validation";
import { Validation } from "../validations/validation";

export class RestaurantService {
    static async create(request: CreateRestaurantRequest): Promise<RestaurantResponse> {
        const createRequest = Validation.validate(RestaurantValidation.CREATE, request);
        return prismaClient.restaurant.create({ data: createRequest });
    }

    static async get(restaurantId: number): Promise<RestaurantResponse> {
        const restaurant = await prismaClient.restaurant.findUnique({ where: { id: restaurantId } });
        if (!restaurant) throw new ResponseError(404, "Restoran tidak ditemukan");
        return restaurant;
    }

    static async list(isOpen?: boolean): Promise<RestaurantResponse[]> {
        const whereClause = isOpen === undefined ? {} : { isOpen };
        return prismaClient.restaurant.findMany({ where: whereClause });
    }

    static async update(request: UpdateRestaurantRequest): Promise<RestaurantResponse> {
        const updateRequest = Validation.validate(RestaurantValidation.UPDATE, request);

        const restaurant = await prismaClient.restaurant.findUnique({
            where: { id: request.id }
        });
        if (!restaurant) {
            throw new ResponseError(404, "Restoran tidak ditemukan");
        }

        return prismaClient.restaurant.update({
            where: { id: request.id },
            data: updateRequest
        });
    }

    static async remove(restaurantId: number): Promise<RestaurantResponse> {
        const restaurant = await prismaClient.restaurant.findUnique({ where: { id: restaurantId } });
        if (!restaurant) throw new ResponseError(404, "Restoran tidak ditemukan");
        return prismaClient.restaurant.delete({ where: { id: restaurantId } });
    }
}