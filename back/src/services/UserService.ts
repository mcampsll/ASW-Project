import axios, { type AxiosResponse } from 'axios'

const BASE_URL = 'http://localhost:3000'

export interface User {
	id: number
	username: string
	name: string
	bio: string | null
	user_avatar?: string | null
	user_banner?: string | null
	email: string
	created_at: string
	updated_at: string
	api_key: string
}

export default {
	async getAllUsers(): Promise<AxiosResponse<{ users: User[] }>> {
		return await axios.get<{ users: User[] }>(`${BASE_URL}/users`)
	},

	async getUserById(id: number): Promise<AxiosResponse<{ user: User }>> {
		return await axios.get<{ user: User }>(`${BASE_URL}/users/${id}`)
	},

	async getUserByToken(token: string): Promise<AxiosResponse<{ user: User }>> {
		return await axios.get<{ user: User }>(`${BASE_URL}/user/${token}`)
	},

	async createUser(userData: Partial<User>): Promise<AxiosResponse<{ user: User }>> {
		return await axios.post<{ user: User }>(`${BASE_URL}/users`, { user: userData })
	},

	deleteUser(id: number, token: string): Promise<AxiosResponse<{ message: string }>> {
		const config = {
			headers: {
				Authorization: `Bearer ${token}`
			}
		}
		return axios.delete(`${BASE_URL}/users/${id}`)
	},

	updateUser(id: number, userData: Partial<User>, token: string): Promise<AxiosResponse<any>> {
		const config = {
			headers: {
				Authorization: `Bearer ${token}`
			}
		}
		return axios.put(`${BASE_URL}/users/${id}`, token)
	}
}
