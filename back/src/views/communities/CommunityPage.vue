<template>
	<div>
		<!-- Banner and avatar -->
		<profile-images :avatar="community.community_avatar" :banner="community.community_banner" />

		<!-- Information -->
		<h2 v-if="community.name" class="mb-0 mt-2">{{ community.name }}</h2>
		<span class="community-identifier">{{ community.identifier }}</span>

		<!-- Buttons -->
		<div class="mt-4">
			<toggle-button :options="content" class="mr-2" />
			<toggle-button :options="filter" />
		</div>
	</div>
</template>

<script setup lang="ts">
// TODO: get community en funció del id del route param

import ProfileImages from '@/components/ProfileImages.vue'
import ToggleButton from '@/components/buttons/ToggleButton.vue'

const content = ['Posts', 'Comments']
const filter = ['New', 'Old', 'Most comments', 'Top all time']

const community = {
	id: 1,
	identifier: 'C1ID',
	name: 'Community name 2',
	community_avatar: 'https://www.hogarmania.com/archivos/202209/toyger-de-cerca-XxXx80.jpg',
	community_banner:
		'https://images.unsplash.com/photo-1614851099175-e5b30eb6f696?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJhbm5lcnxlbnwwfHwwfHx8MA%3D%3D',
	num_posts: 3,
	num_comments: 2,
	num_subscribers: 1
}

const posts = [
	{
		id: 0,
		title: 'First post',
		url: null,
		body: 'This is my first post',
		user_id: 0,
		community_id: 1,
		comments: 2,
		likes: {
			positive: 2,
			negative: 0
		}
	},
	{
		id: 1,
		title: 'Second post',
		url: 'https://www.google.com',
		body: 'This is my second post',
		user_id: 0,
		community_id: 1,
		comments: 0,
		likes: {
			positive: 4,
			negative: 1
		}
	},
	{
		id: 2,
		title: 'Third post',
		url: null,
		body: 'This is my third post',
		user_id: 0,
		community_id: 1,
		comments: 0,
		likes: {
			positive: 1,
			negative: 3
		}
	}
]

const comments = [
	{
		id: 0,
		body: 'This is my first comment',
		post_id: 0,
		user_id: 0,
		replies: [
			{
				id: 1,
				body: 'This is my second comment',
				post_id: 0,
				user_id: 0,
				replies: 1,
				likes: {
					positive: 3,
					negative: 0
				}
			}
		],
		likes: {
			positive: 3,
			negative: 0
		}
	}
]
</script>

<style scoped>
.community-identifier {
	color: rgba(73, 80, 87, 0.75);
}
</style>
