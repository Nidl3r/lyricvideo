'use client'
import { useEffect, useRef, useState } from 'react'
import { useStore } from '@/lib/store'

export default function TapSync({projectId}:{projectId:string}){
  const audioRef = useRef<HTMLAudioElement>(null)
  const project = useStore(s=>s.projects[projectId])
  const setLyrics = useStore(s=>s.setLyrics)
  const [idx,setIdx] = useState(0)

  useEffect(()=>{
    const onKey = (e:KeyboardEvent)=>{
      if (e.code==='Space'){ e.preventDefault(); tap() }
      if (e.code==='ArrowLeft'){ nudge(-0.05) }
      if (e.code==='ArrowRight'){ nudge(0.05) }
      if (e.key==='j'){ if(audioRef.current) audioRef.current.currentTime -= 5 }
      if (e.key==='l'){ if(audioRef.current) audioRef.current.currentTime += 5 }
      if (e.key==='k'){ if(audioRef.current) audioRef.current.paused ? audioRef.current.play() : audioRef.current.pause() }
    }
    window.addEventListener('keydown', onKey)
    return ()=>window.removeEventListener('keydown', onKey)
  },[])

  const tap = () => {
    const t = audioRef.current?.currentTime || 0
    const arr = [...project.lyrics]
    if (idx >= arr.length) return
    const prev = idx>0 ? arr[idx-1] : undefined
    if (prev && prev.tEnd <= prev.tStart) prev.tEnd = t - 0.05
    arr[idx].tStart = t - 0.25
    arr[idx].tEnd = t + 1.5
    setLyrics(projectId, arr)
    setIdx(v=>v+1)
  }
  const nudge = (d:number)=>{
    const arr = [...project.lyrics]
    if (!arr[idx]) return
    arr[idx].tStart += d
    arr[idx].tEnd += d
    setLyrics(projectId, arr)
  }

  return (
    <div className="space-y-3">
      <audio ref={audioRef} src={project.audio.url} controls className="w-full" />
      <div className="text-sm opacity-80">Press <b>Space</b> on each line start. J/K/L seek. ←/→ nudge ±0.05s.</div>
      <div className="p-3 bg-[#14161b] rounded text-sm">Next line: {project.lyrics[idx]?.line || '—'}</div>
    </div>
  )
}
