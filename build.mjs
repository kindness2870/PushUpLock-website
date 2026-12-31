// Run from the repository root with Node 22. No network or packages required.
import {writeFileSync as write, mkdirSync, readFileSync, copyFileSync, readdirSync, rmSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import en from './content/en.mjs'
import es from './content/es.mjs'

const SITE_URL = 'https://pushuplock.com/'
const AUTHOR = 'David'
const address = new URL(process.argv[2] ?? SITE_URL)
if (address.protocol !== 'https:' || address.username || address.password || address.search || address.hash)
  throw Error('Supply the public HTTPS site URL including its project path.')
const productionURL = address.href.replace(/\/+$/,'')+'/'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const languages=[en,es]
const escapeHTML = str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const plain = str=>str.replace(/<[^>]+>|\*/g,'')
const store='https://apps.apple.com/us/app/pushuplock-push-up-blocker/id6753698904'
// Download buttons use App Store campaign links so App Analytics > Campaigns shows which page led to installs.
// Structured data and llms.txt keep the plain store link. Campaign names are limited to 30 characters.
const tracked=(l,key)=>`https://apps.apple.com/app/apple-store/id6753698904?pt=127954692&amp;ct=${(l.trackedPrefix+key.replaceAll('/','-')).slice(0,30)}&amp;mt=8`
const apple='<path fill="currentColor" stroke="none" d="M17.7 0c.15 1.4-.45 2.9-1.35 4.02-.98 1.19-2.52 2.1-4.05 1.95-.21-1.46.52-3.02 1.38-4.01C14.65.83 16.36.02 17.7 0ZM21.6 17.5c-.4 1.03-.6 1.52-1.14 2.45-1.1 1.65-2.25 3.94-4.13 3.97-1.6.04-2-1.06-4.21-1.05-2.2.02-2.67 1.07-4.26 1.06-1.82-.03-3.02-2.08-4.08-3.73C.72 15.53.4 9.86 3.78 7.57a5.8 5.8 0 0 1 5.59-.75c1.08.4 1.77.81 2.67.81.9 0 1.76-.48 3.03-.88a5.72 5.72 0 0 1 6.26 1.99c-3.69 2.17-3.52 6.77.27 8.76Z"/>'
const marks={
 apple,
 android:'<path stroke="none" fill="currentColor" fill-rule="evenodd" d="M0 18a12 12 0 0 1 24 0ZM5 13a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 0 0-2.4 0Zm11.6 0a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 0 0-2.4 0Z"/><path d="m4 3 3 5m13-5-3 5" stroke-width="1.35"/>',
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>', lock:'<path d="M6.5 11V8a5.5 5.5 0 1 1 11 0v3" stroke-width="3"/><rect x="3.5" y="10" width="17" height="12" rx="3" fill="currentColor" stroke="none"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',play:'<path d="M6 4v16l14-8Z" fill="currentColor"/>',
 count:'<path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3M2 12h20"/><path d="M8 16h8M10 8h4"/>',
 flame:'<path d="M12 22c5 0 8-3.5 8-8 0-6-5-10-9-12 .7 3 0 6-2 8L6 7C6 11 3 11 4 16c.6 3.5 4 6 8 6Z"/><path d="M12 22c-5-1-3-6 1-9 0 3 5 6-1 9Z"/>',
 game:'<path d="M8 5h8q4 0 5 5l1.5 6Q23 22 18 18l-2.5-2.5h-7L6 18q-5 4-4.5-2L3 10q1-5 5-5Zm-3 6h5M7.5 8.5v5M15 12h.1M18 9.5h.1"/>',
 shield:'<path d="m12 2 9 3v6q0 7-9 11-9-4-9-11V5Z"/><path d="m8 12 3 3 5-6"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8m-8 4h.1m4 0h.1m4 0h.1M8 15h.1M12 15h.1M16 15v3M8 18h.1m4 0h.1"/>',
 clock:'<circle cx="12" cy="14" r="8.5"/><path d="M10 2h4m-2 0v3m7 2 1.5-1.5M12 14l3-4"/>',
 menu:'<path d="M3 7h18M3 17h18"/>'
}
function icon(name){return `<svg class="ico ${name}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${marks[name]}</svg>`}
const apps = {
 instagram:'<defs><radialGradient id="insta" cx=".2" cy="1" r="1.15"><stop stop-color="#ffe17c"/><stop offset=".28" stop-color="#ff7121"/><stop offset=".54" stop-color="#fe155b"/><stop offset=".77" stop-color="#c609ae"/><stop offset="1" stop-color="#5844f8"/></radialGradient></defs><rect width="100" height="100" fill="url(#insta)"/><g stroke="white" stroke-width="6.5" fill="none"><rect x="17" y="17" width="66" height="66" rx="19"/><circle cx="50" cy="50" r="16"/></g><circle cx="70" cy="30" r="4.6" fill="white"/>',
 tiktok:'<path id="tt" d="M51 15h12q2 16 18 18v13q-10 0-18-6v23a22 22 0 1 1-26-22v13a9.5 9.5 0 1 0 14 9Z" fill="currentColor" color="#22f6ee" transform="translate(-2 -2)"/><use href="#tt" x="5" y="5" style="filter:none;fill:#ff1647"/><path d="M55 19h12q2 16 18 18v13q-10 0-18-6v23a22 22 0 1 1-26-22v13a9.5 9.5 0 1 0 14 9Z" fill="#ff1647"/><path d="M51 15h12q2 16 18 18v13q-10 0-18-6v23a22 22 0 1 1-26-22v13a9.5 9.5 0 1 0 14 9Z" fill="white"/>',
 youtube:'<rect width="100" height="100" fill="white"/><rect x="11" y="23" width="78" height="54" fill="#ff001b" rx="14"/><path d="M43 38v24l21-12Z" fill="white"/>',
 x:'<path fill="white" fill-rule="evenodd" d="M16 19h21l17 23 20-23h7L57 46l28 36H64L45 57 23 82h-7l26-30Zm10 5 41 53h8L34 24Z"/>'
}
const socials = Object.entries(apps).map(([name,d])=>`<div class="social ${name}"><svg viewBox="0 0 100 100">${d}</svg><span>${icon('lock')}</span></div>`).join('')
const star='<svg viewBox="0 0 24 24"><path fill="currentColor" d="m12 1 3.3 7.1 7.7 1-5.6 5.4 1.4 7.7-6.8-3.7-6.8 3.7 1.4-7.7L1 9.1l7.7-1Z"/></svg>'

// Guides and articles are Markdown files named <key>.<language>.md. See README.md for the format.
function readPages(folder) {
  return readdirSync('content/'+folder).filter(f=>/^[a-z0-9-]+\.(en|es)\.md$/.test(f)).sort().map(file=>{
    const [key,lang]=file.split('.')
    const text=readFileSync('content/'+folder+'/'+file,'utf8').replaceAll('\r','').replaceAll("'",'’')
    const split=text.indexOf('\n\n')
    const meta=Object.fromEntries(text.slice(0,split).split('\n').map(line=>{const i=line.indexOf(':');return [line.slice(0,i).trim(),line.slice(i+1).trim()]}))
    for (const name of ['slug','title','heading','summary','date']) if(!meta[name]) throw Error(file+' needs '+name)
    if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.slug)) throw Error('Check the slug in '+file)
    if(!/^\d{4}-\d\d-\d\d$/.test(meta.date)) throw Error('Check the date in '+file)
    return {...meta,key,lang,folder,body:text.slice(split+2).trim()}
  })
}
const order=['bootcamp-mode','morning-phone-lock','block-tiktok-until-you-exercise','pushscroll-alternative','push-up-arena-alternative','military-push-up-requirements','push-up-chart-by-age-men']
const guides=readPages('guides').sort((a,b)=>order.indexOf(a.key)-order.indexOf(b.key))
const posts=readPages('blog').sort((a,b)=>b.date.localeCompare(a.date))
// Every page, keyed the same in each language, so links and hreflang tags can find the matching page.
const routes={en:{},es:{}}
for (const l of languages) {
  const r=routes[l.lang]
  r.home=l.dir; r.tools=l.dir+l.toolsSlug; r.blog=l.dir+'blog/'
  for (const t of l.items) r[t[0]]=l.dir+t[1]+'/'
  for (const g of guides) if(g.lang===l.lang) r[g.key]=l.dir+g.slug+'/'
  for (const p of posts) if(p.lang===l.lang) r['blog/'+p.key]=l.dir+'blog/'+p.slug+'/'
  const paths=Object.values(r), names=Object.keys(r).map(key=>tracked(l,key))
  if(new Set(paths).size!==paths.length) throw Error('Two pages share a URL')
  if(new Set(names).size!==names.length) throw Error('Two pages share a campaign name')
}
const longDate=(l,date)=>new Date(date+'T12:00:00Z').toLocaleDateString(l.locale,{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})

// c is the page being drawn: {l: language copy, key, prefix: path back to the site root}
const href=(c,key)=>{
  const path=routes[c.l.lang][key]
  if(path===undefined) throw Error('No page called '+key+' in '+c.l.lang)
  return (c.prefix+path)||'./'
}
const inline=(c,text)=>escapeHTML(text)
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,label,to)=>`<a href="${to.startsWith('@')?href(c,to.slice(1)):to}">${label}</a>`)
  .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>')
function markdown(c,body) {
  return body.split(/\n{2,}/).map(block=>{
    const lines=block.split('\n')
    if(block.startsWith('### ')) return `<h3>${inline(c,block.slice(4))}</h3>`
    if(block.startsWith('## ')) return `<h2>${inline(c,block.slice(3))}</h2>`
    if(block==='{{download}}') return download(c)
    if(block==='{{trainers}}') return `<img class="trainers" src="${c.prefix}assets/${c.l.trainersImage}" alt="${c.l.ui.trainersAlt}" width="1400" height="735" loading="lazy">`
    const image=block.match(/^\{\{image ([a-z0-9_.-]+)\|(.+)\}\}$/i)
    if(image) return `<img class="shot" src="${c.prefix}assets/${image[1]}" alt="${escapeHTML(image[2])}" width="223" height="482" loading="lazy">`
    if(block.startsWith('{{')) throw Error('Unknown tag '+block)
    if(lines[0].startsWith('|')) {
      const [top,...rows]=lines.map(line=>line.split('|').slice(1,-1).map(cell=>inline(c,cell.trim())))
      if(rows.some(row=>row.length!==top.length)) throw Error('Uneven table in '+c.key)
      return `<div class="table${top.length>4?' wide':top.length===4?' four':''}${rows.every(row=>/^\d+$/.test(row.at(-1)))?' numbers':''}"><table><thead><tr>${top.map(t=>t?`<th scope="col">${t}</th>`:'<td></td>').join('')}</tr></thead><tbody>${rows.map(([first,...cells])=>`<tr><th scope="row">${first}</th>${cells.map((cell,i)=>`<td data-label="${top[i+1]}">${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    }
    if(lines.every(line=>line.startsWith('- '))) return `<ul>${lines.map(line=>`<li>${inline(c,line.slice(2))}</li>`).join('')}</ul>`
    if(lines.every(line=>/^\d+\. /.test(line))) return `<ol>${lines.map(line=>`<li>${inline(c,line.replace(/^\d+\. /,''))}</li>`).join('')}</ol>`
    return `<p>${inline(c,lines.join(' '))}</p>`
  }).join('\n')
}
// Questions under a page's FAQ heading also go into its structured data.
function questions(l,body) {
  const faq=body.split('## '+l.ui.faqHeading+'\n')[1]
  return !faq?[]:faq.split(/\n### /).slice(1).map(part=>{
    const [q,...a]=part.trim().split('\n\n')
    return [q.replace(/^### /,''),a.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replaceAll('*','')]
  })
}
const faqSchema=list=>({'@type':'FAQPage',mainEntity:list.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))})
const androidNote=l=>`<div class="android-info">${icon('android')}<span>${l.ui.android}<b>${l.ui.androidWhen}</b></span></div>`
// The QR code only shows on computers (see .qr in site.css).
const download=c=>`<div class="get"><div class="badges"><a class="store" href="${tracked(c.l,c.key)}" aria-label="${c.l.ui.storeLabel}">${icon('apple')}<span>${c.l.ui.storeSmall}<strong>App Store</strong></span></a>${androidNote(c.l)}</div><div class="qr"><img src="${c.prefix}assets/${c.l.qr}" alt="${c.l.ui.qrAlt}" width="112" height="112" loading="lazy"><p><b>${c.l.ui.qrTitle}</b>${c.l.ui.qrText}</p></div></div>`
const app=l=>({'@type':'MobileApplication',name:'PushUpLock',alternateName:'PushUpLock: Push Up Blocker',operatingSystem:'iOS 18 or later',applicationCategory:'HealthApplication',downloadUrl:store,sameAs:store,image:'assets/icon.png',inLanguage:['en','es'],offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},author:{'@type':'Organization',name:'PopChunk LLC'},featureList:l.featureList})
const card=(url,glyph,title,text)=>`<a class="tool-card" href="${url}">${icon(glyph)}<span><strong>${title}</strong>${text}</span>${icon('arrow')}</a>`
const toolGlyphs={'push-up-timer':'clock','push-up-tempo':'clock','emom-timer':'clock','workout-duration':'clock','running-pace':'clock','push-up-counter':'count','push-up-challenge':'flame'}
const toolCard=(c,t)=>card(href(c,t[0]),toolGlyphs[t[0]]||'calc',t[2],t[3])
const guideGlyphs={'bootcamp-mode':'game','morning-phone-lock':'clock','block-tiktok-until-you-exercise':'lock'}
const pageCard=(c,p)=>card(href(c,p.folder==='blog'?'blog/'+p.key:p.key),guideGlyphs[p.key]||(p.folder==='blog'?'flame':'shield'),escapeHTML(p.nav||p.title),escapeHTML(p.summary))
const inLanguage=(c,list)=>list.filter(p=>p.lang===c.l.lang)

function home(c) {
const {l}=c, h=l.home, a=c.prefix+'assets/'
return `
<section class="hero">
 <div class="wrap hero-grid">
  <div class="pitch">
   <a href="${tracked(l,c.key)}" class="rating"><span aria-hidden="true">${star.repeat(5)}</span><b>4.7</b><span>${h.ratings}</span></a>
   <h1><span class="sr">${h.h1}</span><img src="${a+l.headline}" alt="" width="700" height="355" fetchpriority="high"></h1>
   <p>${h.pitch}</p>
   ${download(c)}
  </div>
  <div class="stage">
   <div class="art">
    <div class="phone">
      <video muted playsinline loop preload="none" poster="${a+l.poster}" aria-label="${h.videoLabel}" src="${a+l.video}"></video>
    </div>
    <div aria-hidden="true">${socials}</div>
    <button class="playback" hidden aria-label="${l.ui.playPreview}">${icon("play")}${icon("pause")}</button>
   </div>
  </div>
 </div>
</section>
<div class="benefits">
 <ul class="wrap">${['count','flame','game','shield'].map((glyph,i)=>`<li>${icon(glyph)}${h.benefits[i]}</li>`).join('')}</ul>
</div>
<section class="wrap block" id="how-it-works">
 <h2>${h.howTitle}</h2>
 <div class="steps">${h.steps.map(([title,desc,alt],i)=>`<article><div><span class="step">0${i+1}</span><h3>${title}</h3><p>${desc}</p></div><img src="${a+l.stepImages[i]}" alt="${alt}" loading="lazy" width="223" height="482"></article>`).join('')}</div>
 <a class="more" href="${href(c,'bootcamp-mode')}">${h.bootcampLink} ${icon('arrow')}</a>
</section>
<section class="reviews block" id="reviews"><div class="wrap">
 <h2>${h.reviewsTitle}</h2>
 <p>${h.reviewsText}</p>
 <div class="review-grid">${l.reviews.map(([title,text,name])=>`<figure><span class="stars" role="img" aria-label="5/5">${star.repeat(5)}</span><blockquote><strong>${escapeHTML(title)}</strong><p>${escapeHTML(text)}</p></blockquote><figcaption>${escapeHTML(name)}</figcaption></figure>`).join('')}</div>
 <a class="more" href="${tracked(l,c.key)}">${h.reviewsLink} ${icon('arrow')}</a>
</div></section>
<section id="tools" class="tools block"><div class="wrap">
 <h2>${h.toolsTitle}</h2>
 <p>${h.toolsText}</p>
 <div class="tool-grid">${l.items.slice(0,4).map(t=>toolCard(c,t)).join('')}</div>
 <a class="more" href="${href(c,'tools')}">${h.toolsMore(l.items.length)} ${icon('arrow')}</a>
</div></section>
<section class="block wrap faq" id="faq">
 <h2>${l.lang==='en'?'FAQ':l.ui.faqHeading}</h2>
 <div>${l.qa.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}</div>
</section>
`
}
const library=c=>{const t=c.l.toolsPage;return `<section class="wrap block directory"><h1>${t.h1}</h1><p>${t.text}</p>${[[0,7],[7,9],[9,12],[12,13]].map(([i,j],n)=>`<h2>${t.groups[n]}</h2><div class="tool-grid">${c.l.items.slice(i,j).map(item=>toolCard(c,item)).join('')}</div>`).join('')}</section>`}
function field(str,i){
 const [name,val,min,max,step='1']=str.split('|')
 const select=min.includes(':')
 return `<label>${name}${select?`<select id="f${i}">${min.split(';').map(s=>s.split(':')).map(([v,label])=>`<option value="${v}" ${v===val?'selected':''}>${label}</option>`).join('')}</select>`:`<input id="f${i}" type="number" inputmode="${step==='1'?'numeric':'decimal'}" required min="${min}" max="${max}" step="${step}" value="${val}">`}</label>`
}
function tool(c,[key,,name,description,fields,action,q,a,next]){
const u=c.l.ui
return `<div class="wrap block tool-page">
 <a class="back" href="${href(c,'tools')}">${u.allTools}</a>
 <h1>${name}</h1><p>${description}</p>
 <section class="workbench" aria-label="${name}">
 <noscript>${u.noscript}</noscript>
 <form autocomplete="off" data-tool="${key}">
 <fieldset>${fields?fields.split(',').map(field).join(''):''}</fieldset>
 <p id="error" role="alert"></p>
 <div class="actions"><button class="btn" id="submit">${action}</button><button class="secondary" type="reset">${u.reset}</button></div>
 </form>
 <div id="result" aria-live="polite"></div>
 </section>
 <p class="privacy">${icon('shield')} ${u.local}</p>
 <article class="explain"><h2>${q}</h2><p>${a}</p></article>
 <h2>${u.next}</h2>${toolCard(c,c.l.items.find(x=>x[0]===next))}
</div>`
}
function reading(c,p){
 const u=c.l.ui
 const top=`${p.folder==='blog'?`<a class="back" href="${href(c,'blog')}">${u.back}</a>`:''}<h1>${inline(c,p.heading)}</h1>`
 const byline=p.hero?'':`<p class="byline">${u.by} <b>${AUTHOR}</b> · <time datetime="${p.date}">${longDate(c.l,p.date)}</time></p>`
 const picture=p.image?`<img class="shot" src="${c.prefix}assets/${p.image}" alt="${escapeHTML(p.alt)}" width="${p.hero?320:223}" height="${p.hero?648:482}">`:''
 const others=inLanguage(c,guides).filter(g=>g.key!==p.key).slice(0,p.folder==='blog'?2:3)
 const more=`<h2>${u.guides}</h2><div class="tool-grid">${others.map(g=>pageCard(c,g)).join('')}</div>`
 if(!p.image) return `<div class="wrap block tool-page reading"><article>${top}${byline}${markdown(c,p.body)}</article>${more}</div>`
 // The intro, up to the first section, sits beside the picture.
 const at=p.body.indexOf('\n\n## ')
 return `<div class="wrap block reading ${p.hero?'big':''}"><article><div class="beside"><div>${top}${byline}${markdown(c,p.body.slice(0,at))}</div>${picture}</div><div class="column">${markdown(c,p.body.slice(at+2))}</div></article><div class="column">${more}</div></div>`
}
function blog(c){
 const b=c.l.blogPage
 return `<section class="wrap block directory"><h1>${b.h1}</h1><p>${b.text}</p>
 <h2>${b.articles}</h2><div class="tool-grid">${inLanguage(c,posts).map(p=>pageCard(c,p)).join('')}</div>
 <h2>${b.guides}</h2><div class="tool-grid">${inLanguage(c,guides).map(g=>pageCard(c,g)).join('')}</div>
 <a class="more" href="${href(c,'tools')}">${b.more} ${icon('arrow')}</a></section>`
}
// Root HTML stays portable. Only docs/ has production URLs and the sitemap.
function render(base) {
write('.nojekyll','')
// kind: home, tools, tool, blog or article
function page(l,key,kind,{title,desc,draw,data={}}){
 const slug=routes[l.lang][key], url=base+slug
 if(slug) mkdirSync(slug,{recursive:true})
 const c={l,key,prefix:'../'.repeat(slug.split('/').length-1)}
 const {prefix}=c, u=l.ui, homeLink=href(c,'home')
 const content=draw(c)
 const brand=`<a href="${homeLink}" class="brand"><img src="${prefix}assets/icon.png" width="46" height="46" alt="">PushUpLock</a>`
 const person={'@type':'Person',name:AUTHOR}
 let schema
 if(kind==='home') schema={'@graph':[{...app(l),description:desc,...(base&&{url,image:base+'assets/icon.png'})},faqSchema(l.qa)]}
 else if(kind==='article') {
  const list=questions(l,data.body)
  const article={'@type':data.folder==='blog'?'BlogPosting':'Article',headline:plain(data.title),description:desc,inLanguage:l.lang,datePublished:data.date,dateModified:data.updated||data.date,author:person,publisher:{'@type':'Organization',name:'PopChunk LLC'},about:{'@type':'MobileApplication',name:'PushUpLock',operatingSystem:'iOS',applicationCategory:'HealthApplication',sameAs:store},...(base&&{url,mainEntityOfPage:url,image:base+'assets/'+(data.image||l.social)})}
  schema=list.length?{'@graph':[article,faqSchema(list)]}:article
 }
 else if(kind==='blog') schema={'@type':'Blog',name:plain(l.blogPage.h1),description:desc,inLanguage:l.lang,author:person,...(base&&{url})}
 else if(kind==='tool') schema={'@type':'WebApplication',name:data.name,operatingSystem:'Any',applicationCategory:'HealthApplication',offers:app(l).offers,description:desc,inLanguage:l.lang,...(base&&{url})}
 else schema={'@type':'CollectionPage',name:title,description:desc,inLanguage:l.lang,...(base&&{url}),mainEntity:{'@type':'ItemList',itemListElement:l.items.map((t,i)=>({'@type':'ListItem',position:i+1,name:t[2],url:base?base+routes[l.lang][t[0]]:href(c,t[0])}))}}
 title=escapeHTML(title)
 desc=escapeHTML(desc)
 const other=languages.find(x=>x!==l), otherPath=(prefix+routes[other.lang][key])||'./'
 write(slug+'index.html',`<!doctype html>
<html lang="${l.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#09090a">
<meta name="robots" content="index,follow,max-image-preview:large">
${base?`<link rel="canonical" href="${escapeHTML(url)}">
${languages.map(x=>`<link rel="alternate" hreflang="${x.lang}" href="${escapeHTML(base+routes[x.lang][key])}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${escapeHTML(base+routes.en[key])}">
<meta property="og:url" content="${escapeHTML(url)}">
<meta property="og:image" content="${escapeHTML(base)}assets/${l.social}">
<meta property="og:image:alt" content="${u.socialAlt}">
<meta name="twitter:card" content="summary_large_image">`:''}
<meta property="og:type" content="${kind==='article'?'article':'website'}">
<meta property="og:site_name" content="PushUpLock">
<meta property="og:locale" content="${l.lang==='es'?'es_LA':'en_US'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
${kind==='article'?`<meta name="author" content="${AUTHOR}">
`:''}<link rel="icon" href="${prefix}assets/icon.png">
<link rel="apple-touch-icon" href="${prefix}assets/icon.png">
<link rel="stylesheet" href="${prefix}assets/site.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...schema},null,2).replaceAll('<','\\u003c')}</script>
<script src="${prefix}assets/site.js" defer></script>${kind==='tool'?`<script src="${prefix}assets/tools.js" defer></script>`:''}
</head>
<body>
<a class="skip" href="#main">${u.skip}</a>
<header><div class="wrap bar">
 ${brand}
 <nav id="nav" aria-label="${u.mainNav}"><a href="${homeLink}#how-it-works">${u.how}</a><a href="${href(c,'bootcamp-mode')}">${u.bootcamp}</a><a href="${href(c,'tools')}">${u.tools}</a><a href="${href(c,'blog')}">${u.blog}</a><a href="${homeLink}#faq">${u.faq}</a><a class="lang" href="${otherPath}" lang="${other.lang}" hreflang="${other.lang}">${u.switchTo}</a></nav>
 <a class="btn top-cta" href="${tracked(l,key)}">${icon('apple')} ${u.downloadFree}</a>
 <button class="menu-toggle" aria-label="${u.menu}" aria-controls="nav" aria-expanded="false">${icon('menu')}</button>
</div></header>
<main id="main">${content}</main>
<section class="last block">
 <div class="wrap"><h2>${u.lastTitle}</h2><p>${u.lastText}</p>${download(c)}</div>
</section>
<footer><div class="wrap">${brand}
 <a href="${href(c,'tools')}">${u.tools}</a>
 <a href="${href(c,'blog')}">${u.blog}</a>
 <a href="https://shimmer-find-17d.notion.site/Privacy-Policy-2aae3b95d731804f9f9ac8c62f98d67a">${u.privacy}</a>
 <a href="https://shimmer-find-17d.notion.site/Terms-of-Service-2aae3b95d73180ffba17f4d2bb58a5c7">${u.terms}</a>
 <a href="mailto:popchunkapp@gmail.com">${u.support}</a>
 <a href="${otherPath}" lang="${other.lang}" hreflang="${other.lang}">${u.switchTo}</a><small>© 2026 PopChunk LLC</small>
 <div class="foot-guides">${inLanguage(c,guides).map(g=>`<a href="${href(c,g.key)}">${escapeHTML(g.nav)}</a>`).join('')}</div>
</div></footer>
</body></html>
`)
}

for (const l of languages) {
 page(l,'home','home',{title:l.home.title,desc:l.home.desc,draw:home})
 page(l,'tools','tools',{title:l.toolsPage.title,desc:l.toolsPage.desc,draw:library})
 for(const t of l.items) page(l,t[0],'tool',{title:l.toolTitle(t[2]),desc:t[3],draw:c=>tool(c,t),data:{name:t[2]}})
 for(const g of guides.filter(g=>g.lang===l.lang)) page(l,g.key,'article',{title:g.title,desc:g.summary,draw:c=>reading(c,g),data:g})
 for(const p of posts.filter(p=>p.lang===l.lang)) page(l,'blog/'+p.key,'article',{title:p.title+' | PushUpLock',desc:p.summary,draw:c=>reading(c,p),data:p})
 page(l,'blog','blog',{title:l.blogPage.title,desc:l.blogPage.desc,draw:blog})
}

write('robots.txt','User-agent: *\nAllow: /\n'+(base?'\nSitemap: '+base+'sitemap.xml\n':''))
if(base) write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
 languages.flatMap(l=>Object.values(routes[l.lang])).map(path=>'  <url><loc>'+escapeHTML(base+path)+'</loc></url>').join('\n')+'\n</urlset>\n')
const root=base||'./'
const list=(l,pages)=>pages.filter(p=>p.lang===l.lang).map(p=>`- [${p.nav||p.title}](${root+routes[l.lang][(p.folder==='blog'?'blog/':'')+p.key]}): ${p.summary}`).join('\n')
write('llms.txt',`# PushUpLock

> PushUpLock is an iPhone app by PopChunk LLC. It uses Apple Screen Time to block apps until a push-up goal is met. The iPhone camera counts repetitions on the device. One daily lock is free. Pro supports up to ten and includes Bootcamp Mode, a push-up rhythm game. Android is coming in Q1 2027.

## Product

- [How PushUpLock works](${root}#how-it-works)
- [FAQ](${root}#faq)
- [Download on the App Store](${store})

## Guides and comparisons

${list(en,guides)}

## Articles

${list(en,posts)}

## Free browser tools

[All tools](${root}tools/) run locally in the visitor's browser.

${en.items.map(t=>'- ['+t[2]+']('+root+routes.en[t[0]]+'): '+t[3]).join('\n')}

## Español

- [PushUpLock en español](${root}es/)
${list(es,guides)}
`)
}

render('')
rmSync('docs/assets',{recursive:true,force:true})
mkdirSync('docs/assets',{recursive:true})
for (const file of readdirSync('assets',{withFileTypes:true})) {
  if (file.isFile() && /^[a-z0-9_-]+\.(png|jpg|webp|svg|mp4|css|js)$/i.test(file.name))
    copyFileSync('assets/'+file.name,'docs/assets/'+file.name)
}
process.chdir('docs')
render(productionURL)
console.log('Built docs/ for '+productionURL)
