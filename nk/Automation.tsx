import React, {useState} from 'react'
import { Play, Plus, Minus } from 'lucide-react'
import {asset,type Translate} from './data'

export default function Automation({t,replay,showStorage=false}:{t:Translate,showStorage?:boolean,replay?:(name:string)=>void}){
 const points=[
  [t('Automated transfer','النقل الآلي'), t('Powered conveyors carry profiles between operations. The line supports long sections along their length, reducing repeated lifting and the risk of surface damage.', 'تنقل السيور الآلية المقاطع بين مراحل الإنتاج. وتدعم المقاطع الطويلة على امتدادها، فتقلّ الحاجة إلى رفعها مراراً ويقلّ احتمال تضرّر السطح.'),'quench'],
  [t('Basket loading','التحميل الآلي للسلال'), t('After cutting, a loading unit lifts a complete row at several points and lowers it into an aging basket without dragging one profile over another.', 'بعد القص ترفع وحدة التحميل صفاً كاملاً من عدة نقاط وتضعه في سلة التعتيق دون جرّ المقاطع فوق بعضها.'),'stacking'],
  [t('Layer stacking','التكديس الآلي'), t('The stacker places each layer on spacers. Consistent spacing limits contact between visible faces and lets hot air circulate during aging.', 'يضع جهاز التكديس كل طبقة على فواصل. ويقلل انتظام المسافات من تلامس الأسطح الظاهرة ويسمح بدوران الهواء الساخن أثناء التعتيق.'),'stacking'],
  [t('Packaging','التغليف الآلي'), t('Protected bundles travel through the strapping station. The line positions the bundle for each strap, limiting manual handling after final inspection.', 'تمر الحزم المحمية عبر محطة الربط، ويضبط الخط موضع الحزمة عند كل رباط لتقليل المناولة اليدوية بعد الفحص النهائي.'),'packaging'],
  [t('Storage & retrieval','التخزين والاسترجاع الآليان'), t('The storage system places finished bundles in assigned locations and retrieves them for dispatch. The bundle stays supported throughout each transfer.', 'يضع نظام التخزين الحزم الجاهزة في مواقع محددة ويسترجعها عند الشحن، مع إبقاء الحزمة مدعومة طوال عملية النقل.'),'storage']
 ]
 const [index,select]=useState(()=>showStorage?points.findIndex(p=>p[2]==='storage'):0)
 return <section className="automation" id="integrated-value-chain">
  <div className="wrap block auto-grid">
   <figure>
    <div className="photo"><img loading={showStorage?'eager':'lazy'} src={asset(replay?'warehouse-batches':'process-extrusion')}
      alt={replay?t('Stacker crane between separate batches of silver, bronze and white aluminum profiles','رافعة تكديس بين دفعات منفصلة من مقاطع الألومنيوم الفضية والبرونزية والبيضاء'):t('Extrusion press with an automatic billet feeder','مكبس بثق مزود بوحدة تغذية آلية للبليت')}/></div>
    <figcaption>{replay?t('Automated storage and retrieval of finished bundles','التخزين والاسترجاع الآلي لحزم المقاطع الجاهزة'):t('Automatic billet feeding at the press','التغذية الآلية للبليت عند المكبس')}</figcaption>
   </figure>
   <div><div className="eyebrow">{t('Automated handling','المناولة الآلية')}</div>
    <h2>{t('From press to warehouse','من المكبس إلى المستودع')}</h2>
    <p className="lead">{t('Automated transfer systems connect every stage of production. Fewer manual lifts help keep long profiles straight and finished surfaces free of marks.', 'تربط أنظمة النقل الآلي جميع مراحل الإنتاج. ويساعد الحدّ من الرفع اليدوي في الحفاظ على استقامة المقاطع الطويلة وحماية أسطحها من الخدوش.')}</p>
    <div className="methods">{points.map(([title,desc,name],i)=><div className="fold" key={name+i}>
      <button aria-expanded={i===index} onClick={()=>select(i===index?-1:i)}>{title}{i===index?<Minus size={18}/>:<Plus size={18}/>}</button>
      {index===i&&<div><p>{desc}</p>
        <a className="underlink" href={'#technology/'+name} onClick={event=>{
         if(replay&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey){event.preventDefault();replay(name)}
        }}><Play size={13}/>{t('Watch this step','شاهد هذه المرحلة')}</a>
      </div>}
    </div>)}</div>
   </div>
  </div>
 </section>
}
