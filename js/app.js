/* Lawtica shared app logic */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || id;
const faNum = n => Number(n).toLocaleString('fa-IR');

/* Mobile menu + reveal animations */
document.addEventListener('DOMContentLoaded', () => {
  const burger = $('.burger'), links = $('.nav-links');
  if (burger) burger.addEventListener('click', () => links.classList.toggle('open'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));
  const y = $('#year'); if (y) y.textContent = new Date().toLocaleDateString('fa-IR', { year: 'numeric' }).replace(/[^\d۰-۹]/g, '');
});

function articleCard(a) {
  return `<article class="card reveal in">
    <span class="tag">${catName(a.category)}</span>
    <h3><a href="article.html?id=${a.id}">${a.title}</a></h3>
    <p>${a.excerpt}</p>
    <div class="meta"><span>📅 ${a.date}</span><span>⏱ ${a.read}</span><a class="more" href="article.html?id=${a.id}">خواندن ←</a></div>
  </article>`;
}

/* Homepage dynamic sections */
function renderHome() {
  const cats = $('#cats');
  if (cats) cats.innerHTML = CATEGORIES.map(c => `
    <a class="cat reveal" href="articles.html?cat=${c.id}">
      <div class="icon">${c.icon}</div><h3>${c.name}</h3><p>${c.desc}</p>
    </a>`).join('');
  const latest = $('#latest');
  if (latest) latest.innerHTML = ARTICLES.slice(0, 6).map(articleCard).join('');
  const chars = $('#chars');
  if (chars) chars.innerHTML = CHARACTERS.map(c => `
    <div class="char reveal"><img src="${c.img}" alt="${c.name}" loading="lazy">
      <div class="info"><h3>${c.name}</h3><p>${c.role}</p></div></div>`).join('');
  $$('.reveal').forEach(el => el.classList.add('in'));
}

/* Articles page: search + filter */
function renderArticlesPage() {
  const grid = $('#articles-grid'); if (!grid) return;
  const params = new URLSearchParams(location.search);
  let activeCat = params.get('cat') || 'all';
  let query = '';
  const filters = $('#filters');
  filters.innerHTML = `<button class="chip" data-cat="all">همه</button>` +
    CATEGORIES.map(c => `<button class="chip" data-cat="${c.id}">${c.icon} ${c.name}</button>`).join('');
  const draw = () => {
    $$('.chip', filters).forEach(ch => ch.classList.toggle('on', ch.dataset.cat === activeCat));
    const list = ARTICLES.filter(a =>
      (activeCat === 'all' || a.category === activeCat) &&
      (a.title + a.excerpt + catName(a.category)).includes(query.trim()));
    grid.innerHTML = list.length ? list.map(articleCard).join('')
      : `<div class="empty">🔍 مقاله‌ای پیدا نشد؛ کلمه دیگری را امتحان کن.</div>`;
    $('#count').textContent = `${faNum(list.length)} مقاله`;
  };
  filters.addEventListener('click', e => {
    const ch = e.target.closest('.chip'); if (!ch) return;
    activeCat = ch.dataset.cat; draw();
  });
  $('#search').addEventListener('input', e => { query = e.target.value; draw(); });
  draw();
}

/* Single article page */
function renderArticlePage() {
  const wrap = $('#article'); if (!wrap) return;
  const id = new URLSearchParams(location.search).get('id');
  const a = ARTICLES.find(x => x.id === id);
  if (!a) { wrap.innerHTML = '<div class="empty">🔍 این مقاله پیدا نشد. <a href="index.html#/articles">همه مقاله‌ها ←</a></div>'; return; }
  document.title = `${a.title} | لاوتیکا`;
  const meta = $('meta[name="description"]'); if (meta) meta.content = a.excerpt;
  wrap.innerHTML = `
    <span class="tag">${catName(a.category)}</span>
    <h1>${a.title}</h1>
    <div class="article-meta"><span>📅 ${a.date}</span><span>⏱ زمان مطالعه: ${a.read}</span><span>✍️ تحریریه لاوتیکا</span></div>
    <h2>موقعیت آشنا</h2><p>${a.situation}</p>
    <h2>پاسخ ساده</h2><div class="answer-box">${a.answer}</div>
    <h2>مبنای قانونی</h2>
    ${a.law.map(([t, d]) => `<div class="law-box"><b>${t}:</b> ${d}</div>`).join('')}
    <h2>شرایط و استثناها</h2>
    ${a.exceptions.map(x => `<p>• ${x}</p>`).join('')}
    <h2>قدم بعدی تو</h2>
    <ol class="steps">${a.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    <div class="warn">⚠️ ${a.warning}</div>
    <p style="color:var(--muted);font-size:.92rem">این مطلب آموزش عمومی حقوقی است و جای مشاوره وکیل برای پرونده مشخص را نمی‌گیرد. قوانین ممکن است تغییر کنند؛ پیش از اقدام، آخرین وضعیت را بررسی کن.</p>
    <div class="share">
      <a class="btn" href="https://t.me/Lawtica" target="_blank" rel="noopener">✈️ ادامه در تلگرام لاوتیکا</a>
      <button class="btn ghost" onclick="navigator.clipboard&&navigator.clipboard.writeText(location.href);this.textContent='✅ لینک کپی شد'">🔗 کپی لینک مقاله</button>
      <a class="btn ghost" href="articles.html">همه مقاله‌ها</a>
    </div>`;
  const rel = ARTICLES.filter(x => x.category === a.category && x.id !== a.id);
  const relWrap = $('#related');
  if (relWrap && rel.length) relWrap.innerHTML =
    `<div class="sec-head"><h2>مقاله‌های مرتبط</h2></div><div class="grid">${rel.map(articleCard).join('')}</div>`;
}

/* Quiz page */
function renderQuiz() {
  const box = $('#quiz'); if (!box) return;
  let i = 0, score = 0, locked = false;
  const bar = $('#quiz-bar');
  const draw = () => {
    locked = false;
    if (i >= QUIZ.length) {
      bar.style.width = '100%';
      const msg = score === QUIZ.length ? '🏆 بی‌نقص! قانون توی جیبته.'
        : score >= 3 ? '👏 آفرین! بیشتر نکته‌ها را بلدی.'
        : '💪 شروع خوبیه؛ مقاله‌های لاوتیکا را بخوان و دوباره بیا.';
      box.innerHTML = `<div class="qcard score"><div class="num">${faNum(score)}/${faNum(QUIZ.length)}</div>
        <h2>${msg}</h2><p style="color:var(--muted);margin-bottom:24px">هر هفته کوییز تازه در تلگرام لاوتیکا منتشر می‌شود.</p>
        <button class="btn" onclick="location.reload()">🔁 دوباره</button>
        <a class="btn ghost" href="articles.html">خواندن مقاله‌ها</a></div>`;
      return;
    }
    const q = QUIZ[i];
    bar.style.width = (i / QUIZ.length * 100) + '%';
    box.innerHTML = `<div class="qcard">
      <span class="qnum">سؤال ${faNum(i + 1)} از ${faNum(QUIZ.length)} · امتیاز: ${faNum(score)}</span>
      <h2>${q.q}</h2>
      ${q.options.map((o, idx) => `<button class="opt" data-idx="${idx}">${o}</button>`).join('')}
      <div class="feedback" id="fb"></div>
      <div style="margin-top:20px;text-align:left"><button class="btn" id="next" style="display:none">${i === QUIZ.length - 1 ? 'دیدن نتیجه 🏁' : 'سؤال بعدی ←'}</button></div>
    </div>`;
    $$('.opt', box).forEach(btn => btn.addEventListener('click', () => {
      if (locked) return; locked = true;
      const idx = +btn.dataset.idx, ok = idx === q.answer;
      if (ok) score++;
      $$('.opt', box).forEach(b => {
        b.disabled = true;
        if (+b.dataset.idx === q.answer) b.classList.add('right');
        else if (b === btn) b.classList.add('wrong');
      });
      const fb = $('#fb');
      fb.className = 'feedback show ' + (ok ? 'ok' : 'no');
      fb.innerHTML = `${ok ? '✅ درست گفتی!' : '❌ نشد؛ پاسخ درست مشخص شد.'}<br>${q.explain}`;
      $('#next').style.display = 'inline-flex';
    }));
    $('#next').addEventListener('click', () => { i++; draw(); });
  };
  draw();
}

/* Tools page: checklists with localStorage */
function renderTools() {
  const wrap = $('#tools'); if (!wrap) return;
  wrap.innerHTML = TOOLS.map(t => `
    <div class="tool reveal in" id="${t.id}">
      <h3>${t.icon} ${t.title}</h3><p>${t.desc}</p>
      <ul class="check">${t.items.map((it, idx) => `
        <li data-tool="${t.id}" data-idx="${idx}"><span class="box"></span><span>${it}</span></li>`).join('')}
      </ul>
      <div class="tool-actions">
        <button class="btn small" data-copy="${t.id}">📋 کپی چک‌لیست</button>
        <button class="btn small ghost" onclick="window.print()">🖨 چاپ / ذخیره PDF</button>
        <button class="btn small ghost" data-reset="${t.id}">↺ از اول</button>
      </div>
    </div>`).join('');
  const state = JSON.parse(localStorage.getItem('lawtica-tools') || '{}');
  const paint = () => $$('.check li').forEach(li => {
    const done = (state[li.dataset.tool] || []).includes(+li.dataset.idx);
    li.classList.toggle('done', done);
    li.querySelector('.box').textContent = done ? '✓' : '';
  });
  paint();
  wrap.addEventListener('click', e => {
    const li = e.target.closest('.check li');
    if (li) {
      const arr = state[li.dataset.tool] = state[li.dataset.tool] || [];
      const idx = +li.dataset.idx, pos = arr.indexOf(idx);
      pos >= 0 ? arr.splice(pos, 1) : arr.push(idx);
      localStorage.setItem('lawtica-tools', JSON.stringify(state)); paint(); return;
    }
    const copyId = e.target.dataset && e.target.dataset.copy;
    if (copyId) {
      const t = TOOLS.find(x => x.id === copyId);
      const text = `${t.title} — لاوتیکا\n` + t.items.map((it, n) => `${n + 1}. ${it}`).join('\n');
      navigator.clipboard && navigator.clipboard.writeText(text);
      e.target.textContent = '✅ کپی شد'; setTimeout(() => e.target.textContent = '📋 کپی چک‌لیست', 1800);
    }
    const resetId = e.target.dataset && e.target.dataset.reset;
    if (resetId) { state[resetId] = []; localStorage.setItem('lawtica-tools', JSON.stringify(state)); paint(); }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHome(); renderArticlesPage(); renderArticlePage(); renderQuiz(); renderTools();
});
