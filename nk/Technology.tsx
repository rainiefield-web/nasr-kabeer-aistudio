import React, {useState,useEffect} from 'react'
import { Play, Plus } from 'lucide-react'
import { type Shared, asset } from './data'
import Automation from './Automation'
import {stageNames, sequence} from './line'
import Film, {type Cue} from './Film'

export default function Technology({t,detail}:Shared & {detail:string}){
  const stages=sequence(t)
  const warehouse=detail==='warehouse'
  useEffect(()=>{
    if(warehouse)document.getElementById('integrated-value-chain')?.scrollIntoView({behavior:'instant'})
  },[warehouse])
  const [open,unfold]=useState(0)
  const [cue,choose]=useState<Cue>(()=>({
    name:warehouse?'storage':detail,
    play:!warehouse&&(!!detail||!matchMedia('(prefers-reduced-motion:reduce)').matches)
  }))
  const watch=(name:string)=>choose({name,play:true})
  const groups=[
    [t('Casting & extrusion','الصب والبثق'),['casting','preheat','extrusion']],
    [t('Cooling, handling & aging','التبريد والمناولة والتعتيق'),['quench','stretch','saw','stacking','aging']],
    [t('Surface finishing','معالجة الأسطح'),['pretreatment','powder','cure']],
    [t('Inspection, packaging & storage','الفحص والتغليف والتخزين'),['inspection','packaging','storage']]
  ] as const
  const auxiliary=[
    [t('Die making','تصنيع القوالب'),t('In the toolroom, the profile drawing becomes a die design. CNC machining and electrical discharge machining form the openings in H13 steel. After hardening and polishing, a trial run shows where the metal flow needs adjustment.','يتحوّل رسم المقطع في ورشة القوالب إلى تصميم للقالب. وتُشكّل الفتحات في فولاذ H13 بالتشغيل الرقمي والتفريغ الكهربائي. وبعد التقسية والصقل، يبيّن البثق التجريبي مواضع ضبط تدفق المعدن.')],
    [t('Coating powder','مسحوق الطلاء'),t('Resin, pigments and additives are mixed, melted together and cooled into flakes. Grinding and sieving control particle size. A coated sample lets the customer check the color and gloss before production.','تُمزج الراتنجات والأصباغ والإضافات ثم تُصهر وتُبرد على شكل رقائق. ويضبط الطحن والغربلة حجم الحبيبات. وتتيح العينة المطلية للعميل معاينة اللون واللمعان قبل الإنتاج.')],
    [t('Thermal strips','شرائح العزل الحراري'),t('Glass-reinforced polyamide is extruded into strips, cooled and checked for fit. Rollers crimp the aluminum grooves around the strips to join the inner and outer sections of a frame.','يُبثق البولي أميد المقوى بالألياف الزجاجية على شكل شرائح ثم يُبرّد وتُفحص أبعاده. وتضغط البكرات مجاري الألومنيوم حول الشرائح لربط الجزء الداخلي بالجزء الخارجي من الإطار.')]
  ]
  return <article className="process-page">
    <Film cue={cue} t={t} stages={stages}/>
    <section className="wrap block manual">
      <div className="process-intro">
        <div className="eyebrow">{t('Technology','التقنية')}</div>
        <h2>{t('Inside the line','داخل خط الإنتاج')}</h2>
        <p>{t('Follow a powder-coated profile through production. Choose a process to see how it works and what we check.', 'تتبّع رحلة مقطع مطلي بالمسحوق عبر خط الإنتاج. اختر إحدى المراحل للتعرّف إلى طريقة العمل ونقاط ضبط الجودة.')}</p>
        <img loading="lazy" src={asset('process-finishing')} alt={t('Vertical powder coating line','خط طلاء رأسي بالمسحوق')}/>
        <small>{t('Equipment is illustrative. Process settings vary by alloy, temper and finish.', 'المعدات للتوضيح. تختلف إعدادات التشغيل بحسب السبيكة والحالة الحرارية والتشطيب.')}</small>
      </div>
      <div className="chapter-list">{groups.map(([title,items],i)=><div className="entry" key={i}>
        <button aria-expanded={open===i} onClick={()=>unfold(i===open?-1:i)}>{title}<Plus size={18}/></button>
        {open===i&&<div className="extra">
          {items.map(name=>{
            const [stage,,,text]=stages[stageNames.indexOf(name)]
            return <div className="stage-note" key={name}>
              <button onClick={()=>watch(name)} aria-label={t('Play ','شاهد مرحلة ')+stage}><Play size={12} fill="currentColor"/>{stage}</button>
              <p>{text}</p>
            </div>
          })}
        </div>}
      </div>)}</div>
    </section>
    <Automation t={t} replay={watch} showStorage={warehouse}/>
    <section className="wrap block component-notes">
      <h3>{t('Tooling and materials','القوالب ومواد التصنيع')}</h3>
      <div>{auxiliary.map(([title,text])=><details key={title} name="auxiliary">
        <summary>{title}<Plus size={20} aria-hidden="true"/></summary>
        <p>{text}</p></details>)}</div>
    </section>
  </article>
}
