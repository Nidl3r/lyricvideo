'use client'
import { useStore } from '@/lib/store'
export default function StyleControls({projectId}:{projectId:string}){
  const update = useStore(s=>s.updateStyle); const p = useStore(s=>s.projects[projectId])
  return (
    <div className="p-3 bg-[#14161b] rounded space-y-3">
      <div className="font-semibold">Brand Controls</div>
      <label className="block text-sm">Font</label>
      <input value={p.style.fontFamily} onChange={e=>update(projectId,{fontFamily:e.target.value})} className="w-full bg-[#0f1116] px-2 py-1 rounded" />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm">Primary</label>
          <input type="color" value={p.style.primaryColor} onChange={e=>update(projectId,{primaryColor:e.target.value})} />
        </div>
        <div>
          <label className="block text-sm">Accent</label>
          <input type="color" value={p.style.accentColor} onChange={e=>update(projectId,{accentColor:e.target.value})} />
        </div>
      </div>
      <div className="flex gap-3 items-center text-sm">
        <label><input type="checkbox" checked={!!p.style.stroke} onChange={e=>update(projectId,{stroke:e.target.checked})}/> Stroke</label>
        <label><input type="checkbox" checked={!!p.style.shadow} onChange={e=>update(projectId,{shadow:e.target.checked})}/> Shadow</label>
      </div>
    </div>
  )
}
