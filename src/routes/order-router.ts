import { Router } from "express";
import { OrderController } from "../controllers/order-controller";

export const orderRouter = Router();

orderRouter.post('/orders', OrderController.create);
orderRouter.get('/orders', OrderController.list);