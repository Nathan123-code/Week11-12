import { Router } from "express";
import { CustomerController } from "../controllers/customer-controller";

export const customerRouter = Router();

customerRouter.post('/customers', CustomerController.create);
customerRouter.get('/customers/:customerId', CustomerController.get);
customerRouter.put('/customers/:customerId', CustomerController.update);
customerRouter.delete('/customers/:customerId', CustomerController.remove);