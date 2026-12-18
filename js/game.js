/* دادگاه لاوتیکا — بازی تعاملی در سایت و اپ */
(function(){
'use strict';
var css=document.createElement('style');css.textContent=`
.g-wrap{max-width:760px;margin:0 auto;padding:6px 2px 30px}
.g-hero{text-align:center;padding:26px 18px;border-radius:26px;background:linear-gradient(160deg,rgba(120,92,228,.5),rgba(16,28,44,.75));border:1px solid rgba(190,170,255,.5);box-shadow:0 22px 50px rgba(60,35,160,.45)}
.g-hero h2{font-size:1.9rem;margin:6px 0}.g-hero p{opacity:.92}
.g-hammer{font-size:52px;display:inline-block;animation:gham 2.2s ease-in-out infinite;transform-origin:80% 90%}
@keyframes gham{0%,100%{transform:rotate(0)}12%{transform:rotate(-24deg)}22%{transform:rotate(6deg)}32%{transform:rotate(0)}}
.g-stats{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:16px 0}
.g-chip{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:7px 16px;font-weight:700}
.g-modes{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}
.g-mode{cursor:pointer;text-align:center;padding:20px 12px;border-radius:22px;border:1px solid rgba(190,170,255,.4);background:rgba(255,255,255,.06);transition:.25s;color:inherit;font-family:inherit}
.g-mode:hover{transform:translateY(-3px);background:rgba(120,92,228,.28)}
.g-mode b{font-size:1.15rem;display:block;margin:6px 0}.g-mode span{font-size:34px}
.g-card{background:linear-gradient(165deg,rgba(46,38,96,.92),rgba(13,18,38,.95));border:1px solid rgba(190,170,255,.4);border-radius:26px;padding:22px;box-shadow:0 24px 55px rgba(0,0,0,.5);animation:gIn .5s cubic-bezier(.2,.8,.25,1)}
@keyframes gIn{from{opacity:0;transform:translateY(26px) scale(.98)}to{opacity:1;transform:none}}
.g-who{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.g-who img{width:58px;height:58px;border-radius:50%;object-fit:cover;border:2px solid #9B85FF}
.g-who b{font-size:1.05rem}.g-who small{display:block;opacity:.75}
.g-txt{font-size:1.08rem;line-height:2;white-space:pre-line}
.g-react{margin-top:14px;padding:12px 16px;border-radius:16px;background:rgba(120,92,228,.22);border-inline-start:4px solid #9B85FF;line-height:1.9}
.g-choices{display:grid;gap:10px;margin-top:18px}
.g-ch{cursor:pointer;text-align:right;font-family:inherit;font-size:1rem;line-height:1.8;color:#EDEDED;padding:15px 18px;border-radius:18px;border:1px solid rgba(190,170,255,.45);background:rgba(255,255,255,.07);transition:.2s}
.g-ch:hover{background:rgba(120,92,228,.4);transform:translateX(-4px)}
.g-ch small{display:block;opacity:.75;font-size:.85rem}
.g-meter{display:flex;gap:14px;flex-wrap:wrap;margin:0 0 14px;font-weight:700}
.g-bar{flex:1;min-width:130px}.g-bar i{display:block;height:9px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden;margin-top:4px}
.g-bar i b{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#785CE4,#c4b2ff);transition:width .6s}
.g-timer{height:10px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden;margin:12px 0}
.g-timer b{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#ef4444);transition:width .2s linear}
.g-end{text-align:center}.g-end .big{font-size:64px}.g-end h3{font-size:1.6rem;margin:8px 0}
.g-tip{margin-top:16px;padding:14px 18px;border-radius:16px;background:rgba(52,211,153,.14);border:1px solid rgba(52,211,153,.45);line-height:1.9;text-align:right}
.g-btn{cursor:pointer;font-family:inherit;font-weight:800;font-size:1rem;color:#fff;border:0;border-radius:999px;padding:13px 28px;background:linear-gradient(135deg,#785CE4,#5B3FD4);box-shadow:0 12px 30px rgba(90,60,210,.5);margin:8px 4px 0}
.g-btn.ghost{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.3);box-shadow:none}
.g-ends{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:12px}
.g-medal{padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.25);opacity:.45}
.g-medal.on{opacity:1;background:rgba(245,197,66,.2);border-color:#f5c542}
@media(max-width:560px){.g-modes{grid-template-columns:1fr}.g-hero h2{font-size:1.55rem}}
/* V-01 light theme: hero/card stay a dark courtroom with pinned light text in both
   themes (was ~1.2:1 in light); mode/chip surfaces lighten outside the card */
.g-hero,.g-card{color:#EDEDED}
.g-hero{background:linear-gradient(160deg,rgba(91,63,212,.94),rgba(16,28,44,.97))}
.g-card .g-btn.ghost{color:#EDEDED}
html[data-theme="light"] .g-mode{background:rgba(255,255,255,.8);border-color:rgba(90,70,180,.4);color:#16233A}
html[data-theme="light"] .g-mode:hover{background:rgba(120,92,228,.18)}
html[data-theme="light"] .g-chip{background:rgba(255,255,255,.8);border-color:rgba(90,70,180,.35);color:#241d4d}
.g-card .g-chip,html[data-theme="light"] .g-card .g-chip{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.25);color:#EDEDED}
.g-ch:focus-visible,.g-btn:focus-visible,.g-mode:focus-visible{outline:3px solid #f5c542;outline-offset:2px}
`;document.head.appendChild(css);

var JUDGES=[
 {id:'strict',name:'قاضی سخت‌گیر',desc:'اشتباه کوچیک رو نمی‌بخشه؛ دقیق و رسمی باش.',img:'assets/characters/kamran.jpg',mod:-1},
 {id:'kind',name:'قاضی مهربون',desc:'به انصاف و صداقت اهمیت می‌ده؛ راستش رو بگو.',img:'assets/characters/mahtab.jpg',mod:1},
 {id:'evidence',name:'قاضی مدرک‌محور',desc:'فقط سند و دلیل قبول داره؛ حرف بدون مدرک یعنی هیچ.',img:'assets/characters/soheil.jpg',mod:0}
];
var RANKS=[[0,'کارآموز وکالت'],[150,'وکیل تازه‌کار'],[400,'وکیل باتجربه'],[800,'وکیل پایه یک'],[1400,'قاضی دیوان عالی']];
function load(){try{return JSON.parse(localStorage.getItem('lawtica-game')||'{}')}catch(e){return{}}}
function save(s){try{localStorage.setItem('lawtica-game',JSON.stringify(s))}catch(e){}}
function rank(p){var r=RANKS[0][1];RANKS.forEach(function(x){if(p>=x[0])r=x[1]});return r}
function fa(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})}

/* ---------- پرونده ۱: وکیل خواهان، چک برگشتی عمو نادر ---------- */
var CASE1={
 id:'check',title:'چک برگشتی عمو نادر',role:'وکیل خواهان',icon:'🧾',
 tip:'نکته حقوقی: چک در حکم سند لازم‌الاجراست؛ با عین چک و گواهی عدم پرداخت می‌شه از اجرای ثبت اجرائیه گرفت (مشروط به گواهی تطابق امضا از بانک). مبدأ خسارت تأخیر تأدیه هم تاریخ مندرج در چکه، نه تاریخ برگشت (ماده ۲ قانون صدور چک و رأی وحدت رویه ۸۱۲).',
 endings:{win:'🏆 برد کامل',half:'⚖️ برد نصفه',lose:'💔 باخت پرونده',settle:'🤝 صلح و سازش',dismiss:'🚫 قرار رد دعوا',secret:'🌟 پایان مخفی: وکیل بااخلاق'},
 start:'intro',
 nodes:{
 intro:{who:'عمو نادر',img:'assets/characters/uncle-nader.jpg',sub:'موکل تو',
  text:'عمو نادر با چشم‌های خیس اومده دفترت:\n«پسرم، ۳۰۰ میلیون به کامران قرض دادم، یه چک داد دستم. رفتم بانک، گفت حسابش خالیه! پول بازنشستگی‌م بود...»\nچک سررسیدش دو ماه پیشه و گواهی عدم پرداخت هم گرفته.',
  choices:[
   {t:'چک و گواهی عدم پرداخت رو بررسی کن',s:2,goto:'checkdoc',r:'آفرین، اول مدرک. چک در سامانه صیاد ثبت شده و گواهی عدم پرداخت کامله.'},
   {t:'همون لحظه به کامران زنگ بزن و تهدیدش کن',s:-2,goto:'call',r:'کامران گوشی رو قطع کرد و از فردا جواب نمی‌ده. قاضی‌ها از تهدید خوششون نمیاد.'},
   {t:'به عمو نادر بگو صبر کنه، شاید خودش بده',s:-3,goto:'wait',r:'دو هفته گذشت و کامران مغازه‌ش رو به اسم برادرش زد! حالا وصول سخت‌تر شد.'}]},
 checkdoc:{who:'رها',img:'assets/characters/raha.jpg',sub:'همکار دفتر',
  text:'رها پرونده رو ورق می‌زنه:\n«چک صیادیه، ثبت شده، گواهی عدم پرداخت هم داریم. دو راه داریم: اجرای ثبت مستقیم، یا دادگاه و تأمین خواسته برای توقیف اموالش.»',
  choices:[
   {t:'اجرای ثبت؛ سریع و بدون دادگاه',s:3,goto:'registry',r:'اجرای ثبت اخطار فرستاد. کامران فهمید قضیه جدیه.'},
   {t:'دادگاه + تأمین خواسته و توقیف حساب',s:3,goto:'court1',r:'قاضی قرار تأمین خواسته صادر کرد و حساب کامران توقیف شد؛ البته دادگاه ممکنه برای صدور قرار، خسارت احتمالی هم بخواد. فقط ۴۰ میلیون توی حساب بود.'},
   {t:'اول یه اظهارنامه رسمی بفرست',s:1,goto:'notice',r:'اظهارنامه رسید. کامران جواب داد: «پول ندارم، قسطی می‌دم.»'}]},
 call:{who:'کامران',img:'assets/characters/kamran.jpg',sub:'خوانده پرونده',
  text:'کامران پیام داده:\n«وکیل عمو نادری؟ من اصلاً ازش پول نگرفتم! چک رو برای ضمانت داده بودم.»\nداره داستان می‌سازه...',
  choices:[
   {t:'مدرک جمع کن: پیام‌ها و رسید انتقال پول',s:2,goto:'evidence',r:'رسید انتقال ۳۰۰ میلیون و پیام تشکر کامران پیدا شد. داستانش خراب شد.'},
   {t:'بدون مدرک برو دادگاه',s:-2,goto:'court1',r:'توی دادگاه کامران همون داستان ضمانت رو گفت و قاضی ابرو بالا انداخت.'}]},
 wait:{who:'رها',img:'assets/characters/raha.jpg',sub:'همکار دفتر',
  text:'رها عصبانیه:\n«مغازه رو منتقل کرده! ولی هنوز یه ماشین به اسمشه. اگه سریع تأمین خواسته بگیریم، ماشین رو توقیف می‌کنیم.»',
  choices:[
   {t:'فوری تأمین خواسته و توقیف ماشین',s:2,goto:'court1',r:'ماشین توقیف شد. کامران تازه فهمید بازی تموم نشده.'},
   {t:'بذار ببینیم چی می‌شه',s:-4,goto:'dismiss',r:'ماشین هم فروخته شد. دیگه مالی برای توقیف نموند...'}]},
 notice:{who:'کامران',img:'assets/characters/kamran.jpg',sub:'خوانده پرونده',
  text:'کامران پیشنهاد داده: ماهی ۱۰ میلیون قسط، بدون خسارت تأخیر.\nعمو نادر می‌گه: «من پولم رو می‌خوام، ولی دادگاه هم خسته‌م می‌کنه...»',
  choices:[
   {t:'صلح کن؛ اقساط با سند رسمی و ضامن',s:2,goto:'settle',r:'با سند رسمی و ضامن، اقساط محکم شد. عمو نادر خیالش راحت شد.'},
   {t:'رد کن و برو برای وصول کامل + خسارت',s:1,goto:'court1',r:'کامران شونه بالا انداخت: «پس توی دادگاه می‌بینمت.»'}]},
 registry:{who:'کامران',img:'assets/characters/kamran.jpg',sub:'خوانده پرونده',
  text:'کامران سراسیمه اومده دفتر:\n«آقا وکیل، آبروم رفت! ۲۰۰ میلیون نقد می‌دم، بقیه رو ببخشید، پرونده رو ببندیم.»',
  choices:[
   {t:'قبول کن؛ ۲۰۰ میلیون نقد بهتر از دادگاه طولانیه',s:1,goto:'half',r:'عمو نادر قبول کرد. پول رسید، ولی ۱۰۰ میلیون و خسارتش سوخت.'},
   {t:'نه؛ کل مبلغ + خسارت تأخیر، یا اجرا ادامه داره',s:3,goto:'court1',r:'کامران رنگش پرید. اجرای ثبت داره اموالش رو شناسایی می‌کنه.'},
   {t:'پیشنهاد متقابل: کل مبلغ در سه قسط با ضامن',s:2,goto:'settle',r:'کامران قبول کرد. سه قسط با ضامن و سند رسمی بسته شد.'}]},
 evidence:{who:'رها',img:'assets/characters/raha.jpg',sub:'همکار دفتر',
  text:'مدرک‌ها کاملن: چک صیادی، گواهی عدم پرداخت، رسید انتقال، پیام تشکر کامران.\nرها می‌گه: «حالا وقت جلسه دادگاهه. آماده‌ای؟»',
  choices:[{t:'بریم دادگاه ⚖️',s:1,goto:'court1',r:'جلسه شروع شد. قاضی پرونده رو باز کرد.'}]},
 court1:{who:'قاضی',judge:true,sub:'جلسه دادگاه',
  text:'قاضی عینکش رو جابه‌جا می‌کنه:\n«وکیل خواهان، خواسته‌تون دقیقاً چیه؟»\n⏰ فقط چند ثانیه وقت داری!',
  timed:15,timeout:{t:'سکوت',s:-3,goto:'court2',r:'قاضی اخم کرد: «وکیل، خوابید؟» جلسه بد شروع شد.'},
  choices:[
   {t:'اصل چک ۳۰۰ میلیون + خسارت تأخیر از سررسید + هزینه دادرسی',s:3,goto:'court2',r:'قاضی سر تکون داد: «خواسته روشنه.»'},
   {t:'فقط اصل پول، خسارت نمی‌خوایم',s:0,goto:'court2',r:'عمو نادر زیر لب گفت: «خسارتم چی؟»'},
   {t:'هرچی دادگاه صلاح بدونه',s:-2,goto:'court2',r:'قاضی: «دادگاه وکیل شما نیست، آقا.»'}]},
 court2:{who:'کامران',img:'assets/characters/kamran.jpg',sub:'خوانده پرونده',
  text:'کامران بلند می‌شه:\n«قاضی، این چک ضمانتی بود! اصلاً قرضی در کار نبوده!»\nهمه نگاه‌ها به توئه.',
  choices:[
   {t:'رسید انتقال پول و پیام تشکرش رو نشون بده',s:3,goto:'surprise',r:'قاضی پیام رو خوند و به کامران نگاه کرد: «این چیه پس؟»'},
   {t:'بگو چک به‌خودی‌خود دلیل بدهیه',s:2,goto:'surprise',r:'چک اماره اشتغال ذمه صادرکننده‌ست؛ اگه ادعا می‌کنه ضمانتی بوده، اثبات خلافش با خودشه.'},
   {t:'از عمو نادر بخواه خودش توضیح بده',s:-1,goto:'surprise',r:'عمو نادر هول شد و تاریخ‌ها رو قاطی کرد. کامران لبخند زد.'}]},
 surprise:{who:'رها',img:'assets/characters/raha.jpg',sub:'غافلگیری!',
  text:'وسط جلسه پیام رها می‌رسه:\n«یه چیزی پیدا کردم! کامران هفته پیش یه آپارتمان به اسم زنش خریده، با پول نقد! ولی... مدرکش رو از یه منبع غیررسمی گرفتم.»\nانتخاب اخلاقی: ازش استفاده می‌کنی؟',
  choices:[
   {t:'نه؛ فقط با مدرک قانونی جلو می‌ریم',s:2,ethics:1,goto:'final',r:'قاضی به صداقتت احترام گذاشت. پرونده‌ات تمیز موند.'},
   {t:'توی دادگاه رو کن و غافلگیرش کن',s:1,goto:'final',r:'کامران جا خورد، ولی قاضی پرسید این اطلاعات رو از کجا آوردی...'}]},
 final:{who:'قاضی',judge:true,sub:'رأی دادگاه',
  text:'قاضی چکش رو می‌زنه:\n«ختم رسیدگی اعلام می‌شود.»\nسکوت سنگینی توی سالنه...',
  choices:[{t:'شنیدن رأی 🔨',s:0,goto:'__end',r:''}]},
 settle:{who:'عمو نادر',img:'assets/characters/uncle-nader.jpg',sub:'صلح',
  text:'عمو نادر لبخند می‌زنه:\n«خدا خیرت بده پسرم، بدون دادگاه و دعوا پولم برمی‌گرده.»',
  choices:[{t:'پایان پرونده',s:0,goto:'__end',flag:'settle',r:''}]},
 half:{who:'عمو نادر',img:'assets/characters/uncle-nader.jpg',sub:'برد نصفه',
  text:'۲۰۰ میلیون رسید. عمو نادر می‌گه: «همینه دیگه... کاش کاملش رو می‌گرفتیم.»',
  choices:[{t:'پایان پرونده',s:0,goto:'__end',flag:'half',r:''}]},
 dismiss:{who:'قاضی',judge:true,sub:'قرار دادگاه',
  text:'مالی برای توقیف نمونده و کامران هم ناپدید شده. پرونده عملاً به بن‌بست خورد.',
  choices:[{t:'پایان پرونده',s:0,goto:'__end',flag:'dismiss',r:''}]}
 },
 judgeEnd:function(sc,flags){
  if(flags.settle)return'end:settle';
  if(flags.half)return'end:half';
  if(flags.dismiss)return'end:dismiss';
  if(sc>=11&&flags.ethics)return'end:secret';
  if(sc>=9)return'end:win';
  if(sc>=5)return'end:half';
  return'end:lose';
 }
};

/* ---------- پرونده ۲: قاضی، تخلیه مستأجر ---------- */
var CASE2={
 id:'evict',title:'تخلیه خانه رها',role:'قاضی دادگاه',icon:'🏠',
 tip:'نکته حقوقی: بعد از پایان مدت، تخلیه با سند رسمی از اجرای ثبت و با سند عادیِ دارای شرایط ماده ۲ (از جمله امضای دو شاهد) به دستور مقام قضایی انجام می‌شه؛ اجرای دستور هم منوط به تودیع ودیعه نزد دایره اجراست (مواد ۲ تا ۴ قانون روابط موجر و مستأجر ۱۳۷۶).',
 endings:{win:'🏆 رأی عادلانه',half:'⚖️ رأی نصفه‌نیمه',lose:'💔 رأی کنارگذاشته‌شده',settle:'🤝 صلح طرفین',dismiss:'🚫 رد دعوا',secret:'🌟 پایان مخفی: قاضی افسانه‌ای'},
 start:'intro',
 nodes:{
 intro:{who:'رها',img:'assets/characters/raha.jpg',sub:'خواهان — موجر',
  text:'تو قاضی‌ای. رها، صاحب‌خانه، شکایت کرده:\n«قرارداد اجاره تموم شده، مستأجر سه ماهه تخلیه نمی‌کنه و اجاره هم نمی‌ده!»\nمستأجر، کامران، سرش رو پایین انداخته.',
  choices:[
   {t:'قرارداد اجاره رو بررسی کن',s:2,goto:'contract',r:'قرارداد عادیه، امضای دو شاهد داره و مدت تموم شده.'},
   {t:'بدون بررسی شرایط قرارداد، دستور تخلیه فوری بده',s:-3,goto:'appeal',r:'کامران ادعای حق و تمدید مطرح کرد؛ دستور فوری جای رسیدگی ماهوی به اختلاف رو نمی‌گیره.'},
   {t:'اول حرف مستأجر رو بشنو',s:2,goto:'tenant',r:'کامران: «کارم رو از دست دادم، ودیعه‌م رو هم نمی‌ده که برم!»'}]},
 contract:{who:'کامران',img:'assets/characters/kamran.jpg',sub:'خوانده — مستأجر',
  text:'کامران می‌گه:\n«قاضی، ودیعه‌م ۲۰۰ میلیونه. خانم رها می‌گه اول تخلیه کن، بعد پولت رو می‌دم. با چی خونه بگیرم؟»',
  choices:[
   {t:'تخلیه پس از تودیع ودیعه نزد دایره اجرا',s:3,goto:'surprise2',r:'هم قانونیه هم عادلانه؛ اجرای دستور منوط به تودیع ودیعه‌ست. هر دو طرف ساکت شدن.'},
   {t:'اول تخلیه، ودیعه بعداً',s:-1,goto:'surprise2',r:'کامران: «پس من آواره می‌شم قاضی!»'},
   {t:'پیشنهاد صلح: یک ماه مهلت + ودیعه کامل',s:2,goto:'settle2',r:'رها فکر کرد... کامران هم. شاید بشه.'}]},
 tenant:{who:'کامران',img:'assets/characters/kamran.jpg',sub:'خوانده — مستأجر',
  text:'کامران اشک توی چشماشه:\n«سه ماه اجاره عقبم، قبول. ولی ودیعه‌م دست خانم رهاست. اونو بده، همین هفته می‌رم.»',
  choices:[
   {t:'قرارداد و ودیعه رو بررسی کن',s:2,goto:'contract',r:'ودیعه ۲۰۰ میلیون در قرارداد ثبت شده.'},
   {t:'حکم تخلیه + پرداخت اجاره‌های عقب‌افتاده',s:1,goto:'surprise2',r:'رها خوشحال شد، کامران سرش رو گرفت.'}]},
 surprise2:{who:'رها',img:'assets/characters/raha.jpg',sub:'غافلگیری!',
  text:'یهو رها یه برگه رو می‌کنه:\n«قاضی، این تعهدنامه‌ست؛ کامران امضا کرده اگه دیر تخلیه کنه روزی ۵ میلیون خسارت بده!»\nکامران: «اونو مجبورم کردن امضا کنم!»\n⏰ تصمیم سریع!',
  timed:15,timeout:{t:'سکوت',s:-2,goto:'final2',r:'جلسه به هم ریخت و طرفین شروع کردن به داد و بیداد.'},
  choices:[
   {t:'اعتبار شرط رو بررسی کن؛ مبلغ وجه التزام قابل تعدیل نیست',s:2,goto:'final2',r:'درسته؛ طبق ماده ۲۳۰ قانون مدنی حاکم نمی‌تونه وجه التزام معتبر رو کم یا زیاد کنه، مگر خود شرط باطل یا نامشروع باشه.'},
   {t:'بدون بررسی اعتبار و شرایط شرط، کل خسارت رو قبول کن',s:0,goto:'final2',r:'کامران: «حتی نپرسیدی مجبورم کردن یا نه!»'},
   {t:'خسارت رو کامل رد کن',s:-1,goto:'final2',r:'رها: «پس امضا و تعهد هیچ ارزشی نداره؟»'}]},
 settle2:{who:'رها و کامران',img:'assets/characters/raha.jpg',sub:'مذاکره صلح',
  text:'رها: «یک ماه مهلت می‌دم، ودیعه رو هم روز تخلیه می‌دم.»\nکامران: «قبول، ولی اجاره عقب‌افتاده رو از ودیعه کم کن.»\nهر دو به تو نگاه می‌کنن.',
  choices:[
   {t:'صلح‌نامه رو رسمی ثبت کن',s:3,goto:'__end',flag:'settle',r:'هر دو امضا کردن و با لبخند رفتن.'},
   {t:'نه، رأی قضایی صادر می‌کنم',s:0,goto:'final2',r:'فضا دوباره سنگین شد.'}]},
 appeal:{who:'دادگاه',img:'assets/characters/mahtab.jpg',sub:'رسیدگی ماهوی',
  text:'دستور تخلیه فوری برای وقتیه که شرایط شکلی قرارداد و پایان مدت روشنه؛ با ادعای حق و اختلاف ماهوی، پرونده باید رسیدگی ماهوی بشه.\nهنوز می‌تونی پرونده رو درست جمع کنی.',
  choices:[
   {t:'بررسی کامل قرارداد و ودیعه',s:2,goto:'contract',r:'حالا پرونده روی ریل درست افتاد.'},
   {t:'روی دستور خودت پافشاری کن',s:-3,goto:'__end',flag:'lose',r:'دستور بدون احراز شرایط، در رسیدگی ماهوی کنار گذاشته شد.'}]},
 final2:{who:'تو، قاضی',img:'assets/characters/kamran.jpg',sub:'صدور رأی',
  text:'چکش توی دستته. رأی نهایی رو صادر کن:',
  choices:[
   {t:'تخلیه پس از تودیع ودیعه + محاسبه اجاره عقب‌افتاده با توافق یا حکم',s:3,ethics:1,goto:'__end',r:'رأیی متعادل و قانونی؛ کسر از ودیعه فقط با توافق یا احراز بدهی ممکنه.'},
   {t:'فقط تخلیه فوری، بدون ودیعه',s:-2,goto:'__end',r:'کامران اعتراض می‌کنه...'},
   {t:'رد دعوای رها',s:-3,goto:'__end',flag:'dismiss',r:'رها مبهوت موند: «قرارداد تموم شده بود!»'}]}
 },
 judgeEnd:function(sc,flags){
  if(flags.settle)return'end:settle';
  if(flags.dismiss)return'end:dismiss';
  if(flags.lose)return'end:lose';
  if(sc>=10&&flags.ethics)return'end:secret';
  if(sc>=8)return'end:win';
  if(sc>=4)return'end:half';
  return'end:lose';
 }
};

/* ---------- پرونده ۳: وکیل خواهان، خرید اینترنتی سورنا ---------- */
var CASE3={
 id:'onlineshop',title:'هدفون اشتباهی سورنا',role:'وکیل خواهان',icon:'🛒',
 tip:'نکته حقوقی: در خرید از راه دور، مصرف‌کننده حداقل ۷ روز کاری از تاریخ تسلیم کالا حق انصراف بدون جریمه و بدون ارائه دلیل داره و تنها هزینه‌اش هزینه بازپس‌فرستادن کالاست (مواد ۳۷ و ۳۸ قانون تجارت الکترونیکی)؛ اما اگه فروشنده کالای دیگری غیر از موضوع معامله بفرسته، هزینه ارجاع با خود فروشنده‌ست (ماده ۴۱) و شرط «کالای فروخته‌شده پس گرفته نمی‌شود» خلاف این فصل، مؤثر نیست (ماده ۴۶). البته حق انصراف برای بعضی کالاها و خدمات خاص طبق آیین‌نامه اجرا نمی‌شه (بند د ماده ۳۸).',
 endings:{win:'🏆 برد کامل',half:'⚖️ برد نصفه',lose:'💔 باخت پرونده',settle:'🤝 صلح و سازش',dismiss:'🚫 قرار رد دعوا',secret:'🌟 پایان مخفی: وکیل بااخلاق'},
 start:'intro',
 nodes:{
 intro:{who:'سورنا',img:'assets/characters/sorena.jpg',sub:'موکل تو',
  text:'سورنا با یه جعبه هدفون اومده دفترت:\n«از یه فروشگاه اینترنتی هدفون مدل X خریدم، ۸ میلیون. امروز رسید، بازش کردم دیدم مدل Y فرستادن؛ ارزون‌تر و بی‌کیفیت‌تر! زنگ زدم، گفتن کالای فروخته‌شده پس گرفته نمی‌شه، تازه اگه هم پس بگیریم ۲۰ درصد کم می‌کنیم!»\nکالا دیروز تحویل داده شده.',
  choices:[
   {t:'سفارش، فاکتور و مشخصات کالای ارسالی رو بررسی کن',s:2,goto:'orderdoc',r:'سفارش و فاکتور مدل X رو نشون می‌ده، ولی کالای رسیده مدل Y ـه. فروشنده هم قبل از معامله هیچ اعلامی درباره ارسال کالای مشابه نکرده بود.'},
   {t:'همون لحظه توی شبکه‌های اجتماعی فروشگاه رو رسوا کن',s:-2,goto:'shame',r:'پستت وایرال شد، ولی فروشنده گفت: «حالا دیگه اصلاً جواب نمی‌دیم، برو شکایت کن.» مدرک‌ها هم هنوز جمع نشده.'},
   {t:'به سورنا بگو هدفون رو استفاده کنه، شاید عادت کنه',s:-3,goto:'used',r:'یه هفته گذشت و سورنا هدفون رو استفاده کرد. حالا برگردوندنش و اثبات وضعیت اولیه‌اش سخت‌تر شده.'}]},
 orderdoc:{who:'رها',img:'assets/characters/raha.jpg',sub:'همکار دفتر',
  text:'رها می‌گه:\n«دو نکته داریم: یکی حق انصراف ۷ روز کاری خرید از راه دور، یکی هم اینکه اصلاً کالای دیگری غیر از موضوع معامله فرستادن. کدوم مسیر رو می‌ریم؟»',
  choices:[
   {t:'مطالبه رسمی: ارجاع کالای اشتباه با هزینه فروشنده و استرداد کامل وجه',s:3,goto:'seller',r:'نامه رسمی رسید. فروشنده فهمید قانون رو بلدی: کالای غیر از موضوع معامله ارجاع داده می‌شه و هزینه ارجاعش با تأمین‌کننده‌ست.'},
   {t:'فقط به حق انصراف استناد کن و هزینه برگشت رو قبول کن',s:1,goto:'seller',r:'حق انصراف درسته، ولی وقتی کالای اشتباه فرستادن، چرا سورنا هزینه برگشت بده؟ یه امتیاز رو از دست دادی.'},
   {t:'اول یه پیام دوستانه بفرست، ببین چی می‌گن',s:1,goto:'offer',r:'فروشنده جواب داد: «به‌جای پول، اعتبار خرید می‌دیم؛ تازه ۲۰ درصد هم کم می‌شه.»'}]},
 shame:{who:'سهیل',img:'assets/characters/soheil.jpg',sub:'مدیر فروشگاه اینترنتی',
  text:'سهیل، مدیر فروشگاه، پیام داده:\n«پست رو پاک کن، شاید یه کاری برات بکنیم. وگرنه ما هم ازت شکایت می‌کنیم!»',
  choices:[
   {t:'مدرک‌ها رو کامل کن: سفارش، فاکتور، عکس کالا و مکاتبه‌ها',s:2,goto:'orderdoc',r:'حالا پرونده‌ات روی مدرکه، نه هیاهو. سفارش مدل X و کالای رسیده مدل Y ـه.'},
   {t:'بدون مدرک کافی برو دادگاه',s:-2,goto:'court1',r:'توی دادگاه سهیل گفت: «اصلاً ثابت کن چی سفارش داده بودی!» و تو دستت خالیه.'}]},
 used:{who:'رها',img:'assets/characters/raha.jpg',sub:'همکار دفتر',
  text:'رها سرش رو تکون می‌ده:\n«استفاده از کالا کار رو سخت کرد، ولی هنوز اصل ماجرا سر جاشه: مدل اشتباه فرستادن. باید سریع اقدام کنیم و از این به بعد کالا رو نگه داریم.»',
  choices:[
   {t:'فوری مطالبه رسمی با استناد به ارسال کالای اشتباه',s:2,goto:'seller',r:'نامه رفت. فروشنده دیگه نمی‌تونه بگه موضوع رو نمی‌دونسته.'},
   {t:'بذار یه ماه دیگه هم بگذره',s:-4,goto:'dismiss',r:'زمان گذشت، مکاتبه‌ها گم شد و اثبات ماجرا عملاً ناممکن شد...'}]},
 offer:{who:'سهیل',img:'assets/characters/soheil.jpg',sub:'مدیر فروشگاه اینترنتی',
  text:'سهیل پیشنهاد داده: اعتبار خرید به‌جای پول نقد، با کسر ۲۰ درصد.\nسورنا می‌گه: «من پولم رو می‌خوام، نه اعتبار فروشگاهی که بهم کالای اشتباه داده!»',
  choices:[
   {t:'رد کن؛ استرداد عین مبلغ و ارجاع کالا با هزینه فروشنده',s:2,goto:'court1',r:'سهیل شونه بالا انداخت: «پس دادگاه.» ولی قانون با توئه.'},
   {t:'قبول کن؛ اعتبار خرید بهتر از دردسره',s:0,goto:'half',r:'سورنا اعتبار گرفت، ولی ۲۰ درصد پولش سوخت و مجبور شد از همون فروشگاه خرید کنه.'}]},
 seller:{who:'سهیل',img:'assets/characters/soheil.jpg',sub:'مدیر فروشگاه اینترنتی',
  text:'سهیل زنگ زده:\n«آقا وکیل، مدل Y هم مشابه همونه، فرقی نداره! توی سایت هم نوشتیم کالای فروخته‌شده پس گرفته نمی‌شه و مشتری قبول کرده.»',
  choices:[
   {t:'کالای مشابه فقط وقتی مجازه که قبل یا حین معامله اعلام شده باشه؛ شرط خلاف قانون هم مؤثر نیست',s:3,goto:'court1',r:'سکوت اون‌ور خط... سهیل گفت: «توی دادگاه می‌بینمت.» ولی حرف قانون روشنه.'},
   {t:'قبول کن که مشابهه و پرونده رو ببند',s:-3,goto:'half',r:'سورنا با هدفون ارزون‌تر موند و پول مدل گرون‌تر رو داده بود.'},
   {t:'پیشنهاد متقابل: ارسال مدل X یا استرداد کامل، با هزینه ارجاع فروشنده',s:2,goto:'settle',r:'سهیل قبول کرد: مدل درست رو می‌فرسته و کالای اشتباه رو با هزینه خودش پس می‌گیره.'}]},
 court1:{who:'قاضی',judge:true,sub:'جلسه دادگاه',
  text:'قاضی پرونده رو باز می‌کنه:\n«وکیل خواهان، خواسته‌تون دقیقاً چیه؟»\n⏰ فقط چند ثانیه وقت داری!',
  timed:15,timeout:{t:'سکوت',s:-3,goto:'court2',r:'قاضی اخم کرد: «وکیل، آماده نیستید؟» جلسه بد شروع شد.'},
  choices:[
   {t:'ارجاع کالای اشتباه با هزینه فروشنده و استرداد عین مبلغ پرداختی',s:3,goto:'court2',r:'قاضی سر تکون داد: «خواسته روشن و مستنده.»'},
   {t:'فقط عذرخواهی فروشگاه رو می‌خوایم',s:-2,goto:'court2',r:'سورنا زیر لب گفت: «پولم چی پس؟»'},
   {t:'هرچی دادگاه صلاح بدونه',s:-2,goto:'court2',r:'قاضی: «دادگاه وکیل شما نیست.»'}]},
 court2:{who:'سهیل',img:'assets/characters/soheil.jpg',sub:'خوانده پرونده',
  text:'سهیل بلند می‌شه:\n«قاضی، مشتری موقع خرید قوانین سایت رو قبول کرده: پس گرفتن نداریم، کسر ۲۰ درصد هم داریم!»\nهمه نگاه‌ها به توئه.',
  choices:[
   {t:'شرط قراردادی خلاف مقررات حمایت از مصرف‌کننده مؤثر نیست (ماده ۴۶)',s:3,goto:'surprise',r:'قاضی به سهیل نگاه کرد: «شرط سایت شما قانون رو عوض نمی‌کنه.»'},
   {t:'بگو سورنا قوانین سایت رو نخونده بود',s:-1,goto:'surprise',r:'قاضی: «نخوندن، دلیل خوبی نیست؛ دلیل قانونی بیارید.»'},
   {t:'از سورنا بخواه خودش توضیح بده',s:-1,goto:'surprise',r:'سورنا هول شد و مدل‌ها رو قاطی کرد. سهیل لبخند زد.'}]},
 surprise:{who:'رها',img:'assets/characters/raha.jpg',sub:'غافلگیری!',
  text:'وسط جلسه پیام رها می‌رسه:\n«مدیر فروشگاه پیام داده: اگه همین حالا از شکایت بگذرید، مدل X رو رایگان می‌فرستیم؛ ولی اگه ادامه بدید، توی صفحه‌مون می‌نویسیم مشتری کلاهبردار بوده!»\nانتخاب اخلاقی: چیکار می‌کنی؟',
  choices:[
   {t:'تهدید رو نادیده بگیر و فقط با مدرک و قانون جلو برو',s:2,ethics:1,goto:'final',r:'قاضی به آرامش و صداقتت احترام گذاشت. پرونده‌ات تمیز موند.'},
   {t:'تهدید متقابل کن: یا پول کامل، یا رسوایی بیشتر',s:0,goto:'final',r:'فضای جلسه سنگین شد و قاضی به هر دو طرف تذکر داد.'}]},
 final:{who:'قاضی',judge:true,sub:'رأی دادگاه',
  text:'قاضی چکش رو می‌زنه:\n«ختم رسیدگی اعلام می‌شود.»\nسکوت سنگینی توی سالنه...',
  choices:[{t:'شنیدن رأی 🔨',s:0,goto:'__end',r:''}]},
 settle:{who:'سورنا',img:'assets/characters/sorena.jpg',sub:'صلح',
  text:'مدل درست رسید و کالای اشتباه با هزینه فروشگاه برگشت. سورنا لبخند می‌زنه:\n«بدون دادگاه طولانی، حقم رو گرفتم.»',
  choices:[{t:'پایان پرونده',s:0,goto:'__end',flag:'settle',r:''}]},
 half:{who:'سورنا',img:'assets/characters/sorena.jpg',sub:'برد نصفه',
  text:'بخشی از پول برگشت، ولی نه کامل. سورنا می‌گه: «کاش از اول محکم‌تر وایمیستادیم.»',
  choices:[{t:'پایان پرونده',s:0,goto:'__end',flag:'half',r:''}]},
 dismiss:{who:'قاضی',judge:true,sub:'قرار دادگاه',
  text:'با گذشت زمان و گم‌شدن مدرک‌ها، پرونده عملاً به بن‌بست خورد.',
  choices:[{t:'پایان پرونده',s:0,goto:'__end',flag:'dismiss',r:''}]}
 },
 judgeEnd:function(sc,flags){
  if(flags.settle)return'end:settle';
  if(flags.half)return'end:half';
  if(flags.dismiss)return'end:dismiss';
  if(sc>=11&&flags.ethics)return'end:secret';
  if(sc>=9)return'end:win';
  if(sc>=5)return'end:half';
  return'end:lose';
 }
};

/* ---------- پرونده ۴: وکیل کارگر، اخراج ناگهانی مهتاب ---------- */
var CASE4={
 id:'dismissal',title:'اخراج پیامکی مهتاب',role:'وکیل کارگر',icon:'💼',
 tip:'نکته حقوقی: فسخ قرارداد کار به سبب قصور یا نقض آیین‌نامه انضباطی پس از تذکرات کتبی، نیازمند نظر مثبت شورای اسلامی کار است؛ در واحد فاقد شورا نظر مثبت انجمن صنفی و اگر هیچ‌کدام نباشد نظر مثبت هیأت تشخیص لازم است (ماده ۲۷ قانون کار). اختلاف کارگر و کارفرما اول با سازش مستقیم و در صورت عدم سازش در هیأت‌های تشخیص و حل اختلاف رسیدگی می‌شود (ماده ۱۵۷) و رأی هیأت تشخیص ظرف ۱۵ روز از ابلاغ در هیأت حل اختلاف قابل اعتراض است (ماده ۱۵۹). اگر هیأت حل اختلاف اخراج را غیرموجه بداند، حکم بازگشت به کار و پرداخت حق‌السعی از تاریخ اخراج صادر می‌شود و اگر کارگر نخواهد برگردد، کارفرما به نسبت هر سال سابقه ۴۵ روز مزد و حقوق می‌پردازد (ماده ۱۶۵). بیمه بیکاری هم برای بیکاری بدون میل و اراده کارگر است، نه استعفای ارادی (مواد ۲ و ۶ قانون بیمه بیکاری).',
 endings:{win:'🏆 برد کامل',half:'⚖️ برد نصفه',lose:'💔 باخت پرونده',settle:'🤝 صلح و سازش',dismiss:'🚫 قرار رد دعوا',secret:'🌟 پایان مخفی: وکیل بااخلاق'},
 start:'intro',
 nodes:{
 intro:{who:'مهتاب',img:'assets/characters/mahtab.jpg',sub:'موکل تو',
  text:'مهتاب با گوشی‌اش اومده دفترت:\n«شش ساله توی یه شرکت کار می‌کنم. دیشب مدیرمون سهیل پیامک زده: از فردا نیا، تسویه‌ت رو هم می‌فرستیم! نه تذکری، نه دلیلی. حقوق ماه آخر و مرخصی‌هام هم مونده.»\nشرکت نه شورای اسلامی کار داره، نه انجمن صنفی.',
  choices:[
   {t:'قرارداد، فیش‌های حقوقی، سابقه بیمه و پیامک اخراج رو بررسی کن',s:2,goto:'docs',r:'قرارداد مدت معین نداره، سابقه بیمه شش ساله‌ست و هیچ تذکر کتبی‌ای در پرونده‌اش نیست.'},
   {t:'همون لحظه به سهیل پیام تهدیدآمیز بفرست',s:-2,goto:'threat',r:'سهیل اسکرین‌شات پیامت رو نگه داشت. حالا اون هم یه برگ برای بازی داره.'},
   {t:'برگه تسویه‌ای که فرستادن رو بدون خوندن امضا کنه',s:-3,goto:'signed',r:'مهتاب امضا کرد؛ مبلغ برگه خیلی کمتر از سنوات شش سال کارش بود و متن هم کلی و مبهم بود.'}]},
 docs:{who:'رها',img:'assets/characters/raha.jpg',sub:'همکار دفتر',
  text:'رها می‌گه:\n«برای فسخ به سبب قصور یا نقض آیین‌نامه انضباطی، تذکرات کتبی و نظر مثبت مرجع قانونی لازمه؛ اینجا نه شورا هست نه انجمن صنفی، پس نظر مثبت هیأت تشخیص لازم بوده که گرفته نشده. مسیر چیه؟»',
  choices:[
   {t:'اول سازش مستقیم مستند؛ نشد، دادخواست بازگشت به کار و حق‌السعی در هیأت تشخیص',s:3,goto:'filing',r:'سازش به نتیجه نرسید و دادخواست در مرجع حل اختلاف کار ثبت شد؛ دقیقاً همان مسیری که ماده ۱۵۷ گفته.'},
   {t:'اول با سهیل مذاکره کن، ببین چی پیشنهاد می‌ده',s:1,goto:'offer',r:'سهیل پیشنهاد عجیبی داد...'},
   {t:'مستقیم دادخواست بازگشت به کار به دادگاه عمومی بده',s:-2,goto:'wrongforum',r:'این اختلاف ناشی از اجرای قانون کار است و مرجعش هیأت‌های تشخیص و حل اختلاف‌اند، نه دادگاه عمومی در مرحله اول.'}]},
 threat:{who:'سهیل',img:'assets/characters/soheil.jpg',sub:'کارفرما — خوانده پرونده',
  text:'سهیل پیام داده:\n«پیام تهدیدتون رو دارم. اگه ادامه بدید، همین رو می‌برم اداره کار و می‌گم کارمندتون بی‌انضباط بوده!»',
  choices:[
   {t:'تهدید رو کنار بذار و مدرک جمع کن: قرارداد، فیش، بیمه، پیامک اخراج',s:1,goto:'docs',r:'حالا پرونده روی مدرکه، نه هیاهو؛ ولی اون پیام اول هنوز سایه‌اش روی پرونده هست.'},
   {t:'بدون مدرک کافی، با همون لحن ادامه بده',s:-3,goto:'dismiss',r:'فضا آن‌قدر خراب شد که پرونده عملاً به بن‌بست خورد و مهتاب دست خالی موند.'}]},
 signed:{who:'رها',img:'assets/characters/raha.jpg',sub:'همکار دفتر',
  text:'رها برگه رو می‌خونه:\n«متن کلیه و مبلغش با سنوات شش سال و مطالباتش نمی‌خونه. امضای شتاب‌زده کار رو سخت کرده، ولی هنوز می‌شه متن برگه و مبلغ واقعی پرداختی رو جلوی هیأت گذاشت و توضیح داد.»',
  choices:[
   {t:'دادخواست در هیأت تشخیص با توضیح شرایط امضا و محاسبه واقعی مطالبات',s:2,goto:'filing',r:'دادخواست ثبت شد؛ هیأت متن تسویه و پرداخت واقعی رو بررسی می‌کنه، ولی امضا کارت رو سخت‌تر کرده.'},
   {t:'همون مبلغ کم رو قبول کن و پرونده رو ببند',s:0,goto:'half',r:'مهتاب بخش بزرگی از سنوات و مطالباتش رو از دست داد.'}]},
 wrongforum:{who:'رها',img:'assets/characters/raha.jpg',sub:'همکار دفتر',
  text:'رها می‌گه:\n«هنوز دیر نشده؛ مسیر درست مراجع حل اختلاف کاره: سازش مستقیم و بعد هیأت تشخیص. برگردیم روی ریل درست؟»',
  choices:[
   {t:'اصلاح مسیر: سازش مستند و بعد دادخواست در هیأت تشخیص',s:2,goto:'filing',r:'پرونده به مرجع درست رفت. کمی وقت از دست رفت، ولی مسیر قانونی شد.'},
   {t:'روی دادگاه عمومی پافشاری کن',s:-3,goto:'dismiss',r:'پرونده در مرجع اشتباه ماند و مهتاب از حقش جا ماند.'}]},
 offer:{who:'سهیل',img:'assets/characters/soheil.jpg',sub:'کارفرما — خوانده پرونده',
  text:'سهیل پیشنهاد داده:\n«مهتاب یه استعفا بنویسه، ما هم یه مبلغی می‌دیم؛ تازه با استعفا می‌ره بیمه بیکاری هم می‌گیره!»\nمهتاب به تو نگاه می‌کنه.',
  choices:[
   {t:'رد کن؛ بیمه بیکاری برای بیکاری بدون میل و اراده‌ست، استعفای ارادی در حالت عادی مشمولش نیست',s:2,goto:'filing',r:'سهیل جا خورد. اخراج از طرف او بوده، نه استعفای مهتاب؛ دادخواست در هیأت تشخیص ثبت شد.'},
   {t:'صلح واقعی: پرداخت کامل و محاسبه‌شده مطالبات و سنوات با متن کتبی روشن',s:2,goto:'settle',r:'سهیل قبول کرد؛ همه مبالغ روشن و کتبی محاسبه و پرداخت شد، بدون استعفای صوری.'},
   {t:'قبول کن؛ استعفا و مبلغ پیشنهادی',s:0,goto:'half',r:'استعفا ثبت شد و مهتاب هم از بازگشت به کار ماند، هم بیمه بیکاری‌اش به مشکل خورد.'}]},
 filing:{who:'رها',img:'assets/characters/raha.jpg',sub:'همکار دفتر',
  text:'دادخواست ثبت شده و جلسه هیأت تشخیص نزدیکه. خواسته‌ها: بازگشت به کار، حق‌السعی از تاریخ اخراج و مطالبات معوقه.\nرها می‌گه: «یادت باشه برای بیمه بیکاری هم اعلام بیکاری مهلت قانونی داره و شرایط خودش رو می‌خواد؛ از دستش ندیم.»',
  choices:[{t:'بریم جلسه هیأت تشخیص ⚖️',s:0,goto:'hearing',r:'جلسه شروع شد. سهیل با یه پوشه خالی اومده.'}]},
 hearing:{who:'هیأت تشخیص',judge:true,sub:'جلسه رسیدگی',
  text:'سهیل می‌گه:\n«مهتاب قصور داشت و بی‌انضباط بود، برای همین اخراجش کردیم!»\nهمه نگاه‌ها به توئه.\n⏰ فقط چند ثانیه وقت داری!',
  timed:15,timeout:{t:'سکوت',s:-3,goto:'surprise',r:'سکوتت جلسه رو سنگین کرد و سهیل جرئت پیدا کرد.'},
  choices:[
   {t:'تذکرات کتبی و نظر مثبت هیأت تشخیص برای فسخ کجاست؟ (ماده ۲۷)',s:3,goto:'surprise',r:'سهیل پوشه خالی رو ورق زد. نه تذکر کتبی‌ای هست، نه نظر مثبتی؛ چون شورا و انجمن صنفی هم نبوده، نظر هیأت تشخیص لازم بوده.'},
   {t:'شش سال سابقه و فیش‌های مرتبش رو نشون بده',s:2,goto:'surprise',r:'سابقه تمیز مهتاب حرف سهیل رو ضعیف کرد، ولی برگ برنده‌ات هنوز ماده ۲۷ بود.'},
   {t:'از مهتاب بخواه خودش توضیح بده',s:-2,goto:'surprise',r:'مهتاب هول شد و تاریخ‌ها رو قاطی کرد. سهیل لبخند زد.'}]},
 surprise:{who:'رها',img:'assets/characters/raha.jpg',sub:'غافلگیری!',
  text:'وسط رسیدگی پیام سهیل می‌رسه:\n«اگه همین حالا دادخواست رو پس بگیرید و مهتاب استعفا بنویسه، نقدی یه مبلغ خوب می‌دم. وگرنه توی صنف می‌گم کارمند دردسرسازی بوده!»\nانتخاب اخلاقی: چیکار می‌کنی؟',
  choices:[
   {t:'پیشنهاد استعفای صوری رو رد کن و فقط با مدرک و قانون جلو برو',s:2,ethics:1,goto:'final',r:'پرونده‌ات تمیز موند؛ نه استعفای صوری، نه تهدید متقابل.'},
   {t:'مذاکره شفاف: صلح فقط با پرداخت کامل و متن روشن، بدون استعفا',s:2,goto:'settle',r:'سهیل قبول کرد؛ صلح‌نامه روشن نوشته و مطالبات کامل پرداخت شد.'},
   {t:'پول نقد رو بگیر و استعفا رو امضا کن',s:0,goto:'half',r:'مبلغی رسید، ولی مهتاب از بازگشت به کار و بخش مهمی از حقش گذشت.'}]},
 final:{who:'هیأت تشخیص',judge:true,sub:'صدور رأی',
  text:'رسیدگی تمام شد. یادت باشه رأی هیأت تشخیص ظرف ۱۵ روز از ابلاغ در هیأت حل اختلاف قابل اعتراضه و اگه اخراج غیرموجه تشخیص داده بشه، بازگشت به کار و حق‌السعی از تاریخ اخراج مطرحه؛ اگه مهتاب نخواهد برگرده، سنواتش به نسبت هر سال ۴۵ روز مزد و حقوقه.',
  choices:[{t:'شنیدن رأی 🔨',s:0,goto:'__end',r:''}]},
 settle:{who:'مهتاب',img:'assets/characters/mahtab.jpg',sub:'صلح',
  text:'مهتاب لبخند می‌زنه:\n«بدون استعفای صوری و با حساب روشن، حقم رو گرفتم.»',
  choices:[{t:'پایان پرونده',s:0,goto:'__end',flag:'settle',r:''}]},
 half:{who:'مهتاب',img:'assets/characters/mahtab.jpg',sub:'برد نصفه',
  text:'بخشی از پول رسید، ولی نه همه حقش. مهتاب می‌گه: «کاش از اول محکم‌تر وایمیستادیم.»',
  choices:[{t:'پایان پرونده',s:0,goto:'__end',flag:'half',r:''}]},
 dismiss:{who:'هیأت تشخیص',judge:true,sub:'قرار رسیدگی',
  text:'پرونده عملاً به بن‌بست خورد و مهتاب بدون نتیجه موند.',
  choices:[{t:'پایان پرونده',s:0,goto:'__end',flag:'dismiss',r:''}]}
 },
 judgeEnd:function(sc,flags){
  if(flags.settle)return'end:settle';
  if(flags.half)return'end:half';
  if(flags.dismiss)return'end:dismiss';
  if(sc>=12&&flags.ethics)return'end:secret';
  if(sc>=10)return'end:win';
  if(sc>=6)return'end:half';
  return'end:lose';
 }
};

var CASES=[CASE1,CASE2,CASE3,CASE4];
var ENDTXT={
 win:'برد کامل! پرونده رو مثل یه حرفه‌ای جمع کردی و رأی به نفع عدالت صادر شد. 🎉',
 half:'برد نصفه؛ بخشی از حق گرفته شد ولی می‌شد بهتر از این هم باشه.',
 lose:'باخت... این بار نشد. از اشتباه‌ها یاد بگیر و دوباره بیا توی دادگاه.',
 settle:'صلح و سازش؛ بهترین پایان، چون هیچ‌کس بازنده نیست. 🤝',
 dismiss:'قرار رد دعوا؛ پرونده بدون نتیجه بسته شد.',
 secret:'پایان مخفی! هم بردی، هم اخلاق رو نگه داشتی. این یعنی وکیل/قاضی واقعی. 🌟'
};

var state=null;
function view(){return document.getElementById('view')}
function home(){
 var s=load(),pts=s.points||0,ends=s.endings||{};
 var medals='';CASES.forEach(function(c){Object.keys(c.endings).forEach(function(k){
   medals+='<span class="g-medal'+(ends[c.id+':'+k]?' on':'')+'">'+c.endings[k]+'</span>'})});
 view().innerHTML='<div class="g-wrap"><div class="g-hero"><span class="g-hammer">🔨</span>'+
 '<h2>دادگاه لاوتیکا</h2><p>پرونده شانسی، نقش شانسی، قاضی با شخصیت!<br>هر انتخابت مسیر پرونده و پایانش رو عوض می‌کنه.</p>'+
 '<div class="g-stats"><span class="g-chip">⭐ امتیاز: '+fa(pts)+'</span><span class="g-chip">🎖️ رتبه: '+rank(pts)+'</span>'+
 '<span class="g-chip">🏅 پایان‌ها: '+fa(Object.keys(ends).length)+' از '+fa(CASES.length*6)+'</span></div>'+
 '<div class="g-modes">'+
 '<button class="g-mode" onclick="LawticaGame.start(\'easy\')"><span>😊</span><b>حالت مردم عادی</b>زبان ساده، راهنمایی داری، سرگرمی اول</button>'+
 '<button class="g-mode" onclick="LawticaGame.start(\'pro\')"><span>⚖️</span><b>حالت وکلا</b>تخصصی و سخت‌گیر، بدون راهنمایی، امتیاز دو برابر</button>'+
 '</div><p style="opacity:.85">هر بار یه پرونده و یه نقش تازه: وکیل خواهان، قاضی و...</p>'+
 '<div class="g-ends">'+medals+'</div></div></div>';
 window.scrollTo({top:0});
}
function start(mode){
 var c=CASES[Math.floor(Math.random()*CASES.length)];
 var j=JUDGES[Math.floor(Math.random()*JUDGES.length)];
 state={mode:mode,case:c,judge:j,score:5,flags:{},node:c.start,timer:null};
 render('<div class="g-react">🎲 پرونده: <b>'+c.icon+' '+c.title+'</b> — نقش تو: <b>'+c.role+'</b><br>👨‍⚖️ قاضی: <b>'+j.name+'</b> — '+j.desc+'</div>');
}
function node(){return state.case.nodes[state.node]}
function render(react){
 clearInterval(state.timer);
 var n=node(),sc=Math.max(0,Math.min(14,state.score));
 var who=n.judge?state.judge.name:n.who,img=n.judge?state.judge.img:n.img;
 var ch=n.choices.map(function(c,i){
   var hint=(state.mode==='easy'&&c.r)?'':'';
   return '<button class="g-ch" onclick="LawticaGame.pick('+i+')">'+c.t+hint+'</button>'}).join('');
 view().innerHTML='<div class="g-wrap">'+
 '<div class="g-meter"><div class="g-bar">⚖️ شانس برد<i><b style="width:'+Math.round(sc/14*100)+'%"></b></i></div>'+
 '<span class="g-chip">'+state.case.icon+' '+state.case.title+'</span><span class="g-chip">🎭 '+state.case.role+'</span></div>'+
 '<div class="g-card"><div class="g-who"><img src="'+img+'" alt=""><div><b>'+who+'</b><small>'+(n.sub||'')+'</small></div></div>'+
 '<div class="g-txt">'+n.text+'</div>'+(react||'')+
 (n.timed?'<div class="g-timer"><b id="gTimerBar" style="width:100%"></b></div>':'')+
 '<div class="g-choices">'+ch+'</div></div></div>';
 window.scrollTo({top:0,behavior:'smooth'});
 if(n.timed){
  var left=n.timed*10;
  state.timer=setInterval(function(){left--;var b=document.getElementById('gTimerBar');
   if(b)b.style.width=Math.max(0,left/(n.timed*10)*100)+'%';
   if(left<=0){clearInterval(state.timer);apply(n.timeout)}},100);
 }
}
function apply(c){
 if(!c)return;
 state.score+=(c.s||0)+(state.judge.mod>0&&c.s>0?0:0);
 if(state.judge.id==='strict'&&c.s<0)state.score-=1;
 if(state.judge.id==='kind'&&c.ethics)state.score+=1;
 if(c.flag)state.flags[c.flag]=1;
 if(c.ethics)state.flags.ethics=1;
 if(c.goto==='__end'){finish(c);return}
 state.node=c.goto;
 render(c.r?'<div class="g-react">'+c.r+'</div>':'');
}
function pick(i){clearInterval(state.timer);apply(node().choices[i])}
function finish(last){
 clearInterval(state.timer);
 var res=state.case.judgeEnd(state.score,state.flags);
 var key=res.replace('end:','');
 var pts=Math.max(10,state.score*10)*(state.mode==='pro'?2:1)+(key==='secret'?100:key==='win'?50:0);
 var s=load();s.points=(s.points||0)+pts;s.endings=s.endings||{};
 var isNew=!s.endings[state.case.id+':'+key];
 s.endings[state.case.id+':'+key]=1;save(s);
 view().innerHTML='<div class="g-wrap"><div class="g-card g-end">'+
 '<div class="big">'+state.case.endings[key].split(' ')[0]+'</div>'+
 '<h3>'+state.case.endings[key]+'</h3><p class="g-txt">'+ENDTXT[key]+'</p>'+
 (last&&last.r?'<div class="g-react">'+last.r+'</div>':'')+
 '<div class="g-stats"><span class="g-chip">⭐ +'+fa(pts)+' امتیاز</span><span class="g-chip">🎖️ '+rank(s.points)+'</span>'+
 (isNew?'<span class="g-chip">🏅 پایان جدید باز شد!</span>':'')+'</div>'+
 '<div class="g-tip">💡 '+state.case.tip+'</div>'+
 '<button class="g-btn" onclick="LawticaGame.start(\''+state.mode+'\')">🎲 پرونده بعدی</button>'+
 '<button class="g-btn ghost" onclick="LawticaGame.home()">🏠 صفحه بازی</button>'+
 '</div></div>';
 window.scrollTo({top:0});
}
window.LawticaGame={home:home,start:start,pick:pick};
/* اتصال به ناوبری اپ */
var origShow=window.show;
window.show=function(v){
 if(v==='game'){
  try{curView='game'}catch(e){}
  document.querySelectorAll('#mainnav a').forEach(function(a){a.classList.toggle('active',a.dataset.v==='game')});
  var nl=document.querySelector('.nav-links');if(nl)nl.classList.remove('open');
  document.body.classList.remove('menu-open');
  var hero=document.getElementById('hero');if(hero)hero.style.display='none';
  home();return;
 }
 return origShow(v);
};
})();
