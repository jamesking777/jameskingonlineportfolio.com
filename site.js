/* Builds every page from content.js. You shouldn't need to edit this file. */
{
const S = window.SITE;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// text with [placeholders] highlighted so they're easy to spot
const t = s => esc(s).replace(/\[([^\]]*)\]/g, '<mark class="ph">[$1]</mark>');
const isPh = s => !s || /^\[.*\]$/.test(String(s).trim());
const url = s => isPh(s) ? '#' : esc(s);
const img = (src, label, cls = '') => `<div class="img ${cls}">${src ? `<img src="${esc(src)}" alt="${esc(String(label).replace(/[\[\]]/g, ''))}" loading="lazy">` : `<div class="ph-l">${esc(label)}</div>`}</div>`;
const fig = f => `<figure>${img(f.src, f.caption)}<figcaption>${t(f.caption)}</figcaption></figure>`;
const disc = id => S.disciplines.find(d => d.id === id) || { name: id };
const page = document.body.dataset.page;
if (S.logo && !document.querySelector('link[rel=icon]')) { const l = document.createElement('link'); l.rel = 'icon'; l.href = S.logo; document.head.appendChild(l); }

// header and footer
$('hd').innerHTML = `<div class="wrap"><a class="logo" href="index.html">${S.logo ? `<img src="${esc(S.logo)}" alt="">` : '<i></i>'}<span class="nm">${esc(S.name)}<small>${esc(S.role)}</small></span></a><nav>
  <a href="index.html#work" class="${page === 'project' ? 'on' : ''}">Work</a>
  <a href="about.html" class="${page === 'about' ? 'on' : ''}">About</a>
  <a href="${page === 'about' ? '' : 'index.html'}#contact">Contact</a></nav></div>`;
$('ft').innerHTML = `<div class="wrap"><span>© ${new Date().getFullYear()} ${esc(S.name)}</span><span>${esc(S.role)}. Not an ARB-registered architect.</span></div>`;

const contact = () => `<div class="wrap"><div class="split"><div><h2>Get in touch</h2>
  <p class="lab" style="margin-top:12px;font-size:17px">${t(S.available)}. Open to architectural assistant and design roles.</p></div>
  <div><div class="links" style="margin-top:0">
    <a href="mailto:${isPh(S.email) ? '' : esc(S.email)}">Email<span>${t(S.email)}</span></a>
    <a href="${url(S.linkedin)}">LinkedIn<span>${t(S.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, ''))}</span></a>
    <a href="${url(S.instagram)}">Instagram<span>${isPh(S.instagram) ? t(S.instagram) : '@' + esc(S.instagram.replace(/\/+$/, '').split('/').pop())}</span></a>
  </div>${downloads()}</div></div></div>`;
const downloads = () => `<div class="btns">${S.cv ? `<a class="btn" href="${esc(S.cv)}">Download CV</a>` : ''}${S.portfolioPdf ? `<a class="btn" href="${esc(S.portfolioPdf)}">Portfolio PDF</a>` : ''}</div>`;

if (page === 'home') {
  const P = S.projects, f0 = P[0];
  $('statement').innerHTML = `<b>${esc(S.name)}</b> is a ${esc(S.role)} based in ${t(S.location)}, working across architecture, furniture, product and jewellery design.`;
  $('feature').innerHTML = `<a href="project.html?p=${encodeURIComponent(f0.slug)}">${img(f0.hero, `[Hero image: ${f0.title.replace(/[\[\]]/g, '')}]`, 'feat')}</a><div class="feat-cap"><a href="project.html?p=${encodeURIComponent(f0.slug)}">${t(f0.title)}</a><span>${[f0.type, f0.year].filter(Boolean).map(t).join(', ')}</span></div>`;
  const fl = ['all', ...S.disciplines.filter(d => P.some(p => p.discipline === d.id)).map(d => d.id)];
  $('filters').innerHTML = fl.map(f => `<button type="button" id="f-${f}" data-f="${f}" aria-pressed="${f === 'all'}">${f === 'all' ? 'All' : esc(disc(f).name)} <sup>${f === 'all' ? P.length : P.filter(p => p.discipline === f).length}</sup></button>`).join('');
  let cur = 'all', view = 'index';
  try { view = localStorage.getItem('jk-view') || 'index'; } catch (e) {}
  const show = () => {
    fl.forEach(x => $('f-' + x).setAttribute('aria-pressed', x === cur));
    ['index', 'grid'].forEach(v => $('v-' + v).setAttribute('aria-pressed', v === view));
    const list = P.filter(p => cur === 'all' || p.discipline === cur);
    const href = p => `project.html?p=${encodeURIComponent(p.slug)}`;
    const alt = p => `[Hero image: ${p.title.replace(/[\[\]]/g, '')}]`;
    $('list').className = view;
    $('list').innerHTML = view === 'index'
      ? `<div class="ix-h"><span>No.</span><span>Project</span><span>Discipline</span><span>Type</span><span>Year</span></div>` +
        list.map(p => `<a class="ix" href="${href(p)}" data-slug="${esc(p.slug)}"><span class="n">${String(P.indexOf(p) + 1).padStart(2, '0')}</span><span class="tt">${t(p.title)}</span><span>${esc(disc(p.discipline).name)}</span><span>${t(p.type)}</span><span>${t(p.year)}</span>${img(p.hero, alt(p), 'mini')}</a>`).join('')
      : list.map(p => `<a class="card" href="${href(p)}">${img(p.hero, alt(p))}<h3>${t(p.title)}</h3><span class="lab">${[esc(disc(p.discipline).name), t(p.year)].filter(Boolean).join(', ')}</span></a>`).join('');
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (b) { cur = b.dataset.f; show(); }
    const v = e.target.closest('[data-v]'); if (v) { view = v.dataset.v; try { localStorage.setItem('jk-view', view); } catch (e) {} show(); }
  });
  // hover preview that follows the cursor on the index list
  const pv = $('preview');
  document.addEventListener('mouseover', e => {
    const r = e.target.closest('.ix'); if (!r) { pv.hidden = true; return; }
    const p = P.find(x => x.slug === r.dataset.slug);
    pv.innerHTML = img(p.hero, `[${p.title.replace(/[\[\]]/g, '')}]`); pv.hidden = false;
  });
  document.addEventListener('mousemove', e => { if (!pv.hidden) pv.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`; });
  show();
  $('about-lede').innerHTML = t(S.bio[0]);
  $('contact').innerHTML = contact();
}

if (page === 'project') {
  const slug = new URLSearchParams(location.search).get('p');
  const i = Math.max(0, S.projects.findIndex(p => p.slug === slug));
  const p = S.projects[i], nx = S.projects[(i + 1) % S.projects.length], pr = S.projects[(i - 1 + S.projects.length) % S.projects.length];
  document.title = `${p.title.replace(/[\[\]]/g, '')} | ${S.name}`;
  const facts = [['Discipline', disc(p.discipline).name], ['Type', p.type], ['Year', p.year], ['Location', p.location], ['Scale', p.scale], ['My role', p.role], ['Tools', p.tools]].filter(f => f[1]);
  const txt = (h, s) => s ? `<h3>${h}</h3><p>${t(s)}</p>` : '';
  const figs = [...(p.process || []), ...(p.drawings || []), ...(p.gallery || [])];
  $('main').innerHTML = `
    <div class="wrap pj">
      <aside class="pj-txt">
        <a class="back" href="index.html#work">← Index</a>
        <h1>${t(p.title)}</h1>
        <p class="p-sum">${t(p.summary)}</p>
        <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${t(v)}</dd></div>`).join('')}</dl>
        ${txt('The brief', p.challenge)}${txt('Design thinking', p.thinking)}${txt('Resolution', p.resolution)}
        ${p.team ? `<p class="lab">Credits: ${t(p.team)}</p>` : ''}
      </aside>
      <div class="pj-img">
        <figure>${img(p.hero, '[Hero image: your single strongest view of this project]')}</figure>
        ${figs.map(fig).join('')}
      </div>
    </div>
    <section><div class="wrap next"><a href="project.html?p=${encodeURIComponent(pr.slug)}"><span class="lab">← Previous</span><b>${t(pr.title)}</b></a><a href="project.html?p=${encodeURIComponent(nx.slug)}" style="text-align:end"><span class="lab">Next →</span><b>${t(nx.title)}</b></a></div></section>`;
}

if (page === 'about') {
  const tl = list => list.map(e => `<li><span>${t(e.years)}</span><div><b>${t(e.title)}</b><br><span>${t(e.place)}</span>${e.note ? `<br><span>${t(e.note)}</span>` : ''}</div></li>`).join('');
  $('main').innerHTML = `
    <div class="wrap p-top split" style="align-items:end"><div><h1>About</h1><p class="ab-name">${esc(S.name)}</p><p class="role ab-role">${esc(S.role)} · ${t(S.location)}</p></div><p class="p-sum">${t(S.approach)}</p></div>
    <section><div class="wrap"><div class="bio">${S.bio.map(b => `<p>${t(b)}</p>`).join('')}${downloads()}</div><div class="ph-wrap">${img(S.portrait, '[Portrait photo]', 'portrait')}</div></div></section>
    <section><div class="wrap split"><div><h2>Education</h2><ul class="tl" style="margin-top:20px">${tl(S.education)}</ul></div><div><h2>Experience</h2><ul class="tl" style="margin-top:20px">${tl(S.experience)}</ul></div></div></section>
    <section><div class="wrap split"><div><h2>Skills</h2><div class="chips" style="margin-top:20px">${S.skills.map(s => `<span>${t(s)}</span>`).join('')}</div></div><div><h2>Software</h2><div class="chips" style="margin-top:20px">${S.software.map(s => `<span>${t(s)}</span>`).join('')}</div></div></div></section>
    <section id="contact">${contact()}</section>`;
}
}
