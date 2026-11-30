import { focusElement } from '@nethesis/vue-components'
import type { Ref } from 'vue'

type Focusable = Ref<{ focus: () => void } | null | undefined>

// After a failed validation, moves the focus to the first invalid field, in
// the order of the form: each entry is the error of a field and its ref
export function focusFirstInvalid(fields: [error: string, field: Focusable][]) {
  const invalid = fields.find(([error]) => error)
  if (invalid) focusElement(invalid[1])
}
