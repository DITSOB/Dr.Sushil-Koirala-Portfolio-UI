// Hide missing images so the placeholder shows
document.querySelectorAll('figure img').forEach(i=>{const hide=()=>i.style.display='none';i.onerror=hide;if(i.complete&&!i.naturalWidth)hide();});
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Section headings wipe in
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)));
document.querySelectorAll('section h2').forEach(h=>{h.classList.add('reveal');io.observe(h)});}

// Countries as an endless marquee
const big=document.querySelector('#countries .big');
if(big){const m=document.createElement('div');m.className='marquee';m.setAttribute('role','img');m.setAttribute('aria-label',big.textContent);
// One colour per country, taken from its flag (darkened where needed to read on white)
const flag={Japan:'#bc002d',Korea:'#0047a0',Singapore:'#d22730',Indonesia:'#e0162b',Philippines:'#0038a8',Thailand:'#2d2a4a',Malaysia:'#010066',
'Sri Lanka':'#8d153a',Myanmar:'#23823a',Vietnam:'#da251d',Cambodia:'#032ea1',India:'#c96100',Bangladesh:'#006a4e','Hong Kong':'#de2910',
Spain:'#aa151b','United Kingdom':'#012169',Brazil:'#00843d',China:'#c8102e',USA:'#3c3b6e',Belgium:'#8f7300',Germany:'#1a1a1a'};
const d=document.createElement('div');
const list=big.textContent.split(',').map(n=>n.trim());
[...list,...list].forEach(n=>{const c=document.createElement('span');c.textContent=n;c.style.setProperty('--c',flag[n]||'#0f6e6a');d.append(c,'  •  ');});
m.append(d);big.replaceWith(m);}

// Start the medal flips together when Awards comes into view
const medals=document.querySelector('#awards ul');
new IntersectionObserver(es=>medals.classList.toggle('go',es[es.length-1].isIntersecting)).observe(medals);

// Scroll progress bar
const bar=document.body.appendChild(Object.assign(document.createElement('div'),{id:'bar'}));
addEventListener('scroll',()=>bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)})`,{passive:true});

// Highlight numbers (from the 2022 CV) that count up
const stats=document.createElement('div');stats.className='stats';
stats.innerHTML=[[10000,'clinicians trained in MiCD'],[150,'MiCD fellows prepared'],[300,'free dental camps under NOHAP']]
.map(([n,t])=>`<div><b data-n="${n}">${n.toLocaleString('en')}+</b>${t}</div>`).join('');
document.querySelector('header').after(stats);
if(!calm){
const count=new IntersectionObserver(es=>es.forEach(({isIntersecting,target})=>{if(!isIntersecting)return;count.unobserve(target);
const n=+target.dataset.n,t0=performance.now();
(function step(t){const p=Math.min(1,Math.max(0,(t-t0)/1600));target.textContent=Math.round(n*(1-(1-p)**3)).toLocaleString('en')+'+';if(p<1)requestAnimationFrame(step);})(t0);}));
stats.querySelectorAll('b').forEach(b=>count.observe(b));
// Staggered entrances for list rows and cards
const pop=new IntersectionObserver(es=>{es.filter(e=>!e.isIntersecting).forEach(e=>e.target.classList.remove('in'));es.filter(e=>e.isIntersecting).forEach((e,i)=>{const el=e.target;
el.style.transitionDelay=Math.min(i*90,600)+'ms';el.classList.add('in');setTimeout(()=>el.style.transitionDelay='',1500);});});
document.querySelectorAll('main li').forEach(el=>{el.classList.add('pop');pop.observe(el);});
}
// Endless carousel for institutions and initiatives
(()=>{
const wrap=document.querySelector('.track-wrap'),track=wrap.querySelector('.track');
const cards=[...track.children];
cards.forEach(c=>{const k=c.cloneNode(true);k.inert=true;k.setAttribute('aria-hidden','true');
const i=k.querySelector('img');if(i)i.onerror=()=>i.style.display='none';track.append(k);});
const nav=document.createElement('div');nav.className='arrows';
nav.innerHTML='<button aria-label="Previous">&#8592;</button><button aria-label="Next">&#8594;</button>';
track.after(nav);
const step=()=>cards[1].offsetLeft-cards[0].offsetLeft;
let target=0,pos=0,hover=false,hold=0,drag=null,last=performance.now();
const [prev,next]=nav.children;
const go=d=>{target+=d*step();hold=performance.now()+3000;};
prev.onclick=()=>go(-1);next.onclick=()=>go(1);
track.onpointerover=e=>hover=e.pointerType==='mouse'&&!!e.target.closest('.card');track.onpointerleave=()=>hover=false;
track.addEventListener('focusin',e=>{const c=e.target.closest('.card');if(c&&e.target.matches(':focus-visible'))target=c.offsetLeft-cards[0].offsetLeft;});
track.onpointerdown=e=>drag=e.clientX;
addEventListener('pointermove',e=>{if(drag===null)return;target-=e.clientX-drag;drag=e.clientX;});
['pointerup','pointercancel'].forEach(t=>addEventListener(t,()=>drag=null));
requestAnimationFrame(function run(t){const dt=Math.min(50,t-last);last=t;
if(!calm&&!hover&&drag===null&&t>hold)target+=dt*.05;
pos+=(target-pos)*(calm?1:.1);
const w=step()*cards.length;
track.style.transform=`translateX(${-(((pos%w)+w)%w)}px)`;
requestAnimationFrame(run);});
const h=document.querySelector('.pin h2'),head=document.createElement('div');head.className='head';h.before(head);head.append(h,nav);
})();

// Hide the nav when scrolling down, show it when scrolling up
const menu=document.querySelector('nav');let lastY=scrollY;
addEventListener('scroll',()=>{const y=Math.max(0,scrollY);if(Math.abs(y-lastY)<6)return;
menu.classList.toggle('away',y>lastY&&y>menu.offsetHeight);lastY=y;},{passive:true});
menu.addEventListener('focusin',()=>menu.classList.remove('away'));

// Menu button for small screens
const links=menu.querySelector('div');links.id='links';
const burger=document.createElement('button');burger.className='burger';burger.setAttribute('aria-label','Menu');burger.setAttribute('aria-controls','links');
burger.innerHTML='<i></i><i></i><i></i>';menu.append(burger);
const setMenu=open=>{menu.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);};
setMenu(false);
burger.onclick=()=>setMenu(!menu.classList.contains('open'));
links.addEventListener('click',()=>setMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});
addEventListener('scroll',()=>{if(menu.classList.contains('away'))setMenu(false);},{passive:true});

// Remove the portrait placeholder text once the photo has loaded, so it can't show through
const photo=document.querySelector('.portrait img'),note=()=>{if(photo.naturalWidth)photo.nextElementSibling.hidden=true;};
photo.addEventListener('load',note);note();

// Light / dark toggle: always starts light; dark only if the visitor chooses it
const root=document.documentElement,toggle=document.createElement('button');toggle.className='theme';
const apply=t=>{root.dataset.theme=t;toggle.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
(t==='dark'?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>':'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>')+'</svg>';toggle.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');};
let saved=null;
try{saved=localStorage.getItem('theme');}catch(e){}
apply(saved||'light');
toggle.onclick=()=>{saved=root.dataset.theme==='dark'?'light':'dark';apply(saved);try{localStorage.setItem('theme',saved);}catch(e){}};
menu.querySelector('#links').after(toggle);

// If the CV file is missing on the live site, offer to request it by email instead
const cv=document.querySelector('#cv');
if(cv&&location.protocol.startsWith('http')){
const fallback=()=>{cv.href='mailto:drsushilkoirala@gmail.com?subject=CV%20request';cv.removeAttribute('download');cv.textContent='Request CV';};
fetch(cv.href,{method:'HEAD'}).then(r=>{if(!r.ok)fallback();}).catch(fallback);}