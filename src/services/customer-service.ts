import { ResponseError } from "../error/response-error";
import { CreateCustomerRequest, CustomerResponse, UpdateCustomerRequest } from "../models/customer-model";
import { prismaClient } from "../utils/database-utils";
import { CustomerValidation } from "../validations/customer-validation";
import { Validation } from "../validations/validation";

export class CustomerService {

    static async create(request: CreateCustomerRequest): Promise<CustomerResponse> {
        const createRequest = Validation.validate(CustomerValidation.CREATE, request);

        const countCustomer = await prismaClient.customer.count({
            where: { phoneNumber: createRequest.phoneNumber }
        });

        if (countCustomer > 0) {
            throw new ResponseError(400, "Nomor telepon sudah terdaftar");
        }

        const customer = await prismaClient.customer.create({
            data: createRequest
        });

        return customer;
    }

    static async get(customerId: number): Promise<CustomerResponse> {
        const customer = await prismaClient.customer.findUnique({
            where: { id: customerId }
        });

        if (!customer) {
            throw new ResponseError(404, "Customer tidak ditemukan");
        }

        return customer;
    }

    static async update(request: UpdateCustomerRequest): Promise<CustomerResponse> {
        const updateRequest = Validation.validate(CustomerValidation.UPDATE, request);

        const customer = await prismaClient.customer.findUnique({
            where: { id: request.id }
        });
        if (!customer) {
            throw new ResponseError(404, "Customer tidak ditemukan");
        }

        if (updateRequest.phoneNumber && updateRequest.phoneNumber !== customer.phoneNumber) {
            const countCustomer = await prismaClient.customer.count({
                where: { phoneNumber: updateRequest.phoneNumber }
            });
            if (countCustomer > 0) {
                throw new ResponseError(400, "Nomor telepon sudah terdaftar");
            }
        }

        return prismaClient.customer.update({
            where: { id: request.id },
            data: updateRequest
        });
    }

    static async remove(customerId: number): Promise<CustomerResponse> {
        const customer = await prismaClient.customer.findUnique({
            where: { id: customerId }
        });

        if (!customer) {
            throw new ResponseError(404, "Customer tidak ditemukan");
        }

        return prismaClient.customer.delete({
            where: { id: customerId }
        });
    }
}