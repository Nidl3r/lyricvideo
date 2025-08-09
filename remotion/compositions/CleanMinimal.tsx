import { AbsoluteFill, Sequence } from 'remotion'
import { Project } from '@/lib/types'
import { LyricLine } from './LyricLine'

export const CleanMinimal: React.FC<{project:Project}> = ({project})=>{
  const bg = project.style.background?.type==='gradient'
    ? `linear-gradient(135deg, ${project.style.background.from}, ${project.style.background.to})`
    : '#000'
  return (
    <AbsoluteFill style={{ background: bg, justifyContent:'center', alignItems:'center' }}>
      {project.lyrics.map((l)=> (
        <Sequence key={l.id} from={Math.floor((l.tStart-0.25)*30)} durationInFrames={Math.floor((l.tEnd-l.tStart+0.4)*30)}>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:24 }}>
            <LyricLine text={l.line} start={l.tStart} end={l.tEnd} style={project.style} template="CleanMinimal" />
          </div>
        </Sequence>
      ))}
    </AbsoluteFill>
  )
}
