<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Visit } from '~~/shared/types/admin'

// Confirms the check-out of a visit recorded by the reception
const props = defineProps<{ visit: Visit | null }>()
const emit = defineEmits<{ close: []; done: [name: string] }>()

const { t } = useI18n()
const { api } = useApi()

// Keep the name while the modal fades out, after the parent clears the visit
const name = shallowRef('')
watch(
  () => props.visit,
  (visit) => {
    if (visit) name.value = fullName(visit)
  },
  { immediate: true }
)

async function checkOut() {
  try {
    await api(`/api/admin/visits/${props.visit!.id}/check-out`, { method: 'POST' })
  } catch (err) {
    // 409: closed meanwhile, from the tablet or by the automatic check-out
    if (errorStatus(err) !== 409) throw err
  }
}
</script>

<template>
  <ConfirmModal
    :visible="!!visit"
    kind="info"
    primary-button-kind="primary"
    :title="t('visits.check_out')"
    :description="t('visits.check_out_description', { name })"
    :error-title="t('visits.cannot_check_out')"
    :confirm-label="t('visits.record')"
    :action="checkOut"
    @close="emit('close')"
    @done="emit('done', name)"
  />
</template>
