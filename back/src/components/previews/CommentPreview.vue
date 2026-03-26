<template>
	<div class="comment-preview-container">
		<!-- Votes -->
		<vote-panel :votes="2" class="votes" />

		<!-- Preview -->
		<div style="width: 100%">
			<!-- Information and links -->
			<div class="comment-info">
				<secondary-button
					:text="comment.user_name"
					type="user"
					:to="`user/${comment.user_id}`"
					class="pr-2"
				/>
				<div>{{ ' to ' }}</div>
				<secondary-button
					:text="comment.community_name"
					type="community"
					:to="`community/${comment.community_id}`"
					class="px-2"
				/>
				<span>Created at {{ comment.created_at }}</span>
			</div>

			<!-- Body -->
			<div class="comment-body">
				{{ comment.body }}
			</div>

			<!-- Buttons -->
			<v-btn :icon="comment.user_saved ? 'mdi-star' : 'mdi-star-outline'" variant="flat" />
		</div>
	</div>
</template>

<script setup lang="ts">
import VotePanel from '@/components/buttons/VotePanel.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'

const props = defineProps({
	comment: {
		type: Object,
		required: true
	}
})
</script>

<style scoped>
.comment-preview-container {
	border-bottom: 1px solid #f4f4f4;
	display: flex;
}

.votes {
	flex: 0 0 auto;
}

.comment-body {
	color: inherit;
}

.comment-info {
	display: flex;
	align-items: center;
	width: 100%;
}

.comment-info > * {
	width: fit-content;
}
</style>
