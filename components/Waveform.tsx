'use client'
import WaveSurfer from 'wavesurfer.js'
import { useEffect, useRef, useState } from 'react'
import { useStore } from '@/lib/store'

export default function Waveform({projectId}:{projectId:string}){
  const containerRef = useRef<HTMLDivElement>(null)
  const wavesurferRef = useRef<WaveSurfer|null>(null)
  const updateAudio = useStore(s=>s.updateAudio)
  const project = useStore(s=>s.projects[projectId])
  const [ready,setReady]=useState(false)

  useEffect(()=>()=>{ wavesurferRef.current?.destroy() },[])

  const onFile = async (file: File) => {
    const form = new FormData(); form.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: form })
    const { url, duration } = await res.json()
    updateAudio(projectId, { url, duration: duration || 0 })
    if (containerRef.current){
      wavesurferRef.current?.destroy()
      wavesurferRef.current = WaveSurfer.create({
        container: containerRef.current,
        waveColor: '#6b7280', progressColor: '#00ffc6', cursorColor: '#fff',
        height: 96, normalize: true
      })
      wavesurferRef.current.load(url)
      wavesurferRef.current.on('ready', ()=>setReady(true))
    }
  }

  return (
    <div className="space-y-4">
      <div className="p-3 rounded bg-[#14161b] border border-[#1d2027]">
        <input type="file" accept="audio/mp3,audio/mpeg,audio/wav" onChange={e=>e.target.files&&onFile(e.target.files[0])} />
        {project.audio.url && <div className="text-sm opacity-80">{project.audio.url} ({project.audio.duration?.toFixed?.(2)||'0.00'}s)</div>}
        <div ref={containerRef} className="mt-3" />
      </div>
      {ready && <div className="text-xs opacity-70">J/K/L: -5s / pause-play / +5s</div>}
    </div>
  )
}
