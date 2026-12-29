// Run from the repository root with Node 22. No network or packages required.
import {writeFileSync as write, mkdirSync, readFileSync, copyFileSync, readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const SITE_URL = 'https://pushuplock.com/'
const address = new URL(process.argv[2] ?? SITE_URL)
if (address.protocol !== 'https:' || address.username || address.password || address.search || address.hash)
  throw Error('Supply the public HTTPS site URL including its project path.')
const productionURL = address.href.replace(/\/+$/,'')+'/'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const posts=JSON.parse(readFileSync('articles.json','utf8'))
if (!Array.isArray(posts)) throw Error('articles.json must be an array.')
const escapeHTML = str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const store='https://apps.apple.com/us/app/pushuplock-push-up-blocker/id6753698904'
// Download buttons use App Store campaign links so App Analytics > Campaigns shows which page led to installs.
// Structured data and llms.txt keep the plain store link. Campaign names are limited to 30 characters.
const tracked=slug=>`https://apps.apple.com/app/apple-store/id6753698904?pt=127954692&amp;ct=${('website-'+(slug.replace(/\/$/,'').replaceAll('/','-')||'home')).slice(0,30)}&amp;mt=8`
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
const download=slug=>`<div class="badges"><a class="store" href="${tracked(slug)}" aria-label="Download PushUpLock on the App Store">${icon("apple")}<span>Download on the<strong>App Store</strong></span></a><div class="android-info">${icon('android')}<span>Android<b>Coming Q1 2027</b></span></div></div>`
const qa=[
 ['How does PushUpLock block apps on iPhone?', 'Give PushUpLock Screen Time permission and set a lock time. PushUpLock blocks apps across categories until you finish your set. To keep essential apps available, add them to Always Allowed in your iPhone’s Screen Time settings. Some apps, including Safari, aren’t covered.'],
 ['How many push-ups do I need to do?', 'You set your own goal. For example, pick 10 push-ups and a 7 AM lock. Once you finish those 10 reps, your apps stay open until the next scheduled lock. You can even finish your first set before the lock starts.'],
 ['Is PushUpLock free?', 'Yes. The free iPhone app includes automatic rep counting and one daily lock time. PushUpLock Pro gives you up to 10 lock times per day plus Bootcamp Mode. Each scheduled lock calls for a new set.'],
 ['What happens to the camera feed?', 'PushUpLock counts reps by analyzing live camera frames on your iPhone. The rep counter doesn’t save or upload a workout video. Your workout history includes rep counts. You can separately choose to take and save a progress photo.'],
 ['What is Bootcamp Mode?', 'Bootcamp Mode is part of PushUpLock Pro. It turns push-ups into a rhythm game. A trainer calls out down, up and hold. Follow the cues to keep your health and finish the set. If you run out of health before reaching your goal, your apps stay locked.'],
 ['Can I skip a day?', 'Yes. Choose Skip Today and follow the prompt to unlock your apps for the rest of the day. You can also turn off blocking in settings.'],
 ['Which phones support PushUpLock?', 'PushUpLock is available for iPhone with iOS 18 or later, in English and Spanish. Android is coming in Q1 2027.']
]
const app={ '@type':'MobileApplication',name:'PushUpLock',alternateName:'PushUpLock: Push Up Blocker',operatingSystem:'iOS 18 or later',applicationCategory:'HealthApplication',downloadUrl:store,sameAs:store,image:'assets/icon.png',inLanguage:['en','es'],offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},author:{'@type':'Organization',name:'PopChunk LLC'},featureList:['Screen Time app blocking','Automatic push-up counting','Streak and level tracking','Bootcamp Mode (Pro)']}
const star='<svg viewBox="0 0 24 24"><path fill="currentColor" d="m12 1 3.3 7.1 7.7 1-5.6 5.4 1.4 7.7-6.8-3.7-6.8 3.7 1.4-7.7L1 9.1l7.7-1Z"/></svg>'
const toolLink=([path,glyph,title,text],prefix='')=>`<a class="tool-card" href="${prefix+path}">${icon(glyph)}<span><strong>${title}</strong>${text}</span>${icon("arrow")}</a>`
// Tool definitions: slug, title, summary, fields, submit label, question, explanation, related slug.
// Fields: label|default|min|max|step, or label|default|value:label;value:label.
const items=[
 ['push-up-calculator','Push-up set calculator','Split a push-up goal across sets, check off your reps and take the plan into the timer.','Total push-ups|50|1|5000,Number of sets|5|1|50','Build my sets','How do I split my push-ups into sets?','Divide your target by the number of sets. Put one extra rep in each of the first few sets until the remainder is gone. For 32 push-ups in three sets, that gives you 11, 11 and 10. Choose at least one rep per set.','push-up-timer'],
 ['push-up-timer','Push-up interval timer','Time your sets and rest breaks. Set the number of rounds, then start a hands-free countdown.','Rounds|5|1|50,Work (seconds)|30|1|600,Rest (seconds)|45|0|600','Start timer','How long is an interval workout?','Each round includes one work period. Only the gaps between rounds include rest. Five rounds of 30 seconds with 45 seconds between rounds take 5 minutes and 30 seconds. Keep the timer visible while you train.','push-up-calculator'],
 ['push-up-calories','Push-up calories burned calculator','Estimate calories burned doing push-ups or other bodyweight exercises. For adults aged 19–59.','Body weight|70|25|350|0.1,Weight unit|kg|kg:Kilograms (kg);lb:Pounds (lb),Active minutes|5|0.1|180|0.1,Activity and effort|3.8|3.8:Push-ups · moderate;7.5:Push-ups · vigorous;3:Bodyweight exercises · general;6:Bodyweight circuit;2.8:Light core work · plank','Estimate calories','How many calories do push-ups burn?',`For a rough estimate of total energy used during exercise, multiply the effort in METs by body weight in kilograms and active time in hours. A MET is a unit of energy use relative to rest. Five active minutes of moderate push-ups at 70 kg is about 22 kcal (3.8 × 70 × 5 ÷ 60). This includes the energy you would use at rest.</p><p>Exclude breaks. Rep count alone doesn’t tell you how long you worked. Pace, technique and individual differences affect the result. This estimate uses adult averages and isn’t designed for teens or for setting food targets.</p><p>Source — <a href="https://pacompendium.com/conditioning-exercise/">2024 Adult Compendium of Physical Activities</a>. Calisthenics at moderate and vigorous effort use 3.8 and 7.5 METs. General bodyweight exercise uses 3, a bodyweight circuit 6 and light core work 2.8. See the <a href="https://pacompendium.com/adult-compendium/">age range</a> and <a href="https://pacompendium.com/">MET definition</a>.`,'workout-duration'],
 ['push-up-counter','Push-up rep counter','Tap to count reps, log completed sets and track your running total without turning on a camera.','','Add rep','How do I count without losing my place?','Tap once for each rep or ask a partner to tap. Select Finish set before your next round. Undo removes your last action, including a set saved too early. The count clears when you reload the page. For hands-free counting, try PushUpLock on iPhone.','push-up-timer'],
 ['push-up-tempo','Push-up tempo trainer','Follow a visual pace for each push-up. Choose how long to lower, hold and press back up.','Reps|8|1|100,Lower (seconds)|2|1|30,Hold (seconds)|1|0|30,Press (seconds)|1|1|30','Start tempo','What does a 2–1–1 tempo mean?','Each rep has a two-second descent, a one-second pause and a one-second press. That’s four seconds per rep, or 32 seconds for eight. A zero-second hold skips the pause. A three-second lead-in gives you time to get in position.','workout-duration'],
 ['push-up-pyramid','Push-up pyramid calculator','Build a ladder of push-up sets, climb to your peak and work back down. Tick off each set as you finish.','First set (reps)|2|1|100,Increase per set|2|1|50,Steps up (including peak)|5|2|20','Build pyramid','How many reps are in a push-up pyramid?','Start at your first set and add the same increment until the top. Reverse the sequence without repeating the peak. A 2, 4, 6, 4, 2 pyramid totals 18 reps across five sets. Adjust the steps to fit your own pace.','push-up-calculator'],
 ['push-up-challenge','Push-up challenge planner','Turn a challenge goal into a list of remaining workouts. Factor in the push-ups you’ve already done.','Goal (reps)|300|1|100000,Reps completed|72|0|100000,Workouts left|12|1|90','Plan remaining reps','How do I plan a monthly push-up challenge?','Count the sessions you actually want to train, leaving out days off. Subtract completed reps from your target and distribute the rest evenly, with spare reps going to the earlier sessions. For example, 300 minus 72 leaves 228, or 19 per workout over 12 sessions.','push-up-calculator'],
 ['emom-timer','EMOM workout timer','Start a new set every minute. Choose a rep target and see how many reps your full session adds up to.','Minutes|10|1|60,Reps per minute|5|1|100','Start EMOM','What does EMOM mean?','Every minute on the minute, start a set. Use any time left in that minute to rest. At five reps a minute for 10 minutes, the planned total is 50. The clock keeps moving independently of your reps. Pause when you need more time.','push-up-timer'],
 ['workout-duration','Workout duration calculator','Estimate how long your sets will take, including rep speed and rest periods.','Sets|4|1|100,Reps per set|12|1|500,Seconds per rep|3|0.5|60|0.5,Rest between sets (seconds)|60|0|900','Calculate time','How much time should I allow for a workout?','Multiply sets by reps and seconds per rep. Add one rest period between consecutive sets. Four sets of 12 at three seconds per rep with three one-minute rests take 5 minutes 24 seconds. Add any warm-up or setup time separately.','push-up-tempo'],
 ['workout-volume','Workout volume calculator','Compare two lifting sessions by total reps and weight moved. Use the same lift and weight unit for both.','First workout · sets|3|1|100,Reps per set|10|1|500,Weight per rep|40|0.1|1000|0.1,Second workout · sets|4|1|100,Reps per set|8|1|500,Weight per rep|40|0.1|1000|0.1,Unit|kg|kg:Kilograms;lb:Pounds','Compare workouts','How is lifting volume calculated?','For straight sets, multiply sets by reps and weight per rep. Three sets of 10 with 40 kg move 1,200 kg. Compare that with 1,280 kg for four sets of eight at 40 kg. Volume describes workload, so differences in technique and difficulty still matter.','lifting-percentages'],
 ['lifting-percentages','Lifting percentage calculator','Turn a known one-rep max into a training weight chart with loads rounded to your available increments.','Known max|100|1|1500|0.1,Unit|kg|kg:Kilograms;lb:Pounds,Smallest total increase|2.5|0.1|50|0.1,Target percentage|75|1|100|0.5','Calculate weights','How do I calculate a percentage of my max?','Multiply your known maximum by the percentage divided by 100. For 75% of 90 kg, the result is 67.5 kg. Round to the nearest load increment, counting both sides of your bar. These numbers describe percentages only. Choose loads you can control.','barbell-plates'],
 ['barbell-plates','Barbell plate calculator','Find the matching plates to put on each side of your bar for a target weight in pounds or kilograms.','Weight system|kg|kg:Kilograms;lb:Pounds,Total target|100|1|1500|0.25,Empty bar weight|20|1|150|0.25','Find my plates','Which plates do I need on each side?','Subtract the bar weight from your target, then divide by two. For 100 kg on a 20 kg bar, each side needs 40 kg. The calculator takes the largest fitting plates first, assumes matching pairs are available and leaves out collars. Metric plates are 25, 20, 15, 10, 5, 2.5 and 1.25 kg. Pound plates are 45, 35, 25, 10, 5 and 2.5 lb.','lifting-percentages'],
 ['running-pace','Running pace and splits calculator','Calculate pace per kilometer and mile, speed and cumulative splits from a run distance and finish time.','Distance|5|0.1|100|0.01,Distance unit|km|km:Kilometers;mi:Miles,Minutes|25|0|1440,Seconds|0|0|59','Calculate pace','How do I calculate running pace?','Divide total time by distance. A 25-minute 5K averages five minutes per kilometer, or about 8 minutes 3 seconds per mile. The split table assumes even pacing and includes any partial last segment. One mile is 1.609344 kilometers.','workout-duration']
]
const link=(t,prefix='')=>toolLink([t[0]+'/',({1:'clock',4:'clock',7:'clock',8:'clock',3:'count',6:'flame',12:'clock'})[items.indexOf(t)]||'calc',t[1],t[2]],prefix)
const home=`
<section class="hero">
 <div class="wrap hero-grid">
  <div class="pitch">
   <a href="${tracked('')}" class="rating"><span aria-hidden="true">${star.repeat(5)}</span><b>4.7</b><span>1.5K App Store ratings</span></a>
   <h1><span class="sr">Lock your apps until you do push-ups.</span><img src="assets/headline.svg" alt="" width="700" height="355" fetchpriority="high"></h1>
   <p>Turn screen time into strength. Set a daily goal and let PushUpLock count your reps before you scroll.</p>
   ${download('')}
  </div>
  <div class="stage">
   <div class="art">
    <div class="phone">
      <video muted playsinline loop preload="none" poster="assets/poster.jpg" aria-label="The app lock screen prompts you to do push-ups. PushUpLock counts reps in a standard workout, shows the lock screen again, then tracks a Bootcamp set." src="assets/pushuplock.mp4"></video>
    </div>
    <div aria-hidden="true">${socials}</div>
    <button class="playback" hidden aria-label="Play app preview">${icon("play")}${icon("pause")}</button>
   </div>
  </div>
 </div>
</section>
<div class="benefits">
 <ul class="wrap">${[['count','Auto rep counting'],['flame','Daily streaks'],['game','Bootcamp Mode'],['shield','On-device tracking']].map(([glyph,label])=>`<li>${icon(glyph)}${label}</li>`).join('')}</ul>
</div>
<section class="wrap block" id="how-it-works">
 <h2>How it <em>works</em></h2>
 <div class="steps">${[
 ['Set your lock','Pick your lock time and rep goal. Keep essentials available with Always Allowed in Screen Time.','locked','A blocked app showing the PushUpLock reminder to do push-ups'],
 ['Get your reps in','Prop up your iPhone and the camera counts your push-ups. Want a challenge? Try Bootcamp Mode with Pro.','reps','PushUpLock counting push-ups with the iPhone camera during a workout'],
 ['Unlock your apps','Hit your goal and your apps open up until the next scheduled lock. Watch your streak grow and climb the ranks.','unlocked','PushUpLock showing 10 out of 10 push-ups and apps unlocked']
 ].map(([title,desc,img,alt],i)=>`<article><div><span class="step">0${i+1}</span><h3>${title}</h3><p>${desc}</p></div><img src="assets/${img}.jpg" alt="${alt}" loading="lazy" width="223" height="482"></article>`).join('')}</div>
</section>
<section id="tools" class="tools block"><div class="wrap">
 <h2>Free push-up <em>tools</em></h2>
 <p>Plan a set or run a workout right here. No account or download needed.</p>
 <div class="tool-grid">${items.slice(0,4).map(t=>link(t)).join('')}</div>
 <a class="more" href="tools/">Explore all ${items.length} free workout tools ${icon('arrow')}</a>
</div></section>
<section class="block wrap faq" id="faq">
 <h2>FAQ</h2>
 <div>${qa.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}</div>
</section>
`
const library=`<section class="wrap block directory"><h1>Free workout <em>tools</em></h1><p>Plan your reps, time a session or check your numbers. Everything runs in your browser.</p>${[['Push-ups',0,7],['Workout timing',7,9],['Strength training',9,12],['Running',12,13]].map(([name,i,j])=>`<h2>${name}</h2><div class="tool-grid">${items.slice(i,j).map(t=>link(t,'../')).join('')}</div>`).join('')}</section>`
function field(str,i){
 const [name,val,min,max,step='1']=str.split('|')
 const select=min.includes(':')
 return `<label>${name}${select?`<select id="f${i}">${min.split(';').map(s=>s.split(':')).map(([v,label])=>`<option value="${v}" ${v===val?'selected':''}>${label}</option>`).join('')}</select>`:`<input id="f${i}" type="number" inputmode="${step==='1'?'numeric':'decimal'}" required min="${min}" max="${max}" step="${step}" value="${val}">`}</label>`
}
function tool([slug,name,description,fields,action,q,a,next]){
return `<div class="wrap block tool-page">
 <a class="back" href="../tools/">← All workout tools</a>
 <h1>${name}</h1><p>${description}</p>
 <section class="workbench" aria-label="${name}">
 <noscript>Enable JavaScript to use this tool. The method and example are below.</noscript>
 <form autocomplete="off" data-tool="${slug}">
 <fieldset>${fields?fields.split(',').map(field).join(''):''}</fieldset>
 <p id="error" role="alert"></p>
 <div class="actions"><button class="btn" id="submit">${action}</button><button class="secondary" type="reset">Reset</button></div>
 </form>
 <div id="result" aria-live="polite"></div>
 </section>
 <p class="privacy">${icon('shield')} Your entries stay in this tab. These tools don’t send or store your inputs.</p>
 <article class="explain"><h2>${q}</h2><p>${a}</p></article>
 <h2>Try next</h2>${link(items.find(x=>x[0]===next),'../')}
</div>`
}
// Root HTML stays portable. Only docs/ has production URLs and the sitemap.
function render(base) {
const urls=[]
write('.nojekyll','')
function page(slug,title,desc,content,name){
 if(slug) mkdirSync(slug,{recursive:true})
 const isBlog=slug==='blog/'
 const article=slug.startsWith('blog/')&&!isBlog
 const isEmpty=isBlog&&!posts.length
 if(!isEmpty) urls.push(base+slug)
 const prefix='../'.repeat(slug.split('/').length-1), url=base+slug, index=prefix||'./'
 const brand=`<a href="${index}" class="brand"><img src="${prefix}assets/icon.png" width="46" height="46" alt="">PushUpLock</a>`
 const schema=article ? {'@type':'BlogPosting',headline:title,description:desc}
  : isBlog ? {'@type':'Blog',name:'PushUpLock Blog',description:desc}
  : name ? {'@type':'WebApplication',name,operatingSystem:'Any',applicationCategory:'HealthApplication',offers:app.offers,description:desc}
  : slug ? {'@type':'CollectionPage',name:title,description:desc,mainEntity:{'@type':'ItemList',
     itemListElement:items.map(([s,n],i)=>({'@type':'ListItem',position:i+1,name:n,url:(base||'../')+s+'/'}))}}
  : {'@graph':[{...app,description:desc},{'@type':'FAQPage',mainEntity:qa.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}]}
 if(base){
   if(slug) schema.url=url
   else Object.assign(schema['@graph'][0],{url,image:base+'assets/icon.png'})
 }
 title=escapeHTML(title)
 desc=escapeHTML(desc)
 write(slug+'index.html',`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#09090a">
<meta name="robots" content="${isEmpty?'noindex':'index'},follow,max-image-preview:large">
${base?`<link rel="canonical" href="${escapeHTML(url)}">
<meta property="og:url" content="${escapeHTML(url)}">
<meta property="og:image" content="${escapeHTML(base)}assets/social.jpg">
<meta property="og:image:alt" content="PushUpLock — Lock your apps until you do push-ups">
<meta name="twitter:card" content="summary_large_image">`:''}
<meta property="og:type" content="${article?'article':'website'}">
<meta property="og:site_name" content="PushUpLock">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<link rel="icon" href="${prefix}assets/icon.png">
<link rel="apple-touch-icon" href="${prefix}assets/icon.png">
<link rel="stylesheet" href="${prefix}assets/site.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...schema},null,2).replaceAll('<','\\u003c')}</script>
<script src="${prefix}assets/site.js" defer></script>${name?'<script src="../assets/tools.js" defer></script>':''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar">
 ${brand}
 <nav id="nav" aria-label="Main"><a href="${prefix}#how-it-works">How it works</a><a href="${prefix}tools/">Free tools</a><a href="${prefix}blog/">Blog</a><a href="${prefix}#faq">FAQ</a></nav>
 <a class="btn top-cta" href="${tracked(slug)}">${icon('apple')} Download free</a>
 <button class="menu-toggle" aria-label="Navigation menu" aria-controls="nav" aria-expanded="false">${icon('menu')}</button>
</div></header>
<main id="main">${content}</main>
<section class="last block">
 <div class="wrap"><h2>Reps before <em>scrolls.</em></h2><p>Build a daily push-up habit with PushUpLock for iPhone.</p>${download(slug)}</div>
</section>
<footer><div class="wrap">${brand}
 <a href="${prefix}tools/">Free tools</a>
 <a href="${prefix}blog/">Blog</a>
 <a href="https://shimmer-find-17d.notion.site/Privacy-Policy-2aae3b95d731804f9f9ac8c62f98d67a">App privacy</a>
 <a href="https://shimmer-find-17d.notion.site/Terms-of-Service-2aae3b95d73180ffba17f4d2bb58a5c7">Terms</a>
 <a href="mailto:popchunkapp@gmail.com">Support</a><small>© 2026 PopChunk LLC</small>
</div></footer>
</body></html>
`)
}

page('','PushUpLock — Lock Apps Until You Do Push-Ups | iPhone App','PushUpLock is an iPhone app blocker that counts your push-ups and unlocks apps when you hit your goal. Track streaks, play Bootcamp and try free workout tools.',home)
page('tools/','13 Free Workout Tools, Push-Up Calculators & Timers | PushUpLock','Use free workout calculators, push-up timers, a rep counter and strength tools. Plan sets, estimate calories and track pace in your browser.',library)
for(const t of items){
 page(t[0]+'/', 'Free '+t[1]+' | PushUpLock',t[2],tool(t),t[1])
}
// Only real articles are rendered. Plain text fields are escaped.
const paths=new Set()
for (const post of posts) {
 const {slug,title,summary,paragraphs}=post
 if(typeof slug!=='string'||!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)||paths.has(slug)||!title||!summary||!Array.isArray(paragraphs)||!paragraphs.length)
   throw Error('Check article fields and unique slug in articles.json')
 paths.add(slug)
 page('blog/'+slug+'/',title+' | PushUpLock',summary,
  `<article class="wrap block tool-page"><a class="back" href="../">← Blog</a><h1>${escapeHTML(title)}</h1>
  ${paragraphs.map(text=>'<p>'+escapeHTML(text)+'</p>').join('')}</article>`)
}
page('blog/','PushUpLock Blog | Push-Ups and Screen Time','Browse the PushUpLock blog about push-ups and screen time.',
 `<section class="wrap block directory"><h1>PushUpLock <em>Blog</em></h1>
 ${posts.length?'<div class="tool-grid">'+posts.map(p=>toolLink([p.slug+'/','flame',escapeHTML(p.title),escapeHTML(p.summary)])).join('')+'</div>':'<p>No articles yet.</p>'}
 <a class="more" href="../tools/">Explore free workout tools ${icon('arrow')}</a></section>`)

write('robots.txt','User-agent: *\nAllow: /\n'+(base?'\nSitemap: '+base+'sitemap.xml\n':''))
if(base) write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
 urls.map(url=>'  <url><loc>'+escapeHTML(url)+'</loc></url>').join('\n')+'\n</urlset>\n')
const root=base||'./'
write('llms.txt',`# PushUpLock

> PushUpLock is an iPhone app by PopChunk LLC. It uses Apple Screen Time to block apps until a push-up goal is met. The iPhone camera counts repetitions on the device. One daily lock is free. Pro supports up to ten and includes Bootcamp Mode, a push-up rhythm game. Android is coming in Q1 2027.

## Product

- [How PushUpLock works](${root}#how-it-works)
- [FAQ](${root}#faq)
- [Download on the App Store](${store})

## Free browser tools

[All tools](${root}tools/) run locally in the visitor's browser.

${items.map(([slug,n,d])=>'- ['+n+']('+root+slug+'/): '+d).join('\n')}
`)
}

render('')
mkdirSync('docs/assets',{recursive:true})
for (const file of readdirSync('assets',{withFileTypes:true})) {
  if (file.isFile() && /^[a-z0-9_-]+\.(png|jpg|svg|mp4|css|js)$/i.test(file.name))
    copyFileSync('assets/'+file.name,'docs/assets/'+file.name)
}
process.chdir('docs')
render(productionURL)
console.log('Built docs/ for '+productionURL)
