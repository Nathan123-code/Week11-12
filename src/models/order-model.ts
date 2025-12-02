export type OrderResponse = {
    id: number;
    itemCount: number;
    orderTime: Date;
    eta: Date;
    customerId: number;
    restaurantId: number;
}

export type CreateOrderRequest = {
    itemCount: number;
    customerId: number;
    restaurantId: number;
}