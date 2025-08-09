'use client'
import { useStore } from '@/lib/store'
export default function TemplatePicker({projectId}:{projectId:string}){
  const update = useStore(s=>s.updateStyle)
  const project = useStore(s=>s.projects[projectId])
  return (
    <div className="p-3 bg-[#14161b] rounded space-y-2">
      <div className="font-semibold">Template</div>
      {(['CleanMinimal','BoldKinetic','NeonWave'] as const).map(t=>
        <button key={t} onClick={()=>update(projectId,{template:t})} className={`block w-full text-left px-3 py-2 rounded ${project.style.template===t?'bg-[#1d2027]':'bg-[#0f1116]'}`}>{t}</button>
      )}
    </div>
  )
}
