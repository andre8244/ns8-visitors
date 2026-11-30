<script setup lang="ts">
import { NeLink, NeSkeleton } from '@nethesis/vue-components'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faAngleRight } from '@fortawesome/free-solid-svg-icons'
import { useI18n } from 'vue-i18n'

// The breadcrumb of a detail page, as PageBreadcrumb of My Nethesis: the list
// the page belongs to, as a link, then the name of the object shown. To move
// to @nethesis/vue-components later
defineProps<{
  // title of the list page
  section: string
  to: string
  // name of the object shown by the page
  current?: string
  loading?: boolean
}>()

const { t } = useI18n()
</script>

<template>
  <nav :aria-label="t('common.breadcrumb')" class="mb-7">
    <ol class="flex items-center gap-2 text-xs">
      <li>
        <NuxtLink v-slot="{ href, navigate }" :to="to" custom>
          <NeLink :href="href" @click="navigate">{{ section }}</NeLink>
        </NuxtLink>
      </li>
      <li aria-hidden="true" class="text-tertiary-neutral flex">
        <FontAwesomeIcon :icon="faAngleRight" class="size-3" />
      </li>
      <li aria-current="page" class="text-tertiary-neutral">
        <NeSkeleton v-if="loading" size="sm" class="w-32" />
        <template v-else>{{ current || '-' }}</template>
      </li>
    </ol>
  </nav>
</template>
