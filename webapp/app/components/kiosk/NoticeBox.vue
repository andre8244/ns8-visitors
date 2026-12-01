<script setup lang="ts">
import { NeFormItemLabel } from '@nethesis/vue-components'
import { useI18n } from 'vue-i18n'

defineProps<{ markdown: string }>()
const { t } = useI18n()
const labelId = useId()
</script>

<template>
  <section :aria-labelledby="labelId">
    <!-- labels the box as the other fields of the form: the visitor signs it -->
    <NeFormItemLabel :id="labelId">{{ t('kiosk.notice_label') }}</NeFormItemLabel>
    <!-- Scrollable, so the form stays close; tabindex lets the keyboard scroll it -->
    <div
      class="border-layout-divider max-h-80 overflow-y-auto rounded-md border p-6"
      tabindex="0"
      :aria-label="t('kiosk.privacy_notice')"
    >
      <NoticeText :markdown="markdown" :links="false" />
    </div>
  </section>
</template>
