// Gene - Dec, 24, 2026: add /blog/:slug, /reservation alias, and redirects for all 10 old WordPress TP URLs
/*
Previous router/index.ts replaced to add blog detail routing and legacy WordPress package redirects.
*/
import { createRouter, createWebHistory, createMemoryHistory, type RouteRecordRaw } from 'vue-router'
// Gene - Dec, 24, 2026: lazy-load route views so initial JS bundle stays small
/*
import HomeView from '../views/HomeView.vue'
import ToursView from '../views/ToursView.vue'
import TourDetailView from '../views/TourDetailView.vue'
import AboutView from '../views/AboutView.vue'
import ContactView from '../views/ContactView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import CustomizeItineraryView from '../views/CustomizeItineraryView.vue'
// Gene - Dec, 24, 2026: pause PaymentView while Pay Here is hidden
// import PaymentView from '../views/PaymentView.vue'
import BlogView from '../views/BlogView.vue'
import DestinationsView from '../views/DestinationsView.vue'
*/
const HomeView = () => import('../views/HomeView.vue')
const ToursView = () => import('../views/ToursView.vue')
const TourDetailView = () => import('../views/TourDetailView.vue')
const AboutView = () => import('../views/AboutView.vue')
const ContactView = () => import('../views/ContactView.vue')
const NotFoundView = () => import('../views/NotFoundView.vue')
const CustomizeItineraryView = () => import('../views/CustomizeItineraryView.vue')
const BlogView = () => import('../views/BlogView.vue')
const DestinationsView = () => import('../views/DestinationsView.vue')
// Gene - Dec, 31, 2026: lazy-load dedicated IslandHubView and import SEO hub helpers
const IslandHubView = () => import('../views/IslandHubView.vue')
// Gene - Dec, 31, 2026: lazy-load private /admin Partner Dispatch & Commission Portal
const AdminLeadsView = () => import('../views/AdminLeadsView.vue')
// Gene - Dec, 24, 2026: wire SEO metadata helper and breadcrumb schema into route navigation
import { applySeo, buildBreadcrumbSchema, buildIslandHubSchema, SITE_URL } from '../composables/useSeo'
import { SEO_HUB_SLUG_PATTERN, getSeoHubBySlug, getToursForSeoHub } from '../data/seoHubs'
import { tourPackages } from '../data/tours'

export const legacyTourRedirects: RouteRecordRaw[] = [
  {
    path: '/cebu-tour-package-oslob-whale-sumilon-island-tumalog-falls',
    redirect: '/tours/oslob-whale-shark-tumalog-falls'
  },
  // Gene - Dec, 24, 2026: point legacy URLs for the 5 hidden 2021 tours to active 2026 pages
  {
    path: '/cebu-tour-package-canyoneering-tumalog-kawasan',
    // redirect: '/tours/oslob-whale-shark-kawasan-canyoneering'
    redirect: '/tours/kawasan-falls-canyoneering'
  },
  {
    path: '/cebu-tour-package-mactan-island-hopping',
    // redirect: '/tours/mactan-island-hopping-day-tour'
    redirect: '/tours?category=island-hopping'
  },
  {
    path: '/cebu-tour-package-simala-church-oslob-whale-shark-tumlog-falls',
    // redirect: '/tours/simala-shrine-oslob-whale-shark-tumalog-falls'
    redirect: '/tours/oslob-whale-shark-tumalog-falls'
  },
  {
    path: '/cebu-tour-package-sumilon-bluewater-island-day-tour',
    // redirect: '/tours/sumilon-bluewater-island-whale-shark-tumalog'
    redirect: '/tours/oslob-whale-shark-tumalog-falls'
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
    // redirect: '/tours/oslob-whale-shark-sumilon-kawasan-falls'
    redirect: '/tours/2d1n-moalboal-oslob'
  },
  // Gene - Dec, 24, 2026: redirect live .html page URLs so existing search traffic lands cleanly
  { path: '/packages.html', redirect: '/tours' },
  // Gene - Dec, 31, 2026: point legacy .html island pages directly to the new dedicated SEO hub URLs
  // { path: '/cebu.html', redirect: '/tours?category=cebu' },
  // { path: '/bohol.html', redirect: '/tours?category=bohol' },
  { path: '/cebu.html', redirect: '/cebu-tours' },
  { path: '/bohol.html', redirect: '/bohol-tours' },
  // Gene - Dec, 24, 2026: redirect siquijor.html and negros.html directly to filtered tour categories
  // { path: '/siquijor.html', redirect: '/destinations' },
  // { path: '/negros.html', redirect: '/tours?category=negros' },
  // { path: '/siquijor.html', redirect: '/tours?category=siquijor' },
  { path: '/negros.html', redirect: '/dumaguete-tours' },
  { path: '/siquijor.html', redirect: '/siquijor-tours' },
  { path: '/about.html', redirect: '/about' },
  { path: '/legitimacy.html', redirect: '/about#legitimacy' },
  { path: '/contact.html', redirect: '/contact' },
  { path: '/faq.html', redirect: '/contact' },
  { path: '/booking.html', redirect: '/customize-itinerary' },
  { path: '/customize-itinerary.html', redirect: '/customize-itinerary' },
  { path: '/blog-archive.html', redirect: '/blog' },
  { path: '/gallery.html', redirect: '/destinations' },
  { path: '/package-tp01.html', redirect: '/tours/oslob-whale-shark-tumalog-falls' },
  // { path: '/package-tp02.html', redirect: '/tours/oslob-whale-shark-kawasan-canyoneering' },
  // { path: '/package-tp03.html', redirect: '/tours/mactan-island-hopping-day-tour' },
  // { path: '/package-tp04.html', redirect: '/tours/simala-shrine-oslob-whale-shark-tumalog-falls' },
  // { path: '/package-tp05.html', redirect: '/tours/sumilon-bluewater-island-whale-shark-tumalog' },
  { path: '/package-tp02.html', redirect: '/tours/kawasan-falls-canyoneering' },
  { path: '/package-tp03.html', redirect: '/tours?category=island-hopping' },
  { path: '/package-tp04.html', redirect: '/tours/oslob-whale-shark-tumalog-falls' },
  { path: '/package-tp05.html', redirect: '/tours/oslob-whale-shark-tumalog-falls' },
  { path: '/package-tp06.html', redirect: '/tours/bohol-countryside-tour' },
  { path: '/package-tp07.html', redirect: '/tours/kawasan-falls-canyoneering' },
  { path: '/package-tp08.html', redirect: '/tours/cebu-mactan-twin-city-tour' },
  { path: '/package-tp09.html', redirect: '/tours/moalboal-sardine-run-turtle-snorkeling' },
  // { path: '/package-tp10.html', redirect: '/tours/oslob-whale-shark-sumilon-kawasan-falls' },
  { path: '/package-tp10.html', redirect: '/tours/2d1n-moalboal-oslob' },
  { path: '/package-oslob-whaleshark.html', redirect: '/tours/oslob-whale-shark-tumalog-falls' },
  { path: '/package-bohol-fullday.html', redirect: '/tours/bohol-countryside-tour' },
  { path: '/package-3-day-bohol-tour-countryside-island-hopping.html', redirect: '/tours/3-day-bohol-countryside-island-hopping' },
  { path: '/package-cebu-city-mountain-tour.html', redirect: '/tours/cebu-mactan-twin-city-tour' },
  { path: '/package-cebu-city-sirao-temple-tour.html', redirect: '/tours/cebu-mactan-twin-city-tour' },
  { path: '/package-cebu-city-south-3-day-package.html', redirect: '/tours/3d2n-cebu-city-moalboal-oslob' },
  { path: '/package-cebu-safari-adventure-park.html', redirect: '/tours/cebu-safari-adventure-park' },
  { path: '/package-moalboal-pescador-turtles-sardines.html', redirect: '/tours/moalboal-sardine-run-turtle-snorkeling' },
  { path: '/package-moalboal-turtles-sardines-mantayupan.html', redirect: '/tours/moalboal-sardine-run-turtle-snorkeling' },
  { path: '/package-south-cebu-2-day-package.html', redirect: '/tours/2d1n-moalboal-oslob' },
  { path: '/package-south-cebu-island-tour.html', redirect: '/tours/kawasan-falls-canyoneering' },
  // Gene - Dec, 25, 2026: redirect 5 hidden legacy/off-scope blog slugs to /blog
  { path: '/blog/afffordable-tour-packages-for-cebu-and-bohol', redirect: '/blog' },
  { path: '/blog/balay-negrense', redirect: '/blog' },
  { path: '/blog/cebu-bohol-adventure-know-your-agency-know-their-history', redirect: '/blog' },
  { path: '/blog/manjuyod-white-sand-bar', redirect: '/blog' },
  { path: '/blog/top-10-beautiful-places-philippines-guy-nailed', redirect: '/blog' }
]

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    alias: ['/cebu-bohol-adventure'],
    name: 'home',
    component: HomeView,
    meta: {
      // Gene - Dec, 24, 2026: update home metadata to cover all 4 islands
      // title: 'Cebu Bohol Adventure | Private Tours in Cebu, Bohol & Siquijor',
      // description: 'DOT-accredited private day tours and multi-day packages in Cebu, Bohol, and Siquijor. Whale sharks, Kawasan canyoneering, Moalboal, Chocolate Hills, and custom itineraries.',
      // Gene - Dec, 24, 2026: rebrand route titles and descriptions to Genexis Travel
      title: 'Genexis Travel | Private Tours in Cebu, Bohol, Negros & Siquijor',
      // Gene - Dec, 25, 2026: describe Genexis Travel coordinator role with regional partners
      // description: 'DOT-accredited private day tours and multi-day packages in Cebu, Bohol, Negros, and Siquijor. Whale sharks, Kawasan canyoneering, Chocolate Hills, Dumaguete, Sipalay, and Paliton Beach.',
      description: 'Private day tours and multi-day packages in Cebu, Bohol, Negros (Dumaguete & Sipalay), and Siquijor coordinated by Genexis Travel with trusted local ground partners.',
      canonicalPath: '/'
    }
  },
  {
    path: '/tours',
    alias: ['/cebu-tour-rates-packages', '/rates-packages'],
    name: 'tours',
    component: ToursView,
    meta: {
      // Gene - Dec, 24, 2026: update tours metadata for 26 packages across 4 islands
      // description: 'Browse 22 private Cebu and Bohol tour packages from 1 day to 4D3N with updated 2026 per-person group rates, hotel pickup, and optional add-ons.',
      // Gene - Dec, 24, 2026: reflect 21 active packages after hiding 5 old 2021 classic tours
      // description: 'Browse 26 private Cebu, Bohol, Negros, and Siquijor tour packages from 1 day to 4D3N with updated 2026 per-person group rates and custom island quotes.',
      title: 'Rates & Tour Packages (2026) | Genexis Travel',
      description: 'Browse 21 private Cebu, Bohol, Negros, and Siquijor tour packages from 1 day to 4D3N with updated 2026 per-person group rates and custom island quotes.',
      canonicalPath: '/tours'
    }
  },
  {
    path: '/tours/:slug',
    name: 'tour-detail',
    component: TourDetailView,
    props: true,
    meta: {
      title: 'Tour Itinerary & Details | Genexis Travel',
      description: 'Private tour itinerary, inclusions, group rates, and booking details from Genexis Travel.'
    }
  },
  {
    path: '/customize-itinerary',
    name: 'customize-itinerary',
    component: CustomizeItineraryView,
    meta: {
      title: 'Customize Itinerary | Genexis Travel',
      description: 'Build a custom private tour across Cebu, Bohol, Negros, and Siquijor. Send your dates, group size, and desired stops for a tailored quote.',
      canonicalPath: '/customize-itinerary'
    }
  },
  /*
  {
    path: '/payment',
    alias: ['/pay-here', '/payment-options'],
    name: 'payment',
    component: PaymentView,
    meta: {
      title: 'Pay Here & Deposit Options | Cebu Bohol Adventure',
      // Gene - Dec, 24, 2026: update payment description for contact-first flow
      // description: 'Secure your confirmed tour date with a 20% deposit via BPI, GCash, PayPal, Xoom, or Palawan Express.',
      // description: 'Confirm your tour date and group rate via phone, WhatsApp, or email to receive official 20% deposit payment instructions.',
      description: 'Confirm your tour date and group rate by phone or email to receive official 20% deposit payment instructions.',
      canonicalPath: '/payment'
    }
  },
  */
  // Gene - Dec, 24, 2026: hide Pay Here page for now by redirecting to Contact
  {
    path: '/payment',
    alias: ['/pay-here', '/payment-options'],
    name: 'payment',
    redirect: '/contact'
  },
  {
    path: '/blog',
    alias: ['/blog-guest-corner', '/blog-news-guests-corner'],
    name: 'blog',
    component: BlogView,
    meta: {
      title: 'Blog, News & Guests Corner | Genexis Travel',
      // Gene - Dec, 24, 2026: include Siquijor in blog description
      // description: 'Travel stories, guides, and tips for Oslob whale sharks, Sumilon Island, Tumalog Falls, Simala Shrine, Bohol, and Negros.',
      // Gene - Dec, 24, 2026: reflect Dumaguete and Sipalay coverage in blog meta description
      // description: 'Travel stories, guides, and tips for Cebu, Bohol, Negros, and Siquijor including Oslob whale sharks, Sumilon Island, Manjuyod Sand Bar, Apo Island, and Simala Shrine.',
      description: 'Travel stories, guides, and tips for Cebu, Bohol, Negros, and Siquijor including Oslob whale sharks, Sumilon Island, Dumaguete, Sipalay, and Simala Shrine.',
      canonicalPath: '/blog'
    }
  },
  {
    path: '/blog/:slug',
    name: 'blog-detail',
    component: BlogView,
    props: true,
    meta: {
      title: 'Travel Story | Genexis Travel',
      description: 'Travel story and guide from Genexis Travel.'
    }
  },
  {
    path: '/destinations',
    alias: ['/popular-destinations', '/travel-helps'],
    name: 'destinations',
    component: DestinationsView,
    meta: {
      title: 'Travel Helps & Popular Destinations | Genexis Travel',
      description: 'Explore top destinations across Cebu, Bohol, Negros, and Siquijor including Paliton Beach, Cambugahay Falls, Oslob, Kawasan, and Chocolate Hills.',
      canonicalPath: '/destinations'
    }
  },
  // Gene - Dec, 24, 2026: interactive 4-island Leaflet map route
  {
    path: '/maps',
    alias: ['/map', '/island-map'],
    name: 'maps',
    component: () => import('../views/MapView.vue'),
    meta: {
      title: 'Interactive Island Map | Genexis Travel',
      // Gene - Dec, 24, 2026: mention seaports and RoRo terminals in /maps route meta
      // description: 'Explore 24 pinned beaches, waterfalls, marine sanctuaries, and heritage landmarks plus 4 arrival airports and 12 well-known hotels across Cebu, Bohol, Negros, and Siquijor.',
      description: 'Explore 24 pinned spots, 4 arrival airports, 8 seaports and RoRo terminals, and 12 well-known hotels connecting Cebu, Bohol, Negros, and Siquijor.',
      canonicalPath: '/maps'
    }
  },
  {
    path: '/about',
    alias: ['/about-cebu-tour'],
    name: 'about',
    component: AboutView,
    meta: {
      // Gene - Dec, 25, 2026: separate Genexis Travel from partner E.S. Happy Tours in About meta
      title: 'About Us & Partners | Genexis Travel',
      // description: 'Started in 2016 by Ely, Rose, and Gene under E.S. Happy Tours and Transport Services. View our story, team, fleet, and DOT permits.',
      // Gene - Dec, 30, 2026: update About meta to list exclusive partners Cebu Bohol Adventure and E.S. Happy Tours
      // description: 'Genexis Travel is run independently by Gene and Bry, coordinating private Visayas tours with Cebu Bohol Adventure, E.S. Happy Tours and Transport Services, and Travel Star Tours.',
      description: 'Genexis Travel is run independently by Gene and Bry, coordinating private Visayas tours exclusively with Cebu Bohol Adventure and DOT-accredited E.S. Happy Tours and Transport Services.',
      canonicalPath: '/about'
    }
  },
  {
    path: '/contact',
    alias: ['/contact-us-cebu-tour-package', '/reservation'],
    name: 'contact',
    component: ContactView,
    meta: {
      title: 'Contact, Bookings & FAQ | Genexis Travel',
      // description: 'Call or email Genexis Travel in Lapu-Lapu City. Send your travel date, pickup point, and group size.',
      description: 'Call or email Genexis Travel for private tours in Cebu, Bohol, Negros (Dumaguete & Sipalay), and Siquijor.',
      canonicalPath: '/contact'
    }
  },
  // Gene - Dec, 31, 2026: dedicated top-level SEO pillar hub routes for islands and sub-hubs
  {
    path: `/:hubSlug(${SEO_HUB_SLUG_PATTERN})`,
    name: 'island-hub',
    component: IslandHubView,
    props: true,
    meta: {
      title: 'Private Island Tours | Genexis Travel',
      description: 'Private day tours and multi-day packages across Cebu, Bohol, Siquijor, and Dumaguete.'
    }
  },
  // Gene - Dec, 31, 2026: private noindex Partner Dispatch & Commission Portal
  {
    path: '/admin',
    name: 'admin-leads',
    component: AdminLeadsView,
    meta: {
      title: 'Partner Dispatch & Commission Portal | Genexis Travel',
      description: 'Internal partner referral and commission ledger for Genexis Travel.',
      canonicalPath: '/admin',
      robots: 'noindex, nofollow'
    }
  },
  ...legacyTourRedirects,
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: {
      title: 'Page Not Found | Genexis Travel',
      // Gene - Dec, 24, 2026: include Negros in 404 description
      // description: 'The requested page could not be found. Browse our private Cebu, Bohol, and Siquijor tour packages.',
      description: 'The requested page could not be found. Browse our private Cebu, Bohol, Negros, and Siquijor tour packages.',
      robots: 'noindex, follow'
    }
  }
]

// Gene - Dec, 31, 2026: factory for per-render SSR memory router while keeping shared singleton router for client
/*
export const router = createRouter({
  history: typeof window !== 'undefined' ? createWebHistory() : createMemoryHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0, left: 0 }
  }
})
*/
export function createAppRouter(forceMemory = false) {
  const instance = createRouter({
    history: !forceMemory && typeof window !== 'undefined' ? createWebHistory() : createMemoryHistory(),
    routes,
    scrollBehavior(to, _from, savedPosition) {
      if (savedPosition) {
        return savedPosition
      }
      if (to.hash) {
        return { el: to.hash, behavior: 'smooth' }
      }
      return { top: 0, left: 0 }
    }
  })

  instance.afterEach((to) => {
    if (typeof document === 'undefined') return
    if (to.name === 'island-hub' && typeof to.params.hubSlug === 'string') {
      const hub = getSeoHubBySlug(to.params.hubSlug)
      if (hub) {
        applySeo({
          title: hub.metaTitle,
          description: hub.metaDescription,
          canonicalPath: `/${hub.slug}`,
          image: hub.heroImage,
          imageAlt: hub.heroImageAlt,
          schema: buildIslandHubSchema(hub, getToursForSeoHub(hub, tourPackages))
        })
        return
      }
    }

    const title = (to.meta.title as string) || 'Genexis Travel'
    const description =
      (to.meta.description as string) ||
      'Private day tours and packages across Cebu, Bohol, Negros, and Siquijor coordinated by Genexis Travel with trusted local ground partners.'
    const canonicalPath = (to.meta.canonicalPath as string) || to.path
    const robots = to.meta.robots as string | undefined
    const breadcrumb =
      to.path === '/' || to.name === 'not-found'
        ? undefined
        : {
            '@context': 'https://schema.org',
            '@graph': [
              buildBreadcrumbSchema([
                { name: 'Home', path: '/' },
                { name: title.split('|')[0].trim(), path: canonicalPath }
              ])
            ]
          }

    applySeo({
      title,
      description,
      canonicalPath,
      image: `${SITE_URL}/images/slider/slide-1-welcome.jpg`,
      robots,
      schema: breadcrumb
    })
  })

  return instance
}

export const router = createAppRouter(typeof window === 'undefined')

/*
router.afterEach((to) => {
  if (typeof document === 'undefined') return
  const title = (to.meta.title as string) || 'Genexis Travel'
  const description = (to.meta.description as string) || 'Private day tours and packages across Cebu, Bohol, Negros, and Siquijor coordinated by Genexis Travel with trusted local ground partners.'
  const canonicalPath = (to.meta.canonicalPath as string) || to.path
  const robots = to.meta.robots as string | undefined
  const breadcrumb =
    to.path === '/' || to.name === 'not-found'
      ? undefined
      : {
          '@context': 'https://schema.org',
          '@graph': [
            buildBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: title.split('|')[0].trim(), path: canonicalPath }
            ])
          ]
        }

  applySeo({
    title,
    description,
    canonicalPath,
    image: `${SITE_URL}/images/slider/slide-1-welcome.jpg`,
    robots,
    schema: breadcrumb
  })
})
*/

export default router
