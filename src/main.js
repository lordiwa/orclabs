// main.js
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Home from './views/Home.vue'
import Demo from './views/Demo.vue'
import Contact from './views/Contact.vue'
import './assets/style.css'

// Configuración de rutas
const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/demo', name: 'Demo', component: Demo },
    { path: '/contact', name: 'Contact', component: Contact }
]

// Crear router
const router = createRouter({
    history: createWebHistory(),
    routes
})

// Crear y montar la aplicación
const app = createApp(App)
app.use(router)
app.mount('#app')