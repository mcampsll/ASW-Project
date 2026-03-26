<template>
	<div>
		<h2>Create community</h2>

		<v-form class="submit-form">
			<v-text-field
				label="Identifier"
				variant="outlined"
				color="rgba(246, 177, 142, 0.96)"
				type="text"
			/>
			<v-text-field
				label="Name"
				variant="outlined"
				color="rgba(246, 177, 142, 0.96)"
				type="url"
			/>
			<v-file-input
				label="Avatar"
				variant="outlined"
				color="rgba(246, 177, 142, 0.96)"
				:clearable="true"
			/>
			<v-file-input
				label="Banner"
				variant="outlined"
				color="rgba(246, 177, 142, 0.96)"
				:clearable="true"
			/>
			<primary-button text="Create community" />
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
