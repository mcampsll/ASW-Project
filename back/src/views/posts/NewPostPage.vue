<template>
	<div>
		<h2>Create post</h2>

		<v-form class="submit-form">
			<v-text-field
				label="Title"
				variant="outlined"
				color="rgba(246, 177, 142, 0.96)"
				type="text"
			/>
			<v-text-field
				label="URL"
				variant="outlined"
				color="rgba(246, 177, 142, 0.96)"
				type="url"
			/>
			<v-textarea label="Body" variant="outlined" color="rgba(246, 177, 142, 0.96)" />
			<v-select label="Community" variant="outlined" color="rgba(246, 177, 142, 0.96)" />
			<primary-button text="Create post" />
		</v-form>
	</div>
</template>

<script setup lang="ts">
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
</script>

<style scoped>
.submit-form {
	display: flex;
	justify-content: center;
	flex-direction: column;
	width: 60%;
}
</style>
