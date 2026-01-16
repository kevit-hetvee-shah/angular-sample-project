export interface ApiResponse<T> {
    message: string;
    data: T;
    success: boolean;
    status_code: number
}

export interface ApiErrorResponse {
    message: string;
    details: object | string | any[];
    success: boolean;
    status_code: number;

}