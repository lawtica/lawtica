/* Lawtica — محاسبه‌گرهای تازه + ریز محاسبه (ویژگی ۵، ۲۵ آذر ۱۴۰۵)
   نرخ‌ها در ۲۵ آذر ۱۴۰۵ از منابع رسمی/معتبر بررسی شده‌اند؛ مبنای هرکدام داخل همان ماشین‌حساب نوشته شده است. */
(function(){
const CHECKED='بررسی نرخ‌ها: ۲۵ آذر ۱۴۰۵';
const refLink=q=>`<p class="note"><a href="#/portal" onclick="quickQ('${q}');return false">🔎 جستجوی «${q}» در مرجع حقوقی لاوتیکا ←</a></p>`;
const how=rows=>`<div class="how"><b>چطور حساب شد؟</b><table>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div>`;

/* ---------- ۱) حق‌الوکاله و تمبر وکالت ---------- */
const FEE_TIERS=[[50000000,.08,'تا ۵۰ میلیون تومان: ۸٪'],[200000000,.07,'مازاد ۵۰ تا ۲۰۰ میلیون تومان: ۷٪'],
 [1000000000,.05,'مازاد ۲۰۰ میلیون تا یک میلیارد تومان: ۵٪'],[3000000000,.04,'مازاد یک تا سه میلیارد تومان: ۴٪'],
 [Infinity,.03,'مازاد سه میلیارد تومان: ۳٪']];
function tariffFee(amount){let prev=0,total=0;const rows=[];
 for(const[cap,rate,label]of FEE_TIERS){if(amount<=prev)break;
  const part=Math.min(amount,cap)-prev,fee=part*rate;total+=fee;
  rows.push([`${label} × ${money(part)}`,money(fee)]);prev=cap}
 return{total,rows}}
window.calcLawyerFee=function(){
 const a=num($('#lf-amount').value),stage=$('#lf-stage').value,agreed=num($('#lf-agreed').value);
 if(a<=0){$('#lf-out').innerHTML=resultBox('بهای خواسته را درست وارد کن.');return}
 const{total,rows}=tariffFee(a);
 const ratio=stage==='badvi'?.6:stage==='tajdid'?.4:1;
 const stageFee=stage==='badvi-final'?a*.10:total*ratio;
 const stageName=stage==='badvi'?'مرحله بدوی (۶۰٪ تعرفه)':stage==='tajdid'?'مرحله تجدیدنظر (۴۰٪ تعرفه)':stage==='badvi-final'?'حکم بدوی قطعی از حیث بهای خواسته (۱۰٪ بهای خواسته، ماده ۹ آیین‌نامه)':'بدوی + تجدیدنظر (کل تعرفه)';
 const stampBase=Math.max(agreed||stageFee,stageFee),stamp=stampBase*.05;
 $('#lf-out').innerHTML=resultBox(
  `حق‌الوکاله طبق تعرفه (${stageName}):<br><span class="big">${money(stageFee)}</span>
   ${how([...rows,
    ['جمع تعرفه هر دو مرحله',money(total)],
    [`سهم ${stageName}`,money(stageFee)],
    [agreed?`تمبر وکالت: ۵٪ × ${money(stampBase)} (بزرگ‌ترِ مبلغ توافقی و تعرفه مرحله)`:`تمبر وکالت: ۵٪ × ${money(stageFee)}`,money(stamp)]])}
   <div class="note">تمبر، علی‌الحساب مالیات وکیل است و از مالیات نهایی او کسر می‌شود؛ هزینه جداگانه‌ای برای موکل نیست، ولی وکیل هنگام تقدیم وکالت‌نامه آن را ابطال می‌کند.</div>`)};

/* ---------- ۲) هزینه دفترخانه (حق‌التحریر) ---------- */
const NOTARY_FIXED={sale_poa:918000,car_poa:675000,poa:540000,eqrar:648000,mehrieh:1620000,other:378000}; /* اصلاحیه خرداد ۱۴۰۵ تعرفه حق‌التحریر */
const NOTARY_TIERS=[[200000,null],[1000000,.1188],[5000000,.0756],[10000000,.0243],[20000000,.0108],
 [50000000,.00675],[100000000,.003375],[Infinity,.00135]];
function notaryDeed(v){let prev=200000,total=472500;
 const rows=[['تا ۲۰۰ هزار تومان ارزش معاملاتی: مقطوع',money(472500)]];
 for(const[cap,rate]of NOTARY_TIERS.slice(1)){if(v<=prev)break;
  const part=Math.min(v,cap)-prev,fee=part*rate;total+=fee;
  rows.push([`${faDec(+(rate*100).toFixed(4))}٪ × ${money(part)}`,money(fee)]);prev=cap}
 return{total,rows}}
window.notaryTypeChange=function(){
 $('#nt-value-wrap').style.display=$('#nt-type').value==='deed'?'':'none'};
window.calcNotary=function(){
 const type=$('#nt-type').value,parties=Math.max(1,num($('#nt-parties').value)|0||2);
 let base,rows=[];
 if(type==='deed'){const v=num($('#nt-value').value);
  if(v<=0){$('#nt-out').innerHTML=resultBox('ارزش معاملاتی ملک را درست وارد کن؛ این عدد با قیمت بازار فرق دارد و دفترخانه از سامانه اعلام می‌کند.');return}
  const r=notaryDeed(v);base=r.total;rows=r.rows;
 }else{base=NOTARY_FIXED[type];rows=[['حق‌التحریر مقطوع این سند طبق اصلاحیه خرداد ۱۴۰۵ تعرفه',money(base)]]}
 const extra=Math.max(0,parties-2)*20000,vat=(base+extra)*.10,total=base+extra+vat;
 if(extra)rows.push([`متعهد اضافه: ${fa(parties-2)} نفر × ${money(20000)}`,money(extra)]);
 rows.push(['مالیات بر ارزش افزوده: ۱۰٪ حق‌التحریر',money(vat)]);
 rows.push(['<b>جمع تقریبی دفترخانه</b>',`<b>${money(total)}</b>`]);
 $('#nt-out').innerHTML=resultBox(`هزینه تقریبی دفترخانه:<br><span class="big">${money(total)}</span>${how(rows)}
  <div class="note">حق‌الثبت، مالیات نقل‌وانتقال، بهای اوراق و هزینه صدور الکترونیکی سند جدا از این مبلغ است. پرداخت حق‌التحریر اصولاً بالمناصفه بر عهده طرفین است، مگر توافق دیگری شده باشد.</div>`)};

/* ---------- ۳) تعرفه دفتر خدمات الکترونیک قضایی ---------- */
const JUDICIAL_SERVICES={
 dadkhast:['تنظیم و ثبت دادخواست بدوی / درخواست',144560],
 eteraz:['تنظیم و ثبت دادخواست اعتراضی (تجدیدنظر، واخواهی، فرجام)',144560],
 shekayat:['تنظیم و ثبت شکواییه / اعلام جرم',144560],
 ezhar:['تنظیم و ثبت اظهارنامه',118150],
 layehe:['تنظیم و ثبت لایحه / اعلام نظریه کارشناسی',118150],
 vakhast:['تنظیم و ثبت واخواست اسناد تجاری',94520],
 vekalat:['ثبت قرارداد و اعطای وکالت',94520],
 suepishine:['تقاضای گواهی عدم سوءپیشینه',215450],
 sana:['تکمیل ثبت اطلاعات و ارائه شناسه قضایی (ثنا)',18765],
 peygiri:['پیگیری اظهارنامه، شکواییه یا دادخواست',13900]};
window.gotoCourtFee=function(){const el=$('#hd-amount');
 if(el)el.closest('.calc').scrollIntoView({behavior:'smooth',block:'center'})};
window.calcJudicial=function(){
 const[name,fee]=JUDICIAL_SERVICES[$('#js-type').value];
 const count=Math.min(50,Math.max(1,num($('#js-count').value)|0||1));
 $('#js-out').innerHTML=resultBox(`تعرفه دفتر خدمات قضایی:<br><span class="big">${money(fee*count)}</span>
  ${how([[`${name}: هر مورد`,money(fee)],[`تعداد: ${fa(count)} مورد × ${money(fee)}`,money(fee*count)]])}
  <div class="note">این مبلغ فقط دستمزد دفتر خدمات الکترونیک قضایی است؛ هزینه دادرسی دادگاه، مالیات بر ارزش افزوده و هزینه برگ‌ها جداگانه محاسبه می‌شود.</div>`)};

/* ---------- ۴) مالیات نقل‌وانتقال ملک، سرقفلی و خودرو ---------- */
window.taxTypeChange=function(){const t=$('#tx-type').value;
 $('#tx-property').style.display=t==='property'?'':'none';
 $('#tx-sarghofli').style.display=t==='sarghofli'?'':'none';
 $('#tx-car').style.display=t==='car'?'':'none'};
window.calcTransferTax=function(){
 const t=$('#tx-type').value;let tax,rows,note;
 if(t==='property'){const v=num($('#tx-value').value);
  if(v<=0){$('#tx-out').innerHTML=resultBox('ارزش معاملاتی ملک را درست وارد کن؛ این عدد قیمت بازار نیست و کمیسیون تقویم املاک آن را تعیین می‌کند.');return}
  tax=v*.05;rows=[[`۵٪ × ارزش معاملاتی ${money(v)}`,money(tax)]];
  note='مؤدی این مالیات فروشنده (مالک عین) است و پیش از تنظیم سند قطعی در دفترخانه پرداخت می‌شود.';
 }else if(t==='sarghofli'){const got=num($('#tx-got').value),v=num($('#tx-sg-value').value);
  if(got<=0&&v<=0){$('#tx-out').innerHTML=resultBox('مبلغ دریافتی بابت سرقفلی را وارد کن.');return}
  const floor=25*v,base=Math.max(got,floor);tax=base*.02;
  rows=[['وجوه دریافتی اعلامی',money(got)]];
  if(v>0)rows.push([`حداقل قانونی مأخذ: ۲۵ برابر ارزش معاملاتی (${money(v)})`,money(floor)]);
  rows.push([`مأخذ نهایی (بزرگ‌ترِ دو عدد بالا)`,money(base)],[`۲٪ × ${money(base)}`,money(tax)]);
  note='مؤدی مالیات حق واگذاری محل، واگذارکننده سرقفلی است؛ اگر سند ملک هم منتقل شود، مالیات ۵٪ ملک جدا حساب می‌شود.';
 }else{const base0=num($('#tx-car-base').value),rate=+$('#tx-car-type').value,year=num($('#tx-car-year').value)|0;
  if(base0<=0||year<1350||year>1405){$('#tx-out').innerHTML=resultBox('مأخذ رسمی خودرو و سال ساخت شمسی را درست وارد کن.');return}
  const age=Math.max(0,1405-year),coef=Math.max(40,100-10*age)/100;
  const base=base0*coef;tax=base*rate;
  rows=[['مأخذ رسمی سازمان امور مالیاتی در سال تولید',money(base0)],
   [`ضریب سال ساخت ${fa(year)} (${fa(age)} سال گذشته): ${fa(coef*100)}٪ مأخذ`,money(base)],
   [`نرخ ${rate===.01?'۱٪ (تولید داخل)':'۲٪ (وارداتی)'} × ${money(base)}`,money(tax)]];
  note='مأخذ، ارزش اعلامی سازمان امور مالیاتی برای همان مدل و سال ساخت است، نه قیمت معامله؛ پرداخت آن پیش از تعویض پلاک یا ثبت سند لازم است و اصولاً بر عهده فروشنده است.';
 }
 $('#tx-out').innerHTML=resultBox(`مالیات نقل‌وانتقال:<br><span class="big">${money(tax)}</span>${how(rows)}
  <div class="note">${note}</div>`)};


/* ---------- ۵) خسارت تأخیر تأدیه چک ---------- */
window.calcChequeDelay=function(){
 const a=num($('#cd-amount').value),y1=+$('#cd-y1').value,y2=+$('#cd-y2').value;
 if(a<=0){$('#cd-out').innerHTML=resultBox('مبلغ چک را درست وارد کن.');return}
 if(y2<y1){$('#cd-out').innerHTML=resultBox('سال وصول نمی‌تواند قبل از سال سررسید چک باشد.');return}
 const idx2=CPI[y2]??CPI[1404],total=a*idx2/CPI[y1];
 $('#cd-out').innerHTML=resultBox(
  `اصل چک + خسارت تأخیر تأدیه:<br><span class="big">${money(total)}</span>
   ${how([['اصل مبلغ چک',money(a)],['خسارت تأخیر تأدیه از سررسید تا وصول',money(total-a)],
    [`محاسبه: ${money(a)} × شاخص ${fa(y2>1404?1404:y2)} (${faDec(idx2)}) ÷ شاخص ${fa(y1)} (${faDec(CPI[y1])})`,money(total)]])}
   <div class="note"><b>⚠️ این عدد تقریبی است:</b> محاسبه با شاخص <b>سالانه</b> انجام شده، ولی ملاک دادگاه شاخص <b>ماهانه</b> بانک مرکزی است (رأی وحدت رویه ۸۵۰) و نتیجه نهایی می‌تواند فرق کند. برخلاف طلب عادی، خسارت تأخیر چک از تاریخ سررسید چک محاسبه می‌شود، نه از تاریخ مطالبه (رأی وحدت رویه ۸۲۴). اگر اعسار محکوم‌علیه پذیرفته شود، توقف ادامه خسارت از تاریخ تقدیم دادخواست اعسار در دادگاه بررسی می‌شود و این ماشین‌حساب آن توقف را اعمال نمی‌کند.${y2>1404?'<br>شاخص رسمی ۱۴۰۵ هنوز منتشر نشده و شاخص ۱۴۰۴ ملاک گرفته شد.':''}</div>`)};

/* ---------- ۶) جریمه دیرکرد اقساط وام بانکی ---------- */
window.calcLoanLate=function(){
 const p=num($('#ll-amount').value),rate=num($('#ll-rate').value),days=num($('#ll-days').value),kind=$('#ll-kind').value;
 if(p<=0||days<=0||(kind!=='qard'&&rate<=0)){$('#ll-out').innerHTML=resultBox('مبلغ قسط معوق، نرخ سود سالانه (برای تسهیلات عادی) و روزهای تأخیر را درست وارد کن.');return}
 /* پلکان آبان ۱۴۰۵: تا ۲ ماه سود+۶، سررسیدگذشته سود+۸، معوق سود+۱۰، مشکوک‌الوصول سود+۱۲؛ قرض‌الحسنه ۱۲٪ */
 let penaltyRate,label;
 if(kind==='qard'){penaltyRate=12;label='قرض‌الحسنه: نرخ وجه التزام ۱۲٪ سالانه'}
 else{const add=days<=60?6:days<=180?8:days<=540?10:12;
  const cls=days<=60?'تا دو ماه از سررسید':days<=180?'سررسیدگذشته (بیش از دو تا شش ماه)':days<=540?'معوق (بیش از شش تا هجده ماه)':'مشکوک‌الوصول (بیش از هجده ماه)';
  penaltyRate=rate+add;label=`${cls}: نرخ سود ${faDec(rate)}٪ + ${fa(add)} واحد درصد`}
 const fee=p*penaltyRate/100*days/365;
 $('#ll-out').innerHTML=resultBox(
  `جریمه دیرکرد تقریبی:<br><span class="big">${money(fee)}</span>
   ${how([['مبلغ قسط معوق',money(p)],[`نرخ وجه التزام (${label})`,faDec(penaltyRate)+'٪ سالانه'],
    [`محاسبه: ${money(p)} × ${faDec(penaltyRate)}٪ × ${fa(days)} روز ÷ ۳۶۵`,money(fee)],
    ['مجموع قابل پرداخت برای این قسط',money(p+fee)]])}
   <div class="note">پلکان وجه التزام طبق مصوبه آبان ۱۴۰۵ بانک مرکزی: تا دو ماه از سررسید سود+۶، سررسیدگذشته سود+۸، معوق سود+۱۰ و مشکوک‌الوصول سود+۱۲ واحد درصد؛ برای قرض‌الحسنه ۱۲٪. طبقه‌بندی دقیق بدهی و نرخ قرارداد بانک خود را بررسی کنید؛ محاسبه تقریبی است.</div>`)};

/* ---------- کارت‌ها ---------- */
function newCalcs(){return `
<div class="calc"><h3><svg aria-hidden="true"><use href="#i-brief"/></svg> حق‌الوکاله و تمبر وکالت</h3>
 <p class="sub">تعرفه دعاوی مالی پلکانی است: ۸٪ تا ۵۰ میلیون تومان، بعد ۷٪، ۵٪، ۴٪ و ۳٪؛ تمبر وکالت هم ۵٪ حق‌الوکاله است.</p>
 <label>بهای خواسته (تومان)</label><input id="lf-amount" inputmode="numeric" placeholder="مثلاً ۵۰۰٬۰۰۰٬۰۰۰">
 <label>مرحله رسیدگی</label><select id="lf-stage">
 <option value="both">بدوی + تجدیدنظر (کل تعرفه)</option>
 <option value="badvi">فقط بدوی (۶۰٪ تعرفه)</option>
 <option value="tajdid">فقط تجدیدنظر (۴۰٪ تعرفه)</option>
 <option value="badvi-final">حکم بدوی از حیث بهای خواسته قطعی است (۱۰٪ بهای خواسته)</option></select>
 <label>حق‌الوکاله توافقی درج‌شده در وکالت‌نامه (تومان، اختیاری)</label><input id="lf-agreed" inputmode="numeric" placeholder="اگر توافقی نیست خالی بگذار">
 <button class="btn" onclick="calcLawyerFee()">محاسبه حق‌الوکاله و تمبر</button><div id="lf-out"></div>
 <p class="note">مبنای قانونی: ماده ۹ آیین‌نامه تعرفه حق‌الوکاله، حق‌المشاوره و هزینه سفر وکلای دادگستری مصوب ۲۸ اسفند ۱۳۹۸ رئیس قوه قضاییه (حکم بدوی قطعی از حیث بهای خواسته: ۱۰٪ بهای خواسته طبق ماده ۹؛ در غیر این صورت پلکان ۸ تا ۳ درصد و تقسیم ۶۰٪ بدوی و ۴۰٪ تجدیدنظر طبق ماده ۲۱) و ماده ۱۰۳ قانون مالیات‌های مستقیم برای تمبر ۵٪ علی‌الحساب، با حداقل ۵٪ تعرفه هر مرحله. قرارداد حق‌الوکاله معتبر است (ماده ۲ آیین‌نامه) و دادگاه نسبت به محکوم‌علیه حداکثر تا سقف تعرفه حکم می‌دهد. دعاوی خانوادگی و غیرمالی بازه جدا دارند (خانوادگی ۵۰۰ هزار تا ۲۰ میلیون تومان، غیرمالی ۴۰۰ هزار تا ۳۰ میلیون تومان؛ ماده ۱۳ آیین‌نامه). محاسبه تقریبی است؛ ${CHECKED}.</p>
 ${refLink('تعرفه حق‌الوکاله')}</div>

<div class="calc"><h3><svg aria-hidden="true"><use href="#i-scroll"/></svg> هزینه دفترخانه (حق‌التحریر)</h3>
 <p class="sub">دستمزد دفتر اسناد رسمی برای سند قطعی ملک و وکالت‌نامه‌ها، طبق تعرفه سازمان ثبت.</p>
 <label>نوع سند</label><select id="nt-type" onchange="notaryTypeChange()">
 <option value="deed">سند قطعی انتقال ملک (طبق ارزش معاملاتی)</option>
 <option value="sale_poa">وکالت‌نامه فروش یا انتقال با حق عزل</option>
 <option value="car_poa">وکالت کاری وسایل نقلیه و ماشین‌آلات</option>
 <option value="poa">سایر وکالت‌نامه‌ها</option>
 <option value="eqrar">اقرارنامه، تعهدنامه، رضایت‌نامه، اقاله</option>
 <option value="mehrieh">اقرار به وصول، ابراء یا بذل مهریه</option>
 <option value="other">سایر اسناد غیرمالی</option></select>
 <div id="nt-value-wrap"><label>ارزش معاملاتی ملک (تومان)</label><input id="nt-value" inputmode="numeric" placeholder="مثلاً ۵۰۰٬۰۰۰٬۰۰۰">
 <p class="note">ارزش معاملاتی با قیمت بازار فرق دارد و معمولاً خیلی کمتر از آن است؛ دفترخانه آن را از سامانه اعلام می‌کند.</p></div>
 <label>تعداد متعهدین سند</label><input id="nt-parties" type="number" min="1" value="2" inputmode="numeric">
 <button class="btn" onclick="calcNotary()">محاسبه هزینه دفترخانه</button><div id="nt-out"></div>
 <p class="note">مبنای قانونی: تعرفه حق‌التحریر دفاتر اسناد رسمی سال ۱۴۰۵ سازمان ثبت اسناد و املاک کشور (مواد ۱۲۳ و ۱۲۴ اصلاحی قانون ثبت؛ با اصلاحیه خرداد ۱۴۰۵ برای اسناد غیرمالی مقطوع) و مالیات بر ارزش افزوده ۱۰٪ روی حق‌التحریر. برای هر متعهد بیش از دو نفر، ۲۰ هزار تومان اضافه می‌شود. مبلغ نهایی را دفترخانه اعلام می‌کند. محاسبه تقریبی است؛ ${CHECKED}.</p>
 ${refLink('حق‌التحریر دفترخانه')}</div>

<div class="calc"><h3><svg aria-hidden="true"><use href="#i-landmark"/></svg> تعرفه دفتر خدمات قضایی</h3>
 <p class="sub">دستمزد دفتر خدمات الکترونیک قضایی برای ثبت دادخواست، شکواییه، اظهارنامه و مانند آن؛ جدا از هزینه دادرسی دادگاه است.</p>
 <label>نوع خدمت</label><select id="js-type">
 ${Object.entries(JUDICIAL_SERVICES).map(([k,v])=>`<option value="${k}">${v[0]} — ${money(v[1])}</option>`).join('')}
 </select>
 <label>تعداد</label><input id="js-count" type="number" min="1" value="1" inputmode="numeric">
 <button class="btn" onclick="calcJudicial()">محاسبه تعرفه دفتر خدمات</button><div id="js-out"></div>
 <p class="note">مبنای قانونی: تعرفه مصوب کارگروه دفاتر خدمات الکترونیک قضایی برای سال ۱۴۰۵ (۳۹٪ بیشتر از ۱۴۰۴). هزینه دادرسی دادگاه جداست و در ماشین‌حساب «هزینه دادرسی دعاوی مالی» همین صفحه حساب می‌شود: <a href="#/tools" onclick="gotoCourtFee();return false">رفتن به ماشین‌حساب هزینه دادرسی ←</a> محاسبه تقریبی است؛ ${CHECKED}.</p>
 ${refLink('دفتر خدمات الکترونیک قضایی')}</div>

<div class="calc"><h3><svg aria-hidden="true"><use href="#i-receipt"/></svg> مالیات نقل‌وانتقال ملک و خودرو</h3>
 <p class="sub">ملک ۵٪ ارزش معاملاتی، سرقفلی ۲٪ مبلغ واگذاری و خودرو ۱٪ داخلی یا ۲٪ وارداتی از مأخذ رسمی سازمان امور مالیاتی.</p>
 <label>موضوع انتقال</label><select id="tx-type" onchange="taxTypeChange()">
 <option value="property">ملک (انتقال قطعی)</option>
 <option value="sarghofli">سرقفلی / حق واگذاری محل</option>
 <option value="car">خودرو یا موتورسیکلت</option></select>
 <div id="tx-property"><label>ارزش معاملاتی ملک (تومان)</label><input id="tx-value" inputmode="numeric" placeholder="مثلاً ۵۰۰٬۰۰۰٬۰۰۰">
 <p class="note">ارزش معاملاتی عدد دولتی کمیسیون تقویم املاک است، نه قیمت فروش ملک.</p></div>
 <div id="tx-sarghofli" style="display:none"><label>وجوه دریافتی بابت سرقفلی (تومان)</label><input id="tx-got" inputmode="numeric" placeholder="مثلاً ۴٬۰۰۰٬۰۰۰٬۰۰۰">
 <label>ارزش معاملاتی ملک (تومان، اختیاری)</label><input id="tx-sg-value" inputmode="numeric" placeholder="برای حداقل قانونی مأخذ"></div>
 <div id="tx-car" style="display:none"><label>مأخذ رسمی سازمان امور مالیاتی در سال تولید (تومان)</label><input id="tx-car-base" inputmode="numeric" placeholder="از جدول سازمان امور مالیاتی">
 <div class="row2"><div><label>نوع خودرو</label><select id="tx-car-type"><option value="0.01">تولید داخل (۱٪)</option><option value="0.02">وارداتی (۲٪)</option></select></div>
 <div><label>سال ساخت (شمسی)</label><input id="tx-car-year" type="number" min="1350" max="1405" value="1402" inputmode="numeric"></div></div></div>
 <button class="btn" onclick="calcTransferTax()">محاسبه مالیات نقل‌وانتقال</button><div id="tx-out"></div>
 <p class="note">مبنای قانونی: ماده ۵۹ قانون مالیات‌های مستقیم (ملک ۵٪ ارزش معاملاتی و حق واگذاری محل ۲٪ وجوه دریافتی؛ حداقل مأخذ سرقفلی ۲۵ برابر ارزش معاملاتی طبق ماده ۴ قانون الزام به ثبت رسمی معاملات اموال غیرمنقول) و ماده ۳۰ قانون مالیات بر ارزش افزوده مصوب ۱۴۰۰ برای خودرو (۱٪ داخلی و ۲٪ وارداتی؛ مأخذ تا شش سال پس از تولید هر سال ۱۰٪ کم می‌شود و از سال ششم ۴۰٪ مأخذ اولیه است؛ مأخذهای ۱۴۰۵ در جدول سازمان امور مالیاتی اعلام شده‌اند). محاسبه تقریبی است؛ ${CHECKED}.</p>
 ${refLink('مالیات نقل و انتقال')}</div>
<div class="calc"><h3>🧾 خسارت تأخیر تأدیه چک</h3>
 <p class="sub">خسارت تأخیر چک از تاریخ سررسید چک تا روز وصول، بر اساس شاخص تورم بانک مرکزی محاسبه می‌شود.</p>
 <label>مبلغ چک (تومان)</label><input id="cd-amount" inputmode="numeric" placeholder="مثلاً ۱۰۰٬۰۰۰٬۰۰۰">
 <div class="row2"><div><label>سال سررسید چک</label><select id="cd-y1">${CPI_YEARS.map(y=>`<option value="${y}"${y===1402?' selected':''}>${fa(y)}</option>`).join('')}</select></div>
 <div><label>سال وصول</label><select id="cd-y2">${CPI_YEARS.concat([1405]).map(y=>`<option value="${y}"${y===1405?' selected':''}>${fa(y)}</option>`).join('')}</select></div></div>
 <button class="btn" onclick="calcChequeDelay()">محاسبه خسارت تأخیر چک</button><div id="cd-out"></div>
 <p class="note">مبنای قانونی: تبصره الحاقی ماده ۲ قانون صدور چک (مصوب ۱۳۷۶)، ماده ۵۲۲ قانون آیین دادرسی مدنی، رأی وحدت رویه ۸۲۴ (مبدأ سررسید چک) و رأی وحدت رویه ۸۵۰ (شاخص ماهانه بانک مرکزی). <b>محاسبه با شاخص سالانه و تقریبی است</b>؛ ${CHECKED}.</p>
 ${refLink('خسارت تأخیر تأدیه چک')}</div>

<div class="calc"><h3>🏦 جریمه دیرکرد اقساط وام</h3>
 <p class="sub">وجه التزام دیرکرد قسط وام بانکی به‌صورت پلکانی (مصوبه آبان ۱۴۰۵ بانک مرکزی): سود+۶ تا دو ماه، بعد سود+۸، سود+۱۰ و سود+۱۲؛ قرض‌الحسنه ۱۲٪.</p>
 <label>مبلغ قسط معوق (تومان)</label><input id="ll-amount" inputmode="numeric" placeholder="مثلاً ۱۰٬۰۰۰٬۰۰۰">
 <label>نوع تسهیلات</label><select id="ll-kind"><option value="normal">تسهیلات عادی (عقود مبادله‌ای)</option><option value="qard">قرض‌الحسنه (وجه التزام ۱۲٪)</option></select>
 <div class="row2"><div><label>نرخ سود سالانه وام (٪)</label><input id="ll-rate" type="number" min="0" step="0.5" value="23" inputmode="decimal"></div>
 <div><label>روزهای تأخیر</label><input id="ll-days" type="number" min="0" value="30" inputmode="numeric"></div></div>
 <button class="btn" onclick="calcLoanLate()">محاسبه جریمه دیرکرد</button><div id="ll-out"></div>
 <p class="note">مبنای قانونی: مصوبه آبان ۱۴۰۵ بانک مرکزی درباره وجه التزام تأخیر تأدیه به‌صورت پلکانی بر اساس طبقه بدهی (تا دو ماه سود+۶، سررسیدگذشته سود+۸، معوق سود+۱۰، مشکوک‌الوصول سود+۱۲) و نرخ ۱۲٪ برای قرض‌الحسنه. در عقود مشارکتی و قراردادهای خاص، متن قرارداد ملاک است. محاسبه تقریبی است؛ ${CHECKED}.</p>
 ${refLink('وجه التزام تأخیر تأدیه وام')}</div>
`}

const origTools2=window.viewTools;
window.viewTools=function(){origTools2();
 const grid=document.querySelector('.calc-grid');
 if(grid)grid.insertAdjacentHTML('beforeend',newCalcs());
 if(window.applyCompactTools)applyCompactTools()};
})();
