/* ---------- قوانین و مقررات (نمونه: قانون مدنی) ----------
   متن ماده‌ها از متن تنقیح‌شده قانون مدنی با اصلاحات بعدی؛ نکته‌های ساده و
   آزمونی نوشته لاوتیکا از متن خود ماده است. داده ماده‌ها تنبل بارگذاری می‌شود. */
(function(){
const NOTES={
1:{p:'قانون وقتی به رئیس‌جمهور می‌رسد، او پنج روز وقت دارد امضا و ابلاغ کند و دستور چاپش را بدهد؛ روزنامه رسمی هم باید ظرف ۷۲ ساعت منتشرش کند. اگر رئیس‌جمهور امضا نکرد، به دستور رئیس مجلس همان چاپ انجام می‌شود.',e:'دو مهلت را قاطی نکن: امضا و ابلاغ رئیس‌جمهور ۵ روز، انتشار روزنامه رسمی ۷۲ ساعت از ابلاغ. استنکاف رئیس‌جمهور مانع انتشار نیست؛ دستور رئیس مجلس جای آن را می‌گیرد.'},
2:{p:'قانون از روز چاپ فوراً اجرا نمی‌شود؛ پانزده روز بعد از انتشار در همه کشور لازم‌الاجرا است، مگر خود قانون زمان دیگری گفته باشد.',e:'مبدأ ۱۵ روز «انتشار» است، نه تصویب یا ابلاغ. استثنا فقط وقتی است که خود قانون ترتیب خاصی برای اجرا مقرر کرده باشد.'},
3:{p:'جای رسمی چاپ قانون، روزنامه رسمی است؛ انتشار در روزنامه یا سایت دیگر جای آن را نمی‌گیرد.',e:'انتشار معتبر قانون فقط در روزنامه رسمی است و مهلت ماده ۲ از همین انتشار حساب می‌شود.'},
4:{p:'قانون برای آینده است و به گذشته برنمی‌گردد؛ مگر خود قانون صریحاً گفته باشد که به قبل هم اثر دارد.',e:'اصل عطف‌به‌ماسبق نشدن قانون است؛ استثنای آن نیازمند تصریح خود قانون است، نه تفسیر قاضی.'},
5:{p:'هر کس در ایران زندگی می‌کند، ایرانی یا خارجی، تابع قانون ایران است؛ مگر قانون برای موردی استثنا گذاشته باشد.',e:'اصل سرزمینی بودن قوانین است. استثنای مهم آن احوال شخصیه اتباع خارجه در ماده ۷ است.'},
6:{p:'ایرانی هر جای دنیا که باشد، در نکاح و طلاق و اهلیت و ارث تابع قانون ایران است.',e:'احوال شخصیه ایرانی مقیم خارج تابع قانون ایران است؛ این اصل شخصی بودن قوانین احوال شخصیه است، در برابر اصل سرزمینی ماده ۵.'},
7:{p:'خارجی مقیم ایران در احوال شخصیه و اهلیت و ارث، در حدود معاهده‌های ایران با کشورش، تابع قانون کشور خودش است.',e:'دو قید را از دست نده: «مقیم خاک ایران» و «در حدود معاهدات». بدون معاهده، استناد به قانون متبوع کامل نیست.'},
8:{p:'ملک و مال غیرمنقولی که خارجی در ایران دارد، از هر جهت تابع قانون ایران است.',e:'در اموال غیرمنقول، قانون محل وقوع مال حاکم است؛ حتی اگر مالک خارجی باشد و موضوع به ارث او مربوط شود.'},
9:{p:'معاهده‌ای که طبق قانون اساسی میان ایران و کشور دیگر بسته شده، مثل خود قانون اعتبار دارد.',e:'مقررات عهود «در حکم قانون» است؛ پس در تعارض با قانون عادی، قاعده تعارض قوانین هم‌سطح اعمال می‌شود، نه برتری مطلق معاهده.'},
10:{p:'قرارداد خصوصی میان دو نفر معتبر و لازم‌الاتباع است، به شرطی که مخالف صریح قانون نباشد. یعنی اصل آزادی قراردادهاست.',e:'شرط نفوذ «مخالف صریح قانون نبودن» است؛ قرارداد مخالف قانون آمره نافذ نیست. اثر قرارداد هم اصولاً فقط میان طرفین و قائم‌مقام آن‌هاست، نه اشخاص ثالث.'},
190:{p:'هر معامله برای درست بودن چهار چیز می‌خواهد: قصد و رضای طرفین، اهلیت آن‌ها، موضوع معین، و مشروع بودن جهت معامله.',e:'هر چهار شرط «اساسی» است؛ نبود قصد یعنی بطلان، و جهت نامشروع فقط وقتی معامله را باطل می‌کند که در عقد تصریح شده باشد (ماده ۲۱۷).'},
219:{p:'عقدی که درست بسته شده، میان طرفین و قائم‌مقامشان لازم‌الاتباع است و فقط با توافق دو طرف (اقاله) یا علت قانونی فسخ می‌شود.',e:'اصل لزوم قراردادهاست؛ فسخ یک‌طرفه بدون خیار یا علت قانونی ممکن نیست. اقاله هم توافق بر برهم‌زدن است، نه فسخ.'},
301:{p:'اگر چیزی را که حقت نبوده، عمدی یا اشتباهی گرفتی، باید به مالکش برگردانی.',e:'عمد و اشتباه در اصل تکلیف به رد اثری ندارد؛ تفاوت آن‌ها در مسئولیت خسارت و منافع است، نه در اصل استرداد.'},
338:{p:'بیع یعنی مالک کردن یک عین معین در برابر عوض معلوم؛ مثل فروش خانه در برابر مبلغ مشخص.',e:'موضوع بیع «عین» است، نه منفعت یا حق؛ اجاره تملیک منفعت است و با بیع فرق دارد. عوض هم باید معلوم باشد.'},
724:{p:'حواله عقدی است که بدهی از دوش مدیون برداشته و به دوش شخص ثالث گذاشته می‌شود؛ مدیون محیل، طلبکار محتال و شخص ثالث محال‌علیه است.',e:'در حواله ذمه محیل بری و ذمه محال‌علیه مشغول می‌شود؛ با ضمان که ذمه ضامن به ذمه مدیون اضافه می‌شود اشتباه نگیر.'},
795:{p:'هبه یعنی مالی را مجانی به دیگری تملیک کنی؛ دهنده واهب، گیرنده متهب و مال مورد هبه عین موهوبه است.',e:'هبه عقد است و قبول متهب و قبض عین موهوبه می‌خواهد؛ صرف قصد بخشش بدون قبول و قبض، هبه کامل نیست.'},
808:{p:'اگر ملک قابل تقسیمی میان دو نفر مشترک باشد و یکی سهمش را به شخص سوم بفروشد، شریک دیگر حق شفعه دارد: می‌تواند همان قیمت را بدهد و سهم را خودش بردارد.',e:'شفعه فقط در مال غیرمنقول قابل تقسیم و میان دو شریک است؛ با سه شریک یا مال منقول، حق شفعه نیست. انتقال هم باید به قصد بیع باشد.'},
1146:{p:'طلاق خلع وقتی است که زن به علت کراهت از شوهر، مالی به او می‌دهد تا طلاق بگیرد؛ آن مال می‌تواند عین مهر، معادل آن یا بیشتر و کمتر باشد.',e:'در خلع کراهت از جانب زن است و بذل مال از طرف او؛ رجوع زن به بذل در ایام عده ممکن است و برای شوهر حق رجوع به زوجیت می‌آورد.'},
1257:{p:'هر کس ادعای حقی دارد باید آن را ثابت کند؛ خوانده هم اگر در دفاعش ادعای تازه‌ای کند که دلیل می‌خواهد، اثباتش با خودش است.',e:'بار اثبات با مدعی است؛ اما خوانده‌ای که ادعای مستقل مطرح می‌کند، نسبت به همان ادعا مدعی محسوب می‌شود.'}};
const CATS=['حقوقی','کیفری','خانواده','تجارت','ثبت','مالیاتی','کار و بیمه','اداری','بین‌الملل','متفرقه'];
let qv={art:10,tab:'text',q:'',chapOpen:false,loaded:false};
const en=()=>document.documentElement.lang==='en';
const T=(fa,enx)=>en()?enx:fa;
function arts(){return window.MADANI?window.MADANI.arts:[]}
function findArt(n){return arts().find(a=>a[0]===n)}
function artLabel(n){const s=String(n);return fa(s.replace('.5',' مکرر'))}
function loadData(cb){
 if(window.MADANI&&window.QVNOTES)return cb();
 const s=document.createElement('script');s.src='js/qavanin-madani.js?v=20261222qv1';
 s.onload=()=>{const n=document.createElement('script');n.src='js/qavanin-notes.js?v=20261222qv2';n.onload=()=>{Object.assign(NOTES,window.QVNOTES||{});cb()};n.onerror=cb;document.head.appendChild(n)};s.onerror=()=>{const el=document.querySelector('#qv-body');if(el)el.innerHTML='<div class="fallback">⚠️ متن قانون مدنی بارگذاری نشد؛ اتصال را بررسی کن و دوباره تلاش کن.</div>'};
 document.head.appendChild(s)}
window.viewQavanin=function(){
 const hp=lwHashParams();const a=parseFloat(hp.get('art'));if(a)qv.art=a;
 $('#view').innerHTML=`<section class="qv-sec"><div class="sec-head"><div>
  <span class="eyebrow">📜 ${T('نمونه آزمایشی','Prototype')}</span>
  <h2>${T('قوانین و مقررات','Laws & Regulations')}</h2>
  <p>${T('متن ماده‌به‌ماده قانون‌ها، با توضیح ساده و نکته آزمونی هر ماده. نمونه اول: قانون مدنی.','Article-by-article law texts with plain notes and exam tips. First sample: the Civil Code.')}</p></div></div>
  <div class="qv-search card">
   <input id="qv-q" type="search" placeholder="${T('جستجو در عنوان و متن قانون مدنی…','Search the Civil Code…')}" value="${esc(qv.q)}" oninput="qvSearch(this.value)">
   <div class="qv-jump"><input id="qv-jump" type="number" min="1" max="1335" placeholder="${T('شماره ماده','Article no.')}" onkeydown="if(event.key==='Enter')qvJump()">
   <button class="btn small" onclick="qvJump()">${T('برو به ماده','Go')}</button></div>
  </div>
  <div class="qv-chips">${CATS.map((c,i)=>`<button class="chip ${i===0?'on':''}" ${i===0?'':'disabled title="به‌زودی"'}>${c}${i===0?'':' · به‌زودی'}</button>`).join('')}</div>
  <div id="qv-body"><div class="skel"></div></div></section>`;
 loadData(drawQavanin)};
function drawQavanin(){
 const el=document.querySelector('#qv-body');if(!el||!window.MADANI)return;
 const total=arts().length,notes=Object.keys(NOTES).length;
 el.innerHTML=`
 <article class="card qv-law">
  <div class="qv-law-head"><span class="lx-ic"><svg aria-hidden="true"><use href="#i-scale"/></svg></span>
  <div><h3>قانون مدنی</h3><p>${T('مصوب ۱۳۰۷ تا ۱۳۱۴، با اصلاحات و الحاقات بعدی','Enacted 1307–1314, as amended')} · ${fa(total)} ${T('ماده','articles')}</p></div>
  <span class="tag">${T('حقوقی','Civil')}</span></div>
  <p class="qv-meta">${T('متن کامل ماده‌ها در این نمونه آمده است؛ توضیح ساده و نکته آزمونی فعلاً برای','Full article texts are included; plain and exam notes currently cover')} ${fa(notes)} ${T('ماده آماده است و بقیه مرحله‌ای اضافه می‌شود.','articles and grow in stages.')}</p>
  <div id="qv-results"></div>
  <h4 class="qv-h">${T('فصل‌ها و باب‌ها','Chapters')}</h4>
  <div class="${qv.chapOpen?'compact-scroll':''} qv-chaps">
   ${(qv.chapOpen?window.MADANI.chaps:window.MADANI.chaps.slice(0,6)).map(c=>
    `<button class="qv-chap" onclick="qvGo(${c[1]})"><span>${esc(c[0])}</span><small>${T('مواد','Arts.')} ${artLabel(c[1])} تا ${artLabel(c[2])}</small></button>`).join('')}
  </div>
  ${compactBar(qv.chapOpen,window.MADANI.chaps.length,6,'qvToggleChaps()')}
 </article>
 <article class="card qv-art" id="qv-art"></article>`;
 drawArt();if(qv.q)qvSearch(qv.q,true)}
function drawArt(){
 const el=document.querySelector('#qv-art');if(!el)return;
 const list=arts();let i=list.findIndex(a=>a[0]===qv.art);if(i<0)i=0;
 const a=list[i],note=NOTES[a[0]];
 const tabBtn=(k,label)=>`<button class="chip ${qv.tab===k?'on':''}" onclick="qvTab('${k}')">${label}</button>`;
 let body='';
 if(qv.tab==='plain')body=note?`<p>${esc(note.p)}</p>`:`<p class="qv-none">💡 ${T('توضیح ساده این ماده در نمونه هنوز آماده نشده است.','Plain note for this article is not ready in the prototype yet.')}</p>`;
 else if(qv.tab==='exam')body=note?`${note.s?`<span class="tag">${esc(note.s)}</span>`:''}<p>${esc(note.e)}</p>`:`<p class="qv-none">🎯 ${T('نکته آزمونی این ماده در نمونه هنوز آماده نشده است.','Exam tip for this article is not ready in the prototype yet.')}</p>`;
 else body=`<p class="qv-text">${esc(a[2]).replace(/\n/g,'<br>')}</p>`;
 el.innerHTML=`
  <div class="qv-art-head"><div><span class="tag">${esc(a[1])}</span>
  <h3>${T('ماده','Article')} ${artLabel(a[0])} ${T('قانون مدنی','')}</h3></div>
  <div class="qv-art-tools">
   <button class="btn ghost small" onclick="qvCopy()">${T('کپی ماده','Copy')}</button>
   <button class="btn ghost small" onclick="qvShare()">${T('اشتراک','Share')}</button>
  </div></div>
  <div class="qv-tabs">${tabBtn('text','📜 '+T('متن رسمی','Official text'))}${tabBtn('plain','💡 '+T('به زبان ساده','Plain'))}${tabBtn('exam','🎯 '+T('نکته آزمونی','Exam tip'))}</div>
  <div class="qv-art-body" dir="rtl">${body}</div>
  <div class="qv-nav">
   <button class="btn ghost small" ${i===0?'disabled':''} onclick="qvGo(${list[i-1]?list[i-1][0]:a[0]})">→ ${T('ماده قبلی','Previous')}</button>
   <span>${fa(i+1)} / ${fa(list.length)}</span>
   <button class="btn ghost small" ${i===list.length-1?'disabled':''} onclick="qvGo(${list[i+1]?list[i+1][0]:a[0]})">${T('ماده بعدی','Next')} ←</button>
  </div>`;
 lwPatchHash({art:String(a[0])})}
window.qvToggleChaps=function(){qv.chapOpen=!qv.chapOpen;drawQavanin()};
window.qvTab=function(k){qv.tab=k;drawArt()};
window.qvGo=function(n){qv.art=n;qv.tab='text';drawArt();
 const el=document.querySelector('#qv-art');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})};
window.qvJump=function(){const v=parseFloat((document.querySelector('#qv-jump')||{}).value);
 if(!v)return;const a=findArt(v);if(a)qvGo(v);
 else alert('ماده‌ای با این شماره در قانون مدنی نیست.')};
window.qvSearch=function(q,keep){
 qv.q=q;const box=document.querySelector('#qv-results');if(!box||!window.MADANI)return;
 const s=String(q||'').trim();if(s.length<2){box.innerHTML='';return}
 const norm=x=>String(x).replace(/[ي]/g,'ی').replace(/[ك]/g,'ک').replace(/‌/g,' ');
 const ns=norm(s);
 const hits=arts().filter(a=>norm(a[2]).includes(ns)||norm(a[1]).includes(ns)||String(a[0])===s).slice(0,30);
 box.innerHTML=`<h4 class="qv-h">${T('نتیجه جستجو','Results')} (${fa(hits.length)}${hits.length===30?'+':''})</h4>`+
  (hits.length?`<div class="compact-scroll qv-hits">${hits.map(a=>
   `<button class="qv-chap" onclick="qvGo(${a[0]})"><span>${T('ماده','Article')} ${artLabel(a[0])}</span><small>${esc(a[2].slice(0,90))}…</small></button>`).join('')}</div>`
  :`<p class="qv-none">${T('ماده‌ای با این عبارت پیدا نشد.','No article matched.')}</p>`)};
window.qvCopy=function(){const a=findArt(qv.art);if(!a)return;
 const txt='ماده '+artLabel(a[0])+' قانون مدنی\n'+a[2]+'\nhttps://lawtica.ir/#/qavanin?art='+a[0];
 if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>alert('ماده کپی شد ✅'))};
window.qvShare=function(){const a=findArt(qv.art);if(!a)return;
 const url='https://lawtica.ir/#/qavanin?art='+a[0];
 if(navigator.share)navigator.share({title:'ماده '+artLabel(a[0])+' قانون مدنی',text:a[2].slice(0,180),url});
 else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>alert('لینک ماده کپی شد ✅'))};
})();
/* ورود مستقیم/تازه‌سازی روی #/qavanin: این ماژول بعد از اسکریپت اصلی می‌آید */
if(location.hash.startsWith('#/qavanin')&&window.show)window.show('qavanin');
