<template>
	<div class="vote-panel-container">
		<!-- Votes -->
		<div class="vote-count">{{ votes }}</div>

		<!-- Buttons -->
		<v-btn-toggle
			v-model="selected"
			variant="plain"
			selected-class="selected-icon"
			class="vote-panel"
			@update:modelValue="log(selected)"
		>
			<!-- Like button -->
			<v-btn icon="mdi-arrow-up-thick" class="vote-button" />

			<!-- Dislike button -->
			<v-btn icon="mdi-arrow-down-thick" class="vote-button" />
		</v-btn-toggle>
	</div>
</template>

<script setup lang="ts">
import { type Ref, ref } from 'vue'

const props = defineProps({
	votes: {
		type: Number as () => number,
		required: true
	}
	// TODO: model?
})

const selected: Ref<number | undefined> = ref(undefined)

function log(s: number | undefined) {
	console.log(s)
}
</script>

<style scoped>
.vote-panel-container {
	display: flex;
	align-items: center;
	justify-content: center;
}

.vote-panel {
	flex-direction: column;
	align-items: center;
}

.vote-count {
	color: rgba(0, 0, 0, 0.7);
}

.vote-button {
	color: rgba(0, 0, 0, 0.87) !important;
}

.selected-icon {
	color: rgb(0, 123, 255) !important;
}
</style>
