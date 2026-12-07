'use strict';
document.documentElement.classList.add('js');
const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');
if(menu&&nav){const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}})}
const filters=[...document.querySelectorAll('.filter')], cards=[...document.querySelectorAll('.project-card')], count=document.querySelector('#filter-result');
filters.forEach(b=>b.addEventListener('click',()=>{const target=b.dataset.filter;let n=0;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cards.forEach(c=>{const show=target==='all'||c.dataset.category===target||(target==='technical'&&c.dataset.technical==='true');c.hidden=!show;if(show)n++});if(count)count.textContent=`${n} project${n===1?'':'s'} shown`; }));
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
const dialog=document.querySelector('#lightbox');
if(dialog&&typeof dialog.showModal==='function'){
 const links=[...document.querySelectorAll('[data-gallery]')]; const stage=dialog.querySelector('.lightbox-stage');const image=dialog.querySelector('img');const caption=dialog.querySelector('#lightbox-caption');const original=dialog.querySelector('[data-original]');const zoom=dialog.querySelector('[data-zoom]');let index=0,trigger=null;
 function resetZoom(){stage.classList.remove('zoomed');zoom.textContent='Actual size';zoom.setAttribute('aria-pressed','false');dialog.scrollTop=0;dialog.scrollLeft=0;}
 function show(i){index=(i+links.length)%links.length;const a=links[index];image.src=a.href;image.alt=a.dataset.caption;caption.textContent=`${index+1} / ${links.length} — ${a.dataset.caption}`;original.href=a.href;resetZoom()}
 links.forEach((a,i)=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();trigger=a;show(i);dialog.showModal();dialog.querySelector('[data-close]').focus()}));
 dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());dialog.querySelector('[data-prev]').addEventListener('click',()=>show(index-1));dialog.querySelector('[data-next]').addEventListener('click',()=>show(index+1));zoom.addEventListener('click',()=>{const active=stage.classList.toggle('zoomed');zoom.textContent=active?'Fit to screen':'Actual size';zoom.setAttribute('aria-pressed',String(active))});
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(index-1)}if(e.key==='ArrowRight'){e.preventDefault();show(index+1)}});dialog.addEventListener('close',()=>{resetZoom();if(trigger)trigger.focus()});
}
