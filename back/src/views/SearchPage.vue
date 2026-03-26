<template>
	<div>
		<h2>Search</h2>

		<toggle-button :options="content" class="mr-2" />
		<v-form class="submit-form">
			<v-text-field
				label="Search"
				variant="outlined"
				color="rgba(246, 177, 142, 0.96)"
				type="text"
			/>
			<primary-button text="Search" />
		</v-form>
	</div>
</template>

<script setup lang="ts">
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import ToggleButton from '@/components/buttons/ToggleButton.vue'

const content = ['Posts', 'Comments']
</script>

<style scoped>
.submit-form {
	display: flex;
	justify-content: center;
	flex-direction: column;
	width: 60%;
}
</style>
