import { LyricLine } from './types'

const parseTime = (t: string) => {
  const m = t.match(/(\d+):(\d+):(\d+),(\d+)/)
  if (!m) return 0
  return +m[1]*3600 + +m[2]*60 + +m[3] + +m[4]/1000
}

export function parseSRT(text: string): LyricLine[] {
  const blocks = text.trim().split(/\n\s*\n/)
  const out: LyricLine[] = []
  for (const b of blocks) {
    const lines = b.split(/\r?\n/)
    const time = lines.find(l => l.includes('-->'))
    if (!time) continue
    const [a,b2] = time.split('-->').map(s => s.trim())
    const tStart = parseTime(a), tEnd = parseTime(b2)
    const line = lines.slice(lines.indexOf(time)+1).join(' ').trim()
    out.push({ id: crypto.randomUUID(), line, tStart, tEnd })
  }
  return out.sort((x,y)=>x.tStart-y.tStart)
}

export function toSRT(lyrics: LyricLine[]): string {
  const fmt = (s:number) => {
    const hh = String(Math.floor(s/3600)).padStart(2,'0')
    const mm = String(Math.floor((s%3600)/60)).padStart(2,'0')
    const ss = String(Math.floor(s%60)).padStart(2,'0')
    const ms = String(Math.floor((s%1)*1000)).padStart(3,'0')
    return `${hh}:${mm}:${ss},${ms}`
  }
  return lyrics.map((l,i)=>`${i+1}\n${fmt(l.tStart)} --> ${fmt(l.tEnd)}\n${l.line}\n`).join('\n')
}
