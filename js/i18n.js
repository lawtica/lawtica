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
['فروردین','Farvardin'],['اردیبهشت','Ordibehesht'],['خرداد','Khordad'],['تیر','Tir'],['مرداد','Mordad'],['شهریور','Shahrivar'],['مهر','Mehr'],['آبان','Aban'],['آذر','Azar'],['دی','Dey'],['بهمن','Bahman'],['اسفند','Esfand'],
['قوانین و مقررات','Laws & Regulations'],
['متن ماده‌به‌ماده قانون مدنی، تجارت، لایحه شرکت‌های سهامی، آیین دادرسی مدنی، مجازات اسلامی و آیین دادرسی کیفری با توضیح ساده و نکته آزمونی','Article-by-article Civil Code, Commercial Code, joint-stock companies bill, civil and criminal procedure and Islamic Penal Code, with plain explanations and exam notes'],
['متن ماده‌به‌ماده قانون مدنی، تجارت، لایحه اصلاحی شرکت‌های سهامی، آیین دادرسی مدنی، مجازات اسلامی و آیین دادرسی کیفری؛ جستجو، پرش به ماده، توضیح ساده و نکته آزمونی','Article-by-article Civil Code, Commercial Code, joint-stock companies amendment, civil and criminal procedure and Islamic Penal Code; search, jump to an article, plain explanations and exam notes'],
['۴۲ موقعیت روزمره به زبان ساده؛ قانون چه می‌گوید و قدم بعدی چیست','Everyday situations in plain language; what the law says and your next step'],
['۴۸ موقعیت روزمره؛ موقعیتت را انتخاب کن یا جستجو کن؛ به زبان ساده می‌گوییم قانون چه می‌گوید و قدم بعدی چیست','48 everyday situations; pick yours or search; we explain the law and your next step in plain language'],
['قوانین خاص آزمون، وحدت رویه، نظریات مشورتی، نشست‌ها، قوانین، آرای دیوان و اخبار','Exam special laws, unified precedents, advisory opinions, judicial meetings, laws, Administrative Court rulings and news'],
['رأی هیأت عمومی و هیأت‌های تخصصی دیوان عدالت اداری با جستجوی کامل','General Board and specialized board rulings of the Administrative Court of Justice, fully searchable'],
['متن خود قوانین و مقررات؛ جستجو کن و ماده موردنظرت را پیدا کن','The text of laws and regulations; search and find the article you need'],
['قوانین خاص منابع آزمون ارشد، کانون وکلا، مرکز وکلا و قضاوت؛ متن کامل با توضیح ساده و نکته آزمونی','Special laws for master’s, bar, Lawyers Center and judiciary exams; full text with plain explanations and exam notes'],
['سؤال از موقعیت‌های واقعی زندگی با توضیح قانونی','Questions from real-life situations with legal explanations'],
['برنامه مطالعه و شمارش معکوس آزمون','Study plan & exam countdown'],
['ارشد، وکالت یا قضاوت؛ چند روز مانده و هر روز هر درس چقدر بخوانی','Master’s, bar or judiciary exam; days left and how much to study each subject daily'],
['ماشین‌حساب ارث، مهریه، دیه، تأخیر تأدیه، حق‌الوکاله، دفترخانه، مالیات نقل‌وانتقال و چک‌لیست‌ها','Inheritance, dowry, diya, late-payment, lawyer-fee, notary and transfer-tax calculators, plus checklists'],
['دادخواست، شکواییه، اظهارنامه، وکالت‌نامه و قرارداد آماده؛ رایگان دانلود کن','Ready petitions, criminal complaints, formal notices, powers of attorney and contracts; download free'],
['متن اجاره، قرارداد کار یا مبایعه‌نامه را بچسبان؛ روی گوشی خودت بررسی می‌شود و جایی ارسال نمی‌شود','Paste a lease, employment contract or sale agreement; it is checked on your phone and sent nowhere'],
['قبل از شروع بدان هزینه دادرسی و زمان مسیر تقریباً چقدر است','See approximate court fees and timelines before you start'],
['اصطلاح حقوقی را جستجو کن؛ معنی ساده، مثال و ماده مرتبط','Search a legal term; plain meaning, example and related article'],
['مراحل پرونده‌ات را نگه دار؛ فقط در مرورگر خودت، بدون حساب کاربری','Keep your case stages only in your browser, with no account'],
['عمو نادر، رها، کامران و بقیه؛ قانون با قصه آدم‌های واقعی','Uncle Nader, Raha, Kamran and the rest; law through real people’s stories'],
['پرونده و نقش شانسی و چند پایان متفاوت؛ در سایت و اپ بازی کن','Random case and role with several endings; play on the site and in the app'],
['دسته‌بندی مقاله‌ها','Article categories'],['مقاله مستند','sourced articles'],['حوزه حقوقی روزمره','everyday-law areas'],['شخصیت لاوتیکا','Lawtica characters'],
['مهریه، طلاق، حضانت و نفقه؛ به زبان ساده و با مبنای قانونی.','Dowry, divorce, custody and maintenance; plain language with legal basis.'],
['چک برگشتی، سفته، ضمانت و راه‌های وصول طلب.','Bounced cheques, promissory notes, guarantees and collecting debts.'],
['اجاره، تخلیه، ودیعه و خرید و فروش ملک بدون دردسر.','Rent, eviction, deposits and buying or selling property without trouble.'],
['جرایم روزمره، شکایت کیفری و حقوق شما در برابر اتهام.','Everyday offences, criminal complaints and your rights when accused.'],
['قرارداد امن، فسخ، خسارت و خرید اینترنتی.','Safe contracts, termination, damages and online shopping.'],
['قرارداد کار، بیمه تأمین اجتماعی و حقوق کارگر و کارفرما.','Employment contracts, social insurance and worker/employer rights.'],
['کلاهبرداری اینترنتی، نشر اکاذیب و حریم خصوصی در فضای مجازی.','Online fraud, false publications and privacy online.'],
['خرید و فروش خودرو، تعویض پلاک، جریمه و تصادف.','Buying and selling cars, plate transfer, fines and accidents.'],
['انحصار وراثت، وصیت و سهم ارث؛ ساده و مستند.','Probate, wills and inheritance shares; simple and sourced.'],
['گارانتی، عیب کالا و شکایت از فروشنده.','Warranties, defective goods and complaining about a seller.'],
['خودرو و تصادف','Cars & accidents'],['ارث و وصیت','Inheritance & wills'],['حقوق مصرف‌کننده','Consumer rights'],['خواندن ←','Read →'],['دقیقه','min'],
['وکالت بلاعزل گرفتی؟ خانه هنوز مال تو نیست','Got an irrevocable power of attorney? The house is not yours yet'],
['وکالت بلاعزل فقط اختیار انتقال می‌دهد، نه مالکیت؛ با فوت موکل هم تمام می‌شود. سند قطعی را عقب نینداز.','An irrevocable power of attorney gives authority to transfer, not ownership, and ends when the principal dies. Do not delay the final deed.'],
['حق سنوات پایان کار؛ به ازای هر سال، یک ماه آخرین مزد','End-of-service severance: one month’s last wage for each year'],
['سنوات با استعفا و قرارداد موقت هم از بین نمی‌رود و کمتر از یک سال هم به نسبت مدت کار حساب می‌شود.','Severance is not lost by resigning or on a temporary contract, and under one year it is pro-rated.'],
['ماشینت تصادف کرد و رنگ شد؛ افت قیمتش را از بیمه بگیر','Your car was crashed and repainted; claim its loss of value from insurance'],
['از دی ۱۴۰۳ بیمه شخص ثالث مقصر، افت قیمت خودرو را هم کنار هزینه تعمیر می‌پردازد؛ سقف، فرمول و قطعات مستثنی را بشناس.','Since Dey 1403, the at-fault driver’s third-party insurance also pays vehicle loss of value besides repairs; know the cap, formula and excluded parts.'],
['نمی‌گذارند بچه‌ات را ببینی؛ قانون برای ملاقات چه اهرمی دارد؟','They will not let you see your child; what leverage does the law give for visitation?'],
['حق ملاقات با دستور دادگاه تعیین می‌شود؛ ممانعت از آن جزای نقدی دارد و تکرارش می‌تواند حضانت را جابه‌جا کند.','Visitation is set by court order; blocking it carries a fine and repetition can change custody.'],
['شارژ ساختمان را نمی‌دهند؛ مدیر چه اهرم قانونی دارد؟','They do not pay building charges; what legal leverage does the manager have?'],
['اظهارنامه با ریز بدهی، قطع خدمات مشترک پس از ده روز و اجراییه اداره ثبت؛ مسیر قانونی وصول شارژ معوق.','A formal notice with itemised debt, cutting shared services after ten days and a registration-office writ: the legal route to collect overdue charges.'],
['مرخصی زایمان ۹ ماه است؛ حقوق و بازگشت به کار چه می‌شود؟','Maternity leave is 9 months; what happens to pay and returning to work?'],
['۹ ماه برای یک‌قلو و ۱۲ ماه برای دوقلو و بیشتر، با شرط ۶۰ روز سابقه بیمه و حق بازگشت به کار سابق.','9 months for one baby and 12 for twins or more, with 60 days of insurance history and the right to return to the previous job.'],
['⚠️ بخش مرجع حقوقی همین حالا در دسترس نیست؛ اتصال به سرور داده‌ها برقرار نشد.','⚠️ The legal reference is unavailable right now; the data server could not be reached.'],
['مقاله‌ها، کوییز و ابزارهای همین صفحه بدون مشکل کار می‌کنند. چند دقیقه دیگر دوباره تلاش کن یا از تلگرام لاوتیکا پیگیر باش:','Articles, quiz and tools on this page still work. Try again in a few minutes or follow Lawtica on Telegram:'],
['برای آگاهی بیشتر، لاوتیکا را دنبال کن','Follow Lawtica to learn more'],['هر روز یک نکته حقوقی ساده و مستند.','One simple, sourced legal tip every day.'],
['لاوتیکا — مطالب این سایت آموزش عمومی حقوقی است و جای مشاوره تخصصی وکیل برای پرونده مشخص را نمی‌گیرد. منبع هر سند در صفحه همان سند درج شده است؛ اسناد مرجع، سابقه تاریخی‌اند و قانون جاری را باید از آخرین اصلاحات خواند.','Lawtica — This site provides general legal education and does not replace a lawyer’s advice for a specific case. Each document cites its source; reference documents are historical records and current law must be read with the latest amendments.'],
['۱) دکمه اشتراک‌گذاری','1) Tap the Share button'],['پایین سافاری رو بزن','at the bottom of Safari'],
['۲) «افزودن به صفحه اصلی» (Add to Home Screen) رو انتخاب کن','2) Choose “Add to Home Screen”'],
['۳) «افزودن» (Add) رو بزن؛ آیکون لاوتیکا میاد روی صفحه اصلی و تمام‌صفحه مثل اپ باز می‌شه، حتی آفلاین.','3) Tap “Add”; the Lawtica icon appears on your home screen and opens full-screen like an app, even offline.'],
['اشتراک‌گذاری','Share'],['فلش‌کارت مواد قانونی','Legal-article flashcards'],['🃏 فلش‌کارت امروز','🃏 Today’s flashcard'],['مرور همه کارت‌ها ←','Review all cards →'],['برای دیدن پاسخ روی کارت بزن','Tap the card to see the answer'],
['مرور لایتنر: کارت‌هایی که بلدی دیرتر برمی‌گردند، کارت‌های سخت زودتر.','Leitner review: cards you know return later, hard cards sooner.'],
['🎉 مرور امروز تمام شد!','🎉 Today’s review is done!'],['بلد بودم','I knew it'],['بلد نبودم','I did not know it'],
['کامران','Kamran'],['پدر ۴۳ ساله؛ ملک، چک و قرارداد','43-year-old father; property, cheques and contracts'],
['مهتاب','Mahtab'],['مادر ۳۸ ساله؛ خانواده و حقوق روزمره','38-year-old mother; family and everyday rights'],
['سهیل','Soheil'],['کارآفرین ۳۲ ساله؛ کسب‌وکار و قرارداد','32-year-old entrepreneur; business and contracts'],
['رها','Raha'],['جوان ۲۵ ساله؛ کار، بیمه و خرید اینترنتی','25-year-old; work, insurance and online shopping'],
['سورنا','Sorena'],['جوان ۲۵ ساله؛ فضای مجازی و حریم خصوصی','25-year-old; online life and privacy'],
['آراد','Arad'],['نوجوان ۱۶ ساله؛ سؤال‌های نسل جدید','16-year-old; the new generation’s questions'],
['نیلا','Nila'],['کودک ۹ ساله؛ کنجکاو و پرسشگر','9-year-old; curious and questioning'],
['تست «آیا حق دارم؟»','“Do I have a right?” test'],
['در حدود دو دقیقه و با چند سؤال ساده، صادقانه ببین پرونده‌ات چقدر محکم است و قدم بعدی دقیقاً چیست؛ بدون وعده و بدون قطعیت دروغین.','In about two minutes and a few simple questions, honestly see how strong your case is and exactly what to do next; no promises, no false certainty.'],
['چک برگشت خورد','Bounced cheque'],['مهریه و طلاق','Dowry & divorce'],['اجاره و تخلیه','Rent & eviction'],['تصادف و بیمه','Accident & insurance'],['خرید اینترنتی','Online shopping'],['قرارداد کار و بیمه','Work contract & insurance'],
['شروع تست','Start test'],['راهنمای قدم‌به‌قدم ←','Step-by-step guide →'],
['چک را گرفتی و بانک پرداخت نکرد؟ قدم‌های اول را همین امروز بردار.','Got a cheque the bank did not pay? Take the first steps today.'],
['مهریه‌ات را می‌خواهی یا طلاق در پیش است؟ راه ثبت و دادگاه را بشناس.','Want your dowry, or is divorce ahead? Know the registration and court routes.'],
['مستأجر تخلیه نمی‌کند یا موجر ودیعه را نمی‌دهد؟','Tenant will not leave, or landlord will not return the deposit?'],
['تصادف کردی و نمی‌دانی خسارت و دیه را از کجا بگیری؟','Had an accident and do not know where to claim damages and diya?'],
['آنلاین خریدی و پشیمان شدی یا کالا نرسید؟','Bought online and regret it, or the goods never arrived?'],
['کارفرما بیمه‌ات نکرده یا حقوقت را نداده است؟','Employer did not insure you or pay your wages?'],
['⚠️ این راهنمای عمومی برای آشنایی با مسیر قانونی است، مشاوره حقوقی برای پرونده مشخص نیست. برای تصمیم نهایی، با وکیل یا مرجع رسمی مشورت کن.','⚠️ This is a general guide to the legal route, not legal advice for a specific case. For a final decision, consult a lawyer or an official source.'],
['🎖️ رتبه: کارآموز وکالت','🎖️ Rank: trainee lawyer'],['حالت مردم عادی','Ordinary-people mode'],['زبان ساده، راهنمایی داری، سرگرمی اول','Plain language, with guidance; entertainment first'],
['حالت وکلا','Lawyers mode'],['تخصصی و سخت‌گیر، بدون راهنمایی، امتیاز دو برابر','Specialist and strict, no guidance, double score'],
['هر بار یه پرونده و یه نقش تازه: وکیل خواهان، قاضی و...','A fresh case and role every time: claimant’s lawyer, judge and more'],
['🏆 رأی عادلانه','🏆 Fair verdict'],['⚖️ رأی نصفه‌نیمه','⚖️ Half verdict'],['💔 رأی کنارگذاشته‌شده','💔 Verdict set aside'],['🤝 صلح طرفین','🤝 Parties settle'],['🚫 رد دعوا','🚫 Claim dismissed'],['🌟 پایان مخفی: قاضی افسانه‌ای','🌟 Hidden ending: legendary judge'],
['🔎 میز پژوهش حقوقی','🔎 Legal research desk'],['پیدا کردن سند','Find a document'],['پرونده من','My file'],['منبع','sources'],
['هنوز منبعی جمع نکرده‌ای؛ از ارتباط‌ها یا سند مبنا، «+ پرونده من» را بزن.','No sources collected yet; use “+ My file” on a related or base document.'],
['یک سند را مبنا کن؛ سندهای مرتبط با دلیل ارتباط پیدا می‌شوند. منابع را در «پرونده من» جمع کن، کنار هم مقایسه کن و لینک پژوهش را به اشتراک بگذار.','Start from one document; related documents appear with their link reason. Collect sources in “My file”, compare them side by side and share the research link.'],
['قبل از امضا، متن قرارداد را اینجا بچسبان؛ بندهای جاافتاده و عبارت‌های خطرناکش را به زبان ساده نشانت می‌دهیم.','Before signing, paste the contract here; we show missing clauses and risky wording in plain language.'],
['حریم خصوصی:','Privacy:'],['متن روی گوشی خودت بررسی می‌شود و جایی ارسال نمی‌شود؛ نه سروری در کار است، نه ذخیره‌ای.','The text is checked on your phone and sent nowhere; no server, no storage.'],
['ابزار رایگان لاوتیکا','Free Lawtica tool'],['۱) نوع قرارداد را انتخاب کن','1) Choose the contract type'],['اجاره مسکونی','Residential lease'],['مبایعه‌نامه خودرو','Car sale agreement'],['مبایعه‌نامه ملک','Property sale agreement'],
['۲) متن قرارداد را بچسبان','2) Paste the contract text'],['متن قرارداد','Contract text'],['بررسی ریسک قرارداد','Check contract risk'],['متن نمونه برای امتحان','Sample text to try'],['پاک کردن','Clear'],
['⚠️ نتیجه تقریبی و قاعده‌محور است و مشاوره حقوقی محسوب نمی‌شود؛ برای قراردادهای مهم و مبلغ‌های بالا، متن نهایی را وکیل باید ببیند.','⚠️ The result is approximate and rule-based, not legal advice; for important or high-value contracts, a lawyer must review the final text.'],
['فرم‌ساز هدایت‌شده','Guided form builder'],
['نمی‌دانی جای خالی‌ها را چطور پر کنی؟ سؤال‌ها را یکی‌یکی و به زبان ساده جواب بده؛ متن آماده کپی، دانلود و چاپ تحویل بگیر.','Do not know how to fill the blanks? Answer simple questions one by one; get text ready to copy, download and print.'],
['دادخواست مطالبه وجه چک','Petition to claim cheque amount'],['دادخواست مطالبه مهریه','Petition to claim dowry'],['اظهارنامه مطالبه وجه','Formal notice demanding payment'],['قرارداد اجاره مسکونی','Residential lease contract'],['مبایعه‌نامه خرید و فروش خودرو','Car sale agreement'],['شکواییه کلاهبرداری','Fraud criminal complaint'],['دادخواست مطالبه وجه سفته','Petition to claim promissory-note amount'],['اظهارنامه مطالبه ودیعه (رهن)','Formal notice demanding deposit return'],['شکواییه سرقت','Theft criminal complaint'],['دادخواست مطالبه نفقه','Petition to claim maintenance'],
['قراردادی برای امضا جلویت گذاشته‌اند؟ متنش را بچسبان تا بندهای جاافتاده و عبارت‌های خطرناکش را قبل از امضا نشانت بدهیم؛ روی گوشی خودت بررسی می‌شود و جایی ارسال نمی‌شود.','Been given a contract to sign? Paste it and we will show missing clauses and risky wording before you sign; checked on your phone, sent nowhere.'],
['دادخواست‌ها','Petitions'],['شکواییه‌ها','Criminal complaints'],['اظهارنامه‌ها','Formal notices'],['وکالت‌نامه‌ها','Powers of attorney'],['خانواده','Family'],['اجرای احکام','Enforcement of judgments'],['ثبت و شرکت‌ها','Registration & companies'],['چک و اسناد تجاری','Cheques & commercial documents'],['ارث','Inheritance'],
['اجاره یک واحد مسکونی بین موجر و مستأجر، با ودیعه و اجاره ماهانه.','Lease of a home between landlord and tenant, with deposit and monthly rent.'],
['مشاهده و دانلود رایگان ←','View & download free →'],
['خرید و فروش خودرو بین فروشنده و خریدار تا زمان تنظیم سند قطعی و تعویض پلاک.','Car sale between seller and buyer until final deed and plate transfer.'],
['قرارداد مشارکت مدنی','Civil partnership contract'],['مشارکت دو یا چند نفر در یک پروژه یا کسب‌وکار با سهم سود و زیان مشخص.','Partnership of two or more people in a project or business with defined profit/loss shares.'],
['قرارداد قرض‌الحسنه (رسید قرض)','Interest-free loan contract (loan receipt)'],['قرض دادن پول بین دو نفر با تاریخ بازپرداخت روشن و شاهد.','Lending money between two people with a clear repayment date and witness.'],
['صلح‌نامه','Settlement deed'],['واگذاری یا سازش درباره یک مال یا حق بین دو نفر.','Transfer or settlement of property or a right between two people.'],
['مبایعه‌نامه خرید و فروش ملک','Property sale agreement'],['خرید و فروش ملک تا زمان تنظیم سند رسمی در دفترخانه.','Property sale until the official deed is registered at a notary office.'],
['⚠️ نمونه عمومی است؛ قبل از امضا با وکیل بررسی کن. نمونه‌ها برای شروع کار و آشنایی با ساختار سندند؛ برای پرونده و مبلغ‌های مهم، متن نهایی را وکیل باید ببیند.','⚠️ This is a general sample; have a lawyer review it before signing. Samples are for getting started and understanding document structure; for important cases and amounts, a lawyer must see the final text.'],
['📜 ماده‌به‌ماده','📜 Article by article'],
['متن ماده‌به‌ماده قانون‌های مهم، با توضیح ساده و نکته آزمونی هر ماده؛ از قانون مدنی و تجارت تا مالیات‌های مستقیم.','Article-by-article text of major laws, with a plain explanation and exam note for each article; from civil and commercial law to direct taxes.'],
['حقوقی','Civil'],['تجارت','Commercial'],['ثبت','Registration'],['مالیاتی','Tax'],['اداری','Administrative'],['بین‌الملل · به‌زودی','International · coming soon'],['متفرقه · به‌زودی','Miscellaneous · coming soon'],
['قانون مدنی','Civil Code'],['قانون تجارت','Commercial Code'],['لایحه قانونی اصلاح قسمتی از قانون تجارت','Bill amending part of the Commercial Code'],['قانون آیین دادرسی مدنی','Civil Procedure Code'],['قانون مجازات اسلامی','Islamic Penal Code'],['قانون آیین دادرسی کیفری','Criminal Procedure Code'],['برو به ماده','Go to article'],
['هر روز ۱۰ سؤال حقوقی روزمره از بانک سؤال‌های لاوتیکا، بدون ثبت‌نام؛ سؤال‌های امروز برای همه یکی است و فردا عوض می‌شود.','10 everyday legal questions daily from the Lawtica bank, no sign-up; today’s questions are the same for everyone and change tomorrow.'],
['برنامه‌ساز مطالعه لاوتیکا','Lawtica study planner'],['۱) آزمونی که برایش می‌خوانی','1) The exam you are studying for'],['ارشد حقوق خصوصی','Master’s in private law'],['آزمون وکالت','Bar exam'],['آزمون قضاوت','Judiciary exam'],['تاریخ دلخواه','Custom date'],
['۲) تاریخ آزمون (شمسی)','2) Exam date (Jalali)'],['۳) روزی چند ساعت می‌خوانی؟','3) How many hours a day do you study?'],['ساعت در روز (جمعه‌ها نصف حساب می‌شود)','hours per day (Fridays count half)'],
['۴) درس‌ها و ضریبشان','4) Subjects and coefficients'],['تیک درس را برداری، از برنامه حذف می‌شود. ضریب بالاتر یعنی سهم بیشتر از ساعت روزانه.','Untick a subject to remove it from the plan. Higher coefficient means a larger share of daily hours.'],
['ضریب','Coefficient'],['＋ افزودن درس','＋ Add subject'],['ساخت برنامه مطالعه','Build study plan'],['برنامه و تیک‌هایت فقط روی همین گوشی ذخیره می‌شود و جایی ارسال نمی‌شود.','Your plan and ticks are stored only on this phone and sent nowhere.'],
['حقوق مدنی','Civil law'],['حقوق تجارت','Commercial law'],['متون فقه','Fiqh texts'],['متون حقوقی','Legal texts'],['آیین دادرسی مدنی','Civil procedure'],
['شنبه','Saturday'],['یکشنبه','Sunday'],['دوشنبه','Monday'],['سه‌شنبه','Tuesday'],['چهارشنبه','Wednesday'],['پنجشنبه','Thursday'],['جمعه','Friday'],
['آموزش','Learning'],['تست و مرور','Tests & review'],['جمع‌بندی','Final review'],['الان اینجایی','You are here'],['پیشرفت امروز','Today’s progress'],['پیشرفت این هفته','This week’s progress'],
['جمعه سبک است: فقط مرور و تست، بدون درس تازه.','Friday is light: review and tests only, no new lesson.'],['مرور درس‌های هفته','Review the week’s lessons'],['تست و رفع اشکال','Tests & fixing mistakes'],['فلش‌کارت ماده‌های مهم','Key-article flashcards'],
['سبک: مرور و تست هفته','Light: weekly review & tests'],
['این برنامه یک نقشه راه ساده بر اساس ضریب درس‌هاست، نه نسخه قطعی؛ هر هفته با توجه به پیشرفتت ضریب یا ساعت روزانه را تنظیم کن.','This plan is a simple roadmap based on subject coefficients, not a fixed prescription; adjust coefficients or daily hours each week as you progress.'],
['سهم همسر، پدر و مادر و فرزندان طبق قانون مدنی (مواد ۸۹۶ به بعد)؛ پسر دو برابر دختر.','Shares of spouse, parents and children under the Civil Code (Art. 896 onward); a son gets twice a daughter.'],
['همسر متوفی','Deceased’s spouse'],
['سکه‌ای: تعداد سکه × قیمت روز. نقدی: با شاخص تورم بانک مرکزی (تبصره ماده ۱۰۸۲ قانون مدنی).','In coins: number of coins × today’s price. In cash: with the Central Bank inflation index (note to Civil Code Art. 1082).'],
['نوع مهریه','Dowry type'],['قیمت خودکار فعلاً در دسترس نیست؛ آخرین قیمت معتبر:','Automatic price unavailable; latest valid price:'],['نرخ اتحادیه طلا و جواهر در','Gold & Jewellery Union rate on'],['قابل ویرایش است.','You can edit it.'],
['چک‌لیست‌ها','Checklists'],['تیک بزن، کپی کن یا چاپ بگیر.','Tick items off, copy or print.'],
['🧾 چک‌لیست چک برگشتی','🧾 Bounced-cheque checklist'],['🏠 چک‌لیست قرارداد اجاره امن','🏠 Safe lease checklist'],['📝 چک‌لیست امضای هر قرارداد','📝 Signing any contract checklist'],['🛒 چک‌لیست خرید اینترنتی امن','🛒 Safe online-shopping checklist'],
['تعداد','Count'],['درصد دلخواه','Custom percentage'],['جنسیت مجنی‌علیه','Victim’s sex'],['مرد','Male'],['زن','Female'],['ماه وقوع','Month of occurrence'],['ماه عادی','Ordinary month'],['ماه حرام (فقط قتل نفس)','Sacred month (homicide only)'],['محاسبه دیه','Calculate diya'],
['جستجوی اصطلاح… مثلاً واخواهی، مهریه، اجراییه','Search a term… e.g. objection, dowry, writ'],['جستجوی اصطلاح حقوقی','Search legal terms'],

['تاریخ پیش‌فرض: ۱۶ اردیبهشت ۱۴۰۶؛ اگر تاریخ رسمی آزمون عوض شد، همین‌جا اصلاحش کن.','Default date: 16 Ordibehesht 1406; if the official exam date changes, edit it here.'],
['مسیر تو تا آزمون، در ۳ فاز','Your route to the exam, in 3 phases'],
['درس را از پایه یاد بگیر و نکته‌برداری کن؛ تست فقط برای تثبیت همان مبحث.','Learn each topic from the basics and take notes; tests only to consolidate that topic.'],
['تست زمان‌دار بزن، اشتباه‌ها را دفتر کن و نکته‌های پرتکرار را مرور کن.','Take timed tests, log mistakes and review frequent points.'],
['خلاصه‌ها و فلش‌کارت‌ها را بچرخان و آزمون شبیه‌ساز بده؛ درس تازه شروع نکن.','Cycle summaries and flashcards and take mock exams; do not start new lessons.'],
['برنامه این هفته (شنبه تا جمعه)','This week’s plan (Saturday to Friday)'],
['۹۹ نمونه‌فرم، دادخواست و قرارداد آماده؛ دانلود متنی و چاپ رایگان. جای خالی‌ها را پر کن و قبل از امضا با وکیل بررسی کن.','99 ready forms, petitions and contracts; free text download and printing. Fill the blanks and have a lawyer review before signing.'],
['مصوب ۱۳۰۷ تا ۱۳۱۴، با اصلاحات و الحاقات بعدی','Enacted 1307–1314, with later amendments and additions'],
['ساعت','hours'],['هفته','weeks'],['فاز','phases'],['مسیر','of the route'],['تا آزمون','to the exam'],['فرصت داری','left'],
['با روزی','Studying'],['مطالعه، تا آزمون حدود','a day, you will study about'],['درس می‌خوانی.','in total.'],
['برنامه امروز —','Today’s plan —'],

/* Article titles and summaries in English; full article texts stay Persian. */
["چک برگشت خورد؟ اول این کارها را بکن","Your cheque bounced? Do these things first"],
["گواهی عدم پرداخت با کد رهگیری، مسدودی حساب‌ها پس از ۲۴ ساعت و شرایط دقیق اجرای مستقیم و شکایت کیفری؛ قدم‌به‌قدم.","The non-payment certificate with tracking code, account freezing after 24 hours, and the exact conditions for direct enforcement and criminal complaint — step by step."],
["مهریه را چطور مطالبه کنیم؟ راه ثبت و دادگاه","How to claim mahr (dowry): registration and court routes"],
["مهریه از لحظه عقد مال زن است. دو مسیر مطالبه، تفاوت عندالمطالبه و عندالاستطاعه و قاعده ۱۱۰ سکه را ساده توضیح داده‌ایم.","Mahr belongs to the wife from the moment of marriage. The two claim routes, on-demand vs ability-based mahr, and the 110-coin rule, explained simply."],
["مستأجر تخلیه نمی‌کند؛ راه قانونی موجر چیست؟","The tenant will not vacate: the landlord’s legal route"],
["دستور تخلیه دادگاه صلح، تفاوت سند رسمی و عادی، ثبت سامانه‌ای اجاره و تکلیف ودیعه؛ بدون قفل عوض کردن و درگیری.","The Peace Court eviction order, official vs ordinary deeds, registered leases, and what happens to the deposit — without changing locks or fighting."],
["سفته دادی یا گرفتی؟ ضمانت و واخواست را بشناس","Gave or received a promissory note? Know guarantee and protest"],
["سفته سند تجاری است؛ واخواست ظرف ۱۰ روز، مهلت یک‌ساله رجوع به ظهرنویس، تفاوت ضامن و تأمین خواسته.","A promissory note is a commercial instrument: protest within 10 days, one year to pursue endorsers, guarantors, and securing the claim."],
["عکس خصوصی‌ات را منتشر کردند؟ قانون چه می‌گوید","Your private photo was published? What the law says"],
["انتشار تصویر خصوصی بدون رضایت، طبق ماده ۷۴۵ جرم و غیرقابل گذشت است؛ حبس، جزای نقدی یا هر دو.","Publishing a private image without consent is an unforgivable offence under Article 745: imprisonment, a fine, or both."],
["خرید اینترنتی و پشیمانی؛ ۷ روز فرصت داری","Online shopping regret: you have 7 days"],
["حق انصراف ۷ روز کاری در قانون تجارت الکترونیکی، شرایط استرداد وجه و استثناهای مهم آن.","The 7-working-day withdrawal right under e-commerce law, refund conditions, and its important exceptions."],
["نفقه و حضانت فرزند؛ تکلیف هر کدام با کیست؟","Child maintenance and custody: who owes what?"],
["حضانت تا ۷ سالگی با مادر است و نفقه فرزند همیشه بر عهده پدر؛ دو قاعده‌ای که خیلی‌ها با هم قاطی می‌کنند.","Custody stays with the mother until age 7, while child maintenance is always the father’s duty — two rules people often confuse."],
["اجرت‌المثل و نحله؛ حقوق مالی زن هنگام طلاق","Ojrat-ol-mesl and nahleh: a wife’s financial rights at divorce"],
["کارهای خانه در سال‌های زندگی مشترک دستمزد دارد؛ تفاوت اجرت‌المثل با نحله و شرط تنصیف دارایی را ساده بشناس.","Housework during married life has a wage. The difference between ojrat-ol-mesl, nahleh, and the asset-sharing condition, explained simply."],
["قولنامه و مبایعه‌نامه؛ بعد از قانون جدید چقدر اعتبار دارند؟","Preliminary sale agreements: how valid are they after the new law?"],
["قولنامه سند عادی است، نه سند مالکیت. قانون الزام به ثبت رسمی معاملات، بازی را عوض کرده؛ قبل از خرید ملک این را بدان.","A preliminary agreement is an ordinary deed, not a title deed. The mandatory official-registration law has changed the game — know this before buying property."],
["قرارداد کار و بیمه؛ حقوق کارگر از روز اول","Employment contracts and insurance: worker rights from day one"],
["قرارداد شفاهی هم قرارداد کار است و بیمه از روز اول تکلیف کارفرماست؛ اخراج هم تشریفات خودش را دارد.","Even an oral agreement is an employment contract, insurance is the employer’s duty from day one, and dismissal has its own formalities."],
["توهین و تهدید در فضای مجازی؛ جرم است، سندش را نگه دار","Online insult and threats: it is a crime, keep the evidence"],
["فحاشی در پیام‌رسان توهین است و تهدید به قتل یا افشای سر، شلاق یا حبس نصف‌شده دارد؛ مهلت شکایت یک سال است.","Abuse in messaging apps is insult, and threats to kill or reveal secrets carry flogging or halved imprisonment; the complaint deadline is one year."],
["تصادف کردی؟ بیمه شخص ثالث و صندوق خسارت را بشناس","Had an accident? Know third-party insurance and the compensation fund"],
["خسارت بدنی و مالی شخص ثالث بر عهده بیمه‌گر است؛ اگر خودرو بیمه نداشت، صندوق تأمین خسارت‌های بدنی وارد می‌شود.","Third-party bodily and property damage is the insurer’s responsibility; if the car was uninsured, the Bodily Injury Compensation Fund steps in."],
["طلاق توافقی؛ قدم‌به‌قدم تا ثبت در دفترخانه","Mutual-consent divorce: step by step to registration"],
["گواهی عدم امکان سازش، تعیین تکلیف مهریه و حضانت و مهلت سه‌ماهه ثبت؛ مسیر کامل طلاق توافقی.","The certificate of impossibility of reconciliation, settling mahr and custody, and the three-month registration deadline: the full route."],
["تمکین و نشوز یعنی چه؟ حقوق زن و شوهر در زندگی مشترک","What tamkin and noshooz mean: spouses’ rights in married life"],
["نفقه در برابر تمکین است؛ اما خوف ضرر، مسکن جداگانه و حدود واقعی این تکلیف را بشناسید.","Maintenance is in exchange for tamkin, but fear of harm, separate housing, and the real limits of this duty matter."],
["ضامن و ظهرنویس چک چه مسئولیتی دارند؟","What liability do cheque guarantors and endorsers have?"],
["ظهرنویس با صادرکننده مسئولیت تضامنی دارد، اما ضامن فقط با مضمون‌عنه خود؛ سمت امضاکننده را بشناسید.","An endorser is jointly liable with the drawer, but a guarantor only with the person guaranteed — know which signature is which."],
["چک صیادی ثبت‌نشده؛ کاغذی که چک نیست","An unregistered Sayad cheque: paper that is not a cheque"],
["چکی که در سامانه صیاد ثبت نشده باشد، از حمایت قانون صدور چک و اجراییه مستقیم محروم است.","A cheque not registered in the Sayad system loses Cheque Act protection and direct enforcement."],
["پیش‌خرید آپارتمان؛ سند رسمی یا هیچ","Pre-buying an apartment: official deed or nothing"],
["پیش‌فروش بدون سند رسمی دفترخانه جرم است؛ پرداخت مرحله‌ای و حق فسخ پیش‌خریدار را بشناسید.","Pre-selling without an official notary deed is a crime; know staged payments and the pre-buyer’s termination right."],
["مشارکت در ساخت؛ قرارداد ناقص، دعوای حتمی","Construction partnership: an incomplete contract means a certain dispute"],
["قدرالسهم، وکالت فروش، ضمانت حسن انجام و داور؛ چهار ستون قرارداد مشارکت در ساخت.","Share ratio, sale authority, performance guarantee, and arbitrator: the four pillars of a construction-partnership contract."],
["سرقفلی و حق کسب و پیشه؛ تفاوت‌شان را بدانید","Sarqofli and business goodwill rights: know the difference"],
["سرقفلی قانون ۱۳۷۶ با حق کسب و پیشه قانون ۱۳۵۶ فرق دارد؛ هنگام خرید مغازه حتماً بپرسید کدام است.","Sarqofli under the 1376 law differs from business goodwill under the 1356 law; always ask which one applies when buying a shop."],
["اخراج از کار؛ کارفرما هر وقت خواست نمی‌تواند","Dismissal: the employer cannot do it whenever they like"],
["فسخ قرارداد کار تشریفات دارد؛ سنوات، بازگشت به کار و شکایت در اداره کار را بشناسید.","Ending an employment contract has formalities; know severance, return to work, and complaints to the labour office."],
["بیمه بیکاری؛ چه کسی و چقدر می‌گیرد؟","Unemployment insurance: who gets it and how much?"],
["بیکاری غیرارادی و حداقل شش ماه سابقه بیمه؛ شرایط، مبلغ و مدت مقرری بیمه بیکاری.","Involuntary unemployment and at least six months of insurance history: conditions, amount, and duration of unemployment benefit."],
["حادثه حین کار؛ درمان، دیه و مستمری","Workplace accidents: treatment, diya, and pension"],
["حادثه ناشی از کار را باید همان روز گزارش کرد؛ حقوق کارگر حادثه‌دیده از تأمین اجتماعی و کارفرما.","A work-related accident must be reported the same day; the injured worker’s rights against Social Security and the employer."],
["کلاهبرداری؛ مانور متقلبانه یعنی چه؟","Fraud: what does a deceptive manoeuvre mean?"],
["فریب با سند جعلی، شرکت صوری یا وعده دروغ؛ ارکان کلاهبرداری و مجازات آن.","Deception through forged documents, shell companies, or false promises: the elements of fraud and its punishment."],
["خیانت در امانت؛ مالی که سپردید و برنگشت","Breach of trust: property you handed over that never came back"],
["سپردن مال برای مصرف معین یا استرداد؛ انکار، تصرف یا تلف آن خیانت در امانت است.","Entrusting property for a set use or return, then denial, appropriation, or destruction of it, is breach of trust."],
["مزاحمت تلفنی و پیامکی؛ جرم است، تحمل نکنید","Harassing calls and messages: it is a crime, do not tolerate it"],
["تماس و پیام مزاحم، تهدید و فحاشی در پیام‌رسان؛ مسیر شکایت و اثبات آن.","Harassing calls and messages, threats, and abuse in messaging apps: how to complain and prove it."],
["کلاهبرداری اینترنتی و فیشینگ؛ ساعت اول طلایی است","Online fraud and phishing: the first hour is golden"],
["لینک جعلی بانکی، درگاه تقلبی و خالی شدن حساب؛ اقدام فوری و مسیر برگشت پول.","Fake bank links, bogus payment pages, and emptied accounts: immediate action and the route to recovering money."],
["نشر اکاذیب و تشویش اذهان در فضای مجازی","Spreading falsehoods and disturbing public minds online"],
["پست و استوری دروغ درباره اشخاص؛ مرز انتقاد، توهین و نشر اکاذیب کجاست؟","False posts and stories about people: where is the line between criticism, insult, and spreading falsehoods?"],
["فروش خودرو با وکالت؛ پلاک شما، مسئولیت شما","Selling a car by power of attorney: your plate, your liability"],
["تا تعویض پلاک انجام نشود، جریمه و حوادث خودرو به نام مالک پلاک نوشته می‌شود.","Until the plate is transferred, fines and car incidents are recorded against the plate owner."],
["اعتراض به جریمه رانندگی؛ مهلت و مسیر درست","Challenging a traffic fine: deadline and correct route"],
["جریمه اشتباه دوربین یا پلاک خوانا نیست؟ ۶۰ روز برای اعتراض فرصت دارید.","Wrong camera fine or an unreadable plate? You have 60 days to object."],
["گواهی انحصار وراثت؛ اولین قدم بعد از فوت","Certificate of inheritance: the first step after death"],
["از ۳ مرداد ۱۴۰۴ گواهی انحصار وراثت را ثبت احوال از طریق سامانه سهیم صادر می‌کند؛ مهلت‌ها و اعتراض را بشناسید.","Since 3 Mordad 1404, Civil Registration issues inheritance certificates through the Sahim system; know the deadlines and objections."],
["وصیت تا یک‌سوم مال؛ بیشتر از آن با اجازه ورثه","Wills up to one-third of the estate; more needs heirs’ consent"],
["وصیت‌نامه رسمی، خودنوشت و سری؛ سقف ثلث و شرایط اعتبار وصیت.","Official, handwritten, and secret wills: the one-third cap and validity conditions."],
["ارث زن از شوهر؛ عین منقول و قیمت غیرمنقول","A wife’s inheritance from her husband: movable property itself, immovable value"],
["زن از عین اموال منقول و قیمت زمین و ساختمان ارث می‌برد؛ سهم یک‌هشتم یا یک‌چهارم و ماده ۹۴۸ را بشناسید.","A wife inherits movable property itself and the value of land and buildings; know the one-eighth or one-quarter share and Article 948."],
["خرید گران و خیار غبن؛ چه وقت می‌شود معامله را به هم زد؟","Bought too dear and lesion option: when can a deal be undone?"],
["غبن فاحش، اسقاط خیار غبن در قرارداد و فوریت اعمال آن؛ دام جمله «اسقاط کافه خیارات».","Gross lesion, waiving the lesion option in contracts, and acting promptly: the trap in the phrase waiving all options."],
["وجه التزام و خسارت تأخیر قرارداد؛ چقدر قابل وصول است؟","Liquidated damages and contract delay damages: how much is recoverable?"],
["مبلغی که در قرارداد برای تخلف نوشته می‌شود؛ دادگاه نمی‌تواند آن را کم یا زیاد کند.","The amount written in a contract for breach; a court cannot reduce or increase it."],
["گارانتی و عیب کالا؛ فروشنده چه تکلیفی دارد؟","Warranty and defective goods: what must the seller do?"],
["کالای معیوب، ضمانت‌نامه و حق تعویض یا پس گرفتن پول؛ مسیر شکایت مصرف‌کننده.","Defective goods, warranty cards, and the right to replacement or a refund: the consumer complaint route."],
["شارژ ساختمان را نمی‌دهند؛ مدیر چه اهرم قانونی دارد؟","They will not pay building charges: the manager’s legal leverage"],
["اظهارنامه با ریز بدهی، قطع خدمات مشترک پس از ده روز و اجراییه اداره ثبت؛ مسیر قانونی وصول شارژ معوق.","A formal notice with itemised debt, cutting shared services after ten days, and a registration-office writ: the legal route to unpaid charges."],
["مرخصی زایمان ۹ ماه است؛ حقوق و بازگشت به کار چه می‌شود؟","Maternity leave is 9 months: pay and returning to work"],
["۹ ماه برای یک‌قلو و ۱۲ ماه برای دوقلو و بیشتر، با شرط ۶۰ روز سابقه بیمه و حق بازگشت به کار سابق.","Nine months for one baby and 12 for twins or more, with 60 days of insurance history and the right to return to the former job."],
["ماشینت تصادف کرد و رنگ شد؛ افت قیمتش را از بیمه بگیر","Your car was repainted after an accident: claim depreciation from insurance"],
["از دی ۱۴۰۳ بیمه شخص ثالث مقصر، افت قیمت خودرو را هم کنار هزینه تعمیر می‌پردازد؛ سقف، فرمول و قطعات مستثنی را بشناس.","Since Dey 1403, the at-fault driver’s third-party insurer also pays vehicle depreciation beside repair costs; know the cap, formula, and excluded parts."],
["نمی‌گذارند بچه‌ات را ببینی؛ قانون برای ملاقات چه اهرمی دارد؟","They will not let you see your child: the law’s leverage for visitation"],
["حق ملاقات با دستور دادگاه تعیین می‌شود؛ ممانعت از آن جزای نقدی دارد و تکرارش می‌تواند حضانت را جابه‌جا کند.","Visitation is set by court order; blocking it carries a fine, and repetition can shift custody."],
["وکالت بلاعزل گرفتی؟ خانه هنوز مال تو نیست","Got an irrevocable power of attorney? The house is still not yours"],
["وکالت بلاعزل فقط اختیار انتقال می‌دهد، نه مالکیت؛ با فوت موکل هم تمام می‌شود. سند قطعی را عقب نینداز.","Irrevocable authority only gives power to transfer, not ownership, and ends when the principal dies. Do not delay the final deed."],
["حق سنوات پایان کار؛ به ازای هر سال، یک ماه آخرین مزد","End-of-service severance: one month of final wages per year"],
["سنوات با استعفا و قرارداد موقت هم از بین نمی‌رود و کمتر از یک سال هم به نسبت مدت کار حساب می‌شود.","Severance is not lost by resignation or a fixed-term contract, and under one year it is calculated pro rata."],

["پول نداری بدهی را یک‌جا بدهی؛ اعسار و قسط‌بندی یعنی چه؟","Cannot pay a debt in one go? What insolvency and instalments mean"],
["دادخواست اعسار ظرف ۳۰ روز از ابلاغ اجراییه، صورت کامل اموال و قسط‌بندی بر پایه درآمد و معیشت ضروری؛ بدهی پاک نمی‌شود، پرداختش واقعی می‌شود.","An insolvency claim within 30 days of the writ, a full asset schedule, and instalments based on income and essential living costs; the debt is not erased, payment becomes realistic."],
["کتک خوردی و آسیب دیدی؛ دیه و ارش را چطور می‌گیری؟","Beaten and injured: how do you claim diya and arsh?"],
["اول درمان و پزشکی قانونی، بعد شکوائیه؛ دیه مقدر، ارش با نظر کارشناس و مهلت یک‌ساله قمری پرداخت دیه در جنایت عمدی.","Treatment and forensic medicine first, then the complaint; fixed diya, arsh assessed by an expert, and a one-lunar-year deadline for diya in intentional injury."],

["ودیعه اجاره را پس نمی‌دهند؛ کلید را چطور تحویل بدهی؟","Landlord will not return the rental deposit: how to hand over the keys"],
["تخلیه و تحویل خانه موکول به برگشت ودیعه یا سپردن آن به دایره اجراست؛ موجر نمی‌تواند خودش از ودیعه کم کند و بقیه را نگه دارد.","Vacating and handing over the home depend on returning the deposit or depositing it with the enforcement office; the landlord cannot deduct from it unilaterally and keep the rest."],
["بدهی متوفی از ارث بیشتر است؛ ورثه از جیب خودشان می‌پردازند؟","The deceased's debts exceed the estate: do heirs pay from their own pockets?"],
["اصل این است که بدهی از خود ترکه پرداخت می‌شود، نه از جیب ورثه؛ اما قبول ترکه و از دست دادن مهلت یک‌ماهه رد آن، مسئولیت ورثه را عوض می‌کند.","Debts are paid from the estate itself, not the heirs' pockets; but accepting the estate, or missing the one-month deadline to reject it, changes the heirs' liability."],
];
P.sort(function(a,b){return b[0].length-a[0].length});
var originals=new WeakMap(), attrOriginals=new WeakMap();
function skip(el){return !el||el.closest&&el.closest('.dbody,.notebox,script,style,textarea,#detail,.form-body,.flashcard .fb,#quiz .qcard h2,#quiz .opt,.help-detail .answer-box,.help-detail .law-box,.gloss-card,.qv-chaps,.qv-art-body,#dl-type,#dy-type,.tool .hint,.tool .warn,.calc .hint,.calc .warn,.qv-art-head .tag,.check li,.ticker .titem span,.latest .litem b')}
function tr(s){var out=s.replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/٫/g,'.');
 out=out.replace(/نمایش همهٔ\s*(\d+)\s*مورد\s*↓/g,'Show all $1 items ↓')
  .replace(/نمایش همهٔ\s*(\d+)\s*تست\s*↓/g,'Show all $1 tests ↓')
  .replace(/بستن و جمع‌کردن\s*↑/g,'Collapse ↑')
  .replace(/اپ اندروید (?:لاوتیکا|Lawtica) نسخه\s*([\d.]+)\s*رسید!/g,'Lawtica Android app v$1 is here!')
  .replace(/ماده\s*(\d+)\s*قانون مدنی/g,'Article $1, Civil Code')
  .replace(/ماده\s*(\d+)\s*قانون مجازات اسلامی/g,'Article $1, Islamic Penal Code')
  .replace(/ماده\s*(\d+)\s*قانون تأمین اجتماعی/g,'Article $1, Social Security Act')
  .replace(/جعبه\s*(\d+):\s*(\d+)\s*کارت/g,'Box $1: $2 cards')
  .replace(/کارت\s*(\d+)\s*از\s*(\d+)/g,'Card $1 of $2')
  .replace(/سؤال\s*(\d+)\s*از\s*(\d+)\s*·\s*امتیاز:\s*(\d+)/g,'Question $1 of $2 · Score: $3')
  .replace(/(\d+)\s*ماده\s*·/g,'$1 articles ·')
  .replace(/Arts\.\s*(\d+)\s*تا\s*(\d+)/g,'Arts. $1–$2')
  .replace(/امروز\s*(\d+)\s*کارت سررسید شده/g,'$1 cards due today')
  .replace(/امروز\s*(\d+)\s*کارت برای مرور داری/g,'You have $1 cards to review today')
  .replace(/📁 پرونده من \((\d+) منبع\)/g,'📁 My file ($1 sources)')
  .replace(/پایان‌ها:\s*(\d+)\s*از\s*(\d+)/g,'Endings: $1 of $2')
  .replace(/(\d+)\s*مقاله$/g,'$1 articles')
  .replace(/(\d+)\s*ساعت و\s*(\d+)\s*دقیقه/g,'$1 hours $2 minutes')
  .replace(/(\d+)\s*ساعت/g,'$1 hours')
  .replace(/(\d+)\s*هفته و\s*(\d+)\s*روز/g,'$1 weeks and $2 days')
  .replace(/(\d+)٪\s*مسیر\s*·\s*(\d+)\s*روز/g,'$1% of route · $2 days')
  .replace(/سؤال\s*(\d+)\s*از\s*(\d+)/g,'Question $1 of $2')
  .replace(/پنجشنبه/g,'Thursday').replace(/جمعه/g,'Friday').replace(/\sتا\s/g,' to ')
  .replace(/بند الف ماده\s*(\d+)\s*قانون حمایت از خانواده و جوانی جمعیت/g,'Clause (a), Article $1, Family Protection and Youth Population Act');

 for(var i=0;i<P.length;i++){var fa=P[i][0].replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)});
  if(out.indexOf(fa)<0)continue;
  var re=new RegExp('(^|[^\\u0600-\\u06ff\\u200c])'+fa.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=$|[^\\u0600-\\u06ff\\u200c])','g');
  out=out.replace(re,'$1'+P[i][1])}
 return out}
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
 var note=document.getElementById('enNote');
 if(lang==='en'&&!note){note=document.createElement('div');note.id='enNote';note.dir='ltr';
  note.style.cssText='width:min(1100px,calc(100% - 24px));margin:10px auto 0;box-sizing:border-box;padding:9px 16px;border:1px solid rgba(190,170,255,.45);border-radius:14px;background:rgba(120,92,228,.16);font-size:.92rem;text-align:center';
  note.textContent='Interface in English · full legal texts, detailed guides and form bodies remain in Persian.';
  var main=document.querySelector('main');if(main)main.parentNode.insertBefore(note,main)}
 if(lang!=='en'&&note)note.remove();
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
