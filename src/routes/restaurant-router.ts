import { Router } from "express";
import { RestaurantController } from "../controllers/restaurant-controller";

export const restaurantRouter = Router();

restaurantRouter.post('/restaurants', RestaurantController.create);
restaurantRouter.get('/restaurants', RestaurantController.list);
restaurantRouter.get('/restaurants/:restaurantId', RestaurantController.get);
restaurantRouter.put('/restaurants/:restaurantId', RestaurantController.update);
restaurantRouter.delete('/restaurants/:restaurantId', RestaurantController.remove);