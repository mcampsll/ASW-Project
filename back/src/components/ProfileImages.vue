<template>
	<div>
		<!-- Banner -->
		<v-img v-if="banner" :src="banner" :cover="true" class="banner rounded">
			<template v-slot:placeholder>
				<div class="banner-placeholder rounded d-flex align-center justify-center">
					<v-progress-circular color="grey-lighten-4" indeterminate></v-progress-circular>
				</div>
			</template>
			<template v-slot:error>
				<div class="banner-placeholder rounded" />
			</template>
		</v-img>
		<div v-else class="banner banner-placeholder rounded" />

		<!-- Avatar -->
		<v-avatar v-if="avatar" :image="avatar" :size="140" class="avatar" />
		<v-avatar v-else icon="mdi-account-group" :size="140" class="avatar" />
	</div>
</template>

<script setup lang="ts">
const props = defineProps({
	avatar: {
		type: String as () => string | null,
		required: false
	},
	banner: {
		type: String as () => string | null,
		required: false
	}
})
</script>

<style scoped>
.banner {
	height: 270px;
	width: 100%;
	background-color: #c1c1c1;
}

.banner-placeholder {
	background: linear-gradient(225deg, hsla(339, 100%, 55%, 1) 0%, hsla(33, 94%, 57%, 1) 100%);
	height: 270px;
	width: 100%;
}

.avatar {
	margin-left: 20px;
	margin-top: -70px;
	background-color: #fbfbfb;
	font-size: 70px;
	color: rgb(0, 123, 117);
}
</style>
