<script setup lang="ts">
import { NeInlineNotification } from '@nethesis/vue-components'
import { useI18n } from 'vue-i18n'

// An error on a tablet page, with a button that loads the home page again.
// A full reload, not a navigation: it also recovers from a lost connection
// or an outdated version of the application. Before pairing, the home page
// leads back to the pairing page
defineProps<{ title: string; description: string }>()

const { t } = useI18n()
const route = useRoute()
const atStart = computed(() => route.path === '/kiosk' || route.path === '/kiosk/pair')

function reload() {
  window.location.assign('/kiosk')
}
</script>

<template>
  <NeInlineNotification
    kind="error"
    :title="title"
    :description="description"
    :primary-button-label="atStart ? t('kiosk.reload_page') : t('kiosk.back_to_start')"
    @primary-click="reload"
  />
</template>
