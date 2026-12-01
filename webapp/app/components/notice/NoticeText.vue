<script setup lang="ts">
import MarkdownIt from 'markdown-it'

// headingLevel: the HTML level of a top heading (#) of the text, so its
// headings follow the ones of the page. links: false on the tablet, where a
// link would take the visitor out of the register with no way back
const props = withDefaults(defineProps<{ markdown: string; headingLevel?: number; links?: boolean }>(), {
  headingLevel: 3,
  links: true
})

// html: false escapes any HTML in the text, so v-html shows only the
// elements generated from Markdown
const md = new MarkdownIt({ html: false, linkify: true, breaks: true })

md.core.ruler.push('shift_headings', (state) => {
  for (const token of state.tokens) {
    if (token.type === 'heading_open' || token.type === 'heading_close') {
      const level = Math.min(Number(token.tag.slice(1)) + props.headingLevel - 1, 6)
      token.tag = `h${level}`
    }
  }
})

// Without links, the text of a link stays, followed by its address when it
// differs, such as [privacy policy](https://…): the visitor can still read it
md.renderer.rules.link_open = (tokens, idx, options, env, self) =>
  env?.plainLinks ? '' : self.renderToken(tokens, idx, options)
md.renderer.rules.link_close = (tokens, idx, options, env, self) => {
  if (!env?.plainLinks) return self.renderToken(tokens, idx, options)
  let open = idx - 1
  while (open >= 0 && tokens[open]!.type !== 'link_open') open--
  const href = String(tokens[open]?.attrGet('href') ?? '')
  const text = tokens
    .slice(open + 1, idx)
    .map((token) => token.content)
    .join('')
  const address = href.replace(/^mailto:/, '')
  return text === address || text === href ? '' : ` (${md.utils.escapeHtml(address)})`
}

const html = computed(() => md.render(props.markdown, { plainLinks: !props.links }))
</script>

<!-- Text written by the DPO: it can use bold and the other Markdown styles,
     outside the design system rules -->
<template>
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div class="notice-text" v-html="html" />
</template>

<style scoped>
.notice-text :deep(h3),
.notice-text :deep(h4),
.notice-text :deep(h5),
.notice-text :deep(h6) {
  font-weight: 500;
  margin: 1.5rem 0 0.5rem;
}
.notice-text :deep(h3) {
  font-size: 1.25rem;
}
.notice-text :deep(h4) {
  font-size: 1.125rem;
}
.notice-text :deep(p),
.notice-text :deep(ul),
.notice-text :deep(ol) {
  margin-bottom: 0.75rem;
}
.notice-text :deep(ul) {
  list-style: disc;
  padding-left: 1.5rem;
}
.notice-text :deep(ol) {
  list-style: decimal;
  padding-left: 1.5rem;
}
.notice-text {
  /* A long address without links must not widen the box */
  overflow-wrap: anywhere;
}
.notice-text :deep(a) {
  text-decoration: underline;
}
</style>
