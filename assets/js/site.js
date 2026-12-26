/* Kimeo Smith for District 33 */
(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)').matches||/[?&]static/.test(location.search);
root.classList.remove('no-js');
const motion=!still&&window.gsap&&window.ScrollTrigger;
root.classList.add(motion?'js':'static');
let lenis;
if(motion){gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){lenis=new Lenis({duration:1.05});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}}

const nav=$('.nav'),burger=$('.burger');
const solid=()=>nav.classList.toggle('is-solid',scrollY>40);addEventListener('scroll',solid,{passive:true});solid();
const menu=o=>{nav.classList.toggle('is-open',o);burger.setAttribute('aria-expanded',o);};
burger.addEventListener('click',()=>menu(!nav.classList.contains('is-open')));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const el=$(a.getAttribute('href'));if(!el)return;e.preventDefault();menu(false);
  history.replaceState(null,'',a.getAttribute('href')==='#top'?location.pathname+location.search:a.getAttribute('href'));
  lenis?lenis.scrollTo(el.id==='top'?0:el,{offset:el.id==='top'?0:-70}):el.scrollIntoView();}));
const links=$$('.nav ul a');
const spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&links.forEach(l=>l.classList.toggle('is-on',l.hash==='#'+e.target.id))),{rootMargin:'-45% 0px -50%'});
$$('section[id]').forEach(s=>spy.observe(s));

/* countdown: polls open 7am Central, Thu Aug 5 2027 */
const ELECTION=new Date('2027-08-05T07:00:00-05:00');
const tick=()=>{const ms=Math.max(0,ELECTION-Date.now()),v={d:Math.floor(ms/864e5),h:Math.floor(ms/36e5)%24,m:Math.floor(ms/6e4)%60,s:Math.floor(ms/1e3)%60};
  for(const k in v)$('#c-'+k).textContent=k==='d'?v[k]:String(v[k]).padStart(2,'0');$('#hud-days').textContent=v.d+' days away';};
tick();setInterval(tick,1000);

/* today's sunrise over Antioch (standard solar equation, good to about a minute) */
(()=>{const lat=36.01,lon=-86.65,r=Math.PI/180;
  const [mo,da,yr]=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'numeric',day:'numeric'}).format(new Date()).split('/').map(Number);
  const n=Math.round(Date.UTC(yr,mo-1,da,12)/864e5-10957.5)+.0008,J=n-lon/360,M=(357.5291+.98560028*J)%360,
  C=1.9148*Math.sin(M*r)+.02*Math.sin(2*M*r)+.0003*Math.sin(3*M*r),L=(M+C+282.9372)%360,
  T=J+.0053*Math.sin(M*r)-.0069*Math.sin(2*L*r),dec=Math.asin(Math.sin(L*r)*Math.sin(23.44*r)),
  w=Math.acos((Math.sin(-.833*r)-Math.sin(lat*r)*Math.sin(dec))/(Math.cos(lat*r)*Math.cos(dec)))/r;
  const ms=(T-w/360+10957.5)*864e5;
  $('#sunrise').textContent=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',minute:'2-digit'}).format(ms);})();

$('[data-ics]').addEventListener('click',()=>{const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Kimeo Smith for 33//EN','BEGIN:VEVENT','UID:election-2027@kimeosmithfor33.com','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART;VALUE=DATE:20270805','DTEND;VALUE=DATE:20270806','SUMMARY:Election Day: vote for Metro Council','DESCRIPTION:Check your polling place at govotetn.gov','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='election-day-2027.ics';a.click();});

const share=$('#share');share.addEventListener('click',async()=>{const d={title:document.title,text:"Kimeo Smith is running for Metro Council in District 33.",url:location.origin+location.pathname};
  try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);share.textContent='Link copied';setTimeout(()=>share.textContent='Share this page',2000);}}catch{}});

const tabs=$$('.forms__tabs button');
tabs.forEach(b=>b.addEventListener('click',()=>{tabs.forEach(x=>{const on=x===b,p=$('#'+x.getAttribute('aria-controls'));x.setAttribute('aria-selected',on);p.hidden=!on;const f=$('iframe',p);if(on&&f.dataset.src){f.src=f.dataset.src;delete f.dataset.src;}});}));

const route=$('.route');
if(!motion){route.style.setProperty('--p',1);return;}

/* intro: the sun comes up behind him */
gsap.timeline({defaults:{ease:'power3.out'}})
  .from('.sun',{y:'70cqh',scale:.6,opacity:0,duration:1.9},.1)
  .from('.stage__man',{y:90,opacity:0,duration:1.1},.35)
  .from('.stage__33 span',{y:160,opacity:0,duration:1,stagger:.12},.85)
  .from('.hero h1 span',{y:50,opacity:0,duration:.8,stagger:.14},.5)
  .from('.eyebrow,.hero__sub,.hero .cta',{y:24,opacity:0,duration:.7,stagger:.1},.95);
const bd=$('.hero__map .bd'),len=bd.getTotalLength()*2;
gsap.fromTo(bd,{strokeDasharray:len,strokeDashoffset:len},{strokeDashoffset:0,duration:4,ease:'power2.inOut',delay:.4});
if(innerWidth>860)gsap.to('.sun',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

gsap.to(route,{'--p':1,ease:'none',scrollTrigger:{trigger:route,start:'top 65%',end:'bottom 75%',scrub:.4}});
$$('.stop').forEach((s,i)=>gsap.from(s,{x:innerWidth>860?(i%2?-70:70):0,y:innerWidth>860?0:40,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 82%'}}));
$$('.rv').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
$$('[data-to]').forEach(el=>{const to=+el.dataset.to,dec=(el.dataset.to.split('.')[1]||'').length,o={v:0};
  gsap.to(o,{v:to,duration:1.6,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'},onUpdate:()=>el.textContent=(el.dataset.pre||'')+o.v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})+(el.dataset.suf||'')});});
addEventListener('load',()=>ScrollTrigger.refresh());
})();
