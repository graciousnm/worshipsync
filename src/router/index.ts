import { createRouter, createWebHistory } from 'vue-router'
import { getMockSession } from '../features/auth/services/mockAuth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: () => {
        const session = getMockSession()
        if (!session) {
          return '/auth/email'
        }
        return session.profileComplete ? '/songs' : '/auth/profile'
      },
    },
    {
      path: '/auth/email',
      component: () => import('../views/EmailSignInView.vue'),
    },
    {
      path: '/auth/otp',
      component: () => import('../views/OtpVerificationView.vue'),
    },
    {
      path: '/auth/profile',
      component: () => import('../views/ProfileSetupView.vue'),
      beforeEnter: () => {
        const session = getMockSession()
        if (!session) {
          return '/auth/email'
        }
        return session.profileComplete ? '/songs' : true
      },
    },
    {
      path: '/onboarding/workspace',
      component: () => import('../views/PlaceholderView.vue'),
      props: { title: 'Workspace onboarding' },
    },
    {
      path: '/songs',
      component: () => import('../views/SongsView.vue'),
    },
    {
      path: '/setlists',
      component: () => import('../views/PlaceholderView.vue'),
      props: { title: 'Setlists' },
    },
    {
      path: '/live',
      component: () => import('../views/PlaceholderView.vue'),
      props: { title: 'Live' },
    },
    {
      path: '/settings',
      component: () => import('../views/PlaceholderView.vue'),
      props: { title: 'Settings' },
    },
  ],
})

export default router
