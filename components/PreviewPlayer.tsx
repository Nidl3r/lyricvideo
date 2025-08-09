'use client'
import { useStore } from '@/lib/store'
import { useEffect, useMemo, useRef, useState } from 'react'

export default function PreviewPlayer({projectId}:{projectId:string}){
  const p = useStore(s=>s.projects[projectId])
  const audioRef = useRef<HTMLAudioElement>(null)
  const [time,setTime]=useState(0)
  useEffect(()=>{
    const i = setInterval(()=>setTime(audioRef.current?.currentTime||0), 33)
    return ()=>clearInterval(i)
  },[])
  const activeIndex = useMemo(()=>p.lyrics.findIndex(l=>time>=l.tStart && time<=l.tEnd),[p.lyrics,time])
  return (
    <div className="relative aspect-video bg-[#0f1116] rounded flex items-center justify-center">
      <audio ref={audioRef} src={p.audio.url} controls className="absolute top-2 left-2" />
      <div className="text-center px-12">
        {p.lyrics.slice(Math.max(0,activeIndex-1), Math.max(0,activeIndex-1)+3).map((l,i)=>{
          const isActive = i===1
          return (
            <div key={l.id} className={`my-2 text-3xl md:text-5xl font-bold transition-all ${isActive?'opacity-100 scale-105':'opacity-40'}`} style={{color: isActive? p.style.primaryColor : '#aaa', textShadow: p.style.shadow? '0 2px 16px rgba(0,0,0,.6)':''}}>{l.line}</div>
          )
        })}
      </div>
    </div>
  )
}
