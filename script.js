const $ = s => document.querySelector(s);
const nav = $('#nav'), menu = $('#menu');

// Mobile menu
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);

// Highlight the section in view
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55%' });
document.querySelectorAll('section').forEach(s => spy.observe(s));

// Reveal headings and content on scroll
const reveal = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
}));
document.querySelectorAll('section:not(.hero)>*').forEach(el => { el.classList.add('reveal'); reveal.observe(el); });

// Animated counters
const count = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  count.unobserve(e.target);
  const end = +e.target.dataset.count, start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / 1400, 1);
    e.target.textContent = Math.max(0, Math.round(end * p));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}));
document.querySelectorAll('[data-count]').forEach(el => count.observe(el));

// CV download, generated in the browser as a text file
$('#cv').onclick = () => {
  const text = `DR. AARAV MEHTA
Principal & Professor, Horizon International College, Pune
aarav.mehta@example.com

EXPERIENCE (22+ years)
2018-present  Principal & Professor
2012-2018     Dean of Academics
2008-2012     Head, Computer Science
2004-2008     Lecturer

EDUCATION
2012  Ph.D. in Educational Leadership
2004  M.Tech. in Computer Science
2002  B.E. in Computer Engineering

AWARDS
2024 Excellence in Education Award
2023 Best Academic Leader
2022 Innovation in Teaching Award
2021 Outstanding Mentor Recognition`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  a.download = 'Aarav-Mehta-CV.txt';
  a.click();
  URL.revokeObjectURL(a.href);
};

// Contact form (demo only: nothing is sent)
$('#form').onsubmit = e => {
  e.preventDefault();
  e.target.reset();
  $('#status').textContent = 'Form checked. This demo does not send messages yet.';
};
