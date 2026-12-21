import React, {useEffect, useState} from 'react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { type Shared, asset } from './data'

export default function Sustainability({t,lang,controls}:Shared & {controls:boolean}){
  useEffect(()=>{
    if(controls)document.getElementById('controls')?.scrollIntoView({behavior:'instant'})
  },[controls])
  const [selected,select]=useState(0)
  const topics=[
    {
      title:t('Process water','مياه العمليات'),
      caption:t('Water recovery and reuse','استرداد المياه وإعادة استخدامها'),
      image:'water-recovery',
      alt:t('Water flowing over a stainless steel weir in a treatment tank','تدفّق المياه فوق حاجز من الفولاذ المقاوم للصدأ في حوض معالجة'),
      text:t('We collect and treat process water and recover usable treatment solutions. Returning them to the line reduces freshwater demand and keeps untreated liquids out of the environment.', 'نجمع المياه المستخدمة في التصنيع ونعالجها ونستعيد محاليل المعالجة الصالحة للاستخدام. وتحدّ إعادتها إلى الخط من استهلاك المياه العذبة وتمنع تصريف السوائل غير المعالجة إلى البيئة.'),
      detail:t('Our aim is a closed water circuit with no process wastewater discharge.', 'نهدف إلى تشغيل دورة مياه مغلقة دون تصريف لمياه العمليات الصناعية.')
    },
    {
      title:t('Fume and dust control','معالجة الأدخنة والغبار'),
      caption:t('Extraction and filtration','الشفط والترشيح'),
      image:'dust-collection',
      alt:t('An extraction duct connected to a dust collector','قناة شفط متصلة بوحدة تجميع الغبار'),
      text:t('We capture fumes and dust where they form. Extraction systems draw the air into treatment and filtration equipment, limiting the spread of particles around the plant.', 'نلتقط الأدخنة والغبار عند مصدرهما. وتسحب أنظمة الشفط الهواء إلى وحدات المعالجة والترشيح للحد من انتشار الجسيمات داخل المصنع وفي محيطه.'),
      detail:t('The same approach extends from the furnace to the finishing line, where excess powder is collected in the spray booth.', 'ويمتد هذا النهج من الأفران إلى خط التشطيب، حيث تُجمع بقايا مسحوق الطلاء داخل حجرة الرش.')
    },
    {
      title:t('Energy and carbon','الطاقة والانبعاثات الكربونية'),
      caption:t('Billet production','إنتاج البليت'),
      image:'process-casting',
      alt:t('Rows of aluminum billets in the casthouse','صفوف من أسطوانات الألومنيوم في المسبك'),
      text:t('Recycling aluminum takes less energy than producing primary metal. Using recovered aluminum helps us lower the carbon footprint of our profiles.', 'تتطلب إعادة تدوير الألومنيوم طاقة أقل من إنتاج المعدن الأولي. ويساعدنا استخدام الألومنيوم المستعاد على خفض البصمة الكربونية للمقاطع.'),
      detail:t('On the line, controlling heating and cooling helps prevent defects that would require another production run.', 'ويساعد ضبط التسخين والتبريد على خط الإنتاج في الحدّ من العيوب التي قد تستلزم إعادة التصنيع.')
    },
    {
      title:t('Circular economy','الاقتصاد الدائري'),
      caption:t('Architectural applications','الاستخدامات المعمارية'),
      image:'about-showcase-main-5',
      alt:t('Architectural framework beneath a glazed roof','هيكل معماري أسفل سقف زجاجي'),
      text:t('We keep production offcuts in the material cycle. Sorting aluminum by alloy allows us to recover the metal and return it to production.', 'نعيد الاستفادة من قصاصات الإنتاج ضمن دورة المواد. ويسمح فرز الألومنيوم بحسب السبيكة باستعادة المعدن وإعادته إلى التصنيع.'),
      detail:t('The same requirements for alloy composition, dimensions and finish apply to every profile.', 'تسري المتطلبات نفسها لتركيب السبيكة والأبعاد والتشطيب على كل مقطع.')
    }
  ]
  const active=topics[selected]
  const go=(delta:number)=>select(i=>(i+delta+topics.length)%topics.length)
  return <article className="environment">
    <section className="landscape">
      <img src="/site-assets/sustainability-forest.jpg" alt="" fetchPriority="high"/>
      <div className="wrap">
        <div className="eyebrow">{t('Sustainability','الاستدامة')}</div>
        <h1>{t('Cleaner production','إنتاج أنظف')}</h1>
        <p>{t('At our Dammam plant, environmental controls follow the aluminum from the furnace to the finishing line. We recover water, treat fumes and keep valuable metal in use.', 'في مصنعنا بالدمام، ترافق الضوابط البيئية الألومنيوم من أفران الصهر إلى خط التشطيب. نستعيد المياه ونعالج الأدخنة ونعيد استخدام المعدن.')}</p>
      </div>
    </section>
    <section id="controls" className="wrap practices block">
      <div className="practices-title">
        <h2>{t('Environmental controls','الضوابط البيئية')}</h2>
        <div className="turners">
          <button className="ring" onClick={()=>go(-1)} aria-label={t('Previous topic','الموضوع السابق')}>{lang==='ar'?<ChevronRight/>:<ChevronLeft/>}</button>
          <button className="ring" onClick={()=>go(1)} aria-label={t('Next topic','الموضوع التالي')}>{lang==='ar'?<ChevronLeft/>:<ChevronRight/>}</button>
        </div>
      </div>
      <div className="practice-layout">
        <figure key={active.image}>
          <div className="photo"><img src={asset(active.image)} alt={active.alt}/></div>
          <figcaption>{active.caption}</figcaption>
        </figure>
        <div className="topics">{topics.map(({title,text,detail},i)=>
          <div className="topic" key={i}>
            <h3><button aria-expanded={selected===i} onClick={()=>select(i)}>{title}<Plus size={18}/></button></h3>
            {selected===i&&<div className="practice-text"><p>{text}</p><p>{detail}</p></div>}
          </div>
        )}</div>
      </div>
    </section>
    <section className="cycle">
      <div className="wrap">
        <div className="cycle-image photo">
          <img loading="lazy" src={asset('about-showcase-main-4')} alt={t('Vertical aluminum fins shading a facade','شرائح تظليل رأسية على واجهة مبنى')}/>
        </div>
        <div className="cycle-copy">
          <div className="eyebrow">{t('Circular economy','الاقتصاد الدائري')}</div>
          <h2>{t('A lower-carbon way to build','بناء ببصمة كربونية أقل')}</h2>
          <p>{t('Aluminum in a window frame or facade can be recovered at the end of a building’s life. Remelting the metal conserves energy and reduces the need for newly produced aluminum.', 'يمكن استعادة الألومنيوم من إطارات النوافذ والواجهات عند انتهاء العمر التشغيلي للمبنى. وتوفّر إعادة صهر المعدن الطاقة وتحدّ من الحاجة إلى إنتاج ألومنيوم أولي جديد.')}</p>
          <details>
            <summary>{t('Our regional recycling projects','مشاريعنا الإقليمية لإعادة التدوير')}<Plus size={17}/></summary>
            <p><strong>{t('Dammam','الدمام')}</strong> · {t('The unit under construction at Everwin Industrial Park uses an enclosed, dry process to sort and prepare aluminum for remelting.', 'تعتمد الوحدة الجاري إنشاؤها في مجمع إيفروين الصناعي على عملية جافة ومغلقة لفرز الألومنيوم وتجهيزه لإعادة الصهر.')}</p>
            <p><strong>{t('Riyadh','الرياض')}</strong> · {t('The proposed collection hub would connect the central region to Dammam. Planning and permitting are in progress.', 'سيربط مركز التجميع المقترح المنطقة الوسطى بالدمام. ولا تزال إجراءات التخطيط والترخيص جارية.')}</p>
          </details>
        </div>
      </div>
    </section>
  </article>
}
