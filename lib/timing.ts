import { LyricLine } from './types'
export const FPS = 30
export const FRAME = 1/FPS
export function fixOverlaps(lyrics: LyricLine[]): LyricLine[] {
  const sorted = [...lyrics].sort((a,b)=>a.tStart-b.tStart)
  for (let i=0;i<sorted.length-1;i++) {
    if (sorted[i].tEnd > sorted[i+1].tStart - 0.05) {
      sorted[i].tEnd = Math.max(sorted[i].tStart+FRAME, sorted[i+1].tStart - 0.05)
    }
  }
  return sorted
}
export const snapToFrame = (t:number) => Math.round(t*FPS)/FPS
export const nudge = (t:number, delta:number) => Math.max(0, t+delta)
