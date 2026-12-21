import React from 'react'
import shapes from './sections.json'

export const sections = shapes as Array<Array<{loops:number[][][]}>>
export const views = ['-22 -22 44 44','-38 -19 76 44','-60 -22 120 44']
export const draw = (loops:number[][][]) => loops.map(l => 'M'+l.map(([x,y])=>x+','+y).join('L')+'Z').join('')

export function Section({id,solid=false}:{id:number,solid?:boolean}) {
  return <svg className="drawing" viewBox={views[id]} aria-hidden="true">
    {sections[id].map(({loops},k)=>
      <path key={k} fillRule="evenodd" fill={solid ? 'currentColor' : 'none'}
        d={draw(loops)} stroke="currentColor" strokeWidth={solid ? 0 : 1.25} vectorEffect="non-scaling-stroke"/>
    )}
  </svg>
}
