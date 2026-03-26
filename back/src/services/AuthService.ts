import UserService, { type User } from './UserService'

let apiKey: string | null = window.localStorage.getItem('apiKey')
let current_userId: number | null

export default {
	async login(token: string, user?: User): void {
		if (this.isAuthenticated()) this.logout()
		apiKey = token
		window.localStorage.setItem('apiKey', token)
		//window.localStorage.setItem('userId', String(user.id));
		//current_userId = user.id;
		//console.log(current_userId)
	},

	logout(): void {
		window.localStorage.removeItem('apiKey')
		apiKey = null
		current_userId = null
	},

	getApiKey(): string | null {
		return apiKey
	},

	getCurrentUser(): number | null {
		return current_userId
	},

	isAuthenticated(): boolean {
		return apiKey != null || localStorage.getItem('apiKey') != null
	}
}
