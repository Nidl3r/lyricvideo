import { LyricLine } from './types'

const timeToSec = (mm: string, ss: string, cs: string) =>
  parseInt(mm) * 60 + parseInt(ss) + parseInt(cs) / 100;

export function parseLRC(text: string): LyricLine[] {
  const lines = text.split(/\r?\n/)
  const out: LyricLine[] = []
  for (const ln of lines) {
    const m = ln.match(/\[(\d{2}):(\d{2})\.(\d{2})\](.*)/)
    if (!m) continue
    const tStart = timeToSec(m[1], m[2], m[3])
    const line = (m[4] || '').trim()
    out.push({ id: crypto.randomUUID(), line, tStart, tEnd: tStart + 2 })
  }
  for (let i=0;i<out.length;i++) {
    if (i < out.length-1) out[i].tEnd = Math.max(out[i].tStart + 0.2, out[i+1].tStart - 0.05)
  }
  return out
}

export function toLRC(lyrics: LyricLine[]): string {
  const fmt = (s:number) => {
    const mm = String(Math.floor(s/60)).padStart(2,'0')
    const ss = String(Math.floor(s%60)).padStart(2,'0')
    const cs = String(Math.floor((s%1)*100)).padStart(2,'0')
    return `[${mm}:${ss}.${cs}]`
  }
  return lyrics.map(l => `${fmt(l.tStart)}${l.line}`).join('\n')
}
