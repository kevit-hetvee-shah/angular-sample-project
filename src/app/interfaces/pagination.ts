export interface PaginationInterface {
    page: number;
    page_size: number;
    total: number;
    total_pages: number
}

export interface PaginatedResponseInterface<T> {
    items: T[],
    pagination: PaginationInterface
}