<template>
	<div class="post-preview-container">
		<!-- Votes -->
		<vote-panel :votes="2" class="votes" />

		<!-- Preview -->
		<div style="width: 100%">
			<!-- Title -->
			<!-- TODO: it's a link -->
			<h2 class="mb-0">
				<router-link :to="`/post/${post.id}`" class="post-link">
					{{ post.title }}
				</router-link>
			</h2>

			<!-- Url -->
			<div v-if="post.url">{{ post.url }}</div>

			<!-- Information and links -->
			<div class="post-info">
				<secondary-button
					:text="post.user_name"
					type="user"
					:to="`user/${post.user_id}`"
					class="pr-2"
				/>
				<div>{{ ' to ' }}</div>
				<secondary-button
					:text="post.community_name"
					type="community"
					:to="`community/${post.community_id}`"
					class="px-2"
				/>
				<span>Created at {{ post.created_at }}</span>
			</div>

			<!-- Buttons -->
			<div class="post-info">
				<v-icon class="pr-2">mdi-comment-outline</v-icon
				><span>{{ post.num_comments }}</span>
				<v-btn :icon="post.user_saved ? 'mdi-star' : 'mdi-star-outline'" variant="flat" />
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import VotePanel from '@/components/buttons/VotePanel.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'

const props = defineProps({
	post: {
		type: Object,
		required: true
	}
})
</script>

<style scoped>
.post-preview-container {
	border-bottom: 1px solid #f4f4f4;
	display: flex;
}

.votes {
	flex: 0 0 auto;
}

.post-link {
	text-decoration: none;
	color: inherit;
}

.post-info {
	display: flex;
	align-items: center;
	width: 100%;
}

.post-info > * {
	width: fit-content;
}
</style>
