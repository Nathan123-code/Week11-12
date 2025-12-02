import { Router } from "express";
import { customerRouter } from "./customer-router";
import { orderRouter } from "./order-router";
import { restaurantRouter } from "./restaurant-router";

export const apiRouter = Router();

apiRouter.use(customerRouter);
apiRouter.use(restaurantRouter);
apiRouter.use(orderRouter);