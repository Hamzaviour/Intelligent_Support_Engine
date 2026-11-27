import React from "react"

/*
  Minimal, safe Markdown for agent replies: paragraphs, **bold**, *italic*,
  `code`, and "- " / "1. " lists. Builds React nodes only (no innerHTML),
  so model output can never inject markup.
*/

function inline(text: string, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const tok = m[0]
    const k = `${key}-${i++}`
    if (tok.startsWith("**")) out.push(<strong key={k} className="font-semibold">{tok.slice(2, -2)}</strong>)
    else if (tok.startsWith("`")) out.push(<code key={k} className="font-mono text-[0.85em] px-1 py-0.5 rounded bg-[var(--bg-elevated)]">{tok.slice(1, -1)}</code>)
    else out.push(<em key={k}>{tok.slice(1, -1)}</em>)
    last = m.index + tok.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function RichText({ text }: { text: string }) {
  const lines = text.replace(/\r/g, "").split("\n")
  const blocks: React.ReactNode[] = []
  let list: { ordered: boolean; items: string[] } | null = null
  let para: string[] = []

  const flushPara = () => {
    if (para.length) {
      const k = `p${blocks.length}`
      blocks.push(
        <p key={k}>
          {para.map((l, i) => (
            <React.Fragment key={i}>{i > 0 && <br />}{inline(l, `${k}-${i}`)}</React.Fragment>
          ))}
        </p>,
      )
      para = []
    }
  }
  const flushList = () => {
    if (list) {
      const k = `l${blocks.length}`
      const items = list.items.map((it, i) => <li key={i}>{inline(it, `${k}-${i}`)}</li>)
      blocks.push(
        list.ordered
          ? <ol key={k} className="list-decimal pl-5 space-y-1">{items}</ol>
          : <ul key={k} className="list-disc pl-5 space-y-1">{items}</ul>,
      )
      list = null
    }
  }

  for (const raw of lines) {
    const line = raw.trimEnd()
    const ul = line.match(/^\s*[-*•]\s+(.*)$/)
    const ol = line.match(/^\s*\d+[.)]\s+(.*)$/)
    if (ul || ol) {
      flushPara()
      const ordered = !!ol
      if (!list || list.ordered !== ordered) { flushList(); list = { ordered, items: [] } }
      list.items.push((ul || ol)![1])
    } else if (!line.trim()) {
      flushPara(); flushList()
    } else {
      flushList()
      para.push(line.replace(/^#{1,6}\s+/, ""))
    }
  }
  flushPara(); flushList()

  return <div className="space-y-2.5">{blocks}</div>
}
