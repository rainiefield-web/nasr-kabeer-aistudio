/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect, useLayoutEffect, Suspense, lazy } from 'react'
import { Globe2, X, Menu, Mail } from 'lucide-react'
import { type Language, type Page, type Shared, navigation, langText, industries } from './nk/data'
import { Wordmark, Footer } from './nk/Brand'
import { Home } from './nk/Home'

const Products = lazy(()=>import('./nk/Products'))
const Technology = lazy(()=>import('./nk/Technology'))
const Sustainability = lazy(()=>import('./nk/Sustainability'))
const News = lazy(()=>import('./nk/News'))
function current() {
  const [part, detail=''] = location.hash.slice(1).split('/')
  const page: Page = ['products','technology','sustainability','news'].includes(part) ? part as Page : 'home'
  return { page, part, detail }
}

export default function App() {
  const [route,setRoute] = useState(current)
  const [lang,changeLang]=useState<Language>(()=>{try{return localStorage.getItem('nk-lang')==='ar'?'ar':'en'}catch{return 'en'}})
  const family=industries.indexOf(industries.includes(route.detail)?route.detail:'architectural')
  const [menu,setMenu]=useState(false)
  const [scrolled,scrollHeader]=useState(false)
  const t=langText(lang)
  const rtl=lang==='ar'
  const {page,part,detail}=route
  useEffect(()=>{
    const navigate=()=>{
      const r=current()
      setRoute(old=>r.part==='contact'?{...old,part:'contact'}:r)
      setMenu(false)
    }
    const scroll=()=>scrollHeader(window.scrollY>30)
    const onKey=(e:KeyboardEvent)=>{ if(e.key==='Escape')setMenu(false) }
    window.addEventListener('hashchange',navigate)
    window.addEventListener('scroll',scroll,{passive:true})
    window.addEventListener('keydown',onKey)
    scroll()
    return ()=>{window.removeEventListener('hashchange',navigate);window.removeEventListener('scroll',scroll);window.removeEventListener('keydown',onKey)}
  },[])
  useLayoutEffect(()=>{
    if(part==='contact' || (page==='home' && ['about','expansion','integrated-value-chain'].includes(part))) {
      document.getElementById(part)?.scrollIntoView({block:'start'})
    } else { window.scrollTo({top:0,behavior:'instant'}) }
  },[route])
  useLayoutEffect(()=>{
    document.documentElement.dir=rtl?'rtl':'ltr'
    document.documentElement.lang=lang
    const title=navigation(t).find(n=>n[0]==='#'+page)?.[1] || t('Aluminum extrusions in Dammam','بثق الألومنيوم في الدمام')
    document.title=title+' | '+t('Nasr Kabeer Aluminum','النصر الكبير للألومنيوم')
    try{localStorage.setItem('nk-lang',lang)}catch{}
  },[lang,page])
  const props:Shared={t,lang,family}
  const loading=<div className="loading" role="status">{t('Loading…','جارٍ التحميل…')}</div>
  return <>
    <header className={'site-header '+(page==='home'?'on-home ':'')+(scrolled?'scrolled ':'')+(menu?'menu-open':'')}>
      <div className="wrap mast">
        <Wordmark/>
        <nav aria-label={t('Main menu','القائمة الرئيسية')} id="main-menu" onClick={e=>{
          const a=(e.target as Element).closest('a')
          if(!a)return
          setMenu(false)
          if(a.hash===location.hash && !['#about','#contact'].includes(a.hash))window.scrollTo({top:0})
        }}>
          {navigation(t).map(([link,item])=><a key={link} aria-current={link==='#'+part?'page':undefined} href={link}>{item}</a>)}
          <a className="mobile-contact" href="#contact">{t('Contact','تواصل معنا')}</a>
        </nav>
        <div className="tools">
          <button className="language" lang={rtl?'en':'ar'} onClick={()=>changeLang(rtl?'en':'ar')}><Globe2 size={17} strokeWidth={1.65}/>{rtl?'English':'العربية'}</button>
          <a className="button header-contact" href="#contact"><Mail size={16}/>{t('Contact','تواصل معنا')}</a>
          <button className="menu-toggle" aria-expanded={menu} aria-controls="main-menu" aria-label={t('Menu','القائمة')} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
        </div>
      </div>
    </header>
    {menu && <div className="menu-cover" onClick={()=>setMenu(false)}/>}
    <main id="home" className={page==='home'?'home':'inner'}>
      <Suspense fallback={loading}>
        {page==='home'? <Home {...props} focusProfiles={detail==='profiles'}/> :
          page==='products'? <Products key={family} {...props}/> :
          page==='technology'? <Technology key={detail} {...props} detail={detail}/> :
          page==='sustainability'? <Sustainability {...props} controls={detail==='controls'}/> : <News {...props}/>}
      </Suspense>
    </main>
    <Footer {...props} home={page==='home'}/>
  </>
}
