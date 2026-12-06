import type { ElementContent, Root } from 'hast'
import { toHtml } from 'hast-util-to-html'
import { visit } from 'unist-util-visit'
import type { VFile } from 'vfile'

function labelContents(children: ElementContent[]): ElementContent[] {
  return children.flatMap((child): ElementContent[] => {
    if (child.type === 'text') return [child]
    if (child.type !== 'element') return []

    const classes = child.properties.className
    if (Array.isArray(classes) && classes.includes('katex')) return [child]
    return labelContents(child.children)
  })
}

export default function rehypeTocMath() {
  return (tree: Root, file: VFile) => {
    const frontmatter = file.data.astro?.frontmatter
    if (!frontmatter?.math) return

    const labels = new Map<string, string>()
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'h2' && node.tagName !== 'h3') return
      const id = node.properties.id
      if (typeof id !== 'string') return

      // Keep the KaTeX output and plain text while stripping links and other heading markup.
      const children = labelContents(node.children)
      if (children.some((child) => child.type === 'element')) {
        labels.set(id, toHtml(children))
      }
    })

    if (labels.size > 0) frontmatter.tocMathLabels = Object.fromEntries(labels)
  }
}
