import React, {useEffect, useLayoutEffect, useRef, useState} from 'react'
import { Play, Pause, SkipBack, SkipForward, RotateCcw, Maximize, Minimize } from 'lucide-react'
import { segmentDuration as step, stageNames } from './line'
import type { Translate } from './data'

const total=stageNames.length*step
const stamp=(seconds:number)=>[Math.floor(seconds/60),Math.floor(seconds%60)].map(x=>String(x).padStart(2,'0')).join(':')
export const chapterIndex=(detail:string)=>Math.max(0,stageNames.indexOf(detail))

export interface Cue {name:string,play:boolean}
type Props={t:Translate,stages:string[][],cue:Cue}

// The incoming video retains its key and decoded frames when it becomes active.
// Only warm the next clip after the first frame of this one has played.
export default function Film({t,stages,cue}:Props){
  const frame=useRef<HTMLDivElement>(null)
  const player=useRef<HTMLVideoElement>(null)
  const [size]=useState(()=>matchMedia('(max-width:760px)').matches?736:1152)
  const [position,setTime]=useState(()=>chapterIndex(cue.name)*step)
  const [running,setRunning]=useState(cue.play)
  const [warm,preload]=useState(-1)
  const [dragging,preview]=useState<number|null>(null)
  const draggingRef=useRef(false)
  const [expanded,expand]=useState(false)
  const [failed,fail]=useState(false)
  const [speed,setSpeed]=useState(1)
  const index=Math.min(Math.floor(position/step),stages.length-1)
  const shown=dragging===null?index:Math.min(Math.floor(dragging/step),stages.length-1)
  const [title,desc,check]=stages[shown]
  const stopped=position>=total
  const offset=useRef(0)
  const first=useRef(cue)
  const active=useRef(index)
  const quality=t('Quality focus','ضبط الجودة')

  function seek(seconds:number){
    const value=Math.max(0,Math.min(total,seconds))
    const next=Math.min(Math.floor(value/step),stages.length-1)
    const secondsIntoClip=Math.min(step-.03,value-next*step)
    offset.current=secondsIntoClip
    if(next===index && player.current){
      if(player.current.readyState>0)player.current.currentTime=secondsIntoClip
    }else{
      fail(false)
    }
    setTime(value)
    if(value===total)setRunning(false)
  }
  function toggle(){
    if(stopped)seek(0)
    setRunning(!running||stopped)
  }

  useLayoutEffect(()=>{
    if(first.current===cue)return
    first.current=cue
    seek(chapterIndex(cue.name)*step)
    setRunning(cue.play)
    expand(false)
    frame.current?.scrollIntoView({block:'start',behavior:'instant'})
  },[cue])
  useLayoutEffect(()=>{
    active.current=index
    const v=player.current!
    const ready=()=>{if(Math.abs(v.currentTime-offset.current)>.01)v.currentTime=offset.current}
    if(v.readyState>0)ready()
    else v.addEventListener('loadedmetadata',ready,{once:true})
    if(v.error){fail(true);setRunning(false)}
    return ()=>{v.removeEventListener('loadedmetadata',ready);v.pause()}
  },[index])
  useEffect(()=>{
    const v=player.current!
    v.playbackRate=speed
    if(!running||failed||draggingRef.current){v.pause();return}
    let cancelled=false, raf=0, updated=-1
    v.play().catch(e=>{if(!cancelled&&e.name!=='AbortError')setRunning(false)})
    function tick(ms:number){
      if(cancelled || active.current!==index)return
      if(v.readyState>=2&&!v.seeking&&!v.ended&&ms-updated>66){
        updated=ms
        setTime(index*step+Math.min(step-.01,Math.floor(v.currentTime*24)/24))
      }
      raf=requestAnimationFrame(tick)
    }
    raf=requestAnimationFrame(tick)
    return ()=>{cancelled=true;cancelAnimationFrame(raf)}
  },[index,running,failed,speed,dragging!==null])
  useEffect(()=>{
    // A chapter click scrolls back from below the player. Check the current
    // geometry so a queued offscreen notification cannot pause that new clip.
    const onScroll=()=>{
      const bounds=frame.current?.getBoundingClientRect()
      if(bounds && (bounds.bottom<=0||bounds.top>=window.innerHeight))setRunning(false)
    }
    window.addEventListener('scroll',onScroll,{passive:true})
    return ()=>window.removeEventListener('scroll',onScroll)
  },[])
  useEffect(()=>{
    if(!expanded)return
    const close=(e:KeyboardEvent)=>{if(e.key==='Escape')expand(false)}
    const before=document.body.style.overflow
    document.body.style.overflow='hidden'
    window.addEventListener('keydown',close)
    return ()=>{document.body.style.overflow=before;window.removeEventListener('keydown',close)}
  },[expanded])
  function commitDrag(e:React.SyntheticEvent<HTMLInputElement>){
    if(!draggingRef.current)return
    draggingRef.current=false
    preview(null)
    seek(Number(e.currentTarget.value))
  }
  const clips=warm===index&&index+1<stages.length?[index,index+1]:[index]
  return <div ref={frame} className={'film-stage'+(expanded?' expanded':'')} id="line">
    <div className="wrap">
      <div className="film-heading">
        <h1>{t('From casting to dispatch','من الصب إلى الشحن')}</h1>
        <span>{t('Process simulation','محاكاة لعملية الإنتاج')}</span>
      </div>
      <div className="projector">
        <div className="footage">
          {clips.map(i=>{
            const visible=i===index
            return <video ref={visible?player:null} key={i} muted playsInline preload="auto"
              aria-hidden={!visible} aria-label={visible?title:undefined}
              className={visible?'current-clip':'next-clip'}
              poster={visible?'/line/step-'+i+'.webp':undefined} src={'/line/p'+i+'-'+size+'.mp4'}
              onPlaying={visible?()=>preload(i):undefined}
              onError={visible?()=>{fail(true);setRunning(false)}:undefined}
              onEnded={visible?()=>{if(active.current===i)seek((i+1)*step)}:undefined}/>
          })}
          {failed||dragging!==null?<img src={'/line/step-'+shown+'.webp'} alt={title}/>:<button className="cover" aria-label={running?t('Pause animation','إيقاف مؤقت'):t('Play animation','تشغيل المحاكاة')} onClick={toggle}/>}
        </div>
        <div className="subtitle">
          <div className="frame-index" dir="ltr">{String(shown+1).padStart(2,'0')} <span>/ {stages.length}</span></div>
          <div key={shown} className="chapter">
            <h2>{title}</h2><p>{desc}</p>
            <div className="check"><b>{quality}</b><p>{check}</p></div>
          </div>
        </div>
      </div>
      <div className="transport" dir="ltr">
        <div className="markers">
          {stages.map(([label],i)=><button key={i} aria-label={label} title={label} aria-current={shown===i?'step':undefined}
            onClick={()=>seek(i*step)}><span style={{width:Math.max(0,Math.min(100,100*((dragging??position)/step-i)))+'%'}}/></button>)}
        </div>
        <div className="player-bar">
          <button disabled={index===0} aria-label={t('Previous step','الخطوة السابقة')} onClick={()=>seek((index-1)*step)}><SkipBack size={18}/></button>
          {!failed&&<button className="playbutton" aria-label={running?t('Pause','إيقاف مؤقت'):stopped?t('Replay','إعادة التشغيل'):t('Play','تشغيل')} onClick={toggle}>
            {running?<Pause size={17} fill="currentColor"/>:stopped?<RotateCcw size={19}/>:<Play size={17} fill="currentColor"/>}
          </button>}
          <button disabled={index===stages.length-1} aria-label={t('Next step','الخطوة التالية')} onClick={()=>seek((index+1)*step)}><SkipForward size={18}/></button>
          <span className="time">{stamp(dragging??position)} <i>/ {stamp(total)}</i></span>
          <input type="range" min="0" max={total} value={dragging??position} step=".1" aria-label={t('Playback position','موضع التشغيل')} aria-valuetext={title+' '+stamp(position)} onPointerDown={e=>{draggingRef.current=true;preview(position);e.currentTarget.setPointerCapture(e.pointerId)}}
            onChange={e=>draggingRef.current?preview(+e.target.value):seek(+e.target.value)}
            onPointerUp={commitDrag} onLostPointerCapture={commitDrag} onPointerCancel={commitDrag} onBlur={commitDrag}/>
          {!failed&&<button aria-label={t('Change playback speed','تغيير سرعة التشغيل')} title={t('Playback speed','سرعة العرض')} onClick={()=>setSpeed(speed===1?.5:speed===.5?1.5:1)}>{speed}×</button>}
          <button aria-label={expanded?t('Exit large view','تصغير'):t('Enlarge film','تكبير')} onClick={()=>expand(!expanded)}>{expanded?<Minimize size={18}/>:<Maximize size={18}/>}</button>
        </div>
      </div>
      {failed&&<p className="no-video">{t('Video unavailable. Select a stage to view its still image.','تعذّر تشغيل الفيديو. اختر مرحلة لعرض صورتها الثابتة.')}</p>}
    </div>
  </div>
}
