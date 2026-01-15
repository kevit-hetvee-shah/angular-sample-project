import { ApiResponse } from "./common";
import { GetProductInterface } from "./product";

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

export type ListCompaniesResponse = ApiResponse<CompanyInterface[]>;

export type ListCompanyProductsResponse = ApiResponse<CompanyProductsInterface>;