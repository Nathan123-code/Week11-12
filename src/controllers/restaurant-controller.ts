import { Request, Response, NextFunction } from "express";
import { CreateRestaurantRequest, UpdateRestaurantRequest } from "../models/restaurant-model";
import { RestaurantService } from "../services/restaurant-service";

export class RestaurantController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const request: CreateRestaurantRequest = req.body as CreateRestaurantRequest;
            const response = await RestaurantService.create(request);
            res.status(200).json({ data: response });
        } catch (e) { next(e); }
    }

    static async get(req: Request, res: Response, next: NextFunction) {
        try {
            // UBAH: Parse ke number
            const restaurantId = parseInt(req.params.restaurantId);
            const response = await RestaurantService.get(restaurantId);
            res.status(200).json({ data: response });
        } catch (e) { next(e); }
    }

    static async list(req: Request, res: Response, next: NextFunction) {
        try {
            // Handle query param isOpen (string "true"/"false" -> boolean)
            let isOpen: boolean | undefined = undefined;
            if (req.query.isOpen === 'true') isOpen = true;
            if (req.query.isOpen === 'false') isOpen = false;

            const response = await RestaurantService.list(isOpen);
            res.status(200).json({ data: response });
        } catch (e) { next(e); }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const request: UpdateRestaurantRequest = req.body as UpdateRestaurantRequest;
            // UBAH: Parse ke number
            request.id = parseInt(req.params.restaurantId);
            
            const response = await RestaurantService.update(request);
            res.status(200).json({ data: response });
        } catch (e) { next(e); }
    }

    static async remove(req: Request, res: Response, next: NextFunction) {
        try {
            // UBAH: Parse ke number
            const restaurantId = parseInt(req.params.restaurantId);
            const response = await RestaurantService.remove(restaurantId);
            res.status(200).json({ data: "OK" });
        } catch (e) { next(e); }
    }
}