export const articleExcerpt = (markdown: string) =>
  markdown
    .replace(/[*_#`[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 140) + (markdown.length > 140 ? '…' : '')
