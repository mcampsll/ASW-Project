<template>
	<router-link
		:to="to"
		class="app-bar-button"
		:class="{
			'app-bar-button__current': router.currentRoute.value.path === to
		}"
	>
		<v-icon v-if="icon" :icon="icon" />
		<span v-else>
			{{ text }}
		</span>
	</router-link>
</template>

<script setup lang="ts">
import router from '@/router'

const props = defineProps({
	to: {
		type: String as () => string,
		required: true
	},
	text: {
		type: String as () => string,
		required: false
	},
	icon: {
		type: String as () => string,
		required: false
	}
})
</script>

<style scoped>
.app-bar-button {
	padding: 0 8px;
	text-decoration: none;
	color: #6c757d;
	font-size: 16px;
	height: 100%;
	display: flex;
	align-items: center;
}

.app-bar-button:hover > * {
	color: #212529;
}

.app-bar-button__current {
	color: #212529;
}
</style>
