import { RegisterResponseInterface } from '../interfaces/register'
import { ApiResponse } from './common'

export interface ListUserInterface extends RegisterResponseInterface {
    id: number
}

export type ListUserResponse = ApiResponse<ListUserInterface[]>