import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import Menu from '../components/Menu.vue'
import CompanyView from '../views/CompanyView.vue'
import CompanyForm from '../views/CompanyFormPage.vue'
import PropertyFormView from '../views/PropertyFormView.vue'
import PropertyView from '../views/PropertyView.vue'
import DocumentTypeView from '../views/DocumentTypeView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Menu,
      children: [
        { path: '', component: HomeView },
        { path: '/company', component: CompanyView },
        { path: '/company-form', component: CompanyForm },
      ]
    },
    {
      path: '/',
      component: Menu,
      children: [
        { path: '/property-form', component: PropertyFormView },
        { path: '/property', component: PropertyView },
      ]
    },
    {
      path: '/',
      component: Menu,
      children: [
        { path: '/documentType', component: DocumentTypeView },
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
  ],
})

export default router
