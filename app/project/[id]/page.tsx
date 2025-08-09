'use client'
import { useParams } from 'next/navigation'
import { useStore } from '@/lib/store'
import Waveform from '@/components/Waveform'
import LyricsEditor from '@/components/LyricsEditor'
import TapSync from '@/components/TapSync'
import Timeline from '@/components/Timeline'
import PreviewPlayer from '@/components/PreviewPlayer'
import StyleControls from '@/components/StyleControls'
import TemplatePicker from '@/components/TemplatePicker'
import { useState } from 'react'

export default function ProjectPage(){
  const { id } = useParams<{id:string}>()
  const project = useStore(s=>s.projects[id])
  const [tab,setTab] = useState<'upload'|'lyrics'|'sync'|'preview'|'export'>('upload')
  if (!project) return <div>Project not found.</div>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">{project.title}</h2>
        <div className="flex gap-2 text-sm">
          {['upload','lyrics','sync','preview','export'].map(t=>
            <button key={t} onClick={()=>setTab(t as any)} className={`px-3 py-1 rounded ${tab===t?'bg-[#1d2027]':'bg-[#14161b]'}`}>{t}</button>
          )}
        </div>
      </div>

      {tab==='upload' && <Waveform projectId={id} />}
      {tab==='lyrics' && <LyricsEditor projectId={id} />}
      {tab==='sync' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <TapSync projectId={id} />
          <Timeline projectId={id} />
        </div>
      )}
      {tab==='preview' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2"><PreviewPlayer projectId={id} /></div>
          <div className="xl:col-span-1 space-y-4"><TemplatePicker projectId={id} /><StyleControls projectId={id} /></div>
        </div>
      )}
      {tab==='export' && <ExportPanel id={id as string} />}
    </div>
  )
}

function ExportPanel({id}:{id:string}){
  const project = useStore(s=>s.projects[id])
  const [loading,setLoading]=useState(false)
  const [progress,setProgress]=useState<string>('')
  const startRender = async ()=>{
    setLoading(true)
    setProgress('Starting...')
    const res = await fetch('/api/render',{method:'POST', body: JSON.stringify({ project }), headers:{'Content-Type':'application/json'}})
    const job = await res.json()
    const poll = async ()=>{
      const r = await fetch(`/render/${job.id}`)
      try { const j = await r.json(); setProgress(j.status); if (j.url) { window.location.href = j.url; } else setTimeout(poll, 1200) } catch { setTimeout(poll,1200) }
    }
    poll()
  }
  return (
    <div className="space-y-4">
      <p>Export 1920×1080, 30fps, H.264 + AAC, normalized to -16 LUFS / -1 dBTP.</p>
      <button disabled={loading} onClick={startRender} className="px-4 py-2 bg-accent text-black rounded">{loading? 'Rendering…' : 'Export MP4'}</button>
      {progress && <div className="text-sm opacity-80">{progress}</div>}
    </div>
  )
}
