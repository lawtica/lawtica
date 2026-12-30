/* Lawtica features: research desk, document tabs, Leitner flashcards, extra calculators.
   Original implementation inspired by structure only; no third-party content copied. */
(function(){
'use strict';
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const normFa=s=>String(s||'').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/‌/g,' ').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const STOP=new Set('قانون ماده مواد رأی رای شماره تاریخ مصوب جلسه هیأت هیات عمومی خصوص مورد درباره قانوني مدنی کشور اسلامی جمهوری ایران مقررات آیین نامه بخشنامه ابلاغ تصویب اجرای موضوع'.split(' '));
function keywords(text,n){const f={};normFa(text).replace(/[^\u0600-\u06FFa-zA-Z0-9 ]/g,' ').split(/\s+/).forEach(w=>{if(w.length>=4&&!STOP.has(w))f[w]=(f[w]||0)+1});
 return Object.entries(f).sort((a,b)=>b[1]-a[1]).slice(0,n||6).map(x=>x[0])}
async function searchDocs(q,section){
 /* «همه بخش‌ها» سمت سرور دیوان را ندارد؛ apiSearchAll هر سه را ادغام می‌کند */
 if(!section||section==='all'){
  const d=await apiSearchAll({page:1,q:q||'',mode:'any'});return d.items||[]}
 const p=new URLSearchParams({section,page:1,q:q||'',mode:'any'});
 const d=await api('/api/search?'+p);return d.items||[]}
function relType(base,it,shared){
 const t=normFa(it.title+' '+(it.summary||''));
 if(base.number&&t.includes(normFa(base.number)))return['احتمال ارجاع','شماره سند مبنا در این سند آمده است'];
 if(it.section==='qavanin')return['قانون هم‌موضوع','سند قانونی هم‌موضوع با سند مبناست'];
 if(base.category&&it.category===base.category)return['هم‌موضوع','هر دو در دسته «'+it.category+'» قرار دارند'];
 return['هم‌موضوع','واژه‌های کلیدی مشترک: '+shared.slice(0,3).join('، ')]}

/* ---------- میز پژوهش ---------- */
let research={base:null,rels:[],filter:'all'};
function dossier(){return store.get('lawtica-dossier',[])}
function saveDossier(d){store.set('lawtica-dossier',d)}
window.addToDossier=function(kind,id,title,section){const d=dossier();
 if(!d.some(x=>x.kind===kind&&x.id===id)){d.push({kind,id,title,section});saveDossier(d)}
 alert('به «پرونده من» اضافه شد ✅');if(curView==='research')drawDossier()};
window.removeFromDossier=function(kind,id){saveDossier(dossier().filter(x=>!(x.kind===kind&&x.id===id)));drawDossier()};
window.viewResearch=function(params){
 $('#view').innerHTML=`<section><div class="sec-head"><h2>🔎 میز پژوهش حقوقی</h2>
 <p>یک سند را مبنا کن؛ سندهای مرتبط با دلیل ارتباط پیدا می‌شوند. منابع را در «پرونده من» جمع کن، کنار هم مقایسه کن و لینک پژوهش را به اشتراک بگذار.</p></div>
 <form class="pform" id="rs-form"><div class="prow"><input id="rs-q" placeholder="موضوع یا عنوان سند مبنا… مثلاً مهریه">
 <button class="btn" style="flex:0 1 140px">پیدا کردن سند</button></div></form>
 <div id="rs-results"></div><div id="rs-base"></div><div id="rs-rels"></div>
 <div id="rs-dossier"></div><div id="rs-compare"></div></section>`;
 $('#rs-form').onsubmit=async e=>{e.preventDefault();const q=$('#rs-q').value.trim();if(!q)return;
  if(window.lwPatchHash)lwPatchHash({q});
  $('#rs-results').innerHTML='<p>در حال جستجو…</p>';
  try{const items=await searchDocs(q);
   $('#rs-results').innerHTML='<h3>سند مبنا را انتخاب کن</h3><div class="grid">'+
    (items.slice(0,9).map(it=>`<article class="card"><span class="meta">${secName(it.section)} · ${esc(it.category||'')}</span>
     <h3>${esc(it.title)}</h3><button class="btn small" onclick='setResearchBase(${JSON.stringify(it).replace(/'/g,"&#39;")})'>مبنای پژوهش شود</button></article>`).join('')||'<p>سندی پیدا نشد.</p>')+'</div>'}
  catch(err){$('#rs-results').innerHTML=FALLBACK}};
 drawDossier();
 if(params&&params.q){$('#rs-q').value=params.q;
  if(!params.base)$('#rs-form').requestSubmit()}
 if(params&&params.dossier){const items=params.dossier.split(',').map(s=>{const[kind,id]=s.split(':');return{kind,id:+id,title:'سند '+id,section:''}});
  saveDossier(items);drawDossier()}
 if(params&&params.base){const[kind,id]=params.base.split(':');
  api(`/api/item?kind=${kind}&id=${id}`).then(d=>setResearchBase({kind,id:+id,title:d.title,section:d.section,category:d.category,number:d.number,summary:(d.body||'').slice(0,300)})).catch(()=>{})}
};
window.setResearchBase=async function(it){research.base=it;research.filter='all';
 if(window.lwPatchHash&&lwHashBase()==='#/research')
  lwPatchHash({base:it.kind+':'+it.id});
 $('#rs-results').innerHTML='';
 $('#rs-base').innerHTML=`<div class="fallback" style="margin:16px 0"><b>سند مبنا:</b> ${esc(it.title)}
 <div class="hint">${secName(it.section)} · ${esc(it.category||'')}</div>
 <div class="prow" style="margin-top:10px"><button class="btn small" onclick="openDoc('${it.kind}',${it.id})">مشاهده متن</button>
 <button class="btn small ghost" onclick="addToDossier('${it.kind}',${it.id},${JSON.stringify(it.title).replace(/"/g,'&quot;')},'${it.section}')">افزودن به پرونده من</button>
 <button class="btn small ghost" onclick="shareResearch()">🔗 اشتراک لینک پژوهش</button></div></div>`;
 $('#rs-rels').innerHTML='<p>در حال پیدا کردن ارتباط‌ها…</p>';
 try{const kws=keywords(it.title+' '+(it.summary||''),6);
  const found=new Map();
  for(const kw of kws.slice(0,3)){const items=await searchDocs(kw);
   items.forEach(x=>{if(x.kind===it.kind&&x.id===it.id)return;
    const key=x.kind+':'+x.id;const cur=found.get(key)||{it:x,shared:[]};
    if(!cur.shared.includes(kw))cur.shared.push(kw);found.set(key,cur)})}
  research.rels=[...found.values()].map(r=>{const[type,reason]=relType(it,r.it,r.shared);
   return{...r.it,type,reason,score:r.shared.length}}).sort((a,b)=>b.score-a.score).slice(0,24);
  drawRels();
 }catch(e){$('#rs-rels').innerHTML=FALLBACK}};
function drawRels(){const types=['all','احتمال ارجاع','قانون هم‌موضوع','هم‌موضوع'];
 const list=research.rels.filter(r=>research.filter==='all'||r.type===research.filter);
 $('#rs-rels').innerHTML=`<h3>ارتباط‌ها (${fa(list.length)})</h3>
 <div class="filters">${types.map(t=>`<button class="chip ${research.filter===t?'on':''}" onclick="researchFilter('${t}')">${t==='all'?'همه ارتباط‌ها':t}</button>`).join('')}</div>
 <div class="grid">${list.map(r=>`<article class="card"><span class="badge">${r.type}</span>
  <span class="meta">${secName(r.section)} · ${esc(r.category||'')} · ${fa(r.date||'')}</span>
  <h3><a href="javascript:void(0)" onclick="openDoc('${r.kind}',${r.id})">${esc(r.title)}</a></h3>
  <p class="hint">دلیل ارتباط: ${esc(r.reason)}</p>
  <div class="prow"><button class="btn small ghost" onclick="addToDossier('${r.kind}',${r.id},${JSON.stringify(r.title).replace(/"/g,'&quot;')},'${r.section}')">+ پرونده من</button>
  <button class="btn small ghost" onclick='setResearchBase(${JSON.stringify(r).replace(/'/g,"&#39;")})'>مبنا شود</button></div></article>`).join('')||'<p>ارتباطی با این فیلتر نیست.</p>'}</div>
 <p class="hint">ارتباط‌ها خودکار و بر پایه واژه‌های کلیدی و دسته‌بندی پیدا می‌شوند؛ این فهرست خودکار و ناقص است؛ نبودن سند دلیل نبود ارتباط نیست. متن رسمی را در سند منبع بررسی کن.</p>`}
window.researchFilter=function(t){research.filter=t;drawRels()};
window.shareResearch=function(){const d=dossier();
 const url=location.origin+location.pathname+'#/research?'+
  (research.base?('base='+research.base.kind+':'+research.base.id):'')+
  (d.length?('&dossier='+d.map(x=>x.kind+':'+x.id).join(',')):'');
 if(navigator.share)navigator.share({title:'میز پژوهش لاوتیکا',url}).catch(()=>{});
 else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>alert('لینک پژوهش کپی شد ✅'))};
window.drawDossier=function(){const el=$('#rs-dossier');if(!el)return;const d=dossier();
 el.innerHTML=`<h3 style="margin-top:34px">📁 پرونده من (${fa(d.length)} منبع)</h3>`+
 (d.length?`<div class="grid">${d.map(x=>`<article class="card"><span class="meta">${secName(x.section)}</span>
  <h3>${esc(x.title)}</h3><div class="prow">
  <button class="btn small" onclick="openDoc('${x.kind}',${x.id})">مشاهده</button>
  <button class="btn small ghost" onclick="removeFromDossier('${x.kind}',${x.id})">حذف</button></div></article>`).join('')}</div>
  <div class="prow" style="margin-top:14px"><button class="btn" onclick="compareDossier()">⚖️ مقایسه کنار هم</button>
  <button class="btn ghost" onclick="shareResearch()">🔗 اشتراک لینک پژوهش</button></div>`
 :'<p class="hint">هنوز منبعی جمع نکرده‌ای؛ از ارتباط‌ها یا سند مبنا، «+ پرونده من» را بزن.</p>')};
window.compareDossier=async function(){const d=dossier().slice(0,3);const el=$('#rs-compare');
 if(d.length<2){alert('برای مقایسه دست‌کم دو منبع در پرونده من لازم است.');return}
 el.innerHTML='<p>در حال آوردن متن‌ها…</p>';
 try{const docs=await Promise.all(d.map(x=>api(`/api/item?kind=${x.kind}&id=${x.id}`)));
  el.innerHTML='<h3 style="margin-top:30px">مقایسه کنار هم</h3><div class="compare-grid">'+
   docs.map(doc=>`<div class="compare-col"><b>${esc(doc.title)}</b>
    <div class="meta">${secName(doc.section)} · ${fa(doc.date||'')}</div>
    <div class="dbody" style="max-height:420px;overflow:auto">${esc((doc.body||'').slice(0,4000))}</div></div>`).join('')+'</div>'}
 catch(e){el.innerHTML=FALLBACK}};

/* ---------- صفحه سند با تب‌ها ---------- */
const GLOSSARY={'مهریه':'مالی که به سبب عقد نکاح، زن مالک آن می‌شود و مرد مکلف به پرداخت است.','محکوم‌به':'آنچه دادگاه به پرداخت یا انجام آن حکم داده است.','خواهان':'کسی که دعوا را در دادگاه طرح می‌کند.','خوانده':'کسی که دعوا علیه او طرح شده است.','دادنامه':'متن رأی دادگاه.','اجراییه':'برگه‌ای که برای اجرای حکم یا سند لازم‌الاجرا صادر می‌شود.','نیم‌عشر':'حق اجرای دولت، معادل پنج درصد مبلغ مورد اجرا.','وحدت رویه':'رأی هیأت عمومی دیوان عالی کشور برای یکسان‌سازی رویه دادگاه‌ها.','نظریه مشورتی':'پاسخ اداره کل حقوقی قوه قضاییه به پرسش حقوقی؛ جنبه ارشادی دارد.','نشست قضایی':'جلسه قضات برای بررسی یک مسئله حقوقی و اعلام نظر اکثریت و اقلیت.','تأمین خواسته':'توقیف اموال خوانده پیش از صدور حکم برای تضمین اجرای آن.','اعسار':'ناتوانی مالی از پرداخت محکوم‌به یا هزینه دادرسی.','تقسیط':'پرداخت بدهی یا محکوم‌به در قسط‌های معین.','فرجام‌خواهی':'درخواست رسیدگی دیوان عالی کشور به رأی از جهت انطباق با قانون.','تجدیدنظر':'رسیدگی دوباره دادگاه بالاتر به رأی دادگاه بدوی.','واخواهی':'اعتراض محکوم‌علیه غایب به حکم غیابی.','صلاحیت':'اختیار قانونی دادگاه برای رسیدگی به دعوا.','مرور زمان':'گذشت مدت قانونی که پس از آن دعوا یا تعقیب ممکن نیست.','سند رسمی':'سندی که نزد مأمور رسمی و در حدود صلاحیت او تنظیم شده است.','سند عادی':'سندی که رسمی نیست، مانند قولنامه دست‌نویس.','ضمان':'تعهد شخص ثالث به پرداخت دین دیگری.','حواله':'انتقال طلب از ذمه‌ای به ذمه دیگر.','کفالت':'تعهد حاضر کردن شخص معین نزد مرجع قضایی.','رهن':'وثیقه گذاشتن مال برای تضمین دین.','صلح':'قرارداد سازش و رفع اختلاف یا انتقال مال.','اجاره':'واگذاری منفعت مال در برابر اجاره‌بها برای مدت معین.','وصیت':'تصرف شخص در اموالش برای بعد از فوت.','ارث':'انتقال دارایی متوفی به وارثان به حکم قانون.','دیه':'مال معینی که به سبب جنایت بر نفس یا عضو پرداخت می‌شود.','ارش':'خسارت بدنی که میزان آن در قانون معین نشده و دادگاه تعیین می‌کند.','قصاص':'مجازات مقابله‌به‌مثل در جنایت عمدی بر نفس یا عضو.','تعزیر':'مجازاتی که نوع و میزان آن را قانون تعیین می‌کند.','حد':'مجازاتی که نوع و میزان آن در شرع معین شده است.'};
let docState=null,docFont=100;
const ORDINALS={'واحده':'واحده','اول':'1','دوم':'2','دویم':'2','سوم':'3','سیم':'3','چهارم':'4','پنجم':'5','ششم':'6','هفتم':'7','هشتم':'8','نهم':'9','دهم':'10','یازدهم':'11','دوازدهم':'12','سیزدهم':'13','چهاردهم':'14','پانزدهم':'15','شانزدهم':'16','هفدهم':'17','هجدهم':'18','نوزدهم':'19','بیستم':'20'};
function parseArticles(body){const re=/(?:^|\n)[\s\u200c]*(ماده\s*([۰-۹0-9]+|واحده|اول|دوم|دویم|سوم|سیم|چهارم|پنجم|ششم|هفتم|هشتم|نهم|دهم|یازدهم|دوازدهم|سیزدهم|چهاردهم|پانزدهم|شانزدهم|هفدهم|هجدهم|نوزدهم|بیستم)(\s*مکرر)?)\s*(?:\([^)]*\))?\s*[-–—:.)]?\s*/g;const out=[];let m,last=null;
 while((m=re.exec(body))){if(last)out.push({label:last.label,key:last.key,text:body.slice(last.end,m.index).trim()});
  const num=ORDINALS[m[2]]||normFa(m[2]);const key=num+(m[3]?' مکرر':'');
  last={label:'ماده '+key,key,end:re.lastIndex}}
 if(last)out.push({label:last.label,key:last.key,text:body.slice(last.end).trim()});
 return out.filter(a=>a.text.length>2).map(a=>({...a,text:a.text.split(/\n\s*قانون فوق مشتمل/)[0].trim()}))}
function artNoteHTML(a){const notes=(docState.d.article_notes||{});const n=notes[a.key];
 if(docState.d.section!=='khas')return '';
 if(!n||n.status!=='ok')return `<details class="art-note pending"><summary>🎯 نکته آزمونی این ماده</summary>در حال آماده‌سازی است.</details>`;
 return `<details class="art-note"><summary>🎯 نکته آزمونی ${esc(a.label)}</summary>${n.exam?esc(n.exam):'نکته آزمونی خاصی ندارد.'}${n.plain?`<div class="art-plain">💡 به زبان ساده: ${esc(n.plain)}</div>`:''}</details>`}
const origOpenDoc=window.openDoc;
window.openDoc=async function(kind,id){
 $('#detail').innerHTML='<p>در حال بارگذاری متن سند…</p>';openDrawer();
 try{const d=await api(`/api/item?kind=${kind}&id=${id}`);
  docState={kind,id,d,articles:parseArticles(d.body||'')};
  const cite=d.title+(d.number?'، شماره '+fa(d.number):'')+(d.date?'، '+fa(d.date):'')+' — مرجع حقوقی لاوتیکا';
  $('#detail').innerHTML=`<h2 style="line-height:1.9">${esc(d.title)}</h2>
  <div class="meta">${secName(d.section)}${d.number?' · شماره '+fa(d.number):''} · ${esc(d.category||'')} · 🗓 ${fa(d.date||'')}
  ${d.badge?` · <span class="badge">${esc(d.badge)}</span>`:''}</div>
  <div class="prow" style="margin:14px 0">
   <button class="btn small ghost" onclick="copyCite()">📋 کپی ارجاع</button>
   <button class="btn small ghost" onclick="printDoc()">🖨 چاپ سند</button>
   <button class="btn small ghost" onclick="addToDossier('${kind}',${id},${JSON.stringify(d.title).replace(/"/g,'&quot;')},'${d.section}')">📁 پرونده من</button>
   <button class="btn small ghost" onclick="docFontChange(10)">الف+</button>
   <button class="btn small ghost" onclick="docFontChange(-10)">الف−</button>
   ${docState.articles.length?`<span class="prow" style="flex:1"><input id="jump-art" inputmode="numeric" placeholder="شماره ماده" style="max-width:130px;padding:10px;border-radius:9px;border:1px solid #3a4d6e;background:#0d1622;color:#fff;font-family:inherit">
   <button class="btn small" onclick="jumpArticle()">پرش به ماده</button></span>`:''}
  </div>
  <nav class="tabs" id="doc-tabs">${[['text','متن سند'],['toc','ساختار و فهرست مواد'],['rels','ارتباط‌ها'],['terms','اصطلاحات'],['related','اسناد مرتبط'],['plain','💡 به زبان ساده'],['exam','🎯 نکته آزمونی']].filter(([k])=>k==='plain'||(k==='exam'&&['vahdat','qavanin','khas'].includes(d.section))||!['plain','exam'].includes(k)).map(([k,t])=>`<button class="tab ${k==='text'?'on':''}" data-tab="${k}" onclick="docTab('${k}')">${t}</button>`).join('')}</nav>
  <div id="doc-pane"></div>
  <p class="hint">منبع: ${esc(d.source)} · <a href="${esc(d.source_url)}" rel="nofollow noopener" target="_blank">نسخه منبع</a> · ارجاع: ${esc(cite)}</p>`;
  docState.cite=cite;docTab('text');
 }catch(e){$('#detail').innerHTML=FALLBACK}};
window.copyCite=function(){if(!docState)return;
 if(navigator.clipboard)navigator.clipboard.writeText(docState.cite).then(()=>alert('ارجاع کپی شد ✅'))};
window.docFontChange=function(d){docFont=Math.min(150,Math.max(80,docFont+d));
 const p=$('#doc-pane');if(p)p.style.fontSize=docFont+'%'};
window.printDoc=function(){if(!docState)return;const w=window.open('','_blank');
 if(!w){window.print();return}
 w.document.write('<html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>'+esc(docState.d.title)+'</title><style>body{font-family:tahoma;line-height:2.1;padding:30px}h1{font-size:19px;line-height:1.9}</style></head><body><h1>'+esc(docState.d.title)+'</h1><p>'+esc(docState.cite)+'</p><pre style="white-space:pre-wrap;font-family:inherit">'+esc(docState.d.body||'')+'</pre></body></html>');
 w.document.close();w.focus();w.print()};
window.filterArtNotes=function(q){q=normFa(q).trim();
 document.querySelectorAll('#art-notes .art-row').forEach(el=>{
  el.style.display=(!q||el.dataset.search.includes(q))?'':'none'})};
window.jumpArticle=function(){const n=normFa($('#jump-art').value).trim();if(!n)return;
 docTab('text');setTimeout(()=>{const el=document.querySelector('[data-art="'+n+'"]');
  if(el){el.scrollIntoView({behavior:'smooth',block:'start'});el.style.outline='2px solid #f5c542';setTimeout(()=>el.style.outline='',2200)}
  else alert('ماده '+fa(n)+' در متن این سند پیدا نشد.')},60)};
window.docTab=async function(tab){if(!docState)return;
 document.querySelectorAll('#doc-tabs .tab').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
 const pane=$('#doc-pane'),d=docState.d;pane.style.fontSize=docFont+'%';
 if(tab==='plain'||tab==='exam'){const isPlain=tab==='plain';const txt=isPlain?d.plain:d.exam;
  let html=txt?`<div class="notebox${isPlain?'':' exam'}"><b>${isPlain?'💡 به زبان ساده: این سند چی کار کرد؟':'🎯 نکته آزمونی'}</b>${esc(txt)}</div>`
   :`<div class="notebox${isPlain?'':' exam'} pending"><b>${isPlain?'💡 به زبان ساده: این سند چی کار کرد؟':'🎯 نکته آزمونی'}</b>در حال آماده‌سازی است؛ متن کامل سند در تب «متن سند» است.</div>`;
  if(tab==='exam'&&d.section==='khas'&&docState.articles.length){
   const notes=d.article_notes||{};const ready=docState.articles.filter(a=>notes[a.key]&&notes[a.key].status==='ok');
   html+=`<h3 style="margin:18px 0 6px">🎯 نکته آزمونی ماده‌به‌ماده (${fa(ready.length)} از ${fa(docState.articles.length)} ماده آماده)</h3>
   <form class="pform" onsubmit="return false" style="margin:8px 0"><input id="art-q" type="search" placeholder="جستجو در مواد و نکته‌ها… مثلاً سرقفلی یا ماده ۶" oninput="filterArtNotes(this.value)" aria-label="جستجو در نکته‌های ماده‌به‌ماده"></form>
   <div class="compact-scroll" id="art-notes">`+
   docState.articles.map(a=>{const n=notes[a.key];
    return `<div class="dbody art-row" data-search="${esc(normFa(a.label+' '+a.text+' '+((n&&n.exam)||'')))}" style="margin:8px 0"><b style="color:#f5c542">${esc(a.label)}</b>${artNoteHTML(a)}</div>`}).join('')+'</div>'}
  pane.innerHTML=html}
 else if(tab==='text'){pane.innerHTML=(d.section==='khas'&&docState.articles.length?
   `<form class="pform" onsubmit="return false" style="margin:8px 0"><input id="art-q" type="search" placeholder="جستجو در مواد این قانون… مثلاً ودیعه یا ماده ۴" oninput="filterArtNotes(this.value)" aria-label="جستجو در مواد قانون"></form><div id="art-notes">`:'')+
  (docState.articles.length?
  docState.articles.map(a=>{const n=a.key.replace(/\D/g,'');
   return `<div class="dbody art-row" data-art="${n}" data-search="${esc(normFa(a.label+' '+a.text))}" style="margin:10px 0"><b style="color:#f5c542">${esc(a.label)}</b>\n${esc(a.text)}${artNoteHTML(a)}</div>`}).join('')
  :`<div class="dbody">${esc(d.body||'')}</div>`)+
  (d.section==='khas'&&docState.articles.length?'</div>':'')}
 else if(tab==='toc'){pane.innerHTML=docState.articles.length?
  `<p>${fa(docState.articles.length)} ماده در این سند شناسایی شد:</p><div class="filters">`+
  docState.articles.map(a=>{const n=normFa(a.label).replace(/\D/g,'');
   return `<button class="chip" onclick="document.getElementById('jump-art').value='${n}';jumpArticle()">${esc(a.label)}</button>`}).join('')+'</div>'
  :'<p class="hint">در متن این سند ماده‌بندی مشخصی شناسایی نشد؛ متن کامل در تب «متن سند» است.</p>'}
 else if(tab==='terms'){const body=normFa(d.body||'');
  const hits=Object.entries(GLOSSARY).map(([t,def])=>({t,def,c:body.split(normFa(t)).length-1})).filter(x=>x.c>0).sort((a,b)=>b.c-a.c);
  pane.innerHTML=hits.length?hits.map(x=>`<div class="law-box"><b>${x.t}</b> <span class="hint">(${fa(x.c)} بار در سند)</span><br>${x.def}</div>`).join('')
   :'<p class="hint">اصطلاح شناخته‌شده‌ای از واژه‌نامه لاوتیکا در این سند پیدا نشد.</p>'}
 else if(tab==='rels'||tab==='related'){pane.innerHTML='<p>در حال پیدا کردن سندهای مرتبط…</p>';
  try{const kws=keywords(d.title+' '+(d.body||'').slice(0,600),5);
   const found=new Map();
   for(const kw of kws.slice(0,3)){const items=await searchDocs(kw);
    items.forEach(x=>{if(x.kind===docState.kind&&x.id===docState.id)return;
     const key=x.kind+':'+x.id;const cur=found.get(key)||{it:x,shared:[]};
     if(!cur.shared.includes(kw))cur.shared.push(kw);found.set(key,cur)})}
   const list=[...found.values()].slice(0,12);
   pane.innerHTML=list.length?'<div class="grid">'+list.map(r=>{const[type,reason]=relType(d,r.it,r.shared);
    return `<article class="card"><span class="badge">${type}</span><span class="meta">${secName(r.it.section)}</span>
     <h3><a href="javascript:void(0)" onclick="openDoc('${r.it.kind}',${r.it.id})">${esc(r.it.title)}</a></h3>
     <p class="hint">دلیل ارتباط: ${esc(reason)}</p>
     <button class="btn small ghost" onclick="addToDossier('${r.it.kind}',${r.it.id},${JSON.stringify(r.it.title).replace(/"/g,'&quot;')},'${r.it.section}')">+ پرونده من</button></article>`}).join('')+'</div>'
    :'<p class="hint">سند مرتبطی پیدا نشد.</p>';
   if(tab==='rels')pane.innerHTML+='<p class="hint">برای پژوهش کامل، این سند را در <a href="#/research" onclick="closeDrawer();show(\'research\')">میز پژوهش</a> مبنا کن.</p>';
  }catch(e){pane.innerHTML=FALLBACK}}};

/* ---------- فلش‌کارت لایتنر ---------- */
const CARDS=[
 ['ماده ۱۰ قانون مدنی','قراردادهای خصوصی نسبت به کسانی که آن را منعقد کرده‌اند، اگر مخالف صریح قانون نباشد، نافذ است.'],
 ['ماده ۱۹۰ قانون مدنی','شرایط اساسی صحت معامله: قصد و رضای طرفین، اهلیت، موضوع معین و مشروعیت جهت معامله.'],
 ['ماده ۲۱۹ قانون مدنی','عقودی که طبق قانون واقع شده‌اند بین متعاملین و قائم‌مقام آن‌ها لازم‌الاتباع‌اند؛ مگر با رضای طرفین اقاله یا به علت قانونی فسخ شوند.'],
 ['ماده ۲۳۰ قانون مدنی','اگر در ضمن معامله شرط شده باشد که متخلف مبلغی به عنوان خسارت بپردازد، حاکم نمی‌تواند او را به بیشتر یا کمتر از آن محکوم کند.'],
 ['ماده ۳۳۸ قانون مدنی','بیع عبارت است از تملیک عین به عوض معلوم.'],
 ['ماده ۳۹۶ قانون مدنی','خیارات عبارت‌اند از: مجلس، حیوان، شرط، تأخیر ثمن، رؤیت و تخلف وصف، غبن، عیب، تدلیس، تبعض صفقه و تخلف شرط.'],
 ['ماده ۷۷۱ قانون مدنی','رهن عقدی است که به موجب آن مدیون مالی را برای وثیقه به دائن می‌دهد.'],
 ['ماده ۱۰۶۲ قانون مدنی','نکاح واقع می‌شود به ایجاب و قبول به الفاظی که صریحاً دلالت بر قصد ازدواج کند.'],
 ['ماده ۱۰۸۲ قانون مدنی','به مجرد عقد، زن مالک مهر می‌شود و می‌تواند هر نوع تصرفی در آن بنماید؛ مهریه وجه رایج با شاخص تورم به نرخ روز محاسبه می‌شود.'],
 ['ماده ۱۱۰۶ قانون مدنی','در عقد دائم نفقه زن به عهده شوهر است.'],
 ['ماده ۱۱۳۳ قانون مدنی','مرد می‌تواند با رعایت شرایط مقرر در قانون حمایت خانواده، با مراجعه به دادگاه تقاضای طلاق همسرش را بنماید.'],
 ['ماده ۱۱۶۹ قانون مدنی','حضانت طفل تا هفت‌سالگی با مادر و پس از آن با پدر است؛ بعد از هفت‌سالگی دادگاه با رعایت مصلحت طفل تصمیم می‌گیرد.'],
 ['ماده ۲۲ قانون حمایت خانواده','هرگاه مهریه تا ۱۱۰ سکه باشد وصول آن مشمول مقررات قانون اجرای محکومیت‌های مالی است؛ مازاد فقط با اثبات ملائت زوج قابل وصول است.'],
 ['ماده ۳۱۰ قانون تجارت','چک نوشته‌ای است که به موجب آن صادرکننده وجوهی را که نزد محال‌علیه دارد کلاً یا بعضاً مسترد یا به دیگری واگذار می‌نماید.'],
 ['ماده ۳۱۵ قانون تجارت','مهلت ارائه چک به بانک در همان مکان صدور ۱۵ روز، مکان دیگر ۴۵ روز و خارج از کشور ۴ ماه از تاریخ صدور است.'],
 ['ماده ۱ قانون تجارت','تاجر کسی است که شغل معمولی خود را معاملات تجاری قرار بدهد.'],
 ['ماده ۳۳۶ آیین دادرسی مدنی','مهلت تجدیدنظرخواهی برای اشخاص مقیم ایران ۲۰ روز و مقیم خارج از کشور ۲ ماه از تاریخ ابلاغ است.'],
 ['ماده ۵۲۲ آیین دادرسی مدنی','در دعاوی وجه رایج، با مطالبه طلبکار و تمکن مدیون، دادگاه خسارت تأخیر تأدیه را بر اساس شاخص تورم بانک مرکزی محاسبه می‌کند.'],
 ['ماده ۱۵۸ قانون اجرای احکام مدنی','حق اجرا در دعاوی مالی پنج درصد محکوم‌به است؛ همان نیم‌عشر اجرایی.'],
 ['ماده ۱۶۰ قانون اجرای احکام مدنی','در اجرای حکم دادگاه، اگر محکوم‌علیه ظرف ده روز از ابلاغ اجراییه حکم را اجرا کند حق اجرا گرفته نمی‌شود و در سازش طرفین نصف حق اجرا دریافت می‌شود؛ سازش در اجرای ثبت حکم جدا دارد (تبصره ماده ۱۳۱ قانون ثبت و تبصره ۲ ماده ۱۵۸ آیین‌نامه اجرا).'],
 ['ماده ۲۴ قانون کار','مزایای پایان کار (سنوات) برای هر سال سابقه یک ماه آخرین حقوق است و برای سابقه کمتر از یک سال هم به نسبت مدت کار محاسبه و پرداخت می‌شود.'],
 ['ماده ۵۹ قانون کار','اضافه‌کاری با موافقت کارگر و پرداخت ۴۰ درصد اضافه بر مزد هر ساعت کار عادی مجاز است.'],
 ['ماده ۷۴۵ قانون مجازات اسلامی','انتشار عکس یا فیلم خصوصی دیگران بدون رضایت، در صورت هتک حیثیت، جرم است و مجازات حبس و جزای نقدی دارد.'],
 ['ماده ۴۷۱ آیین دادرسی کیفری','آرای وحدت رویه هیأت عمومی دیوان عالی کشور برای دادگاه‌ها در موارد مشابه لازم‌الاتباع است.']
,
 ['مواد ۲۸۰ و ۳۰۹ قانون تجارت','واخواست عدم تأدیه سفته ظرف ۱۰ روز از سررسید انجام می‌شود تا حق رجوع به ظهرنویس حفظ شود؛ طبق رأی وحدت رویه ۵۹۷ محدودیت‌های ظهرنویس شامل ضامن صادرکننده نیست.'],
 ['ماده ۲۱ مکرر قانون صدور چک','چک صیادی باید در سامانه صیاد ثبت شود؛ چک ثبت‌نشده مشمول قانون صدور چک و اجرائیه مستقیم نیست.'],
 ['ماده ۱۱۹۹ قانون مدنی','نفقه اولاد بر عهده پدر است، حتی اگر حضانت کودک با مادر باشد.'],
 ['ماده ۶ قانون بیمه بیکاری','شرط اصلی بیمه بیکاری، بیکاری بدون میل و اراده و حداقل ۶ ماه سابقه پرداخت حق بیمه است.'],
 ['ماده ۱۳۲ قانون مدنی','کسی نمی‌تواند در ملک خود تصرفی کند که مستلزم تضرر همسایه شود، مگر به قدر متعارف و برای رفع حاجت یا دفع ضرر از خود.']
,
 ["ماده ۳۰ قانون مدنی","هر مالکی نسبت به مایملک خود حق همه‌گونه تصرف و انتفاع دارد، مگر در مواردی که قانون استثنا کرده باشد."],
 ["ماده ۳۲ قانون مدنی","تصرف به عنوان مالکیت، دلیل مالکیت است؛ مگر خلاف آن ثابت شود. دام: این اماره در برابر سند رسمی مالکیت تاب نمی‌آورد."],
 ["ماده ۱۴۰ قانون مدنی","اسباب تملک: احیای اراضی موات، عقود و تعهدات، اخذ به شفعه و ارث."],
 ["ماده ۱۸۳ قانون مدنی","عقد عبارت است از اینکه یک یا چند نفر در برابر یک یا چند نفر دیگر تعهد بر امری نمایند و مورد قبول آن‌ها باشد."],
 ["ماده ۱۸۵ قانون مدنی","عقد لازم آن است که هیچ‌یک از طرفین حق فسخ آن را نداشته باشد، مگر در موارد معینه."],
 ["ماده ۱۸۶ قانون مدنی","عقد جایز آن است که هر یک از طرفین بتواند هر وقتی بخواهد آن را فسخ کند."],
 ["ماده ۱۹۵ قانون مدنی","معامله در حال مستی یا بیهوشی به علت فقدان قصد باطل است."],
 ["ماده ۲۱۸ قانون مدنی","معامله صوری به قصد فرار از دین باطل است؛ معامله واقعی به قصد فرار از دین غیرنافذ نیست، بلکه طلبکار با شرایط ماده ۲۱۸ مکرر می‌تواند ابطال آن را از دادگاه بخواهد."],
 ["ماده ۲۳۳ قانون مدنی","شرط خلاف مقتضای عقد، باطل و موجب بطلان عقد است. دام: شرط نامشروع یا بی‌فایده فقط خودش باطل است، نه عقد (ماده ۲۳۲)."],
 ["ماده ۲۴۷ قانون مدنی","معامله مال غیر بدون اجازه مالک، غیرنافذ است و با اجازه او صحیح می‌شود."],
 ["ماده ۳۰۱ قانون مدنی","کسی که مال را من غیر حق دریافت کرده، ملزم به استرداد آن است (ایفای ناروا)."],
 ["ماده ۳۲۸ قانون مدنی","هرکس مال غیر را تلف کند ضامن آن است، خواه از روی عمد باشد یا بدون عمد (اتلاف)."],
 ["ماده ۳۳۱ قانون مدنی","هرکس سبب تلف شدن مال غیر شود ضامن است، هرچند مباشر تلف نباشد (تسبیب)."],
 ["ماده ۳۹۷ قانون مدنی","خیار مجلس: هر یک از متبایعین بعد از عقد فی‌المجلس و مادام که متفرق نشده‌اند اختیار فسخ معامله را دارند."],
 ["ماده ۴۰۰ قانون مدنی","در بیع حیوان، مشتری تا سه روز از حین عقد اختیار فسخ معامله را دارد (خیار حیوان)."],
 ["ماده ۴۱۶ قانون مدنی","هر یک از متعاملین که در معامله غبن فاحش داشته باشد، بعد از علم به غبن می‌تواند معامله را فسخ کند. دام: اعمال خیار غبن فوری است (ماده ۴۲۰)."],
 ["ماده ۴۲۲ قانون مدنی","اگر بعد از معامله ظاهر شود که مبیع معیوب بوده، مشتری مختار است در قبول مبیع با اخذ ارش یا فسخ معامله."],
 ["ماده ۴۶۶ قانون مدنی","اجاره عقدی است که به موجب آن مستأجر مالک منافع عین مستأجره می‌شود."],
 ["ماده ۴۷۴ قانون مدنی","مستأجر نسبت به عین مستأجره امین است و ضامن نیست، مگر در صورت تعدی یا تفریط."],
 ["ماده ۵۶۱ قانون مدنی","جعاله عبارت است از التزام شخص به ادای اجرت معلوم در مقابل عملی، اعم از اینکه طرف معین باشد یا غیرمعین."],
 ["ماده ۶۵۶ قانون مدنی","وکالت عقدی است که به موجب آن یکی از طرفین، طرف دیگر را برای انجام امری نایب خود می‌نماید."],
 ["ماده ۶۷۸ قانون مدنی","وکالت به عزل موکل، استعفای وکیل یا فوت و جنون هر یک از آن‌ها منحل می‌شود."],
 ["ماده ۷۲۳ قانون مدنی","حواله عقدی است که به موجب آن طلب شخصی از ذمه مدیون به ذمه شخص ثالثی منتقل می‌گردد."],
 ["ماده ۷۵۲ قانون مدنی","صلح ممکن است در مورد رفع تنازع موجود یا جلوگیری از تنازع احتمالی یا در مورد معامله و غیر آن واقع شود."],
 ["ماده ۷۷۲ قانون مدنی","مال مرهون باید به قبض مرتهن یا به تصرف کسی که بین طرفین معین می‌شود داده شود؛ استمرار قبض شرط صحت نیست."],
 ["ماده ۸۰۳ قانون مدنی","بعد از قبض، واهب می‌تواند از هبه رجوع کند، مگر در هبه به اولاد و موارد استثنای قانونی."],
 ["ماده ۸۰۸ قانون مدنی","هرگاه مال غیرمنقول قابل تقسیمی بین دو نفر مشترک باشد و یکی از شریکین حصه خود را به قصد بیع به شخص ثالثی منتقل کند، شریک دیگر حق دارد قیمتی را که مشتری داده به او بدهد و مبیع را تملک کند (اخذ به شفعه)."],
 ["ماده ۸۴۳ قانون مدنی","وصیت به زیاده بر ثلث ترکه نافذ نیست، مگر با اجازه ورثه."],
 ["ماده ۹۴۶ قانون مدنی","زوجه از عین اموال منقول و قیمت اموال غیرمنقول (زمین و ساختمان) ارث می‌برد (ماده ۹۴۶ اصلاحی ۱۳۸۷)؛ سهم او با فرزند یک‌هشتم و بدون فرزند یک‌چهارم است."],
 ["ماده ۱۱۰۸ قانون مدنی","هرگاه زن بدون مانع مشروع از ادای وظایف زوجیت امتناع کند، مستحق نفقه نخواهد بود (نشوز). دام: خوف ضرر، مانع مشروع است (ماده ۱۱۱۵)."],
 ["ماده ۱۱۱۹ قانون مدنی","طرفین عقد ازدواج می‌توانند هر شرطی که مخالف مقتضای عقد مزبور نباشد در ضمن عقد ازدواج یا عقد لازم دیگر بنمایند."],
 ["ماده ۱۱۵۱ قانون مدنی","عده طلاق و عده فسخ نکاح در زن غیرباردار سه طهر است؛ اگر زن با اقتضای سن عادت نمی‌بیند عده سه ماه است و عده زن باردار تا وضع حمل ادامه دارد (ماده ۱۱۵۳). دام: عده بذل یا انقضای مدت نکاح منقطع ماده ۱۱۵۲ است؛ در زن غیرحامل دو طهر و اگر با اقتضای سن عادت نمی‌بیند ۴۵ روز."],
 ["ماده ۲ قانون تجارت","معاملات تجاری ذاتی احصا شده‌اند؛ از جمله خرید و فروش به قصد تجارت، عملیات بانکی و صرافی، دلالی و حق‌العمل‌کاری."],
 ["ماده ۹۴ قانون تجارت","شرکت با مسئولیت محدود شرکتی است که بین دو یا چند نفر برای امور تجاری تشکیل شده و هر شریک فقط تا میزان سرمایه خود مسئول قروض شرکت است."],
 ["ماده ۲۴۵ قانون تجارت","انتقال برات به وسیله ظهرنویسی به عمل می‌آید."],
 ["ماده ۲۴۹ قانون تجارت","برات‌دهنده، قبول‌کننده و ظهرنویس‌ها در برابر دارنده مسئولیت تضامنی دارند؛ این حکم درباره سفته و چک هم جاری است (مواد ۳۰۹ و ۳۱۴)."],
 ["ماده ۱۱ قانون آیین دادرسی مدنی","دعوا باید در دادگاهی اقامه شود که خوانده در حوزه قضایی آن اقامتگاه دارد."],
 ["ماده ۱۲ قانون آیین دادرسی مدنی","دعاوی مربوط به اموال غیرمنقول در دادگاه محل وقوع مال اقامه می‌شود."],
 ["ماده ۵۴ قانون آیین دادرسی مدنی","اگر دادخواست ناقص باشد، اخطار رفع نقص صادر می‌شود و خواهان ده روز برای رفع آن مهلت دارد."],
 ["ماده ۱۰۸ قانون آیین دادرسی مدنی","خواهان می‌تواند پیش از صدور حکم، تأمین خواسته و توقیف اموال خوانده را درخواست کند."],
 ["ماده ۳۰۶ قانون آیین دادرسی مدنی","مهلت واخواهی از حکم غیابی برای اشخاص مقیم ایران بیست روز از تاریخ ابلاغ واقعی است."],
 ["ماده ۴۲۶ قانون آیین دادرسی مدنی","اعاده دادرسی از طرق فوق‌العاده شکایت از احکام است و جهات آن در این ماده احصا شده است."],
 ["ماده ۱۴ قانون مجازات اسلامی","مجازات‌های مقرر در این قانون چهار قسم است: حد، قصاص، دیه و تعزیر."],
 ["ماده ۱۲۰ قانون مجازات اسلامی","هرگاه وقوع جرم یا برخی از شرایط آن یا شرایط مسئولیت کیفری مورد شبهه یا تردید قرار گیرد و دلیلی بر نفی آن یافت نشود، حسب مورد جرم یا شرط مذکور ثابت نمی‌شود (قاعده درء)."],
 ["ماده ۱۵۶ قانون مجازات اسلامی","هرگاه شخصی در مقام دفاع از نفس، عرض، ناموس، مال یا آزادی خود یا دیگری در برابر هرگونه تجاوز یا خطر فعلی یا قریب‌الوقوع، با رعایت شرایط قانونی، مرتکب رفتاری شود که طبق قانون جرم محسوب می‌شود، مجازات نمی‌شود."],
 ["ماده ۴۴۸ قانون مجازات اسلامی","دیه مقدر، مال معینی است که در شرع مقدس به سبب جنایت غیرعمدی بر نفس، عضو یا منفعت، یا جنایت عمدی در مواردی که به هر جهتی قصاص ندارد، مقرر شده است."],
 ["ماده ۵۱ قانون کار","ساعت کار کارگران در شبانه‌روز نباید از هشت ساعت تجاوز نماید؛ ساعت کار هفتگی ۴۴ ساعت است."],
 ["ماده ۶۴ قانون کار","مرخصی استحقاقی سالانه کارگران با استفاده از مزد و احتساب چهار روز جمعه، جمعاً یک ماه است؛ یعنی ۲۶ روز کاری."],
 ["ماده ۱۴۸ قانون کار","کارفرمایان کارگاه‌های مشمول قانون کار مکلف‌اند بر اساس قانون تأمین اجتماعی، نسبت به بیمه نمودن کارگران واحد خود اقدام نمایند."],
 ["ماده ۲۷ قانون کار","فسخ قرارداد کار از سوی کارفرما در صورت قصور کارگر یا نقض آیین‌نامه‌های انضباطی، پس از تذکرات کتبی و اعلام نظر مثبت شورای اسلامی کار یا انجمن صنفی و در صورت نبودن آن‌ها نظر مثبت هیأت تشخیص ممکن است؛ در این صورت کارگر مستحق حق سنوات به میزان یک ماه آخرین حقوق به نسبت هر سال سابقه خدمت است."],
 ["ماده ۳۸ قانون کار","برای انجام کار مساوی که در شرایط مساوی در یک کارگاه انجام می‌شود باید به زن و مرد مزد مساوی پرداخت شود؛ تبعیض در تعیین میزان مزد بر اساس سن، جنس، نژاد و قومیت و اعتقادات سیاسی و مذهبی ممنوع است."],
 ["ماده ۱۰ مکرر قانون تملک آپارتمان‌ها","شارژ معوق اول با اظهارنامه حاوی مبلغ و ریز بدهی مطالبه می‌شود؛ پس از ده روز از ابلاغ، قطع خدمات مشترک و سپس اجراییه اداره ثبت ممکن است. دام: قطع خدمات پیش از اظهارنامه و مهلت ده‌روزه مبنای قانونی ندارد."],
 ["بند الف ماده ۱۷ قانون حمایت از خانواده و جوانی جمعیت","مرخصی زایمان زنان شاغل بخش دولتی و غیردولتی ۹ ماه تمام با پرداخت تمام حقوق و فوق‌العاده‌های مرتبط است و در دوقلو و بیشتر ۱۲ ماه می‌شود؛ حداکثر دو ماه از آن در ماه‌های پایانی بارداری قابل استفاده است."],
 ["ماده ۶۷ قانون تأمین اجتماعی","کمک بارداری (غرامت دستمزد ایام بارداری) برای بیمه‌شده زن با دست‌کم ۶۰ روز سابقه پرداخت حق بیمه در یک سال پیش از زایمان و به شرط کار نکردن در آن دوره پرداخت می‌شود."],
 ["ماده ۱۴ قانون صدور چک","دستور عدم پرداخت فقط با ادعای مفقودی، سرقت، جعل یا تحصیل چک از راه کلاهبرداری، خیانت در امانت یا جرم دیگر ممکن است؛ دستوردهنده ظرف یک هفته باید گواهی تقدیم شکایت را به بانک بدهد، وگرنه بانک وجه را به دارنده می‌پردازد."],
 ["ماده واحده قانون عیدی کارگران","عیدی یک سال کار کامل معادل ۶۰ روز آخرین مزد است، با سقف ۹۰ روز حداقل مزد روزانه قانونی؛ کارکرد کمتر از یک سال به نسبت مدت حساب می‌شود و عرف کارگاه اگر بیشتر بدهد معتبر است."] ,
 ["ماده ۱۱۷۴ قانون مدنی","هر یک از ابوین که طفل تحت حضانت او نیست حق ملاقات طفل خود را دارد و تعیین زمان و مکان ملاقات با دادگاه است. دام: نپرداختن نفقه یا مهریه، حق ملاقات را قطع نمی‌کند."],
 ["ماده ۵۴ قانون حمایت خانواده","مسئول حضانت اگر مانع ملاقات طفل با اشخاص ذی‌حق شود، بار اول به جزای نقدی درجه هشت و در صورت تکرار به حداکثر همان مجازات محکوم می‌شود."],
 ["ماده ۲۴ قانون نحوه اجرای محکومیت‌های مالی","مستثنیات دین حصری است: منزل در شأن عرفی در حالت اعسار، اثاثیه ضروری، آذوقه، کتب و ابزار علمی، ابزار کار لازم برای امرار معاش، تلفن مورد نیاز و ودیعه اجاره با شرایطش؛ مازاد بر شأن و ضرورت قابل توقیف است."],
 ["ماده ۱۵۹ قانون کار","رأی هیأت تشخیص ظرف ۱۵ روز از ابلاغ در هیأت حل اختلاف قابل اعتراض است و رأی هیأت حل اختلاف قطعی و لازم‌الاجراست؛ شکایت از آن فقط از حیث نقض قانون در دیوان عدالت اداری ممکن است."],
 ["ماده ۷۴۰ قانون مجازات اسلامی","سرقت رایانه‌ای (ماده ۱۲ قانون جرایم رایانه‌ای): ربودن داده‌های متعلق به دیگری از سامانه رایانه‌ای یا مخابراتی، حبس ۹۱ روز تا دو سال یا جزای نقدی دارد؛ تحصیل مال از این راه کلاهبرداری رایانه‌ای ماده ۷۴۱ است."],
 ["ماده ۶۷۹ قانون مدنی","موکل هر وقت بخواهد می‌تواند وکیل را عزل کند، مگر اینکه وکالت وکیل یا عدم عزل او در ضمن عقد لازمی شرط شده باشد. دام: وکالت بلاعزل سند مالکیت نیست و با فوت موکل پایان می‌یابد (ماده ۶۷۸)."],
 ["ماده ۶۶۷ قانون مدنی و رأی وحدت رویه ۸۴۷","وکیل باید مصلحت موکل را رعایت کند؛ عبارت «به هر قیمت ولو به خود» در وکالتنامه به قیمت متعارف تفسیر می‌شود و فروش مال به ثمن بخس، فضولی و بدون تنفیذ موکل محکوم به بطلان است. معامله پیش از وکالتنامه از این رأی بیرون است."],
 ["تبصره ۴ ماده ۷ قانون کار","به کارگران قرارداد موقت، مزایای پایان کار به نسبت مدت کارکرد و به مأخذ هر سال یک ماه آخرین مزد پرداخت می‌شود؛ کارکرد کمتر از یک سال هم به نسبت ماه‌ها سنوات دارد."],
 ["ماده ۳۱ قانون کار","در بازنشستگی و ازکارافتادگی کلی کارگر، کارفرما مکلف است علاوه بر مستمری تأمین اجتماعی، به نسبت هر سال سابقه خدمت مبلغی معادل ۳۰ روز مزد به کارگر بپردازد."],
 ["تبصره ۲ ماده ۱ قانون الزام به ثبت رسمی معاملات اموال غیرمنقول","مالیات و حق‌الثبت و حق‌التحریر وکالت بلاعزل انتقال مالکیت ملک معادل سند رسمی انتقال است؛ اگر ظرف نه ماه از تنظیم وکالتنامه ملک منتقل شود، سند انتقال بدون پرداخت مجدد مالیات نقل‌وانتقال و حق‌الثبت تنظیم می‌شود."],
 ["ماده ۳ قانون نحوه اجرای محکومیت‌های مالی","اگر وصول محکوم‌به ممکن نشود، محکوم‌علیه به تقاضای محکوم‌له تا اجرای حکم، پذیرفته شدن اعسار یا جلب رضایت او حبس می‌شود؛ اما اقامه دعوای اعسار با صورت کلیه اموال ظرف سی روز پس از ابلاغ اجراییه، مانع حبس است مگر دعوا مسترد یا به حکم قطعی رد شود."],
 ["ماده ۱۱ قانون نحوه اجرای محکومیت‌های مالی","در صورت ثبوت اعسار، دادگاه با لحاظ درآمد و معیشت ضروری مدیون مهلت مناسب می‌دهد یا بدهی را قسط‌بندی می‌کند. دام: اعسار بدهی را پاک نمی‌کند و نپرداختن اقساط در موعد، طبق ماده ۱۸ می‌تواند به حبس برگردد."],
 ["ماده ۴۴۹ قانون مجازات اسلامی","ارش دیه غیرمقدر است؛ میزانش در شرع تعیین نشده و دادگاه با لحاظ نوع و کیفیت جنایت، تأثیر آن بر سلامت مجنی‌علیه و میزان خسارت، با جلب نظر کارشناس آن را تعیین می‌کند."],
 ["ماده ۴۸۸ قانون مجازات اسلامی","مهلت پرداخت دیه از زمان وقوع جنایت است، نه صدور حکم: عمد موجب دیه یک سال قمری، شبه‌عمد دو سال قمری و خطای محض سه سال قمری، مگر به نحو دیگری تراضی شده باشد."],
 ["ماده ۶۱۴ قانون مجازات اسلامی (تعزیرات)","ضرب‌وجرح عمدی منجر به نقصان، شکستن یا از کار افتادن عضو، مرض دائمی یا فقدان حس و منفعت، در نبود قصاص و با شرط اخلال در نظم و امنیت یا بیم تجری، حبس درجه شش و با درخواست مجنی‌علیه دیه دارد؛ جرح با اسلحه یا چاقو بدون این ضایعات، سه ماه تا یک سال حبس دارد (اصلاحی ۱۳۹۹)."],
 ["ماده ۴ قانون روابط موجر و مستأجر","تخلیه و تحویل مورد اجاره موکول به استرداد ودیعه یا تضمین به مستأجر یا سپردن آن به دایره اجراست. دام: موجر مدعی خسارت یا اجاره‌بهای معوق نمی‌تواند خودش از ودیعه کم کند؛ باید هم‌زمان با تودیع وجه، گواهی تسلیم دادخواست مطالبه ضرر و زیان به میزان ادعا را به دایره اجرا بدهد تا فقط همان مبلغ تا رأی دادگاه نگه داشته شود."],
 ["ماده ۲ قانون روابط موجر و مستأجر (اصلاحی ۱۴۰۳)","در قرارداد اجاره باید مدت، مبلغ اجاره‌بها و مبلغ قرض‌الحسنه (ودیعه) صریحاً قید شود و قرارداد در سامانه ثبت الکترونیک اسناد یا سامانه ثبت معاملات املاک و مستغلات کشور ثبت شود؛ پس از تأیید موجر، مستأجر و دو شاهد مورد اطمینان طرفین، کد رهگیری صادر می‌شود. اصلاحیه از قانون ساماندهی بازار زمین، مسکن و اجاره‌بها (۱۴۰۳) است."],
 ["مواد ۸۶۸ تا ۸۷۰ قانون مدنی","مالکیت ورثه نسبت به ترکه پس از ادای حقوق و دیون آن مستقر می‌شود. ترتیب پرداخت پیش از تقسیم: قیمت کفن و حقوق متعلق به اعیان ترکه مثل مال مرهون، دیون و واجبات مالی متوفی، وصیت تا یک‌سوم ترکه و در پایان تقسیم باقی‌مانده میان وراث. دام: مهریه همسر جزو دیون است و پیش از تقسیم پرداخت می‌شود، جدا از سهم‌الارث او."],
 ["مواد ۲۲۵ و ۲۲۶ قانون امور حسبی","دیون متوفی بعد از هزینه کفن و دفن و هزینه‌های ضروری حفظ و اداره ترکه، از ترکه پرداخت می‌شود. ورثه ملزم نیستند غیر از ترکه چیزی به بستانکاران بدهند و اگر ترکه برای همه دیون کافی نباشد، میان بستانکاران با رعایت حق تقدم و به نسبت طلبشان تقسیم می‌شود."],
 ["مواد ۲۴۸ تا ۲۵۰ قانون امور حسبی","قبول ترکه یعنی هر وارث به نسبت سهم خود مسئول ادای دیون است، مگر ثابت کند دیون متوفی از ترکه بیشتر بوده یا ترکه بدون تقصیر او تلف شده و باقی‌مانده کافی نیست. رد ترکه باید ظرف یک ماه از اطلاع وارث از فوت، بدون شرط و کتبی یا شفاهی به دادگاه اعلام شود؛ رد نکردن در این مهلت در حکم قبول است."]
].map(([front,back])=>({id:cardId(front,back),front,back}));
/* شناسه کارت از متن خودش ساخته می‌شود، نه شماره ردیف: اگر کارتی اصلاح یا با کارت
   دیگری جایگزین شود، وضعیت لایتنر کارت قبلی به آن نمی‌رسد و از جعبه اول شروع می‌کند؛
   کارت‌های دست‌نخورده وضعیتشان را نگه می‌دارند. */
function cardId(front,back){const t=front+'\n'+back;let h1=5381,h2=52711;
 for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);
  h1=((h1<<5)+h1+c)>>>0;h2=((h2<<5)-h2+c)>>>0}
 return 'c'+h1.toString(36)+'-'+h2.toString(36)+'-'+t.length}
const BOX_DAYS=[0,1,3,7,15,30];
function flashState(){const st=store.get('lawtica-flash',{});
 /* انتقال یک‌باره وضعیت قدیمی (کلید شماره ردیف) به شناسه متنی، تا پیشرفت کاربر پاک نشود */
 const legacy=Object.keys(st).filter(k=>/^\d+$/.test(k));
 if(legacy.length){for(const k of legacy){const c=CARDS[+k];
   if(c&&!st[c.id])st[c.id]=st[k];delete st[k]}
  store.set('lawtica-flash',st)}
 return st}
function dueCards(){const st=flashState(),now=Date.now();
 return CARDS.filter(c=>{const s=st[c.id];return !s||s.due<=now})}
let flashQueue=[],flashIdx=0,flashFlipped=false;
window.viewFlash=function(){
 flashQueue=dueCards().sort(()=>Math.random()-.5);flashIdx=0;
 const st=flashState();const boxes=[0,0,0,0,0,0];
 CARDS.forEach(c=>boxes[(st[c.id]||{}).box||0]++);
 $('#view').innerHTML=`<section><div class="sec-head"><h2>🃏 فلش‌کارت مواد قانونی</h2>
 <p>مرور لایتنر: کارت‌هایی که بلدی دیرتر برمی‌گردند، کارت‌های سخت زودتر. امروز ${fa(flashQueue.length)} کارت برای مرور داری.</p></div>
 <div class="filters">${boxes.map((n,i)=>`<span class="chip">جعبه ${fa(i+1)}: ${fa(n)} کارت</span>`).join('')}</div>
 <div id="flash-box"></div></section>`;
 drawFlash()};
function drawFlash(){const el=$('#flash-box');if(!el)return;flashFlipped=false;
 if(flashIdx>=flashQueue.length){el.innerHTML=`<div class="qcard score"><h2>🎉 مرور امروز تمام شد!</h2>
  <p>فردا کارت‌های سررسیدشده دوباره اینجا هستند.</p>
  <button class="btn" onclick="viewFlash()">مرور دوباره</button></div>`;return}
 const c=flashQueue[flashIdx];
 el.innerHTML=`<div class="flashcard" onclick="flipFlash()">
  <span class="qnum">کارت ${fa(flashIdx+1)} از ${fa(flashQueue.length)}</span>
  <h2>${c.front}</h2><p class="hint" id="flash-hint">برای دیدن پاسخ روی کارت بزن</p>
  <div id="flash-back" style="display:none"><p style="line-height:2.2;font-size:1.08rem">${c.back}</p></div></div>
 <div class="prow" id="flash-actions" style="display:none;max-width:560px;margin:16px auto">
  <button class="btn" onclick="gradeFlash(true)">✅ بلدم</button>
  <button class="btn ghost" onclick="gradeFlash(false)">🔁 هنوز نه</button></div>`}
window.flipFlash=function(){if(flashFlipped)return;flashFlipped=true;
 $('#flash-back').style.display='';$('#flash-hint').style.display='none';
 $('#flash-actions').style.display='flex'};
window.gradeFlash=function(know){const c=flashQueue[flashIdx];const st=flashState();
 const box=know?Math.min(5,((st[c.id]||{}).box||0)+1):0;
 st[c.id]={box,due:Date.now()+BOX_DAYS[box]*864e5};store.set('lawtica-flash',st);
 flashIdx++;drawFlash()};

/* ---------- سه ماشین‌حساب جدید ---------- */
function extraCalcs(){return `
<div class="calc"><h3>👷 مطالبات کارگری</h3>
 <p class="sub">حقوق معوقه، اضافه‌کاری، سنوات، عیدی و مرخصی استفاده‌نشده طبق قانون کار.</p>
 <label>آخرین مزد ثابت ماهانه (تومان، بدون مزایای رفاهی)</label><input id="lb-salary" inputmode="numeric" placeholder="مثلاً ۱۵٬۰۰۰٬۰۰۰">
 <div class="row2"><div><label>ماه‌های حقوق معوقه</label><input id="lb-months" type="number" min="0" step="0.5" value="0" inputmode="numeric"></div>
 <div><label>ساعات اضافه‌کاری</label><input id="lb-ot" type="number" min="0" value="0" inputmode="numeric"></div></div>
 <div class="row2"><div><label>سال‌های سابقه کار</label><input id="lb-years" type="number" min="0" step="0.5" value="0" inputmode="numeric"></div>
 <div><label>روزهای مرخصی استفاده‌نشده</label><input id="lb-leave" type="number" min="0" value="0" inputmode="numeric"></div></div>
 <label>عیدی پرداخت‌نشده (سال)</label><input id="lb-bonus" type="number" min="0" step="0.5" value="0" inputmode="numeric">
 <label>حداقل مزد ماهانه همان سال (تومان، برای سقف عیدی)</label><input id="lb-minwage" inputmode="numeric" placeholder="سقف عیدی هر سال: ۹۰ روز حداقل مزد">
 <button class="btn" onclick="calcLabor()">محاسبه مطالبات</button><div id="lb-out"></div>
 <p class="note">مبناها: اضافه‌کاری با ۴۰٪ اضافه بر مزد ساعتی (ماده ۵۹ قانون کار)؛ سنوات یک ماه آخرین مزد ثابت برای هر سال سابقه و به نسبت مدت کار برای سابقه زیر یک سال (ماده ۲۴)؛ عیدی معادل ۶۰ روز آخرین مزد ثابت با سقف ۹۰ روز حداقل مزد همان سال (قانون پرداخت عیدی)؛ مرخصی استحقاقی ۲۶ روز کاری در سال (ماده ۶۴). محاسبه تقریبی است و مزایا و حق بیمه جداگانه بررسی می‌شود.</p></div>

<div class="calc"><h3>⚖️ نیم‌عشر اجرایی</h3>
 <p class="sub">حق اجرای دولت در اجرای حکم دادگاه یا اجرای ثبت: پنج درصد مبلغ مورد اجرا.</p>
 <label>مبلغ محکوم‌به / مورد اجرا (تومان)</label><input id="ne-amount" inputmode="numeric" placeholder="مثلاً ۱۰۰٬۰۰۰٬۰۰۰">
 <label>مرجع اجرا</label><select id="ne-venue">
 <option value="court">اجرای حکم دادگاه</option>
 <option value="registry">اجرای ثبت (سند رسمی لازم‌الاجرا)</option></select>
 <label>وضعیت پرداخت</label><select id="ne-state">
 <option value="late">بعد از ده روز از ابلاغ اجراییه</option>
 <option value="early">ظرف ده روز از ابلاغ اجراییه پرداخت شد</option>
 <option value="settle">سازش طرفین پس از اجراییه</option></select>
 <button class="btn" onclick="calcNimOshr()">محاسبه نیم‌عشر</button><div id="ne-out"></div>
 <p class="note">مبناها: در اجرای حکم دادگاه، ماده ۱۵۸ قانون اجرای احکام مدنی (پنج درصد محکوم‌به) و ماده ۱۶۰ همان قانون (پرداخت ظرف ده روز: بدون حق اجرا؛ سازش: نصف حق اجرا؛ محکوم‌به تا بیست هزار ریال: بدون حق اجرا). در اجرای ثبت نرخ نیم‌عشر هم پنج درصد است، ولی سازش طرفین حکم جدا دارد: تبصره ماده ۱۳۱ قانون ثبت و تبصره ۲ ماده ۱۵۸ آیین‌نامه اجرای مفاد اسناد رسمی (نصف حق اجرا)، نه ماده ۱۶۰ دادگاه. محاسبه تقریبی است.</p></div>

<div class="calc"><h3>🏛 هزینه دادرسی دعاوی مالی</h3>
 <p class="sub">بر اساس تعرفه خدمات قضایی ۱۴۰۵ (جدول شماره ۱۶ قانون بودجه ۱۴۰۵).</p>
 <label>مبلغ خواسته / مورد اعتراض (تومان)</label><input id="hd-amount" inputmode="numeric" placeholder="مثلاً ۵۰۰٬۰۰۰٬۰۰۰">
 <label>مرحله رسیدگی</label><select id="hd-stage">
 <option value="badvi">بدوی</option>
 <option value="tajdid">تجدیدنظر / واخواهی</option>
 <option value="farjam">فرجام‌خواهی / اعاده دادرسی / اعتراض ثالث</option></select>
 <button class="btn" onclick="calcCourtFee()">محاسبه هزینه دادرسی</button><div id="hd-out"></div>
 <p class="note">نرخ‌ها: بدوی تا ۲۰ میلیون تومان ۲٫۵٪ و نسبت به مازاد ۳٫۵٪؛ تجدیدنظر و واخواهی ۴٫۵٪ مبلغ مورد اعتراض؛ فرجام، اعاده دادرسی و اعتراض ثالث ۵٫۵٪. هزینه‌های جانبی مثل کارشناسی و ابلاغ جدا است و مبلغ نهایی هنگام ثبت دادخواست اعلام می‌شود.</p></div>`}
window.calcLabor=function(){const s=num($('#lb-salary').value);
 if(s<=0){$('#lb-out').innerHTML=resultBox('آخرین مزد ثابت ماهانه را درست وارد کن.');return}
 const months=num($('#lb-months').value),ot=num($('#lb-ot').value),years=num($('#lb-years').value),
 leave=num($('#lb-leave').value),bonus=num($('#lb-bonus').value),minWage=num($('#lb-minwage').value);
 const eidiYear=minWage>0?Math.min(2*s,3*minWage):2*s; /* ۶۰ روز آخرین مزد ثابت، حداکثر ۹۰ روز حداقل مزد */
 const hourly=s/220,daily=s/30;
 const rows=[['حقوق معوقه',s*months,''],['اضافه‌کاری (با ۴۰٪ اضافه)',hourly*1.4*ot,'ماده ۵۹ قانون کار'],
 ['سنوات پایان کار (به نسبت مدت کار)',s*years,'ماده ۲۴ قانون کار'],['عیدی پرداخت‌نشده',eidiYear*bonus,minWage>0?'۶۰ روز آخرین مزد ثابت با سقف ۹۰ روز حداقل مزد':'۶۰ روز مزد هر سال؛ سقف اعمال نشد'],
 ['مرخصی استفاده‌نشده',daily*leave,'ماده ۶۴ قانون کار']].filter(r=>r[1]>0);
 const total=rows.reduce((a,r)=>a+r[1],0);
 $('#lb-out').innerHTML=resultBox(rows.length?
  `<table>${rows.map(r=>`<tr><td>${r[0]}${r[2]?' <span class="hint">('+r[2]+')</span>':''}</td><td>${money(r[1])}</td></tr>`).join('')}
  <tr><td><b>جمع مطالبات</b></td><td><span class="big">${money(total)}</span></td></tr></table>
  <div class="note">مزد ساعتی مبنا: ${money(hourly)} (آخرین مزد ثابت ماهانه ÷ ۲۲۰ ساعت). ${bonus>0&&minWage<=0?'⚠️ حداقل مزد ماهانه وارد نشده، پس سقف ۹۰ روز حداقل مزد برای عیدی اعمال نشد و عیدی ممکن است کمتر از این عدد باشد. ':''}مزایای رفاهی در این برآورد نیست.</div>`
  :'دست‌کم یکی از موارد مطالبات را وارد کن.')};
window.calcNimOshr=function(){const a=num($('#ne-amount').value),st=$('#ne-state').value,venue=$('#ne-venue').value;
 if(a<=0){$('#ne-out').innerHTML=resultBox('مبلغ را درست وارد کن.');return}
 let fee=a*0.05,why=venue==='registry'?'پنج درصد مبلغ مورد اجرا در اجرای ثبت (نیم‌عشر اجرایی اسناد رسمی)':'پنج درصد مبلغ مورد اجرا (ماده ۱۵۸ قانون اجرای احکام مدنی)';
 if(st==='early'&&venue==='court'){fee=0;why='پرداخت ظرف ده روز از ابلاغ اجراییه دادگاه؛ حق اجرا گرفته نمی‌شود (ماده ۱۶۰ قانون اجرای احکام مدنی)'}
 if(st==='early'&&venue==='registry'){why='در اجرای ثبت، معافیت ده‌روزه ماده ۱۶۰ دادگاه جاری نیست؛ نیم‌عشر پنج درصد محاسبه شد، مگر بدهی پیش از صدور اجراییه پرداخت شده باشد'}
 if(st==='settle'&&venue==='court'){fee=a*0.025;why='سازش پس از اجراییه دادگاه؛ نصف حق اجرا (ماده ۱۶۰ قانون اجرای احکام مدنی)'}
 if(st==='settle'&&venue==='registry'){fee=a*0.025;why='سازش طرفین در اجرای ثبت؛ نصف حق اجرا طبق تبصره ماده ۱۳۱ قانون ثبت و تبصره ۲ ماده ۱۵۸ آیین‌نامه اجرای مفاد اسناد رسمی، جدا از ماده ۱۶۰ دادگاه'}
 if(a<=2000&&venue==='court'){fee=0;why='محکوم‌به بیست هزار ریال یا کمتر در اجرای حکم دادگاه حق اجرا ندارد (ماده ۱۶۰)'}
 $('#ne-out').innerHTML=resultBox(`نیم‌عشر اجرایی:<br><span class="big">${money(fee)}</span>
 <div class="note">${why}. مبلغ پرداختی بدهکار با احتساب نیم‌عشر: ${money(a+fee)}</div>`)};
window.calcCourtFee=function(){const a=num($('#hd-amount').value),st=$('#hd-stage').value;
 if(a<=0){$('#hd-out').innerHTML=resultBox('مبلغ خواسته را درست وارد کن.');return}
 let fee,rows;
 if(st==='badvi'){const cap=20000000,lo=Math.min(a,cap),hi=Math.max(0,a-cap);
  fee=lo*0.025+hi*0.035;
  rows=[['۲٫۵٪ × '+money(lo)+' (تا سقف ۲۰ میلیون تومان)',money(lo*0.025)]];
  if(hi>0)rows.push(['۳٫۵٪ × '+money(hi)+' (مازاد بر ۲۰ میلیون تومان)',money(hi*0.035)])}
 else if(st==='tajdid'){fee=a*0.045;rows=[['۴٫۵٪ × مبلغ مورد اعتراض '+money(a),money(fee)]]}
 else{fee=a*0.055;rows=[['۵٫۵٪ × مبلغ مورد اعتراض '+money(a),money(fee)]]}
 $('#hd-out').innerHTML=resultBox(`هزینه دادرسی:<br><span class="big">${money(fee)}</span>
 <div class="how"><b>چطور حساب شد؟</b><table>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div>
 <div class="note">تعرفه خدمات قضایی ۱۴۰۵ (جدول شماره ۱۶ قانون بودجه ۱۴۰۵)؛ دستمزد دفتر خدمات قضایی جداست و در ماشین‌حساب «تعرفه دفتر خدمات قضایی» همین صفحه آمده است. مبلغ نهایی هنگام ثبت دادخواست اعلام می‌شود.</div>`)};

/* ---------- اتصال به صفحه ---------- */
const origTools=window.viewTools;
window.viewTools=function(){origTools();
 const grid=document.querySelector('.calc-grid');
 if(grid)grid.insertAdjacentHTML('beforeend',extraCalcs());
 if(window.applyCompactTools)applyCompactTools()};
const origHome=window.viewHome;
window.viewHome=async function(){await origHome();
 const grid=document.querySelector('#view .grid');
 if(grid){grid.insertAdjacentHTML('beforeend',
 `<article class="card home-card" onclick="show('research')"><span class="lx-ic"><svg aria-hidden="true"><use href="#i-research"/></svg></span><h3>میز پژوهش حقوقی</h3><p>ارتباط سندها با دلیل ارتباط، پرونده من و مقایسه کنار هم</p></article>
  <article class="card home-card" onclick="show('flash')"><span class="lx-ic"><svg aria-hidden="true"><use href="#i-cards"/></svg></span><h3>فلش‌کارت مواد قانونی</h3><p>مرور لایتنر ماده‌های مهم؛ امروز ${fa(dueCards().length)} کارت سررسید شده</p></article>`);
  if(window.applyCompactHome)applyCompactHome()}
 const firstSection=document.querySelector('#view section');
 if(firstSection){const c=CARDS[Math.floor(Math.random()*CARDS.length)];
  firstSection.insertAdjacentHTML('afterend',
  `<section><div class="sec-head"><h2>🃏 فلش‌کارت امروز</h2>
   <a class="more" href="#/flash" onclick="show('flash')">مرور همه کارت‌ها ←</a></div>
   <div class="flashcard" onclick="this.querySelector('.fb').style.display='';this.querySelector('.fh').style.display='none'">
   <h2>${c.front}</h2><p class="hint fh">برای دیدن پاسخ روی کارت بزن</p>
   <p class="fb" style="display:none;line-height:2.2">${c.back}</p></div></section>`)}
};
const origShow=window.show;
window.show=function(v){
 if(v==='research'||v==='flash'){curView=v;
  document.querySelectorAll('#mainnav a').forEach(a=>a.classList.toggle('active',a.dataset.v===v));
  closeMenu(); /* دکمه منو (✕/aria-expanded) هم همگام می‌شود */
  $('#hero').style.display='none';
  if(v==='research'){const q=location.hash.split('?')[1]||'';
   viewResearch(Object.fromEntries(new URLSearchParams(q)))}
  else viewFlash();
  const view=$('#view');view.classList.remove('view-in');void view.offsetWidth;view.classList.add('view-in');
  animateCards(view);window.scrollTo({top:0,behavior:'instant'});return}
 origShow(v)};
addEventListener('hashchange',()=>{
 /* اگر همین حالا در همان نما هستیم دوباره رندر نکن (همگام‌سازی hash در
    show نباید رندر دوم بسازد)؛ لینک پژوهشی تازه با پارامتر استثناست. */
 /* فقط وقتی مبنای پژوهش عوض شده دوباره رندر کن؛ باز/بسته‌شدن کشوی سند (doc=)
    روی همان صفحه نباید پژوهش را از اول بسازد */
 if(location.hash.startsWith('#/research')&&
  (curView!=='research'||(window.lwHashParams&&
   lwHashParams().get('base')!==(research.base?research.base.kind+':'+research.base.id:null))))show('research');
 else if(location.hash.startsWith('#/flash')&&curView!=='flash')show('flash')});
if(location.hash.startsWith('#/research'))show('research');
else if(location.hash.startsWith('#/flash'))show('flash');
else if(curView==='home')show('home');
})();
