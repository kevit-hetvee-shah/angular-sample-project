import { ApiResponse } from "./common";
import { GetProductInterface } from "./product"

export interface CategoryInterface {
    id: number;
    name: string;
    description: string;
}

export interface CategoryProductInterface extends CategoryInterface {
    products: GetProductInterface[];
}

export type ListCategoriesResponse = ApiResponse<CategoryInterface[]>;

export type ListCategoryProductsResponse = ApiResponse<CategoryProductInterface>;