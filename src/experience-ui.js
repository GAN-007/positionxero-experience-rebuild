import { formatAmount } from './currency.js';
const projectSlugs = ['','tiny-homes-sa','otaku-kulture','cajee-botes','vital-socks','austek-engineering','peak-leads'];
export const projectURL = index => index === 0 ? 'https://www.cognexa.co.za/' : 'https://www.positionxero.com/work#' + projectSlugs[index];
export function setupMenu(lenis) {
 const dialog = document.querySelector('#site-menu'), toggle = document.querySelector('#menu-toggle'), close = document.querySelector('#menu-close');
 toggle.addEventListener('click',()=>{ if(dialog.open) return; lenis.stop(); dialog.showModal(); toggle.setAttribute('aria-expanded','true'); close.focus(); });
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{ if(e.target===dialog || e.target.closest('a')) dialog.close(); });
 dialog.addEventListener('close',()=>{ toggle.setAttribute('aria-expanded','false'); lenis.start(); toggle.focus(); });
}
export function setupCurrency(onChange) {
 let current='ZAR'; try { if(localStorage.getItem('rebuild-currency')==='USD') current='USD'; } catch {}
 const controls=[...document.querySelectorAll('[data-currency]')];
 const apply=(code,persist=true)=>{ current=code==='USD'?'USD':'ZAR'; if(persist) try {localStorage.setItem('rebuild-currency',current);}catch{}; controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.currency===current))); document.querySelectorAll('[data-zar]').forEach(el=>{el.textContent=formatAmount(Number(el.dataset.zar),current);}); onChange(current); };
 controls.forEach((b,i)=>{b.addEventListener('click',()=>apply(b.dataset.currency));b.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const n=controls[(i+1)%controls.length];n.focus();apply(n.dataset.currency);}});});
 addEventListener('storage',e=>{if(e.key==='rebuild-currency')apply(e.newValue,false);}); apply(current,false);
}
export function setupOutro(reduced) {
 const host=document.querySelector('.outro-stage'), glow=document.querySelector('#outro-glow'), mark=document.querySelector('#outro-mark');
 const g=glow.getContext('2d'), m=mark.getContext('2d'); if(!g||!m)return;
 let visible=false, frame=0, width=0,height=0,dpr=1;
 const shape=[[-1,-1],[-.34,-1],[0,-.5],[.34,-1],[1,-1],[.34,0],[1,1],[.34,1],[0,.5],[-.34,1],[-1,1],[-.34,0]];
 function size(){ const r=host.getBoundingClientRect();width=r.width;height=r.height;dpr=Math.min(devicePixelRatio,1.5); for(const [c,ctx] of [[glow,g],[mark,m]]){c.width=Math.round(width*dpr);c.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);} }
 function draw(t=0){frame=0; if(!visible)return; const rect=host.getBoundingClientRect(), p=reduced?1:Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight+rect.height*.4)));const cx=width/2,cy=height*.32,scale=Math.min(width*.23,height*.22),phase=reduced?0:t*.0008;
 g.clearRect(0,0,width,height); const grad=g.createRadialGradient(cx,cy,0,cx,cy,Math.max(width,height)*.55);grad.addColorStop(0,'rgba(46,230,255,'+(.12+.1*p)+')');grad.addColorStop(.4,'rgba(41,67,176,.10)');grad.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=grad;g.fillRect(0,0,width,height);
 m.clearRect(0,0,width,height);m.save();m.translate(cx,cy);m.rotate(reduced?0:(1-p)*.2); const s=scale*(.75+.25*p); for(let i=5;i>=0;i--){m.beginPath();shape.forEach(([x,y],k)=>{const a=x*s+i*2,b=y*s-i*2;k?m.lineTo(a,b):m.moveTo(a,b);});m.closePath();m.strokeStyle='rgba(46,230,255,'+(.10+i*.035)+')';m.lineWidth=1.2;m.stroke();} const line=m.createLinearGradient(-s,0,s,0);line.addColorStop(0,'#183569');line.addColorStop(.5,'#bdf5ff');line.addColorStop(1,'#5964ef');m.strokeStyle=line;m.shadowBlur=12+4*Math.sin(phase);m.shadowColor='#2ee6ff';m.lineWidth=2;m.stroke();m.restore();
 if(!reduced&&!document.hidden)frame=requestAnimationFrame(draw);}
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible){size();if(!frame)frame=requestAnimationFrame(draw);}else if(frame){cancelAnimationFrame(frame);frame=0;}},{threshold:0});observer.observe(host);addEventListener('resize',()=>{size();if(visible&&!frame)frame=requestAnimationFrame(draw);});document.addEventListener('visibilitychange',()=>{if(visible&&!document.hidden&&!frame)frame=requestAnimationFrame(draw);});
}
