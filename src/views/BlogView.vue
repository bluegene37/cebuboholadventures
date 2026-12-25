<!-- Gene - Dec, 24, 2026: load all 15 WP blog posts, sync /blog/:slug route, add search, embedded post videos, News & Cool Stuff, and social cards -->
<!--
Previous BlogView.vue replaced to match full WordPress Blog, News & Guests Corner (page 309).
-->
<template>
  <!-- Gene - Dec, 25, 2026: add tropical wash header band and unify display headings -->
  <div>
  <section class="tropical-page-band border-b border-ocean-100/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10 text-center">
      <div class="max-w-3xl mx-auto space-y-3">
        <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ocean-700 bg-white/90 px-4 py-1.5 rounded-full border border-ocean-200/70 shadow-sm">
          Stories, Tips &amp; Guides
        </span>
        <h1 class="font-display text-3xl sm:text-5xl font-bold text-ocean-950 tracking-tight">
          Blog, News &amp; Guests Corner
        </h1>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          Travel stories, destination guides, and practical trip notes for Cebu, Bohol, Negros, and Siquijor.
        </p>
        <blockquote class="text-xs sm:text-sm italic text-slate-500 pt-1">
          "One's destination is never a place, but always a new way of seeing things." - Henry Miller
        </blockquote>
      </div>
    </div>
  </section>

  <div class="py-10 sm:py-14 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <!-- Search & Category Filter -->
    <div class="space-y-4">
      <div class="max-w-md mx-auto relative">
        <Search class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <!-- Gene - Dec, 25, 2026: update placeholder to mention the new island guides -->
        <!-- placeholder="Search blog stories (e.g. Simala, Apo Island, Sumilon)..." -->
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Search travel guides (e.g. Bohol, Siquijor, Sipalay, Kawasan)..."
          class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-ocean-500"
        />
      </div>

      <div class="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          class="px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-150"
          :class="selectedCategory === 'all'
            ? 'bg-slate-900 text-white shadow-sm'
            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'"
          @click="selectedCategory = 'all'"
        >
          All ({{ blogPosts.length }})
        </button>

        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-150"
          :class="selectedCategory === cat
            ? 'bg-ocean-600 text-white shadow-sm'
            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- Articles Grid -->
    <div v-if="filteredPosts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <article
        v-for="post in filteredPosts"
        :key="post.id"
        class="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-ocean-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
      >
        <div class="relative h-52 overflow-hidden bg-slate-100">
          <img
            :src="post.image"
            :alt="post.title"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <span class="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full">
            {{ post.category }}
          </span>
          <span
            v-if="post.videos?.length"
            class="absolute bottom-3 right-3 bg-black/70 text-white text-[10px] font-bold px-2.5 py-1 rounded-full"
          >
            {{ post.videos.length }} {{ post.videos.length === 1 ? 'Video' : 'Videos' }}
          </span>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div class="space-y-2">
            <div class="flex items-center gap-3 text-xs text-slate-400 font-medium">
              <span class="flex items-center gap-1">
                <Calendar class="w-3.5 h-3.5" />
                {{ post.date }}
              </span>
              <span>-</span>
              <span class="flex items-center gap-1">
                <Clock class="w-3.5 h-3.5" />
                {{ post.readTime }}
              </span>
            </div>

            <h2 class="text-lg font-bold text-slate-900 group-hover:text-ocean-600 transition-colors leading-snug">
              <!-- Gene - Dec, 24, 2026: use real links so search crawlers can index every blog post -->
              <!--
              <button type="button" class="text-left" @click="openArticle(post)">
                {{ post.title }}
              </button>
              -->
              <RouterLink :to="`/blog/${post.slug}`" class="hover:text-ocean-600 transition-colors">
                {{ post.title }}
              </RouterLink>
            </h2>

            <p class="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
              {{ post.excerpt }}
            </p>
          </div>

          <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-500">By {{ post.author }}</span>
            <!--
            <button
              type="button"
              class="inline-flex items-center gap-1 text-xs font-bold text-ocean-600 hover:text-ocean-700 transition-colors"
              @click="openArticle(post)"
            >
              <span>Read Full Article</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </button>
            -->
            <RouterLink
              :to="`/blog/${post.slug}`"
              class="inline-flex items-center gap-1 text-xs font-bold text-ocean-600 hover:text-ocean-700 transition-colors"
            >
              <span>Read Full Article</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </RouterLink>
          </div>
        </div>
      </article>
    </div>

    <div v-else class="bg-white rounded-3xl border border-slate-200 p-10 text-center max-w-md mx-auto space-y-3">
      <p class="text-base font-bold text-slate-900">No matching articles</p>
      <p class="text-xs text-slate-500">Try clearing your search or picking another category.</p>
      <button
        type="button"
        class="px-4 py-2 rounded-xl bg-ocean-600 text-white text-xs font-bold"
        @click="searchQuery = ''; selectedCategory = 'all'"
      >
        Show All Posts
      </button>
    </div>

    <!-- News & Cool Stuff Section (WP page 309) -->
    <section class="pt-8 border-t border-slate-200 space-y-6">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          News &amp; Cool Stuff
        </span>
        <!-- Gene - Dec, 24, 2026: remove social reference from video section heading -->
        <!--
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
          Travel Videos &amp; Social Updates
        </h2>
        -->
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-2">
          Travel Videos &amp; Highlights
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <VideoCard
          v-for="vid in coolStuffVideos"
          :key="vid.url"
          :title="vid.title"
          :url="vid.url"
        />
      </div>

      <!-- Gene - Dec, 24, 2026: remove partner social link cards from blog -->
      <!--
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <a
          :href="siteConfig.social.facebook"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-2xl p-4 border border-slate-200 hover:border-blue-400 flex items-center gap-3 transition-colors"
        >
          <Facebook class="w-5 h-5 text-[#1877F2]" />
          <div class="text-xs">
            <p class="font-bold text-slate-900">Facebook Page</p>
            <p class="text-slate-500">Guest photos &amp; reviews</p>
          </div>
        </a>
        <a
          :href="siteConfig.social.instagram"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-2xl p-4 border border-slate-200 hover:border-pink-400 flex items-center gap-3 transition-colors"
        >
          <Instagram class="w-5 h-5 text-pink-600" />
          <div class="text-xs">
            <p class="font-bold text-slate-900">Instagram</p>
            <p class="text-slate-500">@cebuboholadventure</p>
          </div>
        </a>
        <a
          :href="siteConfig.social.twitter"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-2xl p-4 border border-slate-200 hover:border-sky-400 flex items-center gap-3 transition-colors"
        >
          <Twitter class="w-5 h-5 text-sky-500" />
          <div class="text-xs">
            <p class="font-bold text-slate-900">Twitter / X</p>
            <p class="text-slate-500">{{ siteConfig.social.twitterHandle }}</p>
          </div>
        </a>
        <a
          :href="siteConfig.social.youtube"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-2xl p-4 border border-slate-200 hover:border-red-400 flex items-center gap-3 transition-colors"
        >
          <Youtube class="w-5 h-5 text-red-600" />
          <div class="text-xs">
            <p class="font-bold text-slate-900">YouTube Channel</p>
            <p class="text-slate-500">Tour clips &amp; guides</p>
          </div>
        </a>
      </div>
      -->
    </section>

    <!-- Missing Article Notice (avoids soft 404 on unknown /blog/:slug) -->
    <div
      v-if="missingSlug"
      class="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 text-sm text-amber-900"
      role="alert"
    >
      <span>That article link could not be found. Browse our latest travel stories below.</span>
      <RouterLink
        to="/blog"
        class="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors"
      >
        Back to All Articles
      </RouterLink>
    </div>

    <!-- Article Detail Modal -->
    <!-- Gene - Dec, 24, 2026: teleport modal to body for clean stacking and keyboard handling -->
    <Teleport to="body">
    <div
      v-if="activePost"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      @click="closeArticle"
    >
      <div
        class="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative"
        @click.stop
      >
        <button
          type="button"
          class="sticky top-0 float-right p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors z-10"
          aria-label="Close article"
          @click="closeArticle"
        >
          <X class="w-5 h-5" />
        </button>

        <div class="space-y-2 pr-10">
          <span class="inline-block bg-ocean-50 text-ocean-700 text-xs font-bold px-3 py-1 rounded-full">
            {{ activePost.category }}
          </span>
          <h2 class="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
            {{ activePost.title }}
          </h2>
          <div class="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>By {{ activePost.author }}</span>
            <span>-</span>
            <span>{{ activePost.date }}</span>
            <span>-</span>
            <span>{{ activePost.readTime }}</span>
          </div>
        </div>

        <div class="rounded-2xl overflow-hidden h-64 bg-slate-100">
          <img :src="activePost.image" :alt="activePost.title" class="w-full h-full object-cover" />
        </div>

        <!-- Gene - Dec, 24, 2026: strip legacy Facebook links and old partner phone number from rendered posts -->
        <!--
        <div class="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
          {{ activePost.content }}
        </div>
        -->
        <div class="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
          {{ formatPostContent(activePost.content) }}
        </div>

        <div v-if="activePost.videos?.length" class="space-y-3 pt-4 border-t border-slate-100">
          <h3 class="text-base font-bold text-slate-900">Videos Featured in This Post</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <VideoCard
              v-for="vid in activePost.videos"
              :key="vid.url"
              :title="vid.title"
              :url="vid.url"
            />
          </div>
        </div>

        <div class="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <!-- Gene - Dec, 25, 2026: link straight to the matching tour when an article has one -->
            <RouterLink
              v-if="activePost.relatedTourSlug"
              :to="`/tours/${activePost.relatedTourSlug}`"
              class="px-5 py-2.5 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-xs shadow-sm transition-colors"
              @click="closeArticle"
            >
              {{ activePost.relatedTourLabel || 'View Related Tour' }}
            </RouterLink>
            <RouterLink
              to="/tours"
              class="px-5 py-2.5 rounded-xl font-bold text-xs transition-colors"
              :class="activePost.relatedTourSlug
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                : 'bg-ocean-600 hover:bg-ocean-700 text-white shadow-sm'"
              @click="closeArticle"
            >
              Explore Tour Packages
            </RouterLink>
            <RouterLink
              to="/customize-itinerary"
              class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
              @click="closeArticle"
            >
              Customize Itinerary
            </RouterLink>
          </div>

          <button
            type="button"
            class="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors"
            @click="closeArticle"
          >
            Close
          </button>
        </div>
      </div>
    </div>
    </Teleport>
  </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: sync active post modal with /blog/:slug route and add search filtering
// Gene - Dec, 24, 2026: handle Escape key, body scroll lock, and missing slug noindex state
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import {
  Calendar,
  Clock,
  ArrowRight,
  X,
  Search
  // Gene - Dec, 24, 2026: unused after removing partner social links
  // Facebook,
  // Instagram,
  // Twitter,
  // Youtube
} from 'lucide-vue-next'
import VideoCard from '../components/common/VideoCard.vue'
import { blogPosts, coolStuffVideos, type BlogPost } from '../data/blog'
import { siteConfig } from '../data/siteConfig'
// Gene - Dec, 24, 2026: update article meta tags and BlogPosting schema when viewing a post
import { applySeo, buildBlogPostSchema } from '../composables/useSeo'

const route = useRoute()
const router = useRouter()

const selectedCategory = ref('all')
const searchQuery = ref('')
const activePost = ref<BlogPost | null>(null)
const missingSlug = computed(() => {
  const slugParam = route.params.slug
  const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam
  return Boolean(slug) && !activePost.value
})

const categories = Array.from(new Set(blogPosts.map(p => p.category)))

const filteredPosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return blogPosts.filter((p) => {
    const matchesCat = selectedCategory.value === 'all' || p.category === selectedCategory.value
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })
})

function syncPostFromRoute() {
  const slugParam = route.params.slug
  const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam
  if (slug) {
    activePost.value = blogPosts.find(p => p.slug === slug) || null
  } else {
    activePost.value = null
  }
}

watch(() => route.params.slug, syncPostFromRoute, { immediate: true })

watch(
  [activePost, missingSlug],
  ([post, isMissing]) => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = post ? 'hidden' : ''
    }
    if (post) {
      applySeo({
        title: `${post.title} | ${siteConfig.brandName}`,
        description: post.excerpt,
        canonicalPath: `/blog/${post.slug}`,
        image: post.image,
        imageAlt: post.title,
        type: 'article',
        schema: buildBlogPostSchema(post)
      })
    } else if (isMissing) {
      applySeo({
        title: `Article Not Found | ${siteConfig.brandName}`,
        description: 'The requested article could not be found. Browse our travel guides and stories across Cebu, Bohol, Negros, and Siquijor.',
        canonicalPath: route.path,
        robots: 'noindex, follow'
      })
    } else if (route.name === 'blog') {
      applySeo({
        // Gene - Dec, 24, 2026: rebrand /blog SEO title to Genexis Travel
        // title: 'Blog, News & Guests Corner | Cebu Bohol Adventure',
        title: 'Blog, News & Guests Corner | Genexis Travel',
        // Gene - Dec, 25, 2026: cover Bohol, Siquijor, Dumaguete, and Sipalay guides in /blog description
        // description: 'Travel guides, stories, and tips covering Oslob whale sharks, Sumilon Island, Tumalog Falls, Simala Shrine, Bohol, and Negros.',
        description: 'Travel guides, ferry tips, and stories covering Cebu, Bohol, Siquijor, Dumaguete, and Sipalay, including Oslob, Moalboal, Kawasan, and Chocolate Hills.',
        canonicalPath: '/blog'
      })
    }
  },
  { immediate: true }
)

function handleBlogKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && activePost.value) {
    closeArticle()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleBlogKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleBlogKeyDown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})

// Gene - Dec, 24, 2026: hide legacy Facebook CTAs and old partner phone lines when rendering blog posts
function formatPostContent(content: string): string {
  return content
    .split('\n')
    .filter((line) => {
      const trimmed = line.trim()
      return !/^(?:facebook page:|company mobile number|like us on fb|please help reach our milestone by liking us on facebook)/i.test(trimmed)
    })
    .join('\n')
    .replace(/both google and facebook/gi, 'Google')
    .replace(/Their likes on Facebook are almost a thousand and have over 400 followers on Instagram\.\s*/gi, '')
}

function openArticle(post: BlogPost) {
  activePost.value = post
  if (route.params.slug !== post.slug) {
    router.push(`/blog/${post.slug}`)
  }
}

function closeArticle() {
  activePost.value = null
  if (route.params.slug) {
    router.push('/blog')
  }
}
</script>
