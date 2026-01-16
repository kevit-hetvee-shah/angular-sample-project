import { ApiResponse } from "./common";
import { PaginatedResponseInterface } from './pagination';
export interface CreateProductInterface {
    name: string;
    price: number;
    image_url: string;
    description: string;
}

export interface GetProductInterface extends CreateProductInterface {
    id: number;
}

export interface ProductDetailInterface extends GetProductInterface {
    detail_description: string;
    discount: number;
    category: string;
    company: string;
    color: string;
    extra_images: Array<string>
}

export type ListProductResponse = ApiResponse<PaginatedResponseInterface<GetProductInterface>>

export type GetProductResponse = ApiResponse<ProductDetailInterface>