<template>
	<v-btn
		v-if="to"
		variant="flat"
		:slim="true"
		:to="to"
		:disabled="disabled"
		:ripple="false"
		class="text-none secondary-button-link pa-0"
		:class="{
			'orange-button-link': type === 'community',
			'blue-button-link': type === 'user',
			'secondary-button-link-disabled': disabled
		}"
	>
		<v-img
			v-if="img"
			:src="img"
			aspect-ratio="1/1"
			:width="24"
			:height="24"
			:cover="true"
			class="rounded secondary-button-image"
		/>
		<span>{{ text }}</span>
	</v-btn>
	<v-btn
		v-else
		variant="flat"
		:slim="true"
		:disabled="disabled"
		:ripple="false"
		class="text-none secondary-button-link pa-0"
		:class="{
			'orange-button-link': type === 'community',
			'blue-button-link': type === 'user',
			'secondary-button-link-disabled': disabled
		}"
	>
		<v-img
			v-if="img"
			:src="img"
			aspect-ratio="1/1"
			:width="24"
			:height="24"
			:cover="true"
			class="rounded secondary-button-image"
		/>
		<span>{{ text }}</span>
	</v-btn>
</template>

<script setup lang="ts">
const props = defineProps({
	to: {
		type: String as () => string,
		required: false
	},
	text: {
		type: String as () => string,
		required: true
	},
	img: {
		type: String as () => string,
		required: false
	},
	disabled: {
		type: Boolean as () => boolean,
		required: false,
		default: false
	},
	type: {
		type: String as () => string,
		default: 'community'
	}
})
</script>

<style scoped>
.secondary-button-link {
	display: flex;
	justify-content: left;
	text-decoration: none;
	text-align: left;
	letter-spacing: unset;
	cursor: pointer;
	width: 100%;
	min-width: unset !important;
}

.orange-button-link {
	color: rgb(241, 100, 30);
	background: none !important;
}

.orange-button-link:hover {
	color: rgb(193, 80, 24);
	background: none !important;
}

.blue-button-link {
	color: rgba(31, 108, 194, 0.9);
	background: none !important;
}

.blue-button-link:hover {
	color: rgb(31, 108, 194);
	background: none !important;
}

.secondary-button-link:hover :deep(*) {
	background: none !important;
}

.secondary-button-link-disabled {
	color: rgb(78, 85, 91);
	background: none !important;
	background-color: transparent;
	cursor: default;
}

.secondary-button-link-disabled:hover {
	background: none !important;
}

.secondary-button-link-disabled:hover :deep(*) {
	background: none !important;
}

.secondary-button-link-disabled :deep(*) {
	background: none !important;
}

.secondary-button-image {
	flex: 0 0 auto;
	margin-right: 4px;
}
</style>
