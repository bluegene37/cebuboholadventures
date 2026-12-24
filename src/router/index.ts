// Gene - Dec, 24, 2026: add /blog/:slug, /reservation alias, and redirects for all 10 old WordPress TP URLs
/*
Previous router/index.ts replaced to add blog detail routing and legacy WordPress package redirects.
*/
import { createRouter, createWebHistory, createMemoryHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ToursView from '../views/ToursView.vue'
import TourDetailView from '../views/TourDetailView.vue'
import AboutView from '../views/AboutView.vue'
import ContactView from '../views/ContactView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import CustomizeItineraryView from '../views/CustomizeItineraryView.vue'
import PaymentView from '../views/PaymentView.vue'
import BlogView from '../views/BlogView.vue'
import DestinationsView from '../views/DestinationsView.vue'

export const legacyTourRedirects: RouteRecordRaw[] = [
  {
    path: '/cebu-tour-package-oslob-whale-sumilon-island-tumalog-falls',
    redirect: '/tours/oslob-whale-shark-tumalog-falls'
  },
  {
    path: '/cebu-tour-package-canyoneering-tumalog-kawasan',
    redirect: '/tours/oslob-whale-shark-kawasan-canyoneering'
  },
  {
    path: '/cebu-tour-package-mactan-island-hopping',
    redirect: '/tours/mactan-island-hopping-day-tour'
  },
  {
    path: '/cebu-tour-package-simala-church-oslob-whale-shark-tumlog-falls',
    redirect: '/tours/simala-shrine-oslob-whale-shark-tumalog-falls'
  },
  {
    path: '/cebu-tour-package-sumilon-bluewater-island-day-tour',
    redirect: '/tours/sumilon-bluewater-island-whale-shark-tumalog'
  },
  {
    path: '/bohol-tour-package-bohol-day-tour',
    redirect: '/tours/bohol-countryside-tour'
  },
  {
    path: '/cebu-tour-package-kawasan-falls-canyoneering',
    redirect: '/tours/kawasan-falls-canyoneering'
  },
  {
    path: '/cebu-tour-package-cebu-mactan-twin-city-tour',
    redirect: '/tours/cebu-mactan-twin-city-tour'
  },
  {
    path: '/cebu-tour-pescador-island-hopping',
    redirect: '/tours/moalboal-sardine-run-turtle-snorkeling'
  },
  {
    path: '/oslob-whale-sumilon-kawasan-falls',
    redirect: '/tours/oslob-whale-shark-sumilon-kawasan-falls'
  }
]

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    alias: ['/cebu-bohol-adventure'],
    name: 'home',
    component: HomeView,
    meta: { title: 'Cebu Bohol Adventure | Affordable Cebu & Bohol Tour Packages' }
  },
  {
    path: '/tours',
    alias: ['/cebu-tour-rates-packages', '/rates-packages'],
    name: 'tours',
    component: ToursView,
    meta: { title: 'Rates & Packages | Cebu Bohol Adventure' }
  },
  {
    path: '/tours/:slug',
    name: 'tour-detail',
    component: TourDetailView,
    props: true,
    meta: { title: 'Tour Itinerary & Details | Cebu Bohol Adventure' }
  },
  {
    path: '/customize-itinerary',
    name: 'customize-itinerary',
    component: CustomizeItineraryView,
    meta: { title: 'Customize Itinerary | Cebu Bohol Adventure' }
  },
  {
    path: '/payment',
    alias: ['/pay-here', '/payment-options'],
    name: 'payment',
    component: PaymentView,
    meta: { title: 'Pay Here & Deposit | Cebu Bohol Adventure' }
  },
  {
    path: '/blog',
    alias: ['/blog-guest-corner', '/blog-news-guests-corner'],
    name: 'blog',
    component: BlogView,
    meta: { title: 'Blog, News & Guests Corner | Cebu Bohol Adventure' }
  },
  {
    path: '/blog/:slug',
    name: 'blog-detail',
    component: BlogView,
    props: true,
    meta: { title: 'Travel Story | Cebu Bohol Adventure' }
  },
  {
    path: '/destinations',
    alias: ['/popular-destinations', '/travel-helps'],
    name: 'destinations',
    component: DestinationsView,
    meta: { title: 'Travel Helps & Popular Destinations | Cebu Bohol Adventure' }
  },
  {
    path: '/about',
    alias: ['/about-cebu-tour'],
    name: 'about',
    component: AboutView,
    meta: { title: 'About Us | Cebu Bohol Adventure' }
  },
  {
    path: '/contact',
    alias: ['/contact-us-cebu-tour-package', '/reservation'],
    name: 'contact',
    component: ContactView,
    meta: { title: 'Contact & Bookings | Cebu Bohol Adventure' }
  },
  ...legacyTourRedirects,
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: { title: 'Page Not Found | Cebu Bohol Adventure' }
  }
]

export const router = createRouter({
  history: typeof window !== 'undefined' ? createWebHistory() : createMemoryHistory(),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0, left: 0 }
  }
})

router.afterEach((to) => {
  if (typeof document !== 'undefined') {
    const title = (to.meta.title as string) || 'Cebu Bohol Adventure'
    document.title = title
  }
})

export default router
