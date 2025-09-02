import { createRouter, createWebHashHistory } from "vue-router"
import UsersList from '../views/UsersList.vue'
import UserDetail from '../views/UserDetail.vue'
import Todos from '../views/Todos.vue'


const routes = [
    { path: '/', redirect: '/users' },
    { path: '/users', component: UsersList },
    { path: '/users/:id', component: UserDetail, props: true },
    { path: '/todos', component: Todos },
    { path: '/calc', component: () => import("../views/Calculator.vue") } // лейзи лоудинг

]

export const router = createRouter({
    history: createWebHashHistory(),
    routes
})