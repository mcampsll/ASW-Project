<template>
	<div>
		<!-- Title -->
		<h2>List of communities</h2>

		<!-- Buttons -->
		<!-- TODO: reactive current user -->
		<div v-if="currentUser" class="header-buttons">
			<toggle-button :options="toggleOptions" class="mr-2" />
			<primary-button to="/communities/new" text="Create community" type="good" />
		</div>

		<!-- Table -->
		<table class="communities-table">
			<thead class="communities-table-head">
				<tr class="communities-table-row">
					<th><strong>Name</strong></th>
					<th><strong>Subscribers</strong></th>
					<th><strong>Posts</strong></th>
					<th><strong>Comments</strong></th>
					<th></th>
				</tr>
			</thead>

			<tbody>
				<!-- TODO: function for subscriptions -->
				<!-- TODO: reactive current user -->
				<tr
					v-for="(community, communityIndex) of communities"
					:key="`community-${communityIndex}`"
					class="communities-table-row communities-table-hover-highlight"
				>
					<td>
						<orange-button
							v-if="community.identifier && community.name"
							:to="`/community/${community.id}`"
							:text="community.name"
							:img="community.community_avatar"
						/>
					</td>
					<td>{{ community.num_subscribers }}</td>
					<td>{{ community.num_posts }}</td>
					<td>{{ community.num_comments }}</td>
					<td v-if="currentUser && isSubscribedTo(community.id)">
						<orange-button text="Unsubscribe" />
					</td>
					<td v-else>
						<orange-button
							:to="`/community/${community.id}`"
							text="Subscribe"
							:disabled="!currentUser"
						/>
					</td>
				</tr>
			</tbody>
		</table>
	</div>
</template>

<script setup lang="ts">
import OrangeButton from '@/components/buttons/SecondaryButton.vue'
import { ApplicationController } from '@/controllers/ApplicationController'
import { ref, type Ref } from 'vue'
import ToggleButton from '@/components/buttons/ToggleButton.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

const applicationController = ApplicationController.get()

const currentUser: Ref<string | undefined> = ref(ApplicationController.get().getCurrentApiKey())

// TODO: watcher for current user

const toggleOptions: string[] = ['Local', 'Subscribed']

const communities = [
	{
		id: 0,
		identifier: 'C0ID',
		name: 'Community name 1',
		num_subscribers: 2,
		num_posts: 3,
		num_comments: 5,
		community_avatar: 'https://www.hogarmania.com/archivos/202209/toyger-de-cerca-XxXx80.jpg'
	},
	{
		id: 1,
		identifier: 'C1ID',
		name: 'Community name 2',
		num_subscribers: 1,
		num_posts: 3,
		num_comments: 2,
		community_avatar: 'https://www.hogarmania.com/archivos/202209/toyger-de-cerca-XxXx80.jpg'
	},
	{
		id: 2,
		identifier: 'C2ID',
		name: 'Community name 3',
		num_subscribers: 2,
		num_posts: 4,
		num_comments: 3,
		community_avatar: 'https://www.hogarmania.com/archivos/202209/toyger-de-cerca-XxXx80.jpg'
	}
]

const subscribed = [
	{
		id: 1,
		identifier: 'C1ID',
		name: 'Community name 2',
		num_subscribers: 1,
		num_posts: 3,
		num_comments: 2,
		community_avatar: 'https://www.hogarmania.com/archivos/202209/toyger-de-cerca-XxXx80.jpg'
	}
]

/**
 * Check if the current user is subscribed to the community with the specified community id.
 *
 * @param communityId
 */
function isSubscribedTo(communityId: number) {
	let isSubscribed = false

	if (subscribed) {
		for (let i = 0; !isSubscribed && i < subscribed.length; ++i) {
			if (subscribed[i].id === communityId) {
				isSubscribed = true
			}
		}
	}

	return isSubscribed
}

function filterBy(val: number): void {
	// TODO
}
</script>

<style scoped>
.communities-table {
	width: 100%;
	caption-side: bottom;
	border-collapse: collapse;
	text-indent: initial;
	border-spacing: 2px;
	font-size: 15px;
	text-align: left;
	color: rgb(73, 80, 87);
}

.communities-table-head {
	vertical-align: bottom;
}

.communities-table-row {
	border-bottom: 1px solid rgb(73, 80, 87, 0.25);
}

.communities-table-hover-highlight:hover {
	background-color: rgb(239, 239, 239);
}

.communities-table-row > td,
.communities-table-row > th {
	padding: 4px;
}

.communities-table-row > td {
	height: 36px;
}

.header-buttons {
	display: flex;
}
</style>
