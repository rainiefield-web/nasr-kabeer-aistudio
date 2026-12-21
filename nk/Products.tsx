import React, {useState} from 'react'
import { Calculator } from 'lucide-react'
import { applicationOrder, families, industries, type Shared, type Translate } from './data'
import { Section } from './Sketch'


const format=(value:number)=>value.toLocaleString('en-GB',{maximumFractionDigits:3})

function Estimate({t}:{t:Translate}) {
  const [length,L]=useState('6')
  const [weight,W]=useState('1.25')
  const [pieces,Q]=useState('100')
  const total=+length * +pieces * +weight
  const valid=Number.isSafeInteger(+pieces)&&+pieces>0&&+length>0&&+weight>0&&Number.isFinite(total)&&total>=.001
  return <section id="estimate" className="estimate">
    <div className="wrap block">
      <div>
        <div className="eyebrow">{t('Order planning','تخطيط الطلب')}</div>
        <h2>{t('Estimate order weight','تقدير وزن الطلب')}</h2>
        <p>{t('Use the weight per meter from your drawing. The starting values are an example. The estimate excludes packaging and cutting waste.', 'أدخل وزن المتر الطولي من الرسم. القيم الأولية للتوضيح، ولا يشمل التقدير التغليف أو فاقد القطع.')}</p>
      </div>
      <div>
        <div className="calc-fields">
          <label className="field">{t('Weight per meter','وزن المتر')}<span><input type="number" min="0.001" step="any" inputMode="decimal" value={weight} onChange={e=>W(e.target.value)}/><i>kg/m</i></span></label>
          <label className="field">{t('Cut length','طول القطعة')}<span><input type="number" min="0.001" step="any" inputMode="decimal" value={length} onChange={e=>L(e.target.value)}/><i>m</i></span></label>
          <label className="field">{t('Pieces','عدد القطع')}<span><input type="number" min="1" step="1" inputMode="numeric" value={pieces} onChange={e=>Q(e.target.value)}/></span></label>
        </div>
        <div className="calc-output" aria-live="polite">
          {valid ? <div><div className="meta">{t('Estimated net weight','الوزن الصافي التقريبي')}</div>
            <output dir="ltr">{format(total)} <small>kg</small></output>
            <div className="metres" dir="ltr">{format(+length*+pieces)} m × {format(+weight)} kg/m</div></div> :
            <p>{t('Enter positive numbers and a whole number of pieces. Minimum total weight is 0.001 kg.', 'أدخل قيماً موجبة وعدداً صحيحاً للقطع. أقل وزن إجمالي هو 0.001 كجم.')}</p>}
        </div>
      </div>
    </div>
  </section>
}

export default function Products({t,family}:Shared) {
  const list=families(t)
  const item=list[family]
  const [section,draw]=useState(false)
  const [calc,open]=useState(false)
  function calculator(){
    open(true)
    requestAnimationFrame(()=>document.getElementById('estimate')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))
  }
  return <article className="product-page">
    <div className="wrap page-start">
      <div className="title-line">
        <h1>{item.titleLong}</h1>
        <button onClick={calculator} className="underlink"><Calculator size={18}/>{t('Weight calculator','حاسبة الوزن')}</button>
      </div>
      <nav className="categories" aria-label={t('Applications','الاستخدامات')}>
        {applicationOrder.map(i=><a key={i} href={'#products/'+industries[i]} aria-current={family===i?'page':undefined}><Section id={i}/>{list[i].title}</a>)}
      </nav>
      <div className={'product-detail '+industries[family]} key={family}>
        <figure className="product-image">
          {section?<div className="technical-section"><Section id={family} solid/></div>:<img alt={item.caption} src={'/line/'+item.image+'.webp'}/>}
          <div className="drawing-tabs">
           <button aria-pressed={!section} onClick={()=>draw(false)}>{t('Application','الاستخدام')}</button>
           <button aria-pressed={section} onClick={()=>draw(true)}>{t('Cross-section','المقطع العرضي')}</button>
          </div>
        </figure>
        <section>
          <div className="eyebrow">{industries[family]==='architectural'?t('Windows, doors & facades','النوافذ والأبواب والواجهات'):t('Example section','مقطع توضيحي')}</div>
          <h2>{item.name}</h2>
          <p className="lead">{item.intro}</p>
          <div className="product-notes">
            <div><b>{t('Applications','الاستخدامات')}</b><p>{item.examples.join(t(', ','، '))}.</p></div>
            <div><b>{t('Drawing checklist','ما يلزم في الرسم')}</b><p>{item.question}</p></div>
          </div>
        </section>
      </div>
      <p className="sample-note">{t('Illustrative applications and sections. Production dimensions follow the approved drawing.', 'الأمثلة والمقاطع توضيحية. تُعتمد أبعاد الإنتاج حسب الرسم المعتمد.')}</p>
    </div>
    {calc&&<Estimate t={t}/>}
  </article>
}
