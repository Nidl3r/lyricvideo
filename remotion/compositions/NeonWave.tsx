import { AbsoluteFill, Sequence } from 'remotion'
import { Project } from '@/lib/types'
import { LyricLine } from './LyricLine'

export const NeonWave: React.FC<{project:Project}> = ({project})=>{
  const bg = `radial-gradient(1000px 400px at 20% 30%, ${project.style.accentColor}22, transparent),
              radial-gradient(800px 300px at 80% 70%, ${project.style.primaryColor}22, transparent),
              linear-gradient(135deg, #0f0c29, #302b63)`
  return (
    <AbsoluteFill style={{ background: bg, justifyContent:'center', alignItems:'center' }}>
      {project.lyrics.map((l)=> (
        <Sequence key={l.id} from={Math.floor((l.tStart-0.25)*30)} durationInFrames={Math.floor((l.tEnd-l.tStart+0.4)*30)}>
          <LyricLine text={l.line} start={l.tStart} end={l.tEnd} style={project.style} template="NeonWave" />
        </Sequence>
      ))}
    </AbsoluteFill>
  )
}
