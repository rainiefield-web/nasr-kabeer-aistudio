type Article = {title:string,source:string,url:string,published:string}
type Price = {label:string,value:string,date:string,source:string,url:string}
const industry = /\b(alumin(?:i)?um|alumina|bauxite|smelter[s]?|extrusions?|billets?|LME|Ma[’']?aden|scandium|heat treatment|non[- ]ferrous|rolled metal|metals? prices?)\b/i
const excluded = /\b(aluminum[- ]free|aluminium[- ]free|kindle|iphone|deodorant|shopping|deals?|headphones?|laptop|cyber monday|earbuds?|black friday|fitbit|smartphone)\b/i
function urlOf(candidate:string){
  try {
    const value=new URL(candidate)
    return /^https?:$/.test(value.protocol) ? value.href : ''
  } catch{return ''}
}
export function readReport(md:string) {
  const prices:Price[]=[],articles:Article[]=[]
  const updated=md.match(/Last Updated \(UTC\):\s*\x60?([0-9 :-]+)/)?.[1]?.trim() ?? ''
  const seen=new Set<string>()
  for (const line of md.split(/\r?\n/)){
    const price=line.match(/^-\s+(.+?):\s*\x60([^\x60]+)\x60\s*\|\s*Symbol:.*?\|\s*Ref Date:\s*([^|]+)\|.*?\|\s*Source:\s*(.+?)\s+\[Link\]\((.+)\)\s*$/)
    if(price){
      const [,label,value,date,source,url]=price
      if(urlOf(url)&&/[\d]/.test(value))prices.push({label,value,date:date.trim(),source,url:urlOf(url)})
      continue
    }
    const story=line.match(/^-\s+(.+?)\s+\|\s*Source:\s*(.+?)\s+\|\s*Published:\s*(.+?)\s+\[Link\]\((.+)\)\s*$/)
    if(!story)continue
    const [,headline,source,published,link]=story
    const title=headline.replace(/\*\*/g,'').replaceAll('&amp;','&')
    const url=urlOf(link)
    if(!url||!industry.test(title)||excluded.test(title)||seen.has(title.toLowerCase())||seen.has(url))continue
    seen.add(title.toLowerCase());seen.add(url)
    articles.push({title,source,published,url})
  }
  articles.sort((a,b)=>Date.parse(b.published)-Date.parse(a.published))
  return {prices,articles,updated}
}
