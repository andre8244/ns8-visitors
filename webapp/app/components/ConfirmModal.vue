<script setup lang="ts">
import { NeInlineNotification, NeModal, type ModalKind } from '@nethesis/vue-components'
import { useI18n } from 'vue-i18n'

// Confirmation of an action, as the Delete item modal pattern: the parent
// runs the action in the action prop. By default a deletion: a warning with a
// danger button
const props = withDefaults(
  defineProps<{
    visible: boolean
    title: string
    description: string
    errorTitle: string
    confirmLabel?: string
    kind?: ModalKind
    primaryButtonKind?: 'primary' | 'danger'
    action: () => Promise<void>
  }>(),
  { confirmLabel: undefined, kind: 'warning', primaryButtonKind: 'danger' }
)
const emit = defineEmits<{ close: []; done: [] }>()

const { t } = useI18n()
const { errorText } = useApi()
const running = shallowRef(false)
const error = shallowRef('')

// The parent clears the object when the modal closes: keep the texts while
// it fades out
const shownTitle = shallowRef(props.title)
const shownDescription = shallowRef(props.description)
watch(
  () => [props.visible, props.title, props.description] as const,
  ([visible, title, description]) => {
    if (visible) {
      shownTitle.value = title
      shownDescription.value = description
    }
  }
)

watch(
  () => props.visible,
  () => (error.value = '')
)

async function confirm() {
  running.value = true
  error.value = ''
  try {
    await props.action()
    emit('done')
  } catch (err) {
    error.value = errorText(err)
  } finally {
    running.value = false
  }
}
</script>

<template>
  <NeModal
    :visible="visible"
    :kind="kind"
    :title="shownTitle"
    :primary-label="confirmLabel ?? t('common.delete')"
    :primary-button-kind="primaryButtonKind"
    :primary-button-disabled="running"
    :primary-button-loading="running"
    :cancel-label="t('common.cancel')"
    :close-aria-label="t('common.close')"
    @primary-click="confirm"
    @close="emit('close')"
  >
    <p>{{ shownDescription }}</p>
    <NeInlineNotification v-if="error" kind="error" :title="errorTitle" :description="error" class="mt-5" />
  </NeModal>
</template>
