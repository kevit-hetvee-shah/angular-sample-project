import { ApiResponse } from "./common";

export interface RegisterRequestInterface {
    username: string;
    password: string;
    confirm_password: string;
    city: string;
    state: string;
    landmark: string;
}

export interface RegisterResponseInterface {
    username: string,
    city: string;
    state: string;
    landmark: string;
}

export type RegisterUserResponse = ApiResponse<RegisterResponseInterface>;