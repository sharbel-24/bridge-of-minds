import {animate} from './animations.js';
import {portfolio} from './portfolio.js';
import {contact} from './contact.js';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('img').forEach(im=>{im.addEventListener('error',()=>im.hidden=true);});
const loader=document.querySelector('#loader'), percent=document.querySelector('#load-percent');
let resources=[...document.querySelectorAll('img:not([loading=lazy])')], done=0;
function finish(){percent.textContent='100%';if(window.gsap&&!reduced)gsap.to(loader,{opacity:0,duration:.45,onComplete:()=>loader.remove()});else loader.remove()}
if(sessionStorage.getItem('bom-seen')||reduced)loader.remove();else {sessionStorage.setItem('bom-seen','1');Promise.allSettled(resources.map(im=>im.decode().catch(()=>{}).finally(()=>{percent.textContent=Math.round(++done/Math.max(1,resources.length)*100)+'%'}))).then(finish);setTimeout(()=>{if(loader.isConnected)finish()},2500)}
document.querySelector('#menu').onclick=()=>{const nav=document.querySelector('.nav'),open=nav.classList.toggle('open');document.querySelector('#menu').setAttribute('aria-expanded',String(open));if(open&&window.gsap&&!reduced)gsap.from('#navlinks a',{opacity:0,y:14,stagger:.06,duration:.25});};
document.querySelectorAll('#navlinks a').forEach(a=>a.onclick=()=>{document.querySelector('.nav').classList.remove('open');document.querySelector('#menu').setAttribute('aria-expanded','false')});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('#navlinks a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));}}),{rootMargin:'-25% 0px -50% 0px'});document.querySelectorAll('main section').forEach(s=>observer.observe(s));
window.addEventListener('scroll',()=>{document.querySelector('#progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';},{passive:true});
document.querySelector('#pause-logos').onclick=e=>{let p=document.querySelector('.clients').classList.toggle('paused');e.target.textContent=p?'Resume logo motion':'Pause logo motion'};
const quotes=[['Working with a professional team is essential but working with a passionate team is rare!','Nour Haidar — Communication Manager'],['It was a great opportunity working side by side','Eliane Abdelnour — Business Unit Manager'],['Très bon niveau dans les informations et surtout dans le suivi des événements.','Anne Frangieh — Founder'],['Collaborating with Bridge of Minds is an interesting journey!','Melhem Tawk — Managing Director']];let q=0;
function quote(delta){q=(q+delta+quotes.length)%quotes.length;const el=document.querySelector('#quote');el.textContent=quotes[q][0];document.querySelector('#quote-author').textContent=quotes[q][1];document.querySelector('#quote-count').textContent=String(q+1).padStart(2,'0')+' / 04';document.querySelector('.quote-progress span').style.width=(q+1)*25+'%';if(window.gsap&&!reduced)gsap.from(el,{opacity:0,y:18,duration:.4});}
document.querySelector('#next').onclick=()=>quote(1);document.querySelector('#prev').onclick=()=>quote(-1);let x=0;document.querySelector('.testimonial').addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});document.querySelector('.testimonial').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>45)quote(d<0?1:-1)},{passive:true});
animate(reduced);portfolio();contact();
if(!reduced)import('./three-scene.js').then(m=>m.initScenes()).catch(console.warn);
