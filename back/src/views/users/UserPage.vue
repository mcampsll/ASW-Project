<template>
	<div>
		<!-- Banner and avatar -->
		<profile-images :avatar="user.user_avatar" :banner="user.user_banner" />

		<!-- Information -->
		<h2 v-if="user.name" class="mb-0 mt-2">{{ user.name }}</h2>
		<span class="secondary-text">{{ user.username }}</span>
		<span class="secondary-text">Joined {{ user.created_at }}</span>

		<!-- TODO: num posts, num comments -->

		<!-- Buttons -->
		<div class="mt-4">
			<toggle-button :options="content" class="mr-2" />
			<!-- TODO -->
		</div>
	</div>
</template>

<script setup lang="ts">
import ToggleButton from '@/components/buttons/ToggleButton.vue'
import ProfileImages from '@/components/ProfileImages.vue'

const user = {
	id: 1,
	username: 'oscar95',
	name: 'Oscar',
	bio: 'En el bar de la FIB',
	user_avatar:
		'https://static.vecteezy.com/system/resources/thumbnails/002/002/403/small/man-with-beard-avatar-character-isolated-icon-free-vector.jpg',
	user_banner:
		'https://www.shutterstock.com/shutterstock/photos/1606922191/display_1500/stock-vector-printed-word-boss-stock-vector-illustration-isolated-on-white-background-1606922191.jpg',
	created_at: '2/12/2023'
}

const content = ['Posts', 'Comments', 'Saved posts', 'Saved comments']
</script>

<style scoped>
.secondary-text {
	display: block;
	color: rgba(73, 80, 87, 0.75);
}
</style>
