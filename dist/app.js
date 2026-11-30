const menuToggle=document.querySelector('.menu-toggle');
const mainNav=document.querySelector('.main-nav');
const header=document.querySelector('.site-header');
const dialog=document.querySelector('#lead-dialog');
const closeDialog=dialog.querySelector('.dialog-close');
let previousFocus=null;

menuToggle.addEventListener('click',()=>{
  const open=menuToggle.getAttribute('aria-expanded')!=='true';
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  mainNav.classList.toggle('open',open);
});
mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  menuToggle.setAttribute('aria-expanded','false');
  menuToggle.setAttribute('aria-label','Abrir menu');
  mainNav.classList.remove('open');
}));
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>18),{passive:true});

function openLead(){
  previousFocus=document.activeElement;
  dialog.classList.add('open');
  dialog.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  closeDialog.focus();
}
function hideLead(){
  dialog.classList.remove('open');
  dialog.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  if(previousFocus)previousFocus.focus();
}
document.querySelectorAll('[data-open-lead]').forEach(button=>button.addEventListener('click',openLead));
closeDialog.addEventListener('click',hideLead);
dialog.addEventListener('click',event=>{if(event.target===dialog)hideLead()});
document.addEventListener('keydown',event=>{
  if(!dialog.classList.contains('open'))return;
  if(event.key==='Escape'){hideLead();return}
  if(event.key==='Tab'){
    const focusable=[...dialog.querySelectorAll('button,input,select,textarea,a[href]')].filter(el=>!el.disabled);
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
  }
});

function sendLead(event){
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const lines=[
    'Olá, Pedro! Vim pelo site da Retífica Sistema e gostaria de conversar sobre um serviço.',
    '',
    `Nome: ${data.get('name')}`,
    `Serviço: ${data.get('service')}`,
    data.get('vehicle')?`Veículo: ${data.get('vehicle')}`:'',
    data.get('year')?`Ano: ${data.get('year')}`:'',
    data.get('fuel')?`Combustível: ${data.get('fuel')}`:'',
    data.get('details')?`Detalhes: ${data.get('details')}`:''
  ].filter(Boolean);
  const whatsappUrl=`https://wa.me/5562994130236?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(whatsappUrl,'_blank','noopener,noreferrer');
  if(event.currentTarget.id==='dialog-lead-form')hideLead();
}
document.querySelectorAll('.lead-form').forEach(form=>form.addEventListener('submit',sendLead));
document.querySelector('#year-now').textContent=new Date().getFullYear();

const revealItems=document.querySelectorAll('.intro-grid,.service-photo,.service-row,.values-copy,.values-grid article,.steps-grid article,.instagram-card,.contact-copy,#lead-form');
if('IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}
  }),{threshold:.12,rootMargin:'0px 0px -28px 0px'});
  revealItems.forEach(item=>{item.classList.add('reveal');revealObserver.observe(item)});
}else revealItems.forEach(item=>item.classList.add('is-visible'));
