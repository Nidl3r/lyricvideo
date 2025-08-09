import { NextResponse } from 'next/server'
import { mkdir, writeFile } from 'fs/promises'
import path from 'path'
import { randomUUID } from 'crypto'
import { renderMedia } from '@remotion/renderer'

export async function POST(req:Request){
  const { project } = await req.json()
  const jobId = randomUUID()
  await mkdir('.tmp',{recursive:true})
  await writeFile(`.tmp/${jobId}.json`, JSON.stringify({ status:'queued' }))

  ;(async()=>{
    try{
      const outDir = path.join(process.cwd(),'renders')
      await mkdir(outDir,{recursive:true})
      const safeTitle = String(project.title || 'project').replace(/[^a-z0-9]/gi,'_').slice(0,50)
      const outPath = path.join(outDir, `${safeTitle}_${jobId}.mp4`)

      await renderMedia({
        composition: project.style.template,
        serveUrl: process.env.BASE_URL || 'http://localhost:3000',
        codec: 'h264',
        audioCodec: 'aac',
        fps: 30,
        width: 1920, height:1080,
        outputLocation: outPath,
        inputProps: { project },
        enforceAudioTrack: true,
        ffmpegOverride: (cmd) => cmd.concat(['-af','loudnorm=I=-16:TP=-1:LRA=11'])
      })
      await writeFile(`.tmp/${jobId}.json`, JSON.stringify({ status:'done', url: `/renders/${path.basename(outPath)}` }))
    }catch(err:any){
      await writeFile(`.tmp/${jobId}.json`, JSON.stringify({ status:'error', error: String(err?.message||err) }))
    }
  })()

  return NextResponse.json({ id: jobId })
}
