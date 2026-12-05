import { createApp } from 'vue'
import App from './App.vue'
import {createRouter, createWebHistory} from "vue-router"
import Layout from './components/Layout.vue'
import UserRegister from './components/User/UserRegister.vue'
import UserLogin from './components/User/UserLogin.vue'
import DashboardLayout from './components/DashboardLayout.vue'
import ContactList from './components/Contact/ContactList.vue'
import UserProfile from './components/User/UserProfile.vue'
import UserLogout from './components/User/UserLogout.vue'
import ContactCreate from './components/Contact/ContactCreate.vue'
import ContactEdit from './components/Contact/ContactEdit.vue'
import ContactDetail from './components/Contact/ContactDetail.vue'
import AddressCreate from './components/Address/AddressCreate.vue'
import AddressEdit from './components/Address/AddressEdit.vue'

const router = createRouter({
    history:createWebHistory(),
    routes:[
        {
            path:"/",
            redirect:()=>{
                const token = localStorage.getItem('token')
                if (token) {
                    return "/dashboard/contacts"
                }
                return "/login"
            }
        },
        {
            path: '/',
            component: Layout,
            children:[
                {
                    path: "register",
                    component: UserRegister,
                    meta:{
                        guestOnly: true
                    }
                },
                {
                    path: "login",
                    component: UserLogin,
                    meta:{
                        guestOnly: true
                    }
                },
            ]
        },
        {
            path:"/dashboard",
            component: DashboardLayout,
            meta:{
                requiresAuth: true
            },
            children:[
                {
                    path:"contacts",
                    component: ContactList
                },
                {
                    path:"contacts/create",
                    component:ContactCreate
                },
                {
                    path:"contacts/:id/edit",
                    component:ContactEdit
                },
                {
                    path:"contacts/:id",
                    component:ContactDetail
                },
                {
                    path:"contacts/:id/addresses/create",
                    component:AddressCreate
                },
                {
                    path:"contacts/:id/addresses/:addressId/edit",
                    component:AddressEdit
                },
                {
                    path:"users/profile",
                    component: UserProfile
                },
                {
                    path:"users/logout",
                    component: UserLogout 
                }
            ]
        }
    ]
})


router.beforeEach((to, from, next)=>{
    const token = localStorage.getItem('token')

    if (to.meta.requiresAuth && !token ) {
        return next('/login')
    } 
    if (to.meta.guestOnly && token) {
        return next('/dashboard/contacts ')
    }

    next()


})

createApp(App).use(router).mount('#app')


// nextbikin user logout