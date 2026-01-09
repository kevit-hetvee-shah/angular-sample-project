import { ApiResponse } from "./common";

export interface CreateProductInterface {
    name: string;
    price: number;
    image_url: string;
    description: string;
}

export interface GetProductInterface extends CreateProductInterface {
    id: number;
}

export interface ListProductsInterface {
    data: GetProductInterface[]
}

export type ListProductResponse = ApiResponse<GetProductInterface[]>