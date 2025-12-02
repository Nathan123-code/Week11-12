import { Request, Response, NextFunction } from "express";
import { CreateCustomerRequest, UpdateCustomerRequest } from "../models/customer-model";
import { CustomerService } from "../services/customer-service";

export class CustomerController {

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const request: CreateCustomerRequest = req.body as CreateCustomerRequest;
            const response = await CustomerService.create(request);
            res.status(200).json({
                data: response
            });
        } catch (e) {
            next(e);
        }
    }

    static async get(req: Request, res: Response, next: NextFunction) {
        try {
            // UBAH: Parse string params ke number
            const customerId = parseInt(req.params.customerId);
            const response = await CustomerService.get(customerId);
            res.status(200).json({
                data: response
            });
        } catch (e) {
            next(e);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const request: UpdateCustomerRequest = req.body as UpdateCustomerRequest;
            // UBAH: Parse string params ke number dan masukkan ke request object
            request.id = parseInt(req.params.customerId);

            const response = await CustomerService.update(request);
            res.status(200).json({
                data: response
            });
        } catch (e) {
            next(e);
        }
    }

    static async remove(req: Request, res: Response, next: NextFunction) {
        try {
            // UBAH: Parse string params ke number
            const customerId = parseInt(req.params.customerId);
            const response = await CustomerService.remove(customerId);
            res.status(200).json({
                data: "OK"
            });
        } catch (e) {
            next(e);
        }
    }
}