import { Style } from '@/lib/types'
export const enterLead = 0.25, exitLag = 0.15
export const defaultFps = 30
export const defaultRes = { width: 1920, height: 1080 }
export function getLineOpacity(i:number, active:number){
  if (i===active) return 1
  if (i===active-1 || i===active+1) return 0.4
  return 0
}
export const fontCSS = (s:Style)=>({
  fontFamily: s.fontFamily,
  WebkitTextStroke: s.stroke? '1px rgba(0,0,0,.6)': undefined
}) as React.CSSProperties
