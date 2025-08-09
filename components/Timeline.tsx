'use client'
import { useState } from 'react'
import { useStore } from '@/lib/store'
import { FPS, snapToFrame } from '@/lib/timing'

export default function Timeline({projectId}:{projectId:string}){
  const project = useStore(s=>s.projects[projectId])
  const setLyrics = useStore(s=>s.setLyrics)
  const [zoom,setZoom]=useState(1)
  const total = project.audio.duration || 120
  const pxPerSec = 120 * zoom

  const onDrag = (i:number, which:'start'|'end', dx:number)=>{
    const secDelta = dx/pxPerSec
    const arr = [...project.lyrics]
    const cur = arr[i]
    if (!cur) return
    if (which==='start') cur.tStart = Math.max(0, snapToFrame(cur.tStart + secDelta))
    else cur.tEnd = Math.max(cur.tStart + 0.05, snapToFrame(cur.tEnd + secDelta))
    setLyrics(projectId, arr)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-sm">
        <label>Zoom</label>
        <input type="range" min={0.2} max={4} step={0.1} value={zoom} onChange={e=>setZoom(parseFloat(e.target.value))} />
        <div className="opacity-70">{FPS} fps • snap to frames</div>
      </div>
      <div className="overflow-x-auto bg-[#0f1116] rounded border border-[#1d2027]">
        <div className="relative" style={{ width: total*pxPerSec }}>
          {project.lyrics.map((l,i)=>{
            const left = l.tStart*pxPerSec
            const width = Math.max(2, (l.tEnd-l.tStart)*pxPerSec)
            return (
              <div key={l.id} className="absolute top-0 h-10 my-1 rounded bg-[#1f2430] border border-[#303544]" style={{ left, width }}>
                <div className="px-2 text-xs truncate leading-10">{l.line}</div>
                <Handle onDrag={(dx)=>onDrag(i,'start',dx)} left />
                <Handle onDrag={(dx)=>onDrag(i,'end',dx)} />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

import { useRef } from 'react'
function Handle({onDrag,left}:{onDrag:(dx:number)=>void,left?:boolean}){
  const ref = useRef<HTMLDivElement>(null)
  const [drag,setDrag]=useState<{x:number}|null>(null)
  return (
    <div ref={ref}
      onMouseDown={e=>setDrag({x:e.clientX})}
      onMouseMove={e=>{ if(drag){ onDrag(e.clientX-drag.x); setDrag({x:e.clientX}) } }}
      onMouseUp={()=>setDrag(null)} onMouseLeave={()=>setDrag(null)}
      className={`absolute top-0 ${left?'left-0':'right-0'} h-full w-1.5 bg-accent cursor-ew-resize`}/>
  )
}
