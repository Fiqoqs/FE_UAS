import { createRouter, createWebHistory } from 'vue-router'
import Welcome from './views/Welcome.vue'
import Login from './views/Login.vue'
import Register from './views/Register.vue'
import Dashboard from './views/Dashboard.vue'

// Authentication guard
const requireAuth = (to, from, next) => {
    const token = localStorage.getItem('api_token')
    if (!token) {
        next('/login')
    } else {
        next()
    }
}

const routes = [
    {
        path: '/',
        name: 'Welcome',
        component: Welcome
    },
    {
        path: '/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/register',
        name: 'Register',
        component: Register
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: Dashboard,
        beforeEnter: requireAuth
    },
    // Redirects for compatibility
    {
        path: '/inventory',
        redirect: '/dashboard'
    },
    {
        path: '/workouts',
        redirect: '/dashboard'
    },
    {
        path: '/nutritions',
        redirect: '/dashboard'
    },
    {
        path: '/healthlogs',
        redirect: '/dashboard'
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
