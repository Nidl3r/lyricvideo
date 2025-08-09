import { AbsoluteFill, Sequence } from 'remotion'
import { Project } from '@/lib/types'
import { LyricLine } from './LyricLine'

export const BoldKinetic: React.FC<{project:Project}> = ({project})=>{
  return (
    <AbsoluteFill style={{ background:'#0b0d14', justifyContent:'center', alignItems:'center' }}>
      {project.lyrics.map((l)=> (
        <Sequence key={l.id} from={Math.floor((l.tStart-0.25)*30)} durationInFrames={Math.floor((l.tEnd-l.tStart+0.4)*30)}>
          <LyricLine text={l.line} start={l.tStart} end={l.tEnd} style={project.style} template="BoldKinetic" />
        </Sequence>
      ))}
    </AbsoluteFill>
  )
}
