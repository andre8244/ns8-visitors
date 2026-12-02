<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { useIdle, useWakeLock } from '@vueuse/core'
import { useI18n } from 'vue-i18n'

// Back to the home page after a minute without touches: the next visitor
// must not find the data of the previous one
const IDLE_MS = 60_000

const { t, locale } = useI18n()
const route = useRoute()

useHead({
  title: () => t('app.title'),
  htmlAttrs: { lang: locale },
  // Added to the home screen, the tablet opens without the address bar
  link: [
    { rel: 'manifest', href: '/kiosk.webmanifest' },
    { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' }
  ],
  meta: [
    { name: 'mobile-web-app-capable', content: 'yes' },
    { name: 'apple-mobile-web-app-capable', content: 'yes' },
    { name: 'apple-mobile-web-app-title', content: () => t('app.title') }
  ]
})

const atHome = computed(() => route.path === '/kiosk' || route.path === '/kiosk/pair')
// The home page greets the visitor in the middle of the screen
const atStart = computed(() => route.path === '/kiosk')

const mascot = useMascotState()
const { config } = useKiosk()
// As set by the admin, once the configuration is loaded. Before pairing
// there is none: the mascot explains how to pair
const showMascot = computed(() => (config.value ? config.value.mascot : route.path === '/kiosk/pair'))
// Below the content on narrow screens, except on the pages with a form,
// where it waits in a corner: room for the robot and its bubble
const mascotRoom = computed(() => showMascot.value && !mascot.value.compact)

// The screen stays on for the next visitor, while the page is shown: the
// screen of an Android tablet turns off after 10 minutes at most. When the
// browser refuses, as with battery saving on, the screen turns off as usual
const wakeLock = useWakeLock()
onMounted(() => wakeLock.request('screen').catch(() => {}))

const { idle, reset } = useIdle(IDLE_MS)
watch(idle, (isIdle) => {
  if (isIdle && !atHome.value) {
    navigateTo('/kiosk')
  }
  reset()
})
</script>

<template>
  <!-- The tablet has the color of the brand, in both themes, and no top bar:
  the home page greets the visitor, the other pages start with the way back -->
  <div class="bg-primary-600 text-primary-neutral min-h-screen">
    <main
      :class="[
        'mx-auto max-w-3xl px-6 py-8',
        { 'flex min-h-screen flex-col justify-center': atStart, 'pb-56 mascot:pb-8': mascotRoom }
      ]"
    >
      <!-- Custom markup: NeButton has no kind for a colored background -->
      <button
        v-if="!atHome"
        type="button"
        class="bg-elevation-0 text-primary-700 dark:text-primary-500 focus-visible:ring-offset-primary-600 mb-4 inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium shadow-sm focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none"
        @click="navigateTo('/kiosk')"
      >
        <FontAwesomeIcon :icon="faArrowLeft" aria-hidden="true" />
        {{ t('kiosk.back_to_start') }}
      </button>
      <slot />
    </main>
    <!-- Outside main: the pages rise with a transform, which would hold the
    fixed mascot inside them -->
    <KioskMascot v-if="showMascot" v-bind="mascot" />
  </div>
</template>
