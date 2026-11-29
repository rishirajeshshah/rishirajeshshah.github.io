document.documentElement.classList.add('js');
const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

// nav
const header = document.getElementById('top');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
onScroll(); addEventListener('scroll', onScroll, {passive:true});
const burger = document.querySelector('.burger'), links = document.querySelector('.links');
burger.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

// reveal + counters
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) document.documentElement.classList.add('motion');
function count(el){
  if (el.dataset.done) return; el.dataset.done = 1;
  const end = +el.dataset.count, t0 = performance.now(), dur = 1100;
  (function tick(t){
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US');
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const sibs = [...e.target.parentElement.children].filter(c => c.classList.contains('rv'));
      e.target.style.transitionDelay = Math.min(sibs.indexOf(e.target), 5) * 70 + 'ms';
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(count);
      io.unobserve(e.target);
    });
  }, {threshold: .12});
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
}

// old one-page anchors now live on their own pages
(function(){
  var map = {expertise:'/about/', approach:'/about/', experience:'/about/', netsuite:'/netsuite/', ai:'/ai/', projects:'/projects/', resources:'/resources/', contact:'/contact/'};
  var h = location.hash.slice(1);
  if (location.pathname === '/' && map[h]) location.replace(map[h] + (map[h] === '/about/' ? '#' + h : ''));
})();
