import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { Style } from '@/lib/types'

type Props = { text:string; start:number; end:number; style:Style; template:'CleanMinimal'|'BoldKinetic'|'NeonWave' }
export const LyricLine: React.FC<Props> = ({text,start,end,style,template})=>{
  const frame = useCurrentFrame(); const { fps } = useVideoConfig()
  const inF = start*fps - 0.25*fps, outF = end*fps + 0.15*fps
  const t = spring({ fps, frame: frame - inF, config:{ damping: 200, stiffness: 200 } })
  const y = template==='BoldKinetic' ? interpolate(t,[0,1],[40,0]) : 0
  const s = template==='BoldKinetic' ? interpolate(t,[0,1],[0.95,1]) : 1
  const o = frame<inF?0:frame>outF?0:1
  return (
    <div style={{ transform:`translateY(${y}px) scale(${s})`, opacity:o, color:style.primaryColor, fontFamily:style.fontFamily, textShadow: style.shadow? '0 4px 24px rgba(0,0,0,.65)':'none'}}>{text}</div>
  )
}
