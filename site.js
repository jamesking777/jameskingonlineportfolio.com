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

// header and footer
$('hd').innerHTML = `<div class="wrap"><a class="logo" href="index.html"><i></i>${esc(S.name)}</a><nav>
  <a href="index.html#work" class="${page === 'project' ? 'on' : ''}">Work</a>
  <a href="about.html" class="${page === 'about' ? 'on' : ''}">About</a>
  <a href="${page === 'about' ? '' : 'index.html'}#contact">Contact</a></nav></div>`;
$('ft').innerHTML = `<div class="wrap"><span>© ${new Date().getFullYear()} ${esc(S.name)}</span><span>${esc(S.role)}. Not an ARB-registered architect.</span></div>`;

const contact = () => `<div class="wrap"><div class="split"><div><h2>Get in touch</h2>
  <p class="lab" style="margin-top:12px;font-size:17px">${t(S.available)}. Open to architectural assistant and design roles.</p></div>
  <div><div class="links" style="margin-top:0">
    <a href="mailto:${isPh(S.email) ? '' : esc(S.email)}">Email<span>${t(S.email)}</span></a>
    <a href="${url(S.linkedin)}">LinkedIn<span>${t(S.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}</span></a>
    <a href="${url(S.instagram)}">Instagram<span>${t(S.instagram.replace(/^https?:\/\/(www\.)?/, ''))}</span></a>
  </div>${downloads()}</div></div></div>`;
const downloads = () => `<div class="btns">${S.cv ? `<a class="btn" href="${esc(S.cv)}">Download CV</a>` : ''}${S.portfolioPdf ? `<a class="btn" href="${esc(S.portfolioPdf)}">Portfolio PDF</a>` : ''}</div>`;

if (page === 'home') {
  $('name').textContent = S.name;
  $('role').innerHTML = `${esc(S.role)}, ${t(S.location)}`;
  $('lede').innerHTML = t(S.intro);
  $('tiles').innerHTML = S.disciplines.map((d, i) => {
    const n = S.projects.filter(p => p.discipline === d.id).length;
    return `<a href="#work" data-f="${esc(d.id)}" class="tile">${img(d.image, `[${d.name} image]`)}<div class="cap"><span class="bar"></span><span class="num">0${i + 1}</span><span class="name">${esc(d.name)}</span><span class="more">View ${n} project${n === 1 ? '' : 's'} →</span></div></a>`;
  }).join('');
  const fl = ['all', ...S.disciplines.map(d => d.id)];
  $('filters').innerHTML = fl.map(f => `<button type="button" id="f-${f}" data-f="${f}" aria-pressed="${f === 'all'}">${f === 'all' ? 'All' : esc(disc(f).name)}</button>`).join('');
  const show = f => {
    fl.forEach(x => $('f-' + x).setAttribute('aria-pressed', x === f));
    $('grid').innerHTML = S.projects.filter(p => f === 'all' || p.discipline === f).map(p =>
      `<a class="card" href="project.html?p=${encodeURIComponent(p.slug)}">${img(p.hero, `[Hero image: ${p.title.replace(/[\[\]]/g, '')}]`)}<span class="lab">${esc(disc(p.discipline).name)} · ${t(p.type)} · ${t(p.year)}</span><h3>${t(p.title)}</h3><p>${t(p.summary)}</p></a>`).join('');
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) show(b.dataset.f); });
  show('all');
  $('about-lede').innerHTML = t(S.bio[0]);
  $('contact').innerHTML = contact();
}

if (page === 'project') {
  const slug = new URLSearchParams(location.search).get('p');
  const i = Math.max(0, S.projects.findIndex(p => p.slug === slug));
  const p = S.projects[i], nx = S.projects[(i + 1) % S.projects.length];
  document.title = `${p.title.replace(/[\[\]]/g, '')} | ${S.name}`;
  const facts = [['Type', p.type], ['Year', p.year], ['Location', p.location], ['Scale', p.scale], ['My role', p.role], ['Tools', p.tools]].filter(f => f[1]);
  const block = (h, txt, figs, cls) => (txt || figs.length) ? `<section><div class="wrap"><div class="story"><h2>${h}</h2><p>${t(txt)}</p></div>${figs.length ? `<div class="${cls}">${figs.map(fig).join('')}</div>` : ''}</div></section>` : '';
  $('main').innerHTML = `
    <div class="wrap p-top"><a class="back" href="index.html#work">← All work</a><h1>${t(p.title)}</h1><p class="p-sum">${t(p.summary)}</p></div>
    <div class="wrap">${img(p.hero, '[Hero image: your single strongest view of this project]', 'hero')}
      <div class="facts">${facts.map(([k, v]) => `<div><b>${k}</b><span>${t(v)}</span></div>`).join('')}</div></div>
    ${block('The brief', p.challenge, [], '')}
    ${block('Design thinking', p.thinking, p.process || [], 'row')}
    ${block('Resolution', p.resolution, p.drawings || [], 'stack')}
    ${(p.gallery || []).length ? `<section><div class="wrap"><h2>Images</h2><div class="stack">${p.gallery.map(fig).join('')}</div></div></section>` : ''}
    ${p.team ? `<section><div class="wrap"><p class="lab">Credits: ${t(p.team)}</p></div></section>` : ''}
    <section><div class="wrap next"><a href="index.html#work" class="back">← All work</a><a href="project.html?p=${encodeURIComponent(nx.slug)}"><span class="lab">Next project →</span><b>${t(nx.title)}</b></a></div></section>`;
}

if (page === 'about') {
  const tl = list => list.map(e => `<li><span>${t(e.years)}</span><div><b>${t(e.title)}</b><br><span>${t(e.place)}</span>${e.note ? `<br><span>${t(e.note)}</span>` : ''}</div></li>`).join('');
  $('main').innerHTML = `
    <div class="wrap p-top split" style="align-items:end"><div><h1>About</h1><p class="role">${esc(S.role)}, ${t(S.location)}</p></div><p class="p-sum">${t(S.approach)}</p></div>
    <section><div class="wrap split"><div>${img(S.portrait, '[Portrait photo]', 'portrait')}</div><div class="bio">${S.bio.map(b => `<p>${t(b)}</p>`).join('')}${downloads()}</div></div></section>
    <section><div class="wrap split"><div><h2>Education</h2><ul class="tl" style="margin-top:20px">${tl(S.education)}</ul></div><div><h2>Experience</h2><ul class="tl" style="margin-top:20px">${tl(S.experience)}</ul></div></div></section>
    <section><div class="wrap split"><div><h2>Skills</h2><div class="chips" style="margin-top:20px">${S.skills.map(s => `<span>${t(s)}</span>`).join('')}</div></div><div><h2>Software</h2><div class="chips" style="margin-top:20px">${S.software.map(s => `<span>${t(s)}</span>`).join('')}</div></div></div></section>
    <section id="contact">${contact()}</section>`;
}
}
