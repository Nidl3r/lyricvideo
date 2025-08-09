import { renderMedia } from '@remotion/renderer'
import fs from 'fs/promises'

async function main(){
  const project = JSON.parse(await fs.readFile('project.json','utf8'))
  await renderMedia({
    composition: project.style.template,
    serveUrl: process.env.BASE_URL || 'http://localhost:3000',
    codec:'h264', audioCodec:'aac', fps:30, width:1920, height:1080,
    inputProps:{ project }, outputLocation:`out.mp4`,
    ffmpegOverride:(cmd)=>cmd.concat(['-af','loudnorm=I=-16:TP=-1:LRA=11'])
  })
}
main()
