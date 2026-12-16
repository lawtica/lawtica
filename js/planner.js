/* Lawtica — برنامه مطالعه و شمارش معکوس آزمون
   آزمون و تاریخ و ساعت مطالعه را انتخاب کن؛ برنامه روزانه و هفتگی بر اساس
   ضریب درس‌ها ساخته می‌شود. همه‌چیز روی گوشی خودت ذخیره می‌شود (localStorage)
   و جایی ارسال نمی‌شود. متن‌ها و چیدمان، نوشته خود لاوتیکاست. */
(function(){
'use strict';

/* ---------- تبدیل تاریخ جلالی ⇄ میلادی (الگوریتم حسابی تقویم جلالی) ---------- */
function div(a,b){return Math.floor(a/b)}
function mod(a,b){return a-Math.floor(a/b)*b}
var JAL_BREAKS=[-61,9,38,199,426,686,756,818,1111,1181,1210,1635,2060,2097,2192,2262,2324,2394,2456,3178];
function jalCal(jy){
 var bl=JAL_BREAKS.length,gy=jy+621,leapJ=-14,jp=JAL_BREAKS[0],jm,jump=0,i,leap,leapG,march,n;
 if(jy<jp||jy>=JAL_BREAKS[bl-1])return null;
 for(i=1;i<bl;i++){jm=JAL_BREAKS[i];jump=jm-jp;if(jy<jm)break;leapJ+=div(jump,33)*8+div(mod(jump,33),4);jp=jm}
 n=jy-jp;
 leapJ+=div(n,33)*8+div(mod(n,33)+3,4);
 if(mod(jump,33)===4&&jump-n===4)leapJ+=1;
 leapG=div(gy,4)-div((div(gy,100)+1)*3,4)-150;
 march=20+leapJ-leapG;
 if(jump-n<6)n=n-jump+div(jump+4,33)*33;
 leap=mod(mod(n+1,33)-1,4);
 if(leap===-1)leap=4;
 return{leap:leap,gy:gy,march:march};
}
/* میلادی ⇄ شماره روز ژولیانی (فرمول استاندارد) */
function g2d(gy,gm,gd){
 var a=div(14-gm,12),y=gy+4800-a,m=gm+12*a-3;
 return gd+div(153*m+2,5)+365*y+div(y,4)-div(y,100)+div(y,400)-32045;
}
function d2g(jdn){
 var l=jdn+68569,n=div(4*l,146097);
 l=l-div(146097*n+3,4);
 var i=div(4000*(l+1),1461001);
 l=l-div(1461*i,4)+31;
 var j=div(80*l,2447),gd=l-div(2447*j,80);
 l=div(j,11);
 var gm=j+2-12*l,gy=100*(n-49)+i+l;
 return{gy:gy,gm:gm,gd:gd};
}
function j2d(jy,jm,jd){
 var r=jalCal(jy);
 return g2d(r.gy,3,r.march)+(jm-1)*31-div(jm,7)*(jm-7)+jd-1;
}
function d2j(jdn){
 var gy=d2g(jdn).gy,jy=gy-621,r=jalCal(jy),jdn1f=g2d(gy,3,r.march),k=jdn-jdn1f,jm,jd;
 if(k>=0){
  if(k<=185){jm=1+div(k,31);jd=mod(k,31)+1}
  else{k-=186;jm=7+div(k,30);jd=mod(k,30)+1}
 }else{
  jy-=1;k+=179;
  if(r.leap===1)k+=1;
  jm=7+div(k,30);jd=mod(k,30)+1;
 }
 return{jy:jy,jm:jm,jd:jd};
}
function toJalaali(gy,gm,gd){return d2j(g2d(gy,gm,gd))}
function toGregorian(jy,jm,jd){return d2g(j2d(jy,jm,jd))}
function isLeapJalaali(jy){var r=jalCal(jy);return !!r&&r.leap===0}
function jalaaliMonthLength(jy,jm){
 if(jm<=6)return 31;
 if(jm<=11)return 30;
 return isLeapJalaali(jy)?30:29;
}
function validJalaali(jy,jm,jd){
 return Number.isInteger(jy)&&Number.isInteger(jm)&&Number.isInteger(jd)&&
  jy>=1300&&jy<=1500&&jm>=1&&jm<=12&&jd>=1&&jd<=jalaaliMonthLength(jy,jm);
}

var MONTHS=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
var WEEKDAYS=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه']; /* از شنبه */
function faNum(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})}
function fmtJalaali(j){return faNum(j.jd)+' '+MONTHS[j.jm-1]+' '+faNum(j.jy)}
function dateToJalaali(dt){return toJalaali(dt.getFullYear(),dt.getMonth()+1,dt.getDate())}
function jalaaliToDate(j){var g=toGregorian(j.jy,j.jm,j.jd);return new Date(g.gy,g.gm-1,g.gd)}
function midnight(dt){return new Date(dt.getFullYear(),dt.getMonth(),dt.getDate())}
function addDays(dt,n){var d=midnight(dt);d.setDate(d.getDate()+n);return d}
function daysBetween(a,b){return Math.round((midnight(b)-midnight(a))/86400000)}
/* ۰=شنبه … ۶=جمعه */
function weekIndex(dt){return (dt.getDay()+1)%7}
function weekdayName(dt){return WEEKDAYS[weekIndex(dt)]}
function fmtMinutes(m){
 m=Math.round(m);
 if(m<60)return faNum(m)+' دقیقه';
 var h=Math.floor(m/60),r=m%60;
 return faNum(h)+' ساعت'+(r?' و '+faNum(r)+' دقیقه':'');
}

/* ---------- آزمون‌ها و درس‌های پیش‌فرض (ضریب‌ها پیشنهادی و قابل ویرایش‌اند) ---------- */
var EXAMS=[
 {id:'arshad',name:'ارشد حقوق خصوصی',icon:'book',color:'c-violet',
  fixedDate:{jy:1406,jm:2,jd:16},
  note:'تاریخ پیش‌فرض: ۱۶ اردیبهشت ۱۴۰۶؛ اگر تاریخ رسمی آزمون عوض شد، همین‌جا اصلاحش کن.',
  subjects:[['حقوق مدنی',3],['حقوق تجارت',2],['متون فقه',2],['متون حقوقی',2],['آیین دادرسی مدنی',1]]},
 {id:'vekalat',name:'آزمون وکالت',icon:'scale',color:'c-blue',
  note:'تاریخ دقیق آزمون وکالت را خودت وارد کن؛ ضریب‌ها پیشنهادی لاوتیکاست و قابل ویرایش‌اند.',
  subjects:[['حقوق مدنی',2],['آیین دادرسی مدنی',2],['حقوق تجارت',2],['حقوق جزا',2],['آیین دادرسی کیفری',2],['اصول فقه',1],['حقوق ثبت',1],['متون فقه',1]]},
 {id:'qezavat',name:'آزمون قضاوت',icon:'gavel',color:'c-gold',
  note:'تاریخ دقیق آزمون قضاوت را خودت وارد کن؛ ضریب‌ها پیشنهادی لاوتیکاست و قابل ویرایش‌اند.',
  subjects:[['حقوق مدنی',2],['آیین دادرسی مدنی',2],['حقوق جزا',2],['آیین دادرسی کیفری',2],['حقوق تجارت',1],['اصول فقه',1],['متون فقه',1],['حقوق اساسی',1]]},
 {id:'custom',name:'تاریخ دلخواه',icon:'planner',color:'c-teal',
  note:'برای هر آزمونی که داری؛ تاریخ و درس‌ها و ضریب‌ها را خودت بچین.',
  subjects:[['حقوق مدنی',2],['آیین دادرسی مدنی',1],['حقوق تجارت',1]]}
];
function examById(id){return EXAMS.find(function(e){return e.id===id})||EXAMS[0]}

/* ---------- تقسیم زمان روزانه بر اساس ضریب (واحد ۵ دقیقه، جمع دقیق) ---------- */
function allocateBlocks(subjects,totalMinutes){
 var active=subjects.filter(function(s){return s.on&&s.w>0&&s.name.trim()});
 if(!active.length||totalMinutes<=0)return[];
 var units=Math.max(active.length,Math.round(totalMinutes/5));
 var wsum=active.reduce(function(a,s){return a+s.w},0);
 var raw=active.map(function(s){return units*s.w/wsum});
 var base=raw.map(function(r){return Math.max(1,Math.floor(r))});
 var diff=units-base.reduce(function(a,b){return a+b},0);
 var order=raw.map(function(r,i){return{i:i,frac:r-Math.floor(r)}})
  .sort(function(a,b){return b.frac-a.frac});
 var k=0;
 while(diff>0){base[order[k%order.length].i]++;diff--;k++}
 k=order.length-1;
 while(diff<0){
  var idx=order[((k%order.length)+order.length)%order.length].i;
  if(base[idx]>1){base[idx]--;diff++}
  k--;
  if(k<-order.length*4)break;
 }
 return active.map(function(s,i){return{name:s.name.trim(),w:s.w,minutes:base[i]*5}});
}
/* جمعه سبک: مرور و تست، نصف ساعت روزهای عادی */
function fridayBlocks(totalMinutes){
 var t=Math.max(30,Math.round(totalMinutes/2/5)*5);
 var parts=[['مرور درس‌های هفته',0.5],['تست و رفع اشکال',0.35],['فلش‌کارت ماده‌های مهم',0.15]];
 var mins=parts.map(function(p){return Math.max(5,Math.round(t*p[1]/5)*5)});
 var diff=t-mins.reduce(function(a,b){return a+b},0);
 mins[0]+=diff;
 return parts.map(function(p,i){return{name:p[0],w:0,minutes:mins[i],friday:true}});
}
function dayBlocks(subjects,totalMinutes,date,rotate){
 if(weekIndex(date)===6)return fridayBlocks(totalMinutes);
 var blocks=allocateBlocks(subjects,totalMinutes);
 if(rotate&&blocks.length>1){
  var r=weekIndex(date)%blocks.length;
  blocks=blocks.slice(r).concat(blocks.slice(0,r));
 }
 return blocks;
}
/* ---------- فازبندی مسیر تا آزمون ---------- */
function phaseSplit(daysLeft){
 if(daysLeft>90)return[{name:'آموزش',pct:55,desc:'درس را از پایه یاد بگیر و نکته‌برداری کن؛ تست فقط برای تثبیت همان مبحث.'},
  {name:'تست و مرور',pct:30,desc:'تست زمان‌دار بزن، اشتباه‌ها را دفتر کن و نکته‌های پرتکرار را مرور کن.'},
  {name:'جمع‌بندی',pct:15,desc:'خلاصه‌ها و فلش‌کارت‌ها را بچرخان و آزمون شبیه‌ساز بده؛ درس تازه شروع نکن.'}];
 if(daysLeft>30)return[{name:'آموزش',pct:45,desc:'مبحث‌های مانده را تمام کن و هم‌زمان از درس‌های خوانده‌شده تست بزن.'},
  {name:'تست و مرور',pct:35,desc:'تست زمان‌دار و مرور اشتباه‌ها؛ نقطه‌ضعف‌ها را همین‌جا پیدا کن.'},
  {name:'جمع‌بندی',pct:20,desc:'خلاصه‌ها، فلش‌کارت و آزمون شبیه‌ساز؛ درس تازه شروع نکن.'}];
 if(daysLeft>14)return[{name:'آموزش فشرده',pct:30,desc:'فقط مبحث‌های پرتکرار و ضریب‌بالا را ببند؛ سراغ جزئیات کم‌اهمیت نرو.'},
  {name:'تست و مرور',pct:40,desc:'تست زمان‌دار هر روز و مرور دفتر اشتباه‌ها.'},
  {name:'جمع‌بندی',pct:30,desc:'خلاصه‌ها و فلش‌کارت‌ها را چند دور بچرخان و شبیه‌ساز بده.'}];
 return[{name:'تست و مرور',pct:55,desc:'دیگر درس تازه نخوان؛ تست زمان‌دار بزن و اشتباه‌ها را همان روز مرور کن.'},
  {name:'جمع‌بندی',pct:45,desc:'خلاصه‌ها، فلش‌کارت و خواب و آرامش؛ روز قبل از آزمون سبک مرور کن.'}];
}
function buildPhases(today,examDate,daysLeft){
 var split=phaseSplit(daysLeft),start=midnight(today),used=0;
 return split.map(function(p,i){
  var len=i===split.length-1?daysLeft-used:Math.round(daysLeft*p.pct/100);
  var from=addDays(start,used),to=addDays(start,used+len);
  used+=len;
  return{name:p.name,pct:p.pct,desc:p.desc,from:from,to:to,days:len,current:i===0};
 });
}

/* ---------- وضعیت و ذخیره‌سازی ---------- */
var LS_KEY='lawtica-planner',LS_PROG='lawtica-planner-progress';
function defaultConfig(exam){
 var date=exam.fixedDate?{jy:exam.fixedDate.jy,jm:exam.fixedDate.jm,jd:exam.fixedDate.jd}
  :dateToJalaali(addDays(new Date(),180));
 return{date:date,hours:4.5,
  subjects:exam.subjects.map(function(s){return{name:s[0],w:s[1],on:true}})};
}
function loadState(){
 var st=null;
 try{st=JSON.parse(localStorage.getItem(LS_KEY)||'null')}catch(e){st=null}
 if(!st||typeof st!=='object'||!st.configs)st={exam:'arshad',configs:{}};
 if(!examById(st.exam))st.exam='arshad';
 EXAMS.forEach(function(e){if(!st.configs[e.id])st.configs[e.id]=defaultConfig(e)});
 return st;
}
function saveState(){try{localStorage.setItem(LS_KEY,JSON.stringify(state))}catch(e){}}
function loadProgress(){
 try{return JSON.parse(localStorage.getItem(LS_PROG)||'{}')||{}}catch(e){return{}}
}
function saveProgress(){try{localStorage.setItem(LS_PROG,JSON.stringify(progress))}catch(e){}}
var state=null,progress=null;
function cfg(){return state.configs[state.exam]}
function dateKey(dt){
 return dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');
}
function blockDone(dt,name){var d=progress[dateKey(dt)];return !!(d&&d[name])}

/* ---------- خواندن فرم ---------- */
function faToEn(s){return String(s||'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)})
 .replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/٫/g,'.')}
function readForm(){
 var c=cfg();
 var jd=parseInt(faToEn(document.getElementById('plDay').value),10);
 var jm=parseInt(document.getElementById('plMonth').value,10);
 var jy=parseInt(faToEn(document.getElementById('plYear').value),10);
 var hours=parseFloat(faToEn(document.getElementById('plHours').value));
 var rows=document.querySelectorAll('.pl-subj');
 var subjects=[];
 rows.forEach(function(row){
  subjects.push({
   name:row.querySelector('.pl-subj-name').value.trim(),
   w:Math.max(0,Math.min(10,parseFloat(faToEn(row.querySelector('.pl-subj-w').value))||0)),
   on:row.querySelector('.pl-subj-on').checked
  });
 });
 return{date:{jy:jy,jm:jm,jd:jd},hours:hours,subjects:subjects};
}
function showError(msg){
 var err=document.getElementById('plError');
 if(err){err.textContent=msg;err.style.display=msg?'block':'none'}
}

/* ---------- رندر ---------- */
function subjectRow(s,i){
 return '<div class="pl-subj'+(s.on?'':' off')+'">'+
  '<label class="pl-subj-check"><input type="checkbox" class="pl-subj-on" '+(s.on?'checked':'')+
   ' aria-label="فعال بودن درس" onchange="plannerToggleSubject(this)"><span class="pl-box"></span></label>'+
  '<input class="pl-subj-name" value="'+esc(s.name)+'" placeholder="نام درس" aria-label="نام درس">'+
  '<label class="pl-subj-w-wrap">ضریب<input class="pl-subj-w" inputmode="decimal" value="'+faNum(s.w)+'" aria-label="ضریب درس"></label>'+
  '<button type="button" class="pl-subj-del" onclick="plannerRemoveSubject('+i+')" aria-label="حذف درس">✕</button></div>';
}
function formHTML(){
 var exam=examById(state.exam),c=cfg();
 return '<div class="wizard-card">'+
  '<span class="badge">برنامه‌ساز مطالعه لاوتیکا</span>'+
  '<h3 class="pl-h">۱) آزمونی که برایش می‌خوانی</h3>'+
  '<div class="risk-types" role="group" aria-label="انتخاب آزمون">'+
   EXAMS.map(function(e){
    return '<button type="button" class="risk-type'+(e.id===state.exam?' on':'')+'" onclick="plannerSetExam(\''+e.id+'\')" aria-pressed="'+(e.id===state.exam)+'">'+
     '<span class="menu-ic '+e.color+'">'+lxIcon(e.icon)+'</span>'+e.name+'</button>';
   }).join('')+'</div>'+
  '<p class="hint pl-note">'+exam.note+'</p>'+
  '<h3 class="pl-h">۲) تاریخ آزمون (شمسی)</h3>'+
  '<div class="pl-date">'+
   '<label>روز<input id="plDay" inputmode="numeric" value="'+faNum(c.date.jd)+'"></label>'+
   '<label>ماه<select id="plMonth">'+MONTHS.map(function(m,i){
     return '<option value="'+(i+1)+'"'+(c.date.jm===i+1?' selected':'')+'>'+m+'</option>'}).join('')+'</select></label>'+
   '<label>سال<input id="plYear" inputmode="numeric" value="'+faNum(c.date.jy)+'"></label>'+
  '</div>'+
  '<h3 class="pl-h">۳) روزی چند ساعت می‌خوانی؟</h3>'+
  '<label class="pl-hours"><input id="plHours" inputmode="decimal" value="'+faNum(c.hours)+'"><span>ساعت در روز (جمعه‌ها نصف حساب می‌شود)</span></label>'+
  '<h3 class="pl-h">۴) درس‌ها و ضریبشان</h3>'+
  '<p class="hint pl-note">تیک درس را برداری، از برنامه حذف می‌شود. ضریب بالاتر یعنی سهم بیشتر از ساعت روزانه.</p>'+
  '<div id="plSubjects">'+c.subjects.map(subjectRow).join('')+'</div>'+
  '<button type="button" class="btn small ghost pl-add" onclick="plannerAddSubject()">＋ افزودن درس</button>'+
  '<p class="wizard-error" id="plError" style="display:none" role="alert"></p>'+
  '<div class="wizard-nav"><button type="button" class="btn" onclick="plannerBuild()">'+lxIcon('planner')+' ساخت برنامه مطالعه</button></div>'+
  '<p class="hint pl-note">برنامه و تیک‌هایت فقط روی همین گوشی ذخیره می‌شود و جایی ارسال نمی‌شود.</p>'+
 '</div>';
}
function blockRow(dt,b){
 var done=blockDone(dt,b.name);
 return '<label class="pl-block'+(done?' done':'')+'">'+
  '<input type="checkbox" '+(done?'checked':'')+' data-date="'+dateKey(dt)+'" data-name="'+esc(b.name)+'" data-min="'+b.minutes+'" onchange="plannerToggleBlock(this)">'+
  '<span class="pl-box"></span><span class="pl-block-name">'+esc(b.name)+
  (b.w?' <small>ضریب '+faNum(b.w)+'</small>':'')+'</span>'+
  '<b class="pl-block-min">'+fmtMinutes(b.minutes)+'</b></label>';
}
function planHTML(){
 var c=cfg(),exam=examById(state.exam),today=midnight(new Date());
 var examDate=jalaaliToDate(c.date),daysLeft=daysBetween(today,examDate);
 var totalMin=Math.round(c.hours*60);
 if(daysLeft<0){
  return '<div class="wizard-card pl-result"><h3>تاریخ آزمون گذشته است</h3>'+
   '<p class="wizard-intro">'+exam.name+' در '+fmtJalaali(c.date)+' بوده؛ تاریخ تازه‌ای وارد کن تا برنامه جدید بسازیم.</p></div>';
 }
 var weeks=Math.floor(daysLeft/7),remDays=daysLeft%7;
 var phases=buildPhases(today,examDate,daysLeft);
 var todayBlocks=dayBlocks(c.subjects,totalMin,today,false);
 var weekStart=addDays(today,-weekIndex(today));
 var weekDays=[];
 for(var i=0;i<7;i++){
  var d=addDays(weekStart,i);
  weekDays.push({date:d,blocks:dayBlocks(c.subjects,totalMin,d,true),today:d.getTime()===today.getTime()});
 }
 var weekTotal=weekDays.reduce(function(a,d){return a+d.blocks.reduce(function(x,b){return x+b.minutes},0)},0);
 var weekDone=weekDays.reduce(function(a,d){return a+d.blocks.reduce(function(x,b){return x+(blockDone(d.date,b.name)?b.minutes:0)},0)},0);
 var todayTotal=todayBlocks.reduce(function(a,b){return a+b.minutes},0);
 var todayDone=todayBlocks.reduce(function(a,b){return a+(blockDone(today,b.name)?b.minutes:0)},0);
 var todayPct=todayTotal?Math.round(todayDone/todayTotal*100):0;
 var weekPct=weekTotal?Math.round(weekDone/weekTotal*100):0;
 /* ساعت مطالعه تقریبی تا آزمون: روزهای عادی کامل، جمعه‌ها نصف */
 var studyMin=0;
 for(var k=0;k<daysLeft;k++){var dd=addDays(today,k);studyMin+=weekIndex(dd)===6?totalMin/2:totalMin}

 return '<div class="wizard-card pl-result">'+
  '<div class="pl-count">'+
   '<div class="pl-count-num"><b>'+faNum(daysLeft)+'</b><small>روز تا آزمون</small></div>'+
   '<div class="pl-count-tx"><h3>'+exam.name+'</h3>'+
   '<p>'+weekdayName(examDate)+'، '+fmtJalaali(c.date)+
   (daysLeft===0?' — امروز روز آزمون است؛ موفق باشی!':
    ' · '+faNum(weeks)+' هفته'+(remDays?' و '+faNum(remDays)+' روز':'')+' فرصت داری')+'</p>'+
   '<p>با روزی '+fmtMinutes(totalMin)+' مطالعه، تا آزمون حدود <b>'+faNum(Math.round(studyMin/60))+' ساعت</b> درس می‌خوانی.</p></div>'+
  '</div>'+
  '<h3 class="pl-h">مسیر تو تا آزمون، در '+faNum(phases.length)+' فاز</h3>'+
  '<div class="pl-phases">'+phases.map(function(p){
    return '<div class="pl-phase'+(p.current?' on':'')+'">'+
     '<div class="pl-phase-top"><b>'+p.name+'</b><span>'+faNum(p.pct)+'٪ مسیر · '+faNum(p.days)+' روز</span></div>'+
     '<div class="pl-phase-bar"><span style="width:'+p.pct+'%"></span></div>'+
     '<small>'+fmtJalaali(dateToJalaali(p.from))+' تا '+fmtJalaali(dateToJalaali(p.to))+(p.current?' · <b>الان اینجایی</b>':'')+'</small>'+
     '<p>'+p.desc+'</p></div>';
   }).join('')+'</div>'+
  '<h3 class="pl-h">برنامه امروز — '+weekdayName(today)+'، '+fmtJalaali(dateToJalaali(today))+'</h3>'+
  (weekIndex(today)===6?'<p class="hint pl-note">جمعه سبک است: فقط مرور و تست، بدون درس تازه.</p>':'')+
  '<div class="pl-blocks" id="plTodayBlocks">'+todayBlocks.map(function(b){return blockRow(today,b)}).join('')+'</div>'+
  '<div class="pl-progress"><div class="pl-progress-top"><span>پیشرفت امروز</span><b id="plTodayPct">'+faNum(todayPct)+'٪</b></div>'+
   '<div class="wizard-bar"><span id="plTodayBar" style="width:'+todayPct+'%"></span></div></div>'+
  '<div class="pl-progress"><div class="pl-progress-top"><span>پیشرفت این هفته</span><b id="plWeekPct">'+faNum(weekPct)+'٪</b></div>'+
   '<div class="wizard-bar"><span id="plWeekBar" style="width:'+weekPct+'%"></span></div></div>'+
  '<h3 class="pl-h">برنامه این هفته (شنبه تا جمعه)</h3>'+
  '<div class="pl-week">'+weekDays.map(function(d){
    var sum=d.blocks.reduce(function(a,b){return a+b.minutes},0);
    return '<div class="pl-day'+(d.today?' today':'')+(weekIndex(d.date)===6?' fri':'')+'">'+
     '<div class="pl-day-head"><b>'+weekdayName(d.date)+'</b><small>'+fmtJalaali(dateToJalaali(d.date))+'</small>'+
     '<span>'+fmtMinutes(sum)+'</span></div>'+
     (weekIndex(d.date)===6?'<p class="pl-day-note">سبک: مرور و تست هفته</p>':'')+
     '<div class="pl-blocks">'+d.blocks.map(function(b){return blockRow(d.date,b)}).join('')+'</div></div>';
   }).join('')+'</div>'+
  '<div class="wizard-hero-btns pl-links">'+
   '<a class="btn small" href="#/flash" onclick="show(\'flash\')">'+lxIcon('cards')+' فلش‌کارت ماده‌های مهم</a>'+
   '<a class="btn small ghost" href="#/quiz" onclick="show(\'quiz\')">'+lxIcon('target')+' کوییز حقوقی</a>'+
  '</div>'+
  '<p class="hint pl-note">این برنامه یک نقشه راه ساده بر اساس ضریب درس‌هاست، نه نسخه قطعی؛ هر هفته با توجه به پیشرفتت ضریب یا ساعت روزانه را تنظیم کن.</p>'+
 '</div>';
}
function renderPlanner(){
 document.getElementById('plForm').innerHTML=formHTML();
 document.getElementById('plResult').innerHTML=planHTML();
}
function refreshProgressBars(){
 var c=cfg(),today=midnight(new Date()),totalMin=Math.round(c.hours*60);
 var tb=dayBlocks(c.subjects,totalMin,today,false);
 var tt=tb.reduce(function(a,b){return a+b.minutes},0);
 var td=tb.reduce(function(a,b){return a+(blockDone(today,b.name)?b.minutes:0)},0);
 var weekStart=addDays(today,-weekIndex(today)),wt=0,wd=0;
 for(var i=0;i<7;i++){
  var d=addDays(weekStart,i),blocks=dayBlocks(c.subjects,totalMin,d,true);
  blocks.forEach(function(b){wt+=b.minutes;if(blockDone(d,b.name))wd+=b.minutes});
 }
 var tp=tt?Math.round(td/tt*100):0,wp=wt?Math.round(wd/wt*100):0;
 var set=function(id,v){var e=document.getElementById(id);if(e)e.textContent=faNum(v)+'٪'};
 var bar=function(id,v){var e=document.getElementById(id);if(e)e.style.width=v+'%'};
 set('plTodayPct',tp);bar('plTodayBar',tp);set('plWeekPct',wp);bar('plWeekBar',wp);
}

/* ---------- رویدادها ---------- */
window.plannerSetExam=function(id){
 /* فرم فعلی را قبل از جابه‌جایی ذخیره کن تا ویرایش‌ها گم نشوند */
 var cur=readForm();
 if(validJalaali(cur.date.jy,cur.date.jm,cur.date.jd)&&cur.hours>0)state.configs[state.exam]=cur;
 state.exam=id;saveState();renderPlanner();
};
window.plannerToggleSubject=function(cb){
 var row=cb.closest('.pl-subj');if(row)row.classList.toggle('off',!cb.checked);
};
window.plannerAddSubject=function(){
 var cur=readForm();state.configs[state.exam]=cur;
 cfg().subjects.push({name:'',w:1,on:true});
 document.getElementById('plSubjects').innerHTML=cfg().subjects.map(subjectRow).join('');
 var names=document.querySelectorAll('.pl-subj-name');
 if(names.length)names[names.length-1].focus();
};
window.plannerRemoveSubject=function(i){
 var cur=readForm();state.configs[state.exam]=cur;
 cfg().subjects.splice(i,1);
 if(!cfg().subjects.length)cfg().subjects.push({name:'',w:1,on:true});
 document.getElementById('plSubjects').innerHTML=cfg().subjects.map(subjectRow).join('');
};
window.plannerBuild=function(){
 var cur=readForm();
 if(!validJalaali(cur.date.jy,cur.date.jm,cur.date.jd)){
  showError('تاریخ آزمون درست نیست؛ روز و ماه و سال شمسی را بررسی کن (مثلاً ۱۶ اردیبهشت ۱۴۰۶).');return;
 }
 if(!(cur.hours>0)||cur.hours>16){
  showError('ساعت مطالعه روزانه باید بین نیم ساعت تا ۱۶ ساعت باشد.');return;
 }
 var active=cur.subjects.filter(function(s){return s.on&&s.w>0&&s.name});
 if(!active.length){
  showError('دست‌کم یک درس فعال با نام و ضریب بیشتر از صفر لازم است.');return;
 }
 showError('');
 state.configs[state.exam]=cur;saveState();
 document.getElementById('plResult').innerHTML=planHTML();
 var r=document.getElementById('plResult');
 if(r)r.scrollIntoView({behavior:'smooth',block:'start'});
};
window.plannerToggleBlock=function(cb){
 var key=cb.dataset.date,name=cb.dataset.name;
 if(!progress[key])progress[key]={};
 if(cb.checked)progress[key][name]=true;else delete progress[key][name];
 saveProgress();
 /* همان بلوک ممکن است هم در «امروز» و هم در نمای هفته باشد؛ هر دو را هم‌گام کن */
 document.querySelectorAll('input[data-date="'+key+'"]').forEach(function(other){
  if(other.dataset.name===name){
   other.checked=cb.checked;
   var row=other.closest('.pl-block');if(row)row.classList.toggle('done',cb.checked);
  }
 });
 refreshProgressBars();
};

window.viewPlanner=function(){
 if(!state){state=loadState();progress=loadProgress()}
 $('#view').innerHTML='<section class="forms-sec wizard-sec planner-sec">'+
  '<div class="sec-head"><span class="menu-ic c-teal form-ic"><svg aria-hidden="true"><use href="#i-planner"/></svg></span>'+
  '<h2>برنامه مطالعه و شمارش معکوس آزمون</h2>'+
  '<p>آزمونت را انتخاب کن تا بگوییم چند روز مانده و هر روز، هر درس چقدر از وقتت را بگیرد.</p></div>'+
  '<div id="plForm"></div><div id="plResult"></div></section>';
 renderPlanner();
};

var prevShow=window.show;
window.show=function(v){
 if(v==='planner'){curView='planner';
  document.querySelectorAll('#mainnav a').forEach(function(a){a.classList.toggle('active',a.dataset.v==='planner')});
  document.querySelector('.nav-links').classList.remove('open');document.body.classList.remove('menu-open');
  var b=document.querySelector('.burger');if(b){b.setAttribute('aria-expanded','false');b.textContent='☰'}
  $('#hero').style.display='none';viewPlanner();
  var view=$('#view');view.classList.remove('view-in');void view.offsetWidth;view.classList.add('view-in');
  animateCards(view);window.scrollTo({top:0,behavior:'instant'});return}
 return prevShow(v)};
function routePlanner(){if(location.hash.startsWith('#/planner')&&curView!=='planner')show('planner')}
addEventListener('hashchange',routePlanner);
routePlanner();

/* برای تست خودکار منطق */
window.LawticaPlanner={toJalaali:toJalaali,toGregorian:toGregorian,validJalaali:validJalaali,
 jalaaliMonthLength:jalaaliMonthLength,isLeapJalaali:isLeapJalaali,allocateBlocks:allocateBlocks,
 fridayBlocks:fridayBlocks,dayBlocks:dayBlocks,phaseSplit:phaseSplit,buildPhases:buildPhases,
 daysBetween:daysBetween,weekIndex:weekIndex,fmtMinutes:fmtMinutes,EXAMS:EXAMS};
})();
