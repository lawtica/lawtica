/* Lawtica bilingual UI: Persian default, English interface.
   Legal reference documents stay in Persian; interface and explanations switch. */
(function(){
'use strict';
var KEY='lawtica-lang';
var lang='fa'; try{lang=localStorage.getItem(KEY)==='en'?'en':'fa';var q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='fa')lang=q}catch(e){}
var P=[
['لاوتیکا | آگاهی حقوقی با لاوتیکا','Lawtica | Legal Awareness with Lawtica'],
['آگاهی حقوقی با لاوتیکا','Legal awareness with Lawtica'],['لوگوی لاوتیکا','Lawtica logo'],['لاوتیکا','Lawtica'],
['منوی اصلی','Main menu'],['منو','Menu'],['جستجو در لاوتیکا','Search Lawtica'],['جستجو… مثلاً مهریه یا چک صیادی','Search… e.g. dowry or Sayad cheque'],['جستجو… مثلاً مهریه','Search… e.g. dowry'],['جستجو در مرجع','Search the reference'],['جستجو در مقاله‌ها…','Search articles…'],['جستجو','Search'],['همه بخش‌ها','All sections'],['پرجستجو:','Popular:'],
['شروع','Start'],['خانه','Home'],['صفحه اصلی و تازه‌ترین‌های لاوتیکا','Home page and the latest from Lawtica'],
['مشکل حقوقی داری؟','Have a legal problem?'],['مسئله حقوقی داری؟','Have a legal issue?'],['اول یاد بگیر، بعد اقدام کن','Learn first, then act'],
['چک، مهریه، اجاره، تصادف و موقعیت‌های روزمره به زبان ساده','Cheques, dowry, rent, accidents and everyday situations in plain language'],
['مقاله‌های ساده، مرجع آرای وحدت رویه و دیوان، نظریات مشورتی، نشست‌های قضایی، قوانین و اخبار حقوقی؛ همه داخل همین یک صفحه.','Plain-language articles, unified precedents, Administrative Court rulings, advisory opinions, judicial meetings, laws and legal news — all on this one page.'],
['چک برگشتی، مهریه، اجاره، تصادف، خرید اینترنتی… موقعیتت را انتخاب کن تا قدم بعدی را ساده بگوییم','Bounced cheque, dowry, rent, accident, online shopping… pick your situation and we will explain your next step simply'],
['شروع کن','Start'],['مرجع و پژوهش','Reference & research'],['مرجع حقوقی','Legal reference'],['قوانین، وحدت رویه، مشورتی، نشست‌ها و دیوان','Laws, unified precedents, advisory opinions, meetings and court rulings'],
['آرای دیوان عدالت','Administrative Court rulings'],['هیأت عمومی و هیأت‌های تخصصی دیوان عدالت اداری','General Board and specialized boards of the Administrative Court of Justice'],
['قانون، آیین‌نامه و بخشنامه','Laws, regulations & circulars'],['متن قوانین و مقررات با جستجوی کامل','Full text of laws and regulations with search'],
['قوانین خاص','Special laws'],['قوانین خاص منابع آزمون ارشد، وکالت و قضاوت با نکته آزمونی','Special laws for master’s, bar and judiciary exams, with exam notes'],
['آرای وحدت رویه','Unified precedents'],['هیأت عمومی دیوان عالی کشور؛ لازم‌الاتباع برای دادگاه‌ها','Supreme Court General Board; binding on courts'],
['نظریات مشورتی','Advisory opinions'],['اداره کل حقوقی قوه قضاییه','Legal Department of the Judiciary'],
['نشست‌های قضایی','Judicial meetings'],['نظر اکثریت و اقلیت قضات در مسائل حقوقی','Majority and minority views of judges on legal issues'],
['آرای دادگاه‌ها','Court judgments'],['آرای شعب دادگاه‌ها از سامانه ملی آرای قضایی','Judgments from the national judicial decisions system'],
['اخبار حقوقی','Legal news'],['خبرهای حقوقی و قضایی روز','Daily legal and judicial news'],['میز پژوهش','Research desk'],['ارتباط اسناد، مقایسه و پرونده منابع','Document links, comparison and source files'],
['مقاله‌ها','Articles'],['آموزش ساده و مستند حقوقی روزمره','Simple, sourced guidance on everyday law'],
['یادگیری و سرگرمی','Learn & play'],['فلش‌کارت','Flashcards'],['مرور ماده‌های مهم با روش لایتنر','Review key articles with the Leitner method'],
['کوییز حقوقی','Legal quiz'],['کوییز','Quiz'],['خودت را با سؤال‌های واقعی بسنج','Test yourself with real questions'],
['برنامه مطالعه و شمارش معکوس','Study plan & countdown'],['چند روز تا آزمون مانده و امروز چه بخوانی','Days left to the exam and what to study today'],
['بازی دادگاه لاوتیکا','Lawtica Court Game'],['بازی دادگاه','Court game'],['بازی','Game'],['پرونده شانسی، نقش شانسی و چند پایان','Random case, random role, multiple endings'],
['پرونده شانسی، نقش شانسی، قاضی با شخصیت و ۶ پایان متفاوت برای هر پرونده؛ همین حالا در مرورگر بازی کن','Random case, random role, a judge with character and 6 different endings per case; play now in your browser'],['شروع بازی','Play now'],
['شخصیت‌ها','Characters'],['قانون با قصه آدم‌های لاوتیکا','Law through the stories of Lawtica characters'],
['ابزارها','Tools'],['ابزار و چک‌لیست','Tools & checklists'],['ابزار','Tools'],['ماشین‌حساب‌ها و چک‌لیست کاربردی','Calculators and practical checklists'],
['نمونه‌فرم‌ها و قراردادها','Forms & contracts'],['دادخواست، شکواییه، اظهارنامه و قرارداد آماده دانلود','Ready-to-download petitions, complaints, notices and contracts'],
['هزینه و زمان مسیر دعوا','Case cost & timeline'],['هزینه دادرسی و بازه زمانی تقریبی مسیرها','Court fees and approximate timelines'],
['واژه‌نامه حقوقی','Legal glossary'],['معنی ساده اصطلاح‌ها با مثال و ماده مرتبط','Plain meanings with examples and related articles'],
['ردیاب پرونده من','My case tracker'],['مراحل پرونده‌ات فقط در مرورگر خودت','Your case stages, stored only in your browser'],
['چک‌کننده ریسک قرارداد','Contract risk checker'],['قبل از امضا، بندهای جاافتاده و عبارت‌های خطرناک را پیدا کن','Find missing clauses and risky wording before you sign'],
['اپ لاوتیکا','Lawtica app'],['دانلود اپ اندروید','Download Android app'],['دانلود اپ','Download app'],['مرجع، مقاله و ابزارها همیشه توی جیبت','Reference, articles and tools always in your pocket'],
['اپ اندروید لاوتیکا رسید!','The Lawtica Android app is here!'],['مرجع حقوقی، مقاله و ابزارها همیشه توی جیبت؛ حتی آفلاین','Legal reference, articles and tools always in your pocket — even offline'],
['بروزرسانی اپ','Update app'],['آخرین نسخه اپ را بررسی کن','Check the latest app version'],
['تلگرام','Telegram'],['اینستاگرام','Instagram'],['تغییر حالت شب و روز','Toggle dark and light mode'],['حالت شب / روز','Dark / light mode'],['🌙 حالت شب','🌙 Dark mode'],['☀️ حالت روز','☀️ Light mode'],
['انیمیشن توکای لاوتیکا','Lawtica toucan animation'],['لاوتیکا رو مثل اپ روی آیفونت نصب کن','Install Lawtica like an app on your iPhone'],['فهمیدم','Got it'],
['تازه‌ترین اسناد','Latest documents'],['دسترسی سریع','Quick access'],['مرجع','Reference'],['متن کامل','Full text'],['✕ بستن','✕ Close'],['بستن','Close'],
['مهریه','Dowry (mahr)'],['چک صیادی','Sayad cheque'],['ابطال مصوبه','Annulment of a regulation'],['تخلیه مستأجر','Tenant eviction'],['وحدت رویه','Unified precedent'],
['تازه‌ترین مقاله‌ها','Latest articles'],['همه مقاله‌ها ←','All articles →'],['ورود به مرجع ←','Open the reference →'],['ورود به بخش ←','Open section →'],['سند حقوقی','legal documents'],
['🆕 تازه‌ترین اسناد مرجع','🆕 Latest reference documents'],['همه','All'],['جستجوی پیشرفته','Advanced search'],['بدون این واژه‌ها','Without these words'],['شماره سند/دادنامه','Document / judgment number'],['از سال','From year'],['تا سال','To year'],
['در حال بارگذاری…','Loading…'],['مشاهدهٔ متن کامل ←','View full text →'],['· از جدیدترین به قدیمی‌ترین','· newest first'],['نتیجه‌ای یافت نشد.','No results found.'],['← قبلی','← Previous'],['بعدی →','Next →'],['نسخه منبع','Source version'],
['⚖ هیأت‌های تخصصی دیوان','⚖ Specialized boards'],['هیأت‌های تخصصی دیوان','Specialized boards'],['هیأت عمومی','General Board'],
['به زبان ساده','In plain language'],['💡 به زبان ساده','💡 In plain language'],['🎯 نکته آزمونی','🎯 Exam note'],['🎯 نکته آزمونی این ماده','🎯 Exam note for this article'],['متن سند','Document text'],['در حال آماده‌سازی','Being prepared'],
['نمایش همه','Show all'],['کمتر نشان بده','Show less'],['بستن فهرست','Collapse list'],['دسته‌بندی','Category'],['همه دسته‌ها','All categories'],
['خواندن مقاله‌ها','Read articles'],['🔁 دوباره','🔁 Again'],['↺ از اول','↺ Restart'],['سؤال','Question'],['پاسخ درست','Correct answer'],['پاسخ تو','Your answer'],['توضیح','Explanation'],['نتیجه','Result'],['امتیاز','Score'],['سؤال بعدی','Next question'],['سؤال قبلی','Previous question'],['پایان کوییز','Finish quiz'],
['محاسبه','Calculate'],['نتیجه محاسبه','Calculation result'],['تومان','toman'],['روز','days'],['ماه','months'],['سال','years'],['دقیقه','minutes'],
['ماشین‌حساب ارث','Inheritance calculator'],['ماشین‌حساب‌های حقوقی','Legal calculators'],['مهریه به نرخ روز','Dowry at today’s rate'],['مهلت‌شمار مهلت‌های قانونی','Legal deadline calculator'],['دیه نرخ ۱۴۰۵','Blood money (diya) rates 1405'],
['زن (زوجه)','Wife'],['شوهر (زوج)','Husband'],['ندارد','None'],['تعداد پسر','Number of sons'],['تعداد دختر','Number of daughters'],['پدر در قید حیات','Father alive'],['مادر در قید حیات','Mother alive'],['مبلغ ترکه (تومان)','Estate amount (toman)'],['محاسبه سهم‌ها','Calculate shares'],['بله','Yes'],['خیر','No'],['نه','No'],
['سکه','Coins'],['وجه نقد قدیمی','Old cash amount'],['تعداد سکه','Number of coins'],['قیمت هر سکه امامی (تومان)','Price per Emami coin (toman)'],['مبلغ مهریه در عقدنامه (تومان)','Dowry amount in marriage contract (toman)'],['سال عقد','Marriage year'],['محاسبه مهریه','Calculate dowry'],
['روز ابلاغ رأی','Judgment service day'],['نوع مهلت','Deadline type'],['محاسبه پایان مهلت','Calculate deadline'],
['چک‌لیست','Checklist'],['📋 کپی چک‌لیست','📋 Copy checklist'],['🖨 چاپ / ذخیره PDF','🖨 Print / save PDF'],['✅ کپی شد','✅ Copied'],['کپی شد ✓','Copied ✓'],['⚠️ کپی نشد','⚠️ Copy failed'],
['قدم بعدی تو','Your next step'],['شرایط و استثناها','Conditions & exceptions'],['مدارک لازم','Required documents'],['هشدار','Warning'],['نکته مهم','Important note'],['مثال','Example'],
['فرم','Form'],['دانلود','Download'],['کپی متن','Copy text'],['چاپ','Print'],['با راهنما پرش کن','Fill it with the guide'],['نام و نام خانوادگی','Full name'],['شماره تلفن همراهت چیست؟','What is your mobile number?'],['مثلاً: تهران','e.g. Tehran'],
['برنامه مطالعه','Study plan'],['شمارش معکوس','Countdown'],['روز مانده','days left'],['امروز چه بخوانی','What to study today'],
['تحلیل سند و قرارداد','Document & contract analysis'],['هزینه و زمان مسیر','Cost & timeline'],['واژه‌نامه تعاملی','Interactive glossary'],['کوییز روزانه','Daily quiz'],['ردیاب پرونده شخصی','Personal case tracker'],['تازه‌های قانون و رأی','New laws & rulings'],
['افزودن','Add'],['ویرایش','Edit'],['حذف','Delete'],['ذخیره','Save'],['انصراف','Cancel'],['مرحله','Stage'],['تاریخ','Date'],['یادداشت','Note'],
['قاضی','Judge'],['موکل تو','Your client'],['پایان پرونده','Case ending'],['شنیدن رأی 🔨','Hear the verdict 🔨'],['🏆 برد کامل','🏆 Full win'],['⚖️ برد نصفه','⚖️ Partial win'],['💔 باخت پرونده','💔 Case lost'],['🤝 صلح و سازش','🤝 Settlement'],['🚫 قرار رد دعوا','🚫 Dismissed'],['🌟 پایان مخفی: وکیل بااخلاق','🌟 Hidden ending: the ethical lawyer'],
['شبکه‌های اجتماعی لاوتیکا','Lawtica on social media'],['همه حقوق محفوظ است','All rights reserved'],
['بخش‌های لاوتیکا','Lawtica sections'],['موقعیت روزمره به زبان ساده؛ قانون چه می‌گوید و قدم بعدی چیست','everyday situations in plain language; what the law says and your next step'],['موقعیت روزمره؛ موقعیتت را انتخاب کن یا جستجو کن؛ به زبان ساده می‌گوییم قانون چه می‌گوید','everyday situations; pick yours or search; we explain the law in plain language'],['مرجع حقوقی لاوتیکا','Lawtica Legal Reference'],['قوانین خاص منابع آزمون، وحدت رویه، نظریات مشورتی، نشست‌های قضایی، قوانین، آرای دیوان و اخبار','exam special laws, unified precedents, advisory opinions, judicial meetings, laws, court rulings and news'],['مقاله ساده و مستند حقوقی روزمره','simple, sourced everyday-law articles'],['کوییز روزانه حقوقی','Daily legal quiz'],['هر روز ۱۰ سؤال حقوقی روزمره از بانک سؤال‌های لاوتیکا، بدون ثبت‌نام؛ سؤال‌های امروز برای همه','10 everyday legal questions daily from the Lawtica bank, no sign-up; today’s questions are the same for everyone'],['ابزارهای حقوقی','Legal tools'],['ماشین‌حساب‌های کاربردی؛ محاسبه تقریبی است و جای رأی دادگاه و مشاوره وکیل را نمی‌گیرد.','Practical calculators; results are estimates and do not replace a court ruling or a lawyer’s advice.'],['همه نمونه‌فرم‌ها و قراردادها','All forms & contracts'],['نمونه‌فرم، دادخواست و قرارداد آماده؛ دانلود متنی و چاپ رایگان.','ready forms, petitions and contracts; free text download and printing.'],['خانواده و مهریه','Family & dowry'],['چک و سفته','Cheques & promissory notes'],['ملک و اجاره','Property & rent'],['کیفری','Criminal'],['قراردادها','Contracts'],['کار و بیمه','Work & insurance'],['فضای مجازی','Online'],['موقعیت','situations'],['مقاله','articles'],['سؤال','questions'],
['دادگاه لاوتیکا','Lawtica Court'],['پرونده شانسی، نقش شانسی، قاضی با شخصیت!','Random case, random role, a judge with character!'],['هر انتخابت مسیر پرونده و پایانش رو عوض می‌کنه','Every choice changes the case and its ending'],['شخصیت‌های لاوتیکا','Lawtica characters'],['داستان‌های حقوقی ما با این خانواده پیش می‌رود.','Our legal stories unfold with this family.'],['عمو نادر','Uncle Nader'],['بزرگ خانواده؛ تجربه و آرامش','Head of the family; experience and calm'],['مواد قانونی','legal articles'],['مرور لایتنر: کارت‌هایی که بلدین دیرتر برمی‌گردند، کارت‌های سخت زودتر.','Leitner review: cards you know return later, hard cards sooner.'],['آزمونت را انتخاب کن تا بگوییم چند روز مانده و هر روز، هر درس چقدر از وقتت را بگیرد','Pick your exam to see the days left and how to split each day'],['یک سند را مبنا کن؛ سندهای مرتبط با دلیل ارتباط پیدا می‌شوند. منابع را در «پرونده من» جمع کن','Start from one document; related documents appear with their link reason. Collect sources in “My file”'],['قبل از امضا، متن قرارداد را اینجا بچسبان؛ بندهای جاافتاده و عبارت‌های خطرناکش را','Before signing, paste the contract here; we flag missing clauses and risky wording'],['جای خالی‌ها را','Fill the blanks'],['هر روز','every day'],['حساب کن','Calculate'],['نوع دعوا','Case type'],['مبلغ خواسته (تومان)','Claim amount (toman)'],['قبل از شروع، حدود هزینه دادرسی و زمان مسیر را بدان؛ تقریبی و وابسته به شرایط پرونده.','Before you start, see the approximate court fee and timeline; both depend on your case.'],
['فروردین','Farvardin'],['اردیبهشت','Ordibehesht'],['خرداد','Khordad'],['تیر','Tir'],['مرداد','Mordad'],['شهریور','Shahrivar'],['مهر','Mehr'],['آبان','Aban'],['آذر','Azar'],['دی','Dey'],['بهمن','Bahman'],['اسفند','Esfand']
];
P.sort(function(a,b){return b[0].length-a[0].length});
var originals=new WeakMap(), attrOriginals=new WeakMap();
function skip(el){return !el||el.closest&&el.closest('.dbody,.notebox,script,style,textarea,#detail .art-body,.form-body')}
function tr(s){var out=s;for(var i=0;i<P.length;i++){var fa=P[i][0];if(out.indexOf(fa)<0)continue;
  if(fa.length<=3){var re=new RegExp('(^|[^\\u0600-\\u06ff])'+fa.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=$|[^\\u0600-\\u06ff])','g');out=out.replace(re,'$1'+P[i][1])}
  else out=out.split(fa).join(P[i][1])}
 return out.replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)})}
function applyNode(n){
 if(n.nodeType===3){var p=n.parentElement;if(skip(p))return;
  if(!originals.has(n))originals.set(n,n.nodeValue);
  var orig=originals.get(n);var next=lang==='en'?tr(orig):orig;
  if(n.nodeValue!==next)n.nodeValue=next;return}
 if(n.nodeType!==1||skip(n))return;
 ['placeholder','aria-label','title','alt'].forEach(function(a){
  if(!n.hasAttribute||!n.hasAttribute(a))return;
  var store=attrOriginals.get(n);if(!store){store={};attrOriginals.set(n,store)}
  if(!(a in store))store[a]=n.getAttribute(a);
  var next=lang==='en'?tr(store[a]):store[a];
  if(n.getAttribute(a)!==next)n.setAttribute(a,next)});
}
function apply(root){
 root=root||document.body;if(!root)return;
 applyNode(root);
 var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
 var n;while((n=w.nextNode()))applyNode(n);
 document.title=lang==='en'?'Lawtica | Legal Awareness with Lawtica':'لاوتیکا | آگاهی حقوقی با لاوتیکا';
 var b=document.getElementById('langBtn');if(b){b.textContent=lang==='en'?'فارسی':'English';b.setAttribute('aria-label',lang==='en'?'Switch to Persian':'Switch to English')}
}
function setLang(next){
 lang=next==='en'?'en':'fa';
 try{localStorage.setItem(KEY,lang)}catch(e){}
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='en'?'ltr':'rtl';
 document.body.classList.toggle('lang-en',lang==='en');
 apply(document.body);
}
window.toggleLawticaLang=function(){setLang(lang==='en'?'fa':'en')};
function init(){
 var nav=document.querySelector('header .nav');
 if(nav&&!document.getElementById('langBtn')){
  var b=document.createElement('button');b.id='langBtn';b.type='button';b.className='lang-btn';
  b.onclick=window.toggleLawticaLang;
  var theme=document.getElementById('themeBtn');
  if(theme)nav.insertBefore(b,theme);else nav.appendChild(b);
 }
 setLang(lang);
 var pending=false;
 new MutationObserver(function(muts){
  if(pending)return;pending=true;
  requestAnimationFrame(function(){pending=false;apply(document.body)});
 }).observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
