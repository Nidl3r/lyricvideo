import { Composition } from 'remotion'
import { CleanMinimal } from './compositions/CleanMinimal'
import { BoldKinetic } from './compositions/BoldKinetic'
import { NeonWave } from './compositions/NeonWave'
import React from 'react'

export const RemotionRoot: React.FC<{project:any}> = ({project})=>{
  const durationInFrames = Math.ceil(project.audio.duration * 30) || 900
  return (
    <>
      <Composition id="CleanMinimal" component={()=><CleanMinimal project={project}/>} durationInFrames={durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="BoldKinetic" component={()=><BoldKinetic project={project}/>} durationInFrames={durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="NeonWave" component={()=><NeonWave project={project}/>} durationInFrames={durationInFrames} fps={30} width={1920} height={1080} />
    </>
  )
}
