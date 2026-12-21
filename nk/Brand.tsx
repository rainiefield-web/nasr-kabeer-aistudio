import React from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { type Shared, navigation, park, contact, brochure } from './data'

const logo='/site-assets/nkaco-logo.png'

export function BrandMark(){
  return <span className="mark" dir="ltr">
    <img src={logo} width="1279" height="495" alt="ALX"/>
    <img src={logo} width="1279" height="495" alt="" aria-hidden="true"/>
  </span>
}

export function Wordmark(){
  return <a className="wordmark" href="#home" dir="ltr" aria-label="ALX · Nasr Kabeer Aluminum">
    <BrandMark/>
    <span className="company-name">NASR KABEER<span>ALUMINUM</span></span>
  </a>
}

export function Footer({t,home}:Shared & {home:boolean}){
  const links=navigation(t)
  return <footer className="footer" id="contact">
    <div className="wrap">
      <div className="directory">
        <div className="signature">
          {home?<h2>{t('Nasr Kabeer Aluminum Co., Ltd.','شركة النصر الكبير للألومنيوم المحدودة')}</h2>:<>
            <a href="#home" aria-label={t('Home','الرئيسية')}><img alt="ALX" src={logo} width="1279" height="495"/></a>
            <p>{t('Nasr Kabeer Aluminum Co., Ltd.','شركة النصر الكبير للألومنيوم المحدودة')}</p>
          </>}
          <a className="profile-link" href={brochure} target="_blank" rel="noreferrer">{t('Company profile','ملف الشركة')}<ArrowUpRight/></a>
        </div>
        <div className="mail-list">
          <h2>{t('Contact','تواصل معنا')}</h2>
          <a className="business-mail" href={'mailto:'+contact}><bdi dir="ltr">{contact}</bdi><ArrowUpRight/></a>
          <a href={'mailto:'+contact+'?subject='+encodeURIComponent(t('Supplier introduction','التعريف بمورّد'))}>{t('Supplier inquiries','استفسارات المورّدين')}</a>
          <a href={'mailto:'+contact+'?subject='+encodeURIComponent(t('Corporate inquiry','استفسار مؤسسي'))}>{t('Corporate inquiries','الاستفسارات المؤسسية')}</a>
        </div>
        <div className="visit">
          <h2>{t('Dammam, Saudi Arabia','الدمام، المملكة العربية السعودية')}</h2>
          <a href={park} target="_blank" rel="noreferrer">{t('Everwin Industrial Park','مجمع إيفروين الصناعي')}<ArrowUpRight/></a>
          <p>{t('Dammam Third Industrial City','المدينة الصناعية الثالثة بالدمام')}</p>
        </div>
        <div className="explore">
          <h2>{t('Explore','استكشف')}</h2>
          <nav aria-label={t('Footer','روابط الموقع')}>{links.map(([href,name])=><a key={href} href={href}>{name}</a>)}</nav>
        </div>
      </div>
      <div className="imprint">
        <div>
          <span>© {new Date().getFullYear()} {t('Nasr Kabeer Aluminum','النصر الكبير للألومنيوم')}</span>
          <span>{t('CR','السجل التجاري')} <bdi>2050202550</bdi></span>
          <span>{t('Unified no.','الرقم الموحد')} <bdi>7043052724</bdi></span>
        </div>
        <span className="visual-note">{t('Industrial scenes and simulations are illustrative.', 'المشاهد الصناعية والمحاكاة لأغراض توضيحية.')}</span>
        <button className="back-up" aria-label={t('Back to top','العودة إلى أعلى الصفحة')} onClick={()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}><ArrowUp size={16}/></button>
      </div>
    </div>
  </footer>
}
