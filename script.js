(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme');
  const setTheme = mode => {
    root.dataset.theme = mode;
    theme.setAttribute('aria-label', `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`);
    theme.title = theme.getAttribute('aria-label');
    try { localStorage.setItem('ng-theme', mode); } catch (_) {}
  };
  try { const saved = localStorage.getItem('ng-theme'); if (saved === 'light' || saved === 'dark') setTheme(saved); } catch (_) {}
  theme.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.nav-links');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label','Open menu'); menu.textContent = '☰'; };
  menu.addEventListener('click', () => { if (nav.classList.contains('open')) return closeMenu(); nav.classList.add('open'); menu.setAttribute('aria-expanded','true'); menu.setAttribute('aria-label','Close menu'); menu.textContent = '×'; });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const projects = [...document.querySelectorAll('.project')];
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    projects.forEach(card => { card.hidden = button.dataset.filter !== 'all' && !card.dataset.category.split(' ').includes(button.dataset.filter); });
  }));
  const svgNS = 'http://www.w3.org/2000/svg';
  const el = (name, attrs, parent, content) => {
    const node = document.createElementNS(svgNS, name);
    Object.entries(attrs).forEach(([k,v]) => node.setAttribute(k,v));
    if (content != null) node.textContent = content;
    parent.appendChild(node); return node;
  };
  const models = document.querySelector('#models');
  const positions = [[280,53],[448,122],[448,239],[280,307],[112,239],[112,122]];
  const renderDiagram = mode => {
    models.replaceChildren();
    positions.forEach(([x,y], idx) => {
      const growing = idx === 1 && mode !== 'base';
      const sizes = growing ? (mode === 'width' ? [2,4,2] : [2,3,3,2]) : [2,3,2];
      const g = el('g',{transform:`translate(${x} ${y})`},models);
      el('rect',{x:-48,y:-37,width:96,height:74,rx:11,fill:growing?'#214f46':'#17303a',stroke:growing?'#65e4b7':'#54777c','stroke-width':growing?2:1},g);
      const layers = sizes.map((n,i)=>Array.from({length:n},(_,j)=>[-27+i*54/(sizes.length-1),-6+(j-(n-1)/2)*9]));
      layers.slice(0,-1).forEach((layer,i)=>layer.forEach(([ax,ay])=>layers[i+1].forEach(([bx,by])=>el('line',{x1:ax,y1:ay,x2:bx,y2:by,stroke:growing?'#65e4b7':'#7aa0a8','stroke-width':.65,opacity:.55},g))));
      layers.forEach((layer,i)=>layer.forEach(([cx,cy],j)=>el('circle',{cx,cy,r:2.5,fill:growing&&i===1?'#9ff4d3':'#c3d8d8'},g)));
      el('text',{x:0,y:27,'text-anchor':'middle',fill:growing?'#9ff4d3':'#a7c0c2','font-size':9,'font-weight':600,'letter-spacing':.7},g,`MODEL 0${idx+1}${growing?' +':''}`);
    });
    const captions = {base:'Six models, each with its own parameters, exchange suggestions with neighbouring models.',width:'Width growth adds units to a hidden layer. MAGNUM studies function-preserving growth during training.',depth:'Depth growth adds a hidden layer. The initial transformation is designed to preserve the model’s existing function.'};
    document.querySelector('#diagram-caption').textContent = captions[mode];
  };
  renderDiagram('base');
  const modeButtons = [...document.querySelectorAll('[data-mode]')];
  modeButtons.forEach(button => button.addEventListener('click', () => { modeButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button))); renderDiagram(button.dataset.mode); }));
  const copyStatus = document.querySelector('.copy-status');
  document.querySelector('.copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('govendernikhil097@gmail.com'); copyStatus.textContent = 'Copied!'; }
    catch (_) { copyStatus.textContent = 'Select and copy the email address manually.'; }
  });
  document.querySelector('.print').addEventListener('click', () => window.print());
  if ('IntersectionObserver' in window) {
    const links = [...nav.querySelectorAll('a')];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + entry.target.id));
    }),{rootMargin:'-15% 0px -65% 0px'});
    links.forEach(a => { const section = document.querySelector(a.hash); if (section) observer.observe(section); });
  }
})();
