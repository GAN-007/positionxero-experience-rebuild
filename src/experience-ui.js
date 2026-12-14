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
