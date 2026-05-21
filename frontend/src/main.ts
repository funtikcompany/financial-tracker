import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { router } from './router'
import { vuetify } from './plugins/vuetify'
import { setupInterceptors } from './axios/interceptors'

import './styles/main.scss'

const app = createApp(App)

app.use(createPinia())
app.use(vuetify)

// interceptor'и до встановлення роутера, щоб усі запити (зокрема стартовий
// рефреш у navigation guard) проходили через них
setupInterceptors(router)

app.use(router)

// guard виконує тихий рефреш; чекаємо завершення стартової навігації,
// щоб не показати голий RouterView до відновлення сесії
router.isReady().then(() => {
  app.mount('#app')
})
