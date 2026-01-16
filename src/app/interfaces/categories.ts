import { ApiResponse } from "./common";
import { GetProductInterface } from "./product"
import { PaginatedResponseInterface } from "./pagination";

export interface CategoryInterface {
    id: number;
    name: string;
    description: string;
}

export interface CategoryProductInterface extends CategoryInterface {
    products: GetProductInterface[];
}

export type ListCategoriesResponse = ApiResponse<PaginatedResponseInterface<CategoryInterface>>;

export type ListCategoryProductsResponse = ApiResponse<CategoryProductInterface>;