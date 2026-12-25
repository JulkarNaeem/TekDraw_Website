/* TekDraw shared script. Extracted from the former one-page index.html.
   Every block checks its elements exist, so it is safe on all pages. */
(function(){
"use strict";
var menuBtn=document.getElementById('menuBtn'),nav=document.getElementById('mainNav');
menuBtn.addEventListener('click',function(){var o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o?'true':'false');});
nav.addEventListener('click',function(e){if(e.target.closest('a')){nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}});

/* reveal on scroll */
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var reveals=document.querySelectorAll('.reveal');
if(reduced||!('IntersectionObserver' in window)){reveals.forEach(function(el){el.classList.add('in');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.06});
reveals.forEach(function(el){io.observe(el);});}

/* interactive chain */
var chainData=[
{t:'Stage 01 — Design intent',p:'Your GA drawings, sections and connection schedule are read line by line. Anything missing, clashing or unclear is raised as an RFI now — while the answer is still cheap.',items:['Design review before modelling','RFI list with responsibility and status','Assumptions marked PROPOSED — for EOR approval']},
{t:'Stage 02 — Tekla model',p:'The structure is modelled in Tekla Structures 2026 with members, plates, bolts and welds, numbered to your mark system and clash-checked before drawings start.',items:['Connections modelled, not sketched','Clash and duplicate-mark check','IFC export for coordination']},
{t:'Stage 03 — Shop drawing',p:'GA, erection and shop sheets are generated from the checked model in your units and title block — assembly and single-part, one mark per sheet.',items:['Dimensions, holes, copes, weld symbols','Revision triangles on every change','Independent sheet-by-sheet check']},
{t:'Stage 04 — NC file',p:'NC/DSTV, DXF plate profiles and lists come from the same checked model, so cutting data matches the issued marks exactly.',items:['NC/DSTV for profiles, DXF for plates','BOM, assembly and bolt lists PDF + Excel','MIS / KSS / STP where agreed']}
];
var panel=document.getElementById('chainPanel');
if(panel){
var chainBtns=document.querySelectorAll('[data-chain]');
function showChain(i){
  chainBtns.forEach(function(b){b.setAttribute('aria-selected',b.getAttribute('data-chain')==String(i)?'true':'false');});
  var d=chainData[i];
  panel.innerHTML='';
  var left=document.createElement('div'),h=document.createElement('h3'),p=document.createElement('p');
  h.textContent=d.t;p.textContent=d.p;left.appendChild(h);left.appendChild(p);
  var ul=document.createElement('ul');
  d.items.forEach(function(it){var li=document.createElement('li');li.textContent=it;ul.appendChild(li);});
  panel.appendChild(left);panel.appendChild(ul);
}
chainBtns.forEach(function(b){b.addEventListener('click',function(){showChain(+b.getAttribute('data-chain'));});});
showChain(0);
}

/* sample lightbox */
var dlg=document.getElementById('lightbox'),lbTitle=document.getElementById('lbTitle'),
    lbBody=document.getElementById('lbBody'),lbCap=document.getElementById('lbCap');
document.querySelectorAll('.sample').forEach(function(btn){
  btn.addEventListener('click',function(){
    var thumb=btn.querySelector('img');
    lbTitle.textContent=btn.getAttribute('data-title')||'Sample sheet';
    lbCap.textContent=btn.getAttribute('data-cap')||'';
    lbBody.innerHTML='';if(thumb){var full=document.createElement('img');full.src=thumb.getAttribute('data-full')||thumb.src;full.alt=thumb.alt;lbBody.appendChild(full);}
    if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','');
  });
});
if(dlg)document.getElementById('lbClose').addEventListener('click',function(){dlg.close();});
if(dlg)dlg.addEventListener('click',function(e){var r=dlg.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();});

/* FAQ single-open */
var faqs=document.querySelectorAll('#faqList details');
faqs.forEach(function(d){d.addEventListener('toggle',function(){
  if(d.open)faqs.forEach(function(o){if(o!==d)o.open=false;});
});});

/* free-sample links prefill the short message */
var msgBox=document.getElementById('f-msg');
document.querySelectorAll('[data-sample-link]').forEach(function(a){
  a.addEventListener('click',function(){
    if(msgBox&&!msgBox.value.trim())msgBox.value='Free sample — one detail: ';
  });
});

/* short contact: WhatsApp primary, email + copy fallbacks.
   Nothing is sent by this page — it only opens WhatsApp / your email app
   with the message filled in; you attach drawings and tap send there. */
var form=document.getElementById('quoteForm'),status=document.getElementById('formStatus');
if(form){
function val(id){return document.getElementById(id).value.trim();}
function message(){
  var lines=['Hi TekDraw, I need steel detailing.'];
  if(val('f-name'))lines.push('Name: '+val('f-name'));
  if(val('f-contact'))lines.push('Reply to: '+val('f-contact'));
  lines.push('My project: '+(val('f-msg')||''));
  return lines.join('\n');
}
function openLink(href){
  var a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener';
  document.body.appendChild(a);a.click();a.remove();
}
form.addEventListener('submit',function(e){
  e.preventDefault();
  status.textContent='Opening WhatsApp with your message ready — attach your drawing there, then tap send.';
  status.classList.add('show');
  openLink('https://wa.me/8801339396660?text='+encodeURIComponent(message()));
});
document.getElementById('emailBtn').addEventListener('click',function(){
  status.textContent='Opening your email app addressed to info@tekdraw.com — attach your drawing set there before sending.';
  status.classList.add('show');
  openLink('mailto:info@tekdraw.com?subject='+encodeURIComponent('Steel detailing quote — TekDraw')+'&body='+encodeURIComponent(message()+'\n\n(Attach your drawing set to this email.)'));
});
document.getElementById('copyBtn').addEventListener('click',function(){
  var text=message();
  function done(){status.textContent='Message copied. Paste it into WhatsApp (+880 1339-396660) or an email to info@tekdraw.com, and attach your drawing.';status.classList.add('show');}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done,function(){status.textContent=text;status.classList.add('show');});
  }else{status.textContent=text;status.classList.add('show');}
});
}
if(msgBox&&/[?&]sample=1/.test(location.search)&&!msgBox.value.trim())msgBox.value='Free sample — one detail: ';
})();
