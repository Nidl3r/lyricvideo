'use client'
import { useStore } from '@/lib/store'
import { parseLRC } from '@/lib/lrc'
import { parseSRT } from '@/lib/srt'
import { LyricLine } from '@/lib/types'

export default function LyricsEditor({projectId}:{projectId:string}){
  const project = useStore(s=>s.projects[projectId])
  const setLyrics = useStore(s=>s.setLyrics)

  const importText = (txt:string) => {
    const isSRT = txt.includes('-->')
    const isLRC = /\[\d{2}:\d{2}\.\d{2}\]/.test(txt)
    let lines: LyricLine[] = []
    if (isSRT) lines = parseSRT(txt)
    else if (isLRC) lines = parseLRC(txt)
    else lines = txt.split(/\r?\n/).filter(Boolean).map((line,i)=>({
      id: crypto.randomUUID(), line, tStart: i*2, tEnd: i*2+1.8
    }))
    setLyrics(projectId, lines)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <textarea defaultValue={project.lyrics.map(l=>l.line).join('\n')} className="bg-[#14161b] min-h-[300px] rounded p-3" onBlur={e=>importText(e.target.value)} placeholder="Paste lyrics or drop LRC/SRT" />
      <div className="space-y-3">
        <input type="file" accept=".txt,.lrc,.srt" onChange={async e=>{ if(!e.target.files) return; const t = await e.target.files[0].text(); importText(t) }} />
        <div className="text-sm opacity-80">Tools:</div>
        <div className="flex gap-2 flex-wrap text-sm">
          <button className="px-2 py-1 bg-[#14161b] rounded" onClick={()=>{
            const upper = project.lyrics.map(l=>({ ...l, line: l.line.toUpperCase() }))
            setLyrics(projectId, upper)
          }}>UPPERCASE</button>
          <button className="px-2 py-1 bg-[#14161b] rounded" onClick={()=>{
            const stripped = project.lyrics.map((l,i)=>({ id:l.id, line:l.line, tStart:i*2, tEnd:i*2+1.8 }))
            setLyrics(projectId, stripped)
          }}>Remove Timestamps</button>
        </div>
        <div className="text-xs opacity-70">If raw text only, proceed to Tap‑to‑Sync.</div>
      </div>
    </div>
  )
}
