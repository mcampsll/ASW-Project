import UserService, { type User } from '@/services/UserService'
import { type AxiosResponse } from 'axios'
import type { Ref } from 'vue'
import { ref } from 'vue'

/**
 * Singleton class used as the application controller.
 */
export class ApplicationController {
	/**
	 * The single instance of the application controller.
	 * @private
	 */
	private static controller: ApplicationController | undefined

	/**
	 * Hardcoded API keys that we will be capable to use to call our API.
	 */
	public apiKeys: Ref<string[]> = ref([])

	/**
	 * The current API key which is being used.
	 * @private
	 */
	private currentApiKey: string | undefined

	/**
	 * The getter of the application controller.
	 */
	public static get(): ApplicationController {
		if (!ApplicationController.controller) {
			ApplicationController.controller = new ApplicationController()
		}
		return ApplicationController.controller
	}

	/**
	 * Return a list with the API keys that we will be capable to use to call our API.
	 */
	public async getApiKeys(): Promise<void> {
		try {
			const response = await UserService.getAllUsers()
			const users: User[] = response.data.users
			this.apiKeys.value = users.map((user) => user.api_key)
			console.log('Users', users)
			console.log(users.map((user) => user.api_key))
		} catch (e) {}
		// const users = await UserService.getAllUsers().then(response => response);
		// return users.map(user => user.api_key)
		// console.log()
	}

	/**
	 * Returns the current active API key.
	 */
	public getCurrentApiKey(): string | undefined {
		return this.currentApiKey
	}

	/**
	 * Set an active API key.
	 */
	public setCurrentApiKey(key: string | undefined): boolean {
		if (key && this.apiKeys.value.includes(key)) {
			this.currentApiKey = key
			return true
		}
		this.currentApiKey = undefined
		return false
	}

	/**
	 * Private constructor for the application controller to make it a singleton.
	 * @private
	 */
	private constructor() {
		this.getApiKeys()
	}
}
