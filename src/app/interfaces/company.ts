import { ApiResponse } from "./common";
import { GetProductInterface } from "./product";
import {PaginatedResponseInterface} from './pagination';
export interface CompanyInterface {
    name: string;
    id: string;
    description: string;
    website_url: string;
    logo_url: string;
}

export interface CompanyProductsInterface extends CompanyInterface {
    products: GetProductInterface[]
}

export type ListCompaniesResponse = ApiResponse<PaginatedResponseInterface<CompanyInterface>>;

export type ListCompanyProductsResponse = ApiResponse<PaginatedResponseInterface<CompanyProductsInterface>>;