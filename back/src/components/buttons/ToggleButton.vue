<template>
	<v-btn-toggle
		v-model="model"
		:mandatory="true"
		color="rgb(0, 168, 70)"
		class="toggle-button-group mb-2"
	>
		<v-btn
			v-for="(option, optionIndex) of options"
			:key="`option-${optionIndex}`"
			density="compact"
			:ripple="false"
			class="text-none toggle-button"
		>
			{{ option }}
		</v-btn>
	</v-btn-toggle>
</template>

<script setup lang="ts">
import { ref, type Ref } from 'vue'

const props = defineProps({
	options: {
		type: Array as () => string[],
		required: true
	}
})

const model: Ref<number[]> = ref([0])
</script>

<style scoped>
.toggle-button-group {
	max-height: 40px;
	border: 1px solid rgb(0, 168, 70);
}

.toggle-button {
	letter-spacing: unset;
	color: rgb(0, 168, 70);
}

.toggle-button .v-btn--active {
	color: white;
}
</style>
