/* ---------- قوانین و مقررات ----------
   متن ماده‌ها از متن تنقیح‌شده قانون‌ها با اصلاحات بعدی؛ ماده‌های منسوخ با
   ⚠️ و متن سابق مشخص‌اند. نکته‌های ساده و آزمونی نوشته لاوتیکا از متن خود
   ماده است. داده هر قانون تنبل و فقط هنگام انتخاب همان قانون بارگذاری می‌شود. */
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
const LAWS=[
 {id:'madani',name:'قانون مدنی',en:'Civil Code',cat:'حقوقی',meta:'مصوب ۱۳۰۷ تا ۱۳۱۴، با اصلاحات و الحاقات بعدی',count:1339,data:'MADANI',notesVar:'QVNOTES',files:['js/qavanin-madani.js?v=20261222qv1','js/qavanin-notes.js?v=20261222qv2'],defArt:10},
 {id:'tejarat',name:'قانون تجارت',en:'Commercial Code',cat:'تجارت',meta:'مصوب ۱۳ اردیبهشت ۱۳۱۱، با اصلاحات و الحاقات بعدی؛ مواد ۲۱ تا ۹۳ درباره شرکت سهامی با لایحه اصلاحی ۱۳۴۷ جایگزین شده و فقط در حد ناظر بر سایر شرکت‌ها باقی است',count:600,data:'TEJARAT',notesVar:'QVNOTES_TEJARAT',files:['js/qavanin-tejarat.js?v=20261222qv3','js/qavanin-tejarat-notes.js?v=20261222qv3'],defArt:1},
 {id:'lahiye',name:'لایحه قانونی اصلاح قسمتی از قانون تجارت',en:'Commercial Code Amendment Act 1347 (Joint-Stock Companies)',cat:'تجارت',meta:'مصوب ۲۴ اسفند ۱۳۴۷، مقررات شرکت‌های سهامی عام و خاص، با اصلاحات بعدی',count:300,data:'LAHIYE',notesVar:'QVNOTES_LAHIYE',files:['js/qavanin-lahiye.js?v=20261222qv3','js/qavanin-lahiye-notes.js?v=20261222qv3'],defArt:1},
 {id:'dadrasi',name:'قانون آیین دادرسی مدنی',en:'Civil Procedure Code',cat:'حقوقی',meta:'قانون آیین دادرسی دادگاه‌های عمومی و انقلاب در امور مدنی، مصوب ۲۱ فروردین ۱۳۷۹، با اصلاحات و الحاقات بعدی',count:529,data:'DADRASI',notesVar:'QVNOTES_DADRASI',files:['js/qavanin-dadrasi.js?v=20261222qv4','js/qavanin-dadrasi-notes.js?v=20261222qv4'],defArt:1},
 {id:'mojazat',name:'قانون مجازات اسلامی',en:'Islamic Penal Code',cat:'کیفری',meta:'مصوب ۱ اردیبهشت ۱۳۹۲، با اصلاحات و الحاقات بعدی از جمله کاهش مجازات حبس تعزیری ۱۳۹۹',count:728,data:'MOJAZAT',notesVar:'QVNOTES_MOJAZAT',files:['js/qavanin-mojazat.js?v=20261222qv5','js/qavanin-mojazat-notes.js?v=20261222qv5'],defArt:1},
 {id:'dadkeyfari',name:'قانون آیین دادرسی کیفری',en:'Criminal Procedure Code',cat:'کیفری',meta:'مصوب ۴ اسفند ۱۳۹۲، با اصلاحات ۱۳۹۴ و الحاقات بعدی؛ ماده ۵۶۹ به موجب ماده ۶۹۸ ملغی است',count:699,data:'DADKEYFARI',notesVar:'QVNOTES_DADKEYFARI',files:['js/qavanin-dadkeyfari.js?v=20261222qv6','js/qavanin-dadkeyfari-notes.js?v=20261222qv6'],defArt:1},
 {id:'ejra',name:'قانون اجرای احکام مدنی',en:'Civil Judgments Enforcement Act',cat:'حقوقی',meta:'مصوب ۱ آبان ۱۳۵۶، با اصلاحات و الحاقات بعدی',count:180,data:'EJRA',notesVar:'QVNOTES_EJRA',files:['js/qavanin-ejra.js?v=20261222qv7','js/qavanin-ejra-notes.js?v=20261222qv7'],defArt:1},
 {id:'chek',name:'قانون صدور چک',en:'Cheque Issuance Act',cat:'تجارت',meta:'مصوب ۱۳۵۵، با اصلاحات ۱۳۹۷ و ۱۴۰۰؛ ۲۵ ماده و مواد مکرر',count:28,data:'CHEK',notesVar:'QVNOTES_CHEK',files:['js/qavanin-chek.js?v=20261222qv8','js/qavanin-chek-notes.js?v=20261222qv8'],defArt:1},
 {id:'hemayat',name:'قانون حمایت خانواده',en:'Family Protection Act',cat:'خانواده',meta:'مصوب ۱ اسفند ۱۳۹۱، با اصلاحات و الحاقات بعدی',count:58,data:'HEMAYAT',notesVar:'QVNOTES_HEMAYAT',files:['js/qavanin-hemayat.js?v=20261222qv9','js/qavanin-hemayat-notes.js?v=20261222qv9'],defArt:1},
 {id:'mojer',name:'قوانین روابط موجر و مستأجر',en:'Landlord and Tenant Acts',cat:'حقوقی',meta:'قانون ۱۳۷۶ (۱۳ ماده) و قانون ۱۳۵۶ (۳۲ ماده)؛ اجاره‌های مشمول هر قانون جدا مشخص است',count:45,data:'MOJER',notesVar:'QVNOTES_MOJER',files:['js/qavanin-mojer.js?v=20261222qv10','js/qavanin-mojer-notes.js?v=20261222qv10'],defArt:'1 (۱۳۷۶)'},
 {id:'kar',name:'قانون کار',en:'Labour Act',cat:'کار و بیمه',meta:'مصوب ۲۹ آبان ۱۳۶۹، با اصلاحات و الحاقات بعدی',count:203,data:'KAR',notesVar:'QVNOTES_KAR',files:['js/qavanin-kar.js?v=20261223qv11','js/qavanin-kar-notes.js?v=20261223qv11'],defArt:1},
 {id:'hasbi',name:'قانون امور حسبی',en:'Non-Contentious Matters Act',cat:'حقوقی',meta:'مصوب ۲ تیر ۱۳۱۹، با اصلاحات و الحاقات بعدی',count:378,data:'HASBI',notesVar:'QVNOTES_HASBI',files:['js/qavanin-hasbi.js?v=20261223qv12','js/qavanin-hasbi-notes.js?v=20261223qv12'],defArt:1},
 {id:'sabt',name:'قانون ثبت اسناد و املاک',en:'Registration of Deeds and Properties Act',cat:'ثبت',meta:'مصوب ۲۶ اسفند ۱۳۱۰، با اصلاحات و الحاقات بعدی؛ مواد منسوخ با ⚠️ مشخص‌اند',count:164,data:'SABT',notesVar:'QVNOTES_SABT',files:['js/qavanin-sabt.js?v=20261223qv13','js/qavanin-sabt-notes.js?v=20261223qv13'],defArt:1},
 {id:'divan',name:'قانون دیوان عدالت اداری',en:'Administrative Justice Court Act',cat:'اداری',meta:'قانون تشکیلات و آیین دادرسی دیوان عدالت اداری مصوب ۱۳۹۰، با اصلاحات ۱۴۰۲',count:124,data:'DIVAN',notesVar:'QVNOTES_DIVAN',files:['js/qavanin-divan.js?v=20261223qv14','js/qavanin-divan-notes.js?v=20261223qv14'],defArt:1},
 {id:'shora',name:'قانون شوراهای حل اختلاف',en:'Dispute Resolution Councils Act',cat:'حقوقی',meta:'مصوب ۲۲ شهریور ۱۴۰۲، شامل دادگاه صلح؛ نصاب مالی ماده ۱۲ با بخشنامه قابل تعدیل است',count:41,data:'SHORA',notesVar:'QVNOTES_SHORA',files:['js/qavanin-shora.js?v=20261223qv15','js/qavanin-shora-notes.js?v=20261223qv15'],defArt:1},
 {id:'karshenas',name:'قانون کانون کارشناسان رسمی دادگستری',en:'Official Experts Act',cat:'حقوقی',meta:'مصوب ۱۸ فروردین ۱۳۸۱، با اصلاحات و الحاقات بعدی',count:41,data:'KARSHENAS',notesVar:'QVNOTES_KARSHENAS',files:['js/qavanin-karshenas.js?v=20261223qv16','js/qavanin-karshenas-notes.js?v=20261223qv16'],defArt:1},
 {id:'vekalat',name:'قوانین وکالت',en:'Advocacy Acts',cat:'حقوقی',meta:'لایحه استقلال کانون وکلای دادگستری ۱۳۳۳ و قانون وکالت ۱۳۱۵؛ مواد منسوخ با ⚠️ مشخص‌اند',count:84,data:'VEKALAT',notesVar:'QVNOTES_VEKALAT',files:['js/qavanin-vekalat.js?v=20261223qv17','js/qavanin-vekalat-notes.js?v=20261223qv17'],defArt:'استقلال-1'},
 {id:'nezarat',name:'قانون نظارت بر رفتار قضات',en:'Supervision of Judges Conduct Act',cat:'اداری',meta:'مصوب ۱۷ مهر ۱۳۹۰، با اصلاحات و الحاقات بعدی',count:56,data:'NEZARAT',notesVar:'QVNOTES_NEZARAT',files:['js/qavanin-nezarat.js?v=20261223qv18','js/qavanin-nezarat-notes.js?v=20261223qv18'],defArt:1},
 {id:'tamin',name:'قانون تأمین اجتماعی',en:'Social Security Act',cat:'کار و بیمه',meta:'مصوب ۳ تیر ۱۳۵۴، با اصلاحات و الحاقات بعدی؛ مواد منسوخ با ⚠️ مشخص‌اند',count:118,data:'TAMIN',notesVar:'QVNOTES_TAMIN',files:['js/qavanin-tamin.js?v=20261223qv19','js/qavanin-tamin-notes.js?v=20261223qv19'],defArt:1},
 {id:'maliyat',name:'قانون مالیات‌های مستقیم',en:'Direct Taxes Act',cat:'مالیاتی',meta:'مصوب ۳ اسفند ۱۳۶۶، با اصلاحات و الحاقات بعدی؛ مواد منسوخ با ⚠️ مشخص‌اند و مواد ۹۸، ۱۵۲، ۱۵۳ و ۲۷۱ حکم انتقالی‌اند',count:298,data:'MALIYAT',notesVar:'QVNOTES_MALIYAT',files:['js/qavanin-maliyat.js?v=20261224qv23','js/qavanin-maliyat-notes.js?v=20261224qv23'],defArt:1},
 {id:'masuliyat',name:'قانون مسئولیت مدنی',en:'Civil Liability Act',cat:'حقوقی',meta:'مصوب ۷ اردیبهشت ۱۳۳۹',count:16,data:'MASULIYAT',notesVar:'QVNOTES_MASULIYAT',files:['js/qavanin-masuliyat.js?v=20261223qv20','js/qavanin-masuliyat-notes.js?v=20261223qv20'],defArt:1},
 {id:'bime',name:'قانون بیمه اجباری شخص ثالث',en:'Compulsory Third-Party Insurance Act',cat:'کار و بیمه',meta:'قانون بیمه اجباری خسارات وارد شده به شخص ثالث، مصوب ۲۰ اردیبهشت ۱۳۹۵',count:66,data:'BIME',notesVar:'QVNOTES_BIME',files:['js/qavanin-bime.js?v=20261223qv21','js/qavanin-bime-notes.js?v=20261223qv21'],defArt:1},
 {id:'sherkat',name:'ثبت شرکت‌ها و اداره تصفیه',en:'Companies Registration and Bankruptcy Liquidation Acts',cat:'تجارت',meta:'قانون ثبت شرکت‌ها ۱۳۱۰ و قانون اداره تصفیه امور ورشکستگی ۱۳۱۸',count:72,data:'SHERKAT',notesVar:'QVNOTES_SHERKAT',files:['js/qavanin-sherkat.js?v=20261223qv22','js/qavanin-sherkat-notes.js?v=20261223qv22'],defArt:'ثبت-1'}];
const CATS=['همه','حقوقی','کیفری','خانواده','تجارت','ثبت','مالیاتی','کار و بیمه','اداری','بین‌الملل','متفرقه'];
let qv={law:'madani',art:10,tab:'text',q:'',cat:'همه',chapOpen:false,lawsOpen:false};
const en=()=>document.documentElement.lang==='en';
const T=(fa,enx)=>en()?enx:fa;
const law=()=>LAWS.find(l=>l.id===qv.law)||LAWS[0];
function arts(){const d=window[law().data];return d?d.arts:[]}
function chaps(){const d=window[law().data];return d?d.chaps:[]}
function notes(){if(qv.law==='madani')return NOTES;return window[law().notesVar]||{}}
function findArt(n){return arts().find(a=>String(a[0])===String(n))}
function artLabel(n){const s=String(n);return fa(s.replace('.5',' مکرر'))}
function loadScript(src,cb,err){const s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=err;document.head.appendChild(s)}
function loadData(cb){
 const L=law();
 if(window[L.data]&&window[L.notesVar]){if(qv.law==='madani')Object.assign(NOTES,window.QVNOTES||{});return cb()}
 loadScript(L.files[0],()=>loadScript(L.files[1],()=>{if(qv.law==='madani')Object.assign(NOTES,window.QVNOTES||{});cb()},cb),
  ()=>{const el=document.querySelector('#qv-body');if(el)el.innerHTML='<div class="fallback">⚠️ متن قانون بارگذاری نشد؛ اتصال را بررسی کن و دوباره تلاش کن.</div>'})}
window.viewQavanin=function(){
 const hp=lwHashParams();const lid=hp.get('law');if(lid&&LAWS.some(l=>l.id===lid))qv.law=lid;
 const a=hp.get('art');qv.art=a||law().defArt;
 const shown=LAWS.filter(l=>qv.cat==='همه'||l.cat===qv.cat);
 $('#view').innerHTML=`<section class="qv-sec"><div class="sec-head"><div>
  <span class="eyebrow">📜 ${T('ماده‌به‌ماده','Article by article')}</span>
  <h2>${T('قوانین و مقررات','Laws & Regulations')}</h2>
  <p>${T('متن ماده‌به‌ماده قانون‌های مهم، با توضیح ساده و نکته آزمونی هر ماده؛ از قانون مدنی و تجارت تا مالیات‌های مستقیم.','Article-by-article texts of the major acts, with plain notes and exam tips for every article.')}</p></div></div>
  <div class="qv-chips">${CATS.map(c=>{const has=c==='همه'||LAWS.some(l=>l.cat===c);
   return `<button class="chip ${qv.cat===c?'on':''}" ${has?`onclick="qvCat('${c}')"`:'disabled title="به‌زودی"'}>${c}${has?'':' · به‌زودی'}</button>`}).join('')}</div>
  <div class="${qv.lawsOpen?'compact-scroll':''} qv-laws" id="qv-laws">
   ${(qv.lawsOpen?shown:shown.slice(0,6)).map(l=>`<button class="qv-chap ${l.id===qv.law?'on':''}" onclick="qvLaw('${l.id}')">
    <span>${esc(T(l.name,l.en))}</span><small>${fa(l.count)} ${T('ماده','articles')} · ${esc(l.cat)}</small></button>`).join('')}
  </div>
  ${compactBar(qv.lawsOpen,shown.length,6,'qvToggleLaws()')}
  <div class="qv-search card">
   <input id="qv-q" type="search" placeholder="${T('جستجو در عنوان و متن '+law().name+'…','Search this law…')}" value="${esc(qv.q)}" oninput="qvSearch(this.value)">
   <div class="qv-jump"><input id="qv-jump" type="number" min="1" max="${law().count}" placeholder="${T('شماره ماده','Article no.')}" onkeydown="if(event.key==='Enter')qvJump()">
   <button class="btn small" onclick="qvJump()">${T('برو به ماده','Go')}</button></div>
  </div>
  <div id="qv-body"><div class="skel"></div></div></section>`;
 loadData(drawQavanin)};
function drawQavanin(){
 const el=document.querySelector('#qv-body');if(!el||!window[law().data])return;
 const L=law(),total=arts().length,ns=Object.keys(notes()).length;
 el.innerHTML=`
 <article class="card qv-law">
  <div class="qv-law-head"><span class="lx-ic"><svg aria-hidden="true"><use href="#i-scale"/></svg></span>
  <div><h3>${esc(T(L.name,L.en))}</h3><p>${esc(L.meta)} · ${fa(total)} ${T('ماده','articles')}</p></div>
  <span class="tag">${esc(L.cat)}</span></div>
  <p class="qv-meta">${T('متن کامل ماده‌ها با اصلاحات بعدی آمده است؛ ماده‌های منسوخ با علامت ⚠️ و متن سابق مشخص‌اند تا با حکم امروز اشتباه نشوند. توضیح ساده و نکته آزمونی برای','Full texts as amended; repealed articles are flagged ⚠️ with their former text. Plain and exam notes cover')} ${fa(ns)} ${T('ماده از','of')} ${fa(total)} ${T('ماده آماده است.','articles.')}</p>
  <div id="qv-results"></div>
  <h4 class="qv-h">${T('فصل‌ها و باب‌ها','Chapters')}</h4>
  <div class="${qv.chapOpen?'compact-scroll':''} qv-chaps">
   ${(qv.chapOpen?chaps():chaps().slice(0,6)).map(c=>
    `<button class="qv-chap" onclick="qvGo('${c[1]}')"><span>${esc(c[0])}</span><small>${T('مواد','Arts.')} ${artLabel(c[1])} تا ${artLabel(c[2])}</small></button>`).join('')}
  </div>
  ${compactBar(qv.chapOpen,chaps().length,6,'qvToggleChaps()')}
 </article>
 <article class="card qv-art" id="qv-art"></article>`;
 drawArt();if(qv.q)qvSearch(qv.q,true)}
function statusBadge(a){
 if(a[3]==='r')return `<span class="tag">⚠️ ${T('منسوخ','Repealed')}</span>`;
 if(a[3]==='k')return `<span class="tag">${T('باقی فقط برای سایر شرکت‌ها','Other companies only')}</span>`;
 return ''}
function drawArt(){
 const el=document.querySelector('#qv-art');if(!el)return;
 const list=arts();let i=list.findIndex(a=>String(a[0])===String(qv.art));if(i<0)i=0;
 const a=list[i],note=notes()[a[0]];
 const tabBtn=(k,label)=>`<button class="chip ${qv.tab===k?'on':''}" onclick="qvTab('${k}')">${label}</button>`;
 let body='';
 if(qv.tab==='plain')body=note?`<p>${esc(note.p)}</p>`:`<p class="qv-none">💡 ${T('توضیح ساده این ماده هنوز آماده نشده است.','Plain note not ready yet.')}</p>`;
 else if(qv.tab==='exam')body=note?`${note.s?`<span class="tag">${esc(note.s)}</span>`:''}<p>${esc(note.e)}</p>`:`<p class="qv-none">🎯 ${T('نکته آزمونی این ماده هنوز آماده نشده است.','Exam tip not ready yet.')}</p>`;
 else body=`<p class="qv-text">${esc(a[2]).replace(/\n/g,'<br>')}</p>`;
 el.innerHTML=`
  <div class="qv-art-head"><div><span class="tag">${esc(a[1])}</span> ${statusBadge(a)}
  <h3>${T('ماده','Article')} ${artLabel(a[0])} ${esc(T(law().name,''))}</h3></div>
  <div class="qv-art-tools">
   <button class="btn ghost small" onclick="qvCopy()">${T('کپی ماده','Copy')}</button>
   <button class="btn ghost small" onclick="qvShare()">${T('اشتراک','Share')}</button>
  </div></div>
  <div class="qv-tabs">${tabBtn('text','📜 '+T('متن رسمی','Official text'))}${tabBtn('plain','💡 '+T('به زبان ساده','Plain'))}${tabBtn('exam','🎯 '+T('نکته آزمونی','Exam tip'))}</div>
  <div class="qv-art-body" dir="rtl">${body}</div>
  <div class="qv-nav">
   <button class="btn ghost small" ${i===0?'disabled':''} onclick="qvGo('${list[i-1]?list[i-1][0]:a[0]}')">→ ${T('ماده قبلی','Previous')}</button>
   <span>${fa(i+1)} / ${fa(list.length)}</span>
   <button class="btn ghost small" ${i===list.length-1?'disabled':''} onclick="qvGo('${list[i+1]?list[i+1][0]:a[0]}')">${T('ماده بعدی','Next')} ←</button>
  </div>`;
 lwPatchHash({law:qv.law==='madani'?'':qv.law,art:String(a[0])})}
window.qvCat=function(c){qv.cat=c;viewQavanin()};
window.qvToggleLaws=function(){qv.lawsOpen=!qv.lawsOpen;viewQavanin()};
window.qvLaw=function(id){qv.law=id;qv.art=law().defArt;qv.tab='text';qv.q='';qv.chapOpen=false;
 lwPatchHash({law:id==='madani'?'':id,art:String(qv.art)});viewQavanin()};
window.qvToggleChaps=function(){qv.chapOpen=!qv.chapOpen;drawQavanin()};
window.qvTab=function(k){qv.tab=k;drawArt()};
window.qvGo=function(n){qv.art=n;qv.tab='text';drawArt();
 const el=document.querySelector('#qv-art');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})};
window.qvJump=function(){const v=parseFloat((document.querySelector('#qv-jump')||{}).value);
 if(!v)return;const a=findArt(v);if(a)qvGo(v);
 else alert('ماده‌ای با این شماره در '+law().name+' نیست.')};
window.qvSearch=function(q,keep){
 qv.q=q;const box=document.querySelector('#qv-results');if(!box||!window[law().data])return;
 const s=String(q||'').trim();if(s.length<2){box.innerHTML='';return}
 const norm=x=>String(x).replace(/[ي]/g,'ی').replace(/[ك]/g,'ک').replace(/‌/g,' ');
 const ns=norm(s);
 const hits=arts().filter(a=>norm(a[2]).includes(ns)||norm(a[1]).includes(ns)||String(a[0])===s).slice(0,30);
 box.innerHTML=`<h4 class="qv-h">${T('نتیجه جستجو','Results')} (${fa(hits.length)}${hits.length===30?'+':''})</h4>`+
  (hits.length?`<div class="compact-scroll qv-hits">${hits.map(a=>
   `<button class="qv-chap" onclick="qvGo('${a[0]}')"><span>${T('ماده','Article')} ${artLabel(a[0])}${a[3]==='r'?' ⚠️':''}</span><small>${esc(a[2].slice(0,90))}…</small></button>`).join('')}</div>`
  :`<p class="qv-none">${T('ماده‌ای با این عبارت پیدا نشد.','No article matched.')}</p>`)};
function artUrl(a){return 'https://lawtica.ir/#/qavanin?'+(qv.law==='madani'?'':'law='+qv.law+'&')+'art='+encodeURIComponent(a[0])}
window.qvCopy=function(){const a=findArt(qv.art);if(!a)return;
 const txt='ماده '+artLabel(a[0])+' '+law().name+'\n'+a[2]+'\n'+artUrl(a);
 if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>alert('ماده کپی شد ✅'))};
window.qvShare=function(){const a=findArt(qv.art);if(!a)return;
 const url=artUrl(a);
 if(navigator.share)navigator.share({title:'ماده '+artLabel(a[0])+' '+law().name,text:a[2].slice(0,180),url});
 else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>alert('لینک ماده کپی شد ✅'))};
})();
/* ورود مستقیم/تازه‌سازی روی #/qavanin: این ماژول بعد از اسکریپت اصلی می‌آید */
if(location.hash.startsWith('#/qavanin')&&window.show)window.show('qavanin');
