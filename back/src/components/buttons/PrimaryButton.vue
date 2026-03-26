<template>
	<v-btn v-if="to" :to="to" :color="getColor()" class="text-none primary-button" variant="flat">
		{{ text }}
	</v-btn>
	<v-btn v-else :color="getColor()" class="text-none primary-button" variant="flat">
		{{ text }}
	</v-btn>
</template>

<script setup lang="ts">
const props = defineProps({
	to: {
		type: String as () => string,
		required: false
	},
	type: {
		type: String as () => string,
		required: false,
		default: 'good'
	},
	text: {
		type: String as () => string,
		required: true
	}
})

function getColor() {
	switch (props.type) {
		case 'bad':
			return 'rgb(135, 50, 8)'
		case 'good':
			return 'rgb(31, 179, 92)'
		default:
			return 'rgb(31, 179, 92)'
	}
}
</script>

<style scoped>
.primary-button {
	letter-spacing: unset;
	height: 40px !important;
}
</style>
