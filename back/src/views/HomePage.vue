<template>
	<div>
		<!-- Buttons -->
		<div>
			<toggle-button :options="content" class="mr-2" />
			<toggle-button :options="filter" class="mr-2" />
			<toggle-button :options="communityFilter" />
		</div>

		<!-- Posts -->
		<post-preview v-for="(post, postIndex) of posts" :key="`post-${postIndex}`" :post="post" />
	</div>
</template>

<script setup lang="ts">
import ToggleButton from '@/components/buttons/ToggleButton.vue'
import PostPreview from '@/components/previews/PostPreview.vue'

const content = ['Posts', 'Comments']
const filter = ['New', 'Old', 'Most comments', 'Top all time']
const communityFilter = ['Local', 'Subscribed']

const posts = [
	{
		id: 0,
		title: 'First post',
		url: null,
		body: 'This is my first post',
		user_id: 0,
		user_name: 'Oscar',
		community_name: 'CommunityName',
		community_id: 1,
		likes: {
			positive: 2,
			negative: 0,
			user_like: true
		},
		created_at: '2/12/2022',
		num_comments: 2,
		user_saved: true
	},
	{
		id: 1,
		title: 'Second post',
		url: 'https://www.google.com',
		body: 'This is my second post',
		user_id: 0,
		community_id: 1,
		user_name: 'Oscar',
		community_name: 'CommunityName',
		comments: 0,
		likes: {
			positive: 4,
			negative: 1,
			user_like: true
		},
		created_at: '2/12/2022',
		num_comments: 2,
		user_saved: false
	},
	{
		id: 2,
		title: 'Third post',
		url: null,
		body: 'This is my third post',
		user_id: 0,
		community_id: 1,
		user_name: 'Oscar',
		community_name: 'CommunityName',
		comments: 0,
		likes: {
			positive: 1,
			negative: 3,
			user_like: null
		},
		created_at: '2/12/2022',
		num_comments: 2,
		user_saved: false
	}
]
</script>

<style scoped></style>
