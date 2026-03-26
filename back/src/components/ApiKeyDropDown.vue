<template>
	<v-select
		label="API key"
		:items="items"
		:model-value="val"
		:clearable="true"
		density="compact"
		variant="outlined"
		placeholder="Choose an API key"
		hide-details
		hide-no-data
		class="api-key-drop-down"
		@update:modelValue="updateApiKey"
	/>
</template>

<script setup lang="ts">
import { ApplicationController } from '@/controllers/ApplicationController'
import { Ref, ref } from 'vue'
import AuthService from '@/services/AuthService'

/**
 * The current application controller instance.
 */
const applicationController: ApplicationController = ApplicationController.get()

/**
 * The possible API keys to choose.
 */
const items: Ref<string[]> = applicationController.apiKeys

const initialKey = AuthService.getApiKey()

/**
 * The drop-down model value.
 */
const val: Ref<string | undefined> = ref(initialKey ? initialKey : undefined)

/**
 * Updates the current API key for the application.
 */
function updateApiKey(key: string | null) {
	console.log(key)
	if (!key) {
		AuthService.logout()
		val.value = undefined
	} else {
		AuthService.login(key)
		const newKey = AuthService.getApiKey()
		val.value = newKey ? newKey : undefined
	}
}
</script>

<style scoped>
.api-key-drop-down {
	align-self: flex-start;
	padding-top: 8px;
	max-width: 400px;
}

.api-key-drop-down :deep(label) {
	color: #6c757d;
	opacity: 1;
}

.api-key-drop-down:hover :deep(label) {
	color: #212529;
	opacity: 1;
}

.api-key-drop-down :deep(i) {
	color: #6c757d;
	opacity: 1;
}

.api-key-drop-down:hover :deep(i) {
	color: #212529;
	opacity: 1;
}
</style>
