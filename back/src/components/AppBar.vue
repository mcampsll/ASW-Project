<template>
	<header>
		<v-app-bar density="comfortable" class="app-bar px-4">
			<!-- Title -->
			<router-link to="/" class="app-bar-title">
				<v-img src="/src/assets/images/programming_dev.png" :width="40" :height="40" />
				<h1 class="app-bar-title__text">programming.dev</h1>
			</router-link>

			<!-- Mid-bar buttons -->
			<!-- To communities -->
			<app-bar-button text="Communities" to="/communities" />

			<!-- To create post -->
			<app-bar-button text="Create Post" to="/posts/new" />

			<v-spacer />

			<!-- Right side buttons -->
			<!-- Icon button -->
			<app-bar-button icon="mdi-magnify" to="/search" />

			<!-- API key drop down -->
			<api-key-drop-down />
		</v-app-bar>
		<div class="app-bar-hidden" />
	</header>
</template>

<script setup lang="ts">
import AppBarButton from '@/components/buttons/AppBarButton.vue'
import ApiKeyDropDown from '@/components/ApiKeyDropDown.vue'
</script>

<style scoped>
.app-bar > * {
	height: 56px;
}

.app-bar-hidden {
	height: 56px;
}

.app-bar-title {
	display: flex;
	align-items: center;
	padding: 8px 8px 8px 0;
	text-decoration: none;
	color: rgb(33, 37, 41);
}

.app-bar-title__text {
	font-size: 24px;
	display: flex;
	align-items: center;
	padding: 0 4px;
}
</style>
