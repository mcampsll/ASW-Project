import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import CommunitiesPage from '@/views/communities/CommunitiesPage.vue'
import NewPostPage from '@/views/posts/NewPostPage.vue'
import SearchPage from '@/views/SearchPage.vue'
import CommunityPage from '@/views/communities/CommunityPage.vue'
import NewCommunityPage from '@/views/communities/NewCommunityPage.vue'
import PostPage from '@/views/posts/PostPage.vue'
import EditPostPage from '@/views/posts/EditPostPage.vue'
import EditUserPage from '@/views/users/EditUserPage.vue'
import UserPage from '@/views/users/UserPage.vue'
// import HomeView from '../views/demo/HomeView.vue'

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		// {
		// 	path: '/',
		// 	name: 'home',
		// 	component: HomeView
		// },
		// {
		// 	path: '/about',
		// 	name: 'about',
		// 	// route level code-splitting
		// 	// this generates a separate chunk (About.[hash].js) for this route
		// 	// which is lazy-loaded when the route is visited.
		// 	component: () => import('../views/demo/AboutView.vue')
		// }

		// Misc
		{
			path: '/',
			name: 'home',
			component: HomePage
		},
		{
			path: '/search',
			name: 'search',
			component: SearchPage
		},
		// Communities
		{
			path: '/communities',
			name: 'communities',
			component: CommunitiesPage
		},
		{
			path: '/communities/new',
			name: 'create-community',
			component: NewCommunityPage
		},
		{
			path: '/community/:id',
			name: 'community',
			component: CommunityPage
		},
		// Posts
		{
			path: '/posts/new',
			name: 'create-post',
			component: NewPostPage
		},
		{
			path: '/post/:id/edit',
			name: 'edit-post',
			component: EditPostPage
		},
		{
			path: '/post/:id',
			name: 'post',
			component: PostPage
		},
		// Users
		{
			path: '/user/:id/edit',
			name: 'edit-user',
			component: EditUserPage
		},
		{
			path: '/user/:id',
			name: 'user',
			component: UserPage
		}
	]
})

export default router
