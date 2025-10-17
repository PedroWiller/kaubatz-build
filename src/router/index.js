import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import Menu from '../components/Menu.vue'
import CompanyView from '../views/CompanyView.vue'
import CompanyForm from '../views/CompanyFormPage.vue'
import PropertyFormView from '../views/PropertyFormView.vue'
import PropertyView from '../views/PropertyView.vue'
import DocumentTypeView from '../views/DocumentTypeView.vue'
import DocumentTypeForm from '../views/DocumentTypeForm.vue'
import DocumentView from '../views/DocumentView.vue'
import DocumentForm from '../views/DocumentForm.vue'
import { useAuth } from '../auth/useAuth'

const routes = [
    {
      path: '/',
      name: 'home',
      component: Menu,
      meta: { requiresAuth: true },
      children: [
        { path: '', component: HomeView,meta: { requiresAuth: true } },
        { path: '/company', component: CompanyView, meta: { requiresAuth: true }, },
        { path: '/company-form', component: CompanyForm, meta: { requiresAuth: true }, },

      ]
    },
    {
      path: '/',
      component: Menu,
            meta: { requiresAuth: true },
      children: [
        { path: '/property-form', component: PropertyFormView, meta: { requiresAuth: true }, },
        { path: '/property', component: PropertyView, meta: { requiresAuth: true }, },
      ]
    },
    {
      path: '/',
      component: Menu,
            meta: { requiresAuth: true },
      children: [
        { path: '/document/type', component: DocumentTypeView, meta: { requiresAuth: true }, },
        { path: '/document/type/form', component: DocumentTypeForm, meta: { requiresAuth: true }, },
        { path: '/document', component: DocumentView, meta: { requiresAuth: true }, },
        { path: '/document/form', component: DocumentForm,meta: { requiresAuth: true }, },
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
  ]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(async (to, from, next) => {
  const { isAuthenticated, user } = useAuth()

  const requiresAuth = to.matched.some(r => r.meta?.requiresAuth)
  const roles = to.meta?.roles

  if (requiresAuth && !isAuthenticated.value) {
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }


  if (requiresAuth && roles && roles.length > 0) {
    const u = user.value
    const userRoles = (u && u.roles) || []
    const has = roles.some(r => userRoles.includes(r))
    if (!has) {
      return next({ name: 'Home' })
    }
  }

  next()
})

export default router
