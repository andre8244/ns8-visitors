import { focusElement } from '@nethesis/vue-components'
import type { Ref } from 'vue'

type Focusable = Ref<{ focus: () => void } | null | undefined>

// After a failed validation, moves the focus to the first invalid field, in
// the order of the form: each entry is the error of a field and its ref
export function focusFirstInvalid(fields: [error: string, field: Focusable][]) {
  const invalid = fields.find(([error]) => error)
  if (invalid) focusElement(invalid[1])
}

// On a page whose only task is its form, such as the login, moves the focus
// to the first field when the page loads. Not when the user has already
// moved the focus, and not when the page shows a notification before the
// form: a screen reader would skip it
export function focusFirstField(field: Focusable) {
  const active = document.activeElement
  if (!active || active === document.body) focusElement(field)
}
