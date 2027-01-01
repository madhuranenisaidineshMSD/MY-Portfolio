(() => {
  'use strict';
  const root=document.documentElement, intro=document.getElementById('intro'), reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const name=document.getElementById('intro-name');
  root.classList.add('js');
  let finished=false, introTimer;
  function finish(){if(finished)return;finished=true;clearInterval(introTimer);intro.classList.add('done');root.classList.add('ready');intro.querySelector('button').tabIndex=-1; if(document.activeElement===intro.querySelector('button')) document.querySelector('.brand').focus();}
  if(reduce){finish();}else{
    const full='Madhuraneni\nSai Dinesh.';let count=0;name.textContent='';name.style.whiteSpace='pre-line';intro.removeAttribute('aria-hidden');
    introTimer=setInterval(()=>{name.textContent=full.slice(0,++count);if(count>=full.length)clearInterval(introTimer)},52);
    document.getElementById('skip').addEventListener('click',finish);setTimeout(finish,1750);document.addEventListener('keydown',e=>{if(e.key==='Escape')finish()});
  }
  const words=['Data Analytics','SQL & Python','Power BI & Excel','Generative AI','Technical Analysis','Intelligent Automation'];
  const typed=document.getElementById('typed');let w=0,c=words[0].length,deleting=true;
  function type(){let word=words[w];c+=deleting?-1:1;typed.textContent=word.slice(0,c);let wait=deleting?35:75;if(c===0&&deleting){w=(w+1)%words.length;deleting=false;wait=280}else if(c===words[w].length&&!deleting){deleting=true;wait=1700}setTimeout(type,wait)}
  if(!reduce)setTimeout(type,3500);
  const theme=document.getElementById('theme');function applyTheme(mode){root.dataset.theme=mode;theme.textContent=mode==='dark'?'☀':'☾';theme.setAttribute('aria-label',`Switch to ${mode==='dark'?'light':'dark'} mode`)}
  try{applyTheme(localStorage.getItem('portfolio-theme')==='light'?'light':'dark')}catch{applyTheme('dark')}
  theme.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem('portfolio-theme',next)}catch{}});
  const menu=document.getElementById('menu'),toggle=document.getElementById('menu-toggle');function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu')}
  toggle.addEventListener('click',()=>{if(menu.classList.toggle('open')){toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close menu')}else closeMenu()});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  const reveals=document.querySelectorAll('.reveal');if('IntersectionObserver'in window&&!reduce){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});reveals.forEach(el=>observer.observe(el));}else reveals.forEach(el=>el.classList.add('visible'));
  const navLinks=[...menu.querySelectorAll('a')];if('IntersectionObserver'in window){const active=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>{const on=a.hash==='#'+e.target.id;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}),{rootMargin:'-15% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(el=>active.observe(el));}
  const copy=document.getElementById('copy-email'),status=document.getElementById('copy-status');copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('madhuraneni1@gmail.com');status.textContent='Copied!'}catch{status.textContent='Select and copy the email address.'}setTimeout(()=>status.textContent='',2500)});
})();
