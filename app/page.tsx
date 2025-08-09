'use client'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'
import { useState } from 'react'

export default function Page(){
  const router = useRouter()
  const create = useStore(s=>s.createProject)
  const [title,setTitle] = useState('New Project')
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">LyricVideo</h1>
      <p className="opacity-80">Upload audio, sync lyrics, export a 1080p MP4 with clean animations.</p>
      <div className="flex gap-3 items-center">
        <input value={title} onChange={e=>setTitle(e.target.value)} className="bg-[#14161b] rounded px-3 py-2 w-80"/>
        <button className="px-4 py-2 rounded bg-accent text-black" onClick={()=>{
          const id = create(title); router.push(`/project/${id}`)
        }}>Create New Project</button>
      </div>
    </div>
  )
}
