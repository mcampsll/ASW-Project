import './assets/main.css'

// Vue
import { createApp } from 'vue'
import App from './App.vue'

// Vue router
import router from './router'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// MDI icons
import '@mdi/font/css/materialdesignicons.css' // Ensure you are using css-loader

const vuetify = createVuetify({
	icons: {
		defaultSet: 'mdi'
	},
	components,
	directives
})

const app = createApp(App)
app.use(router)
app.use(vuetify)
app.mount('#app')
