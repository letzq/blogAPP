import App from './App'
import pinia from './store'
import { useAuthStore } from './store/modules/auth'

// #ifndef VUE3
import Vue from 'vue'
import { PiniaVuePlugin } from 'pinia'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
Vue.use(PiniaVuePlugin)
App.mpType = 'app'
const app = new Vue({
  pinia,
  ...App
})
useAuthStore(pinia).initAuth()
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  app.use(pinia)
  useAuthStore(pinia).initAuth()
  return {
    app,
    pinia
  }
}
// #endif
