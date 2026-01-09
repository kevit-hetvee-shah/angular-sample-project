import { ApiResponse } from '../../app/interfaces/common'
export interface LoginRequestInterface {
    username: string;
    password: string;
}

export interface LoginResponseInterface {
    access_token: string;
    id: number;
    username: string;
    city: string;
    state: string;
    landmark: string
}

export type LoginResponse = ApiResponse<LoginResponseInterface>;
