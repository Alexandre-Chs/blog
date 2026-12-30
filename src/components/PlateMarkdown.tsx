import { useEffect, useMemo } from 'react'
import { marked } from 'marked'
import { CodeBlock } from '@tiptap/extension-code-block'
import { Image } from '@tiptap/extension-image'
import { TaskItem, TaskList } from '@tiptap/extension-list'
import { Typography } from '@tiptap/extension-typography'
import { Markdown, MarkdownManager } from '@tiptap/markdown'
import { EditorContent, useEditor } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { renderToReactElement } from '@tiptap/static-renderer/pm/react'

import { HorizontalRule } from '@/components/tiptap-node/horizontal-rule-node/horizontal-rule-node-extension'

import '@/components/tiptap-node/blockquote-node/blockquote-node.scss'
import '@/components/tiptap-node/code-block-node/code-block-node.scss'
import '@/components/tiptap-node/heading-node/heading-node.scss'
import '@/components/tiptap-node/horizontal-rule-node/horizontal-rule-node.scss'
import '@/components/tiptap-node/image-node/image-node.scss'
import '@/components/tiptap-node/list-node/list-node.scss'
import '@/components/tiptap-node/paragraph-node/paragraph-node.scss'

export interface PlateMarkdownProps {
  children: string
  className?: string
}

const extensions = [
  StarterKit.configure({
    horizontalRule: false,
    codeBlock: false,
  }),
  CodeBlock,
  HorizontalRule,
  TaskList,
  TaskItem.configure({ nested: true }),
  Image,
  Typography,
]

const markdownManager = new MarkdownManager({ extensions })

function hasHtml(markdown: string) {
  let found = false
  marked.walkTokens(marked.lexer(markdown), (token) => {
    if (token.type === 'html') found = true
  })
  return found
}

function StaticMarkdown({ children, className }: PlateMarkdownProps) {
  const content = useMemo(
    () => renderToReactElement({ extensions, content: markdownManager.parse(children) }),
    [children],
  )

  return (
    <div className={className}>
      <div className="tiptap ProseMirror">{content}</div>
    </div>
  )
}

// Rendered without a browser, so that search engines receive the text.
export function EditorMarkdown(props: PlateMarkdownProps) {
  const Component = hasHtml(props.children) ? BrowserMarkdown : StaticMarkdown
  return <Component {...props} />
}

// Tiptap needs the DOM to read HTML written inside the markdown: the server sends the text without the tags.
function BrowserMarkdown({ children, className }: PlateMarkdownProps) {
  const editor = useEditor({
    editable: false,
    immediatelyRender: false,
    extensions: [...extensions, Markdown],
    content: children,
    contentType: 'markdown',
  })

  useEffect(() => {
    if (editor && children) {
      editor.commands.setContent(children, { contentType: 'markdown' })
    }
  }, [children, editor])

  if (!editor) return <StaticMarkdown className={className}>{children.replace(/<[^>]*>?/g, '')}</StaticMarkdown>

  return <EditorContent editor={editor} className={className} />
}
