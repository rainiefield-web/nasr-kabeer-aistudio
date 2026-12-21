import React, {useEffect, useState, useRef} from 'react'
import { ArrowUpRight, MapPin, Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react'
import { asset, applicationOrder, experience, families, industries, park, type Translate, type Shared } from './data'
import Automation from './Automation'
import { BrandMark } from './Brand'
import { Section } from './Sketch'

function Hero({t,lang,focusProfiles}:Shared & {focusProfiles:boolean}){
  const [slide,show]=useState(focusProfiles?3:0)
  const [paused,pause]=useState(()=>focusProfiles||matchMedia('(prefers-reduced-motion:reduce)').matches)
  const [offscreen,hide]=useState(false)
  const hero=useRef<HTMLElement>(null)
  const swipe=useRef<number | null>(null)
  const images=[
    ['hero',t('Extrusion line','خط البثق')],
    ['cast',t('Molten aluminum','الألومنيوم المنصهر')],
    ['stack',t('Automatic stacking','التكديس الآلي')],
    ['finished',t('Finished profiles','المقاطع النهائية')]
  ]
  useEffect(()=>{
    const view=new IntersectionObserver(([e])=>hide(!e.isIntersecting))
    view.observe(hero.current!)
    return ()=>view.disconnect()
  },[])
  function advance(delta:number){show(i=>(i+delta+images.length)%images.length)}
  return <section ref={hero} className={'cinema'+(paused||offscreen?' stopped':'')}
    onTouchStart={e=>swipe.current=e.touches[0].clientX}
    onTouchEnd={e=>{
      const dx=(swipe.current??0)-e.changedTouches[0].clientX
      if(Math.abs(dx)>68)advance(Math.sign(dx)*(lang==='ar'?-1:1))
    }} aria-label={t('Aluminum extrusion in Dammam','بثق الألومنيوم في الدمام')}>
    <div className="reel-bg" aria-hidden="true">
      {images.map(([name],i)=><picture key={name} className={i===slide?'showing':''}>
        {name==='finished'?<img className="profile-study" fetchPriority={focusProfiles?'high':'low'} src="/line/finished-set.webp" width="1254" height="1254" alt=""/>:<>
          <source media="(max-width:620px)" srcSet={'/line/'+name+'-s.webp'}/>
          <img fetchPriority={i===0&&!focusProfiles?'high':'low'} src={'/line/'+name+'.webp'} alt=""/>
        </>}
      </picture>)}
    </div>
    <div className="wrap leadframe">
      <div className="place">{t('Dammam, Saudi Arabia','الدمام، المملكة العربية السعودية')}</div>
      <h1><span>{t('Shaping Excellence','نصوغ التميّز')}</span>{' '}<span>{t('in Every Profile','في كل مقطع')}<i>.</i></span></h1>
      <p>{t('Precision aluminum extrusions for architecture, industry and transportation.', 'مقاطع ألومنيوم دقيقة لقطاعات العمارة والصناعة والنقل.')}</p>
      <div className="hero-actions">
        <a className="watch" href="#technology/film"><span><Play size={17} fill="currentColor"/></span>{t('Watch the process','شاهد مراحل التصنيع')}<small dir="ltr">01:24</small></a>
        <a href="#products" className="browse">{t('Explore products','استكشف المنتجات')}</a>
      </div>
    </div>
    <div className="wrap control-strip">
      <div className="frame-count">
        <span className="shot-no" dir="ltr">0{slide+1} <i>/ 04</i></span>
        <div className="roll-tabs">{images.map(([key,label],i)=><button key={key} aria-label={label} aria-pressed={slide===i} onClick={()=>show(i)}>{i===slide&&<span onAnimationEnd={e=>{if(e.animationName==='elapsed'&&!paused&&!offscreen)advance(1)}}/>}</button>)}</div>
        <span key={slide} className="frame-title">{images[slide][1]}</span>
      </div>
      <div className="roll-control">
        <small>{slide===3?t('Profile samples','عيّنات المقاطع'):t('Process visualization','تصوّر توضيحي للإنتاج')}</small>
        <button aria-label={paused?t('Resume slides','متابعة العرض'):t('Pause slides','إيقاف العرض')} onClick={()=>pause(!paused)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>
        <button className="ring" aria-label={t('Previous image','الصورة السابقة')} onClick={()=>advance(-1)}><ChevronLeft/></button>
        <button className="ring" aria-label={t('Next image','الصورة التالية')} onClick={()=>advance(1)}><ChevronRight/></button>
      </div>
    </div>
  </section>
}

function Overview({t}: {t: Translate}) {
  const [phase,change]=useState(2)
  const phases = [
    ['50,000',t('Architectural profiles','المقاطع المعمارية')],
    ['100,000',t('Industrial profiles','المقاطع الصناعية')],
    ['200,000',t('Transportation profiles','مقاطع النقل')]
  ]
  return <section className="wrap block overview" id="about">
    <div className="about-copy">
      <div className="eyebrow">{t('About NKACO','عن الشركة')}</div>
      <h2>{t('Our plant in Dammam','مصنعنا في الدمام')}</h2>
      <p className="lead">{t('Nasr Kabeer Aluminum manufactures aluminum profiles at Everwin Industrial Park in Dammam Third Industrial City. Our expansion brings die making, extrusion, CNC machining and finishing together in Dammam.', 'تصنّع شركة النصر الكبير للألومنيوم مقاطع الألومنيوم في مجمع إيفروين بالمدينة الصناعية الثالثة بالدمام. وتجمع توسعة المصنع في الدمام بين صناعة القوالب والبثق والتشغيل بالتحكم الرقمي والتشطيب.')}</p>
      <a href={park} className="underlink" rel="noreferrer" target="_blank"><MapPin size={17}/>{t('Everwin Industrial Park','مجمع إيفروين الصناعي')}</a>
      <div className="capacity" id="expansion">
        <div className="meta">{t('Planned annual capacity','الطاقة السنوية المخطط لها')}</div>
        <div className="big-number" aria-live="polite"><b key={phase} dir="ltr">{phases[phase][0]}</b> <small>{t('tonnes','طن')}</small></div>
        <div className="phase-buttons">
          {phases.map((item,i)=><button key={i} aria-pressed={phase===i} onClick={()=>change(i)}>
            <span>{t('Phase','المرحلة')} {i+1}</span>
            <span>{item[1]}</span>
          </button>)}
        </div>
      </div>
    </div>
    <div className="about-media photo"><img loading="lazy" src={asset('about-showcase-main-2')} alt={t('Aluminum louvers at the corner of a building','تفاصيل ركن واجهة بشرائح تظليل من الألومنيوم')}/></div>
  </section>
}


function Industries({t}:{t:Translate}){
 const data=families(t)
 return <section className="applications block">
  <div className="wrap">
   <div className="eyebrow">{t('Applications','الاستخدامات')}</div>
   <h2>{t('Aluminum profiles','مقاطع الألومنيوم')}</h2>
   <div className="application-list">
    {applicationOrder.map(i=>{
      const item=data[i]
      return <a className="application photo" href={'#products/'+industries[i]} key={i}>
        <img src={asset(['category-industrial','about-showcase-main-3','category-transportation'][i])} alt="" loading="lazy"/>
        <div><Section id={i}/><h3>{item.title}</h3><span>{[t('Solar mounting rails','قضبان تثبيت الألواح الشمسية'), item.caption, t('Vehicle structures','هياكل المركبات')][i]}</span></div>
      </a>
    })}
   </div>
  </div>
 </section>
}

export function Home(props:Shared & {focusProfiles:boolean}){
 const {t}=props
 return <>
  <Hero key={String(props.focusProfiles)} {...props}/>
  <Overview t={t}/>
  <Automation t={t}/>
  <Industries t={t}/>
  <a className="closing" href={experience}>
   <img className="fin-wall" src={asset('about-showcase-main-6')} loading="lazy" alt=""/>
   <div className="wrap">
    <h2><span>{t('Experience','تجربة')}</span> <BrandMark/></h2>
    <span className="experience-link">{t('Enter','دخول')} <ArrowUpRight size={18}/></span>
   </div>
  </a>
 </>
}
