const modal=document.querySelector('#quote-modal');
const openButton=document.querySelector('#open-quote');
const closeButton=document.querySelector('.modal-close');
const form=document.querySelector('#quote-form');
let lastFocus=null;

function openModal(){
  lastFocus=document.activeElement;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  closeButton.focus();
}
function closeModal(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  if(lastFocus)lastFocus.focus();
}
openButton.addEventListener('click',openModal);
closeButton.addEventListener('click',closeModal);
modal.addEventListener('click',event=>{if(event.target===modal)closeModal()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('open'))closeModal()});
form.addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(form);
  const lines=[
    'Olá, Pedro! Vim pelo link da bio da Retífica Sistema e gostaria de conversar sobre um serviço.',
    '',
    `Nome: ${data.get('name')}`,
    `Serviço: ${data.get('service')}`,
    data.get('vehicle')?`Veículo: ${data.get('vehicle')}`:'',
    data.get('year')?`Ano: ${data.get('year')}`:'',
    data.get('fuel')?`Combustível: ${data.get('fuel')}`:'',
    data.get('details')?`Detalhes: ${data.get('details')}`:''
  ].filter(Boolean);
  window.open(`https://wa.me/5562994130236?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener,noreferrer');
  closeModal();
});
document.querySelector('#year').textContent=new Date().getFullYear();
