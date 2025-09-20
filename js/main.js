// Tabs accesibles
const tabs = document.querySelectorAll('.tabs [role="tab"]');
const panels = document.querySelectorAll('.tabs [role="tabpanel"]');
tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    tabs.forEach(b => b.setAttribute('aria-selected', 'false'));
    panels.forEach(p => p.hidden = true);
    btn.setAttribute('aria-selected', 'true');
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    panel.hidden = false;
  });
});

// Galería
document.querySelectorAll('.thumbs button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const src = btn.dataset.src;
    const main = document.getElementById('mainImg');
    if (src && main) main.src = src;
  });
});

// Tabbar móvil
document.querySelectorAll('.mobile-tabbar .tab').forEach(t=>{
  t.addEventListener('click', e=>{
    document.querySelectorAll('.mobile-tabbar .tab').forEach(x=>x.classList.remove('is-active'));
    t.classList.add('is-active');
  });
});

// Buscar demo
document.getElementById('tab-buscar')?.addEventListener('click', (e)=>{
  e.preventDefault();
  const q = prompt('Buscar producto:');
  if (q) window.location.href = `/buscar?q=${encodeURIComponent(q)}`;
});

// Sincroniza marcas según el ancho
(function () {
  const el = document.getElementById('brands');
  if (!el) return;

  let t;
  const sync = () => {
    if (window.matchMedia('(min-width:1024px)').matches) {
      el.setAttribute('open', '');
    } else {
      el.removeAttribute('open');
    }
  };
  window.addEventListener('load', sync);
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(sync, 150);
  });
})();
