import React,{useState,useEffect} from 'react'
import { BookOpen, ExternalLink, Search } from 'lucide-react'
import { type Shared, asset } from './data'
import { readReport } from './report'

export default function News({t,lang}:Shared){
  const [report,set]=useState<ReturnType<typeof readReport>|null>(null)
  const [failed,fail]=useState(false)
  const [retry,again]=useState(0)
  const [query,filter]=useState('')
  useEffect(()=>{
    const ctrl=new AbortController()
    fail(false)
    fetch('/aluminum_industry_news.md',{cache:'no-cache',signal:ctrl.signal})
      .then(async res=>{if(!res.ok)throw Error();const data=readReport(await res.text());if(!data.prices.length&&!data.articles.length)throw Error();return data})
      .then(value=>{if(!ctrl.signal.aborted)set(value)})
      .catch(()=>{if(!ctrl.signal.aborted)fail(true)})
    return ()=>ctrl.abort()
  },[retry])
  const reports=(report?.articles||[]).filter(a=>(a.title+' '+a.source).toLowerCase().includes(query.trim().toLowerCase()))
  const date=(s:string,monthly=false)=>{
    const dt=new Date(monthly && /^[A-Za-z]+ [0-9]{4}$/.test(s) ? '1 '+s+' 00:00:00 UTC' : s)
    return Number.isNaN(+dt)?s:new Intl.DateTimeFormat(lang==='ar'?'ar-SA-u-ca-gregory':'en-GB',{day:monthly?undefined:'numeric',month:monthly?'long':'short',year:'numeric',timeZone:'UTC'}).format(dt)
  }
  return <article className="news">
    <div className="wrap page-start">
      <div className="eyebrow">{t('Industry news','أخبار القطاع')}</div>
      <div className="title-line"><h1>{t('Aluminum markets','أسواق الألومنيوم')}</h1>
        {report?.updated&&<span className="report-date">{t('Report updated','تحديث التقرير')} <bdi dir="ltr">{report.updated.slice(0,16)} UTC</bdi></span>}
      </div>
      {failed?<div className="load-error"><p>{t('The market report is unavailable.','تقرير السوق غير متاح حالياً.')}</p><button className="underlink" onClick={()=>again(retry+1)}>{t('Retry','إعادة المحاولة')}</button></div> :
      !report?<div role="status" className="loading">{t('Loading report…','تحميل التقرير…')}</div>:<>
        {!!report.prices.length&&<section className="prices">
          <img src={asset('process-logistics')} alt=""/>
          {report.prices.map(p=><a key={p.label} href={p.url} rel="noreferrer" target="_blank">
            <span>{/monthly/i.test(p.label)?t('Monthly cash average','متوسط التسوية النقدية الشهري'):t('LME cash settlement','سعر التسوية النقدية في بورصة لندن للمعادن')}</span>
            <strong dir="ltr">{p.value.replace('/t','')} <small>{t('per tonne','للطن')}</small></strong>
            <span className="source"><bdi>{date(p.date,/monthly/i.test(p.label))}</bdi><bdi>{p.source}</bdi> <ExternalLink size={15}/></span>
          </a>)}
        </section>}
        <p className="price-note">{t('Reference prices in USD for the dates shown. Extrusion, finishing and delivery costs are quoted separately.','الأسعار المرجعية بالدولار الأمريكي للتواريخ الموضحة. تكاليف البثق والتشطيب والتوصيل تحدد في عرض السعر.')}</p>
        <div className="title-line stories-title">
          <h2>{t('Industry headlines','عناوين الأخبار')}</h2>
          <label className="search"><Search size={19}/><input type="search" dir="auto" aria-label={t('Search headlines','بحث في العناوين')} placeholder={t('Search headlines or sources','ابحث بالعنوان أو المصدر')} value={query} onChange={e=>filter(e.target.value)}/></label>
        </div>
        {lang==='ar'&&<p className="price-note">العناوين بلغة النشر الأصلية.</p>}
        <div className="articles">
          {reports.map(article=><a key={article.url} href={article.url} rel="noreferrer" target="_blank">
            <div><time>{date(article.published)}</time><bdi>{article.source}</bdi></div><h3 dir="auto">{article.title}</h3>
            <BookOpen strokeWidth={1.5}/>
          </a>)}
          {!reports.length&&<div role="status" className="load-error"><p>{t('No matching industry headlines in this report.','لا توجد عناوين مطابقة في هذا التقرير.')}</p>
            {query&&<button className="underlink" onClick={()=>filter('')}>{t('Clear search','مسح البحث')}</button>}
          </div>}
        </div>
      </>}
    </div>
  </article>
}
