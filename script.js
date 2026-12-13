const menu = document.querySelector('.menu');
const nav = document.querySelector('#main-navigation');
function toggle(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'Menu −':'Menu +';
}
menu?.addEventListener('click',()=>toggle(!nav.classList.contains('open')));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav?.classList.contains('open')){toggle(false);menu.focus();}
});
const form=document.querySelector('#review');
if(form){
  const params=new URLSearchParams(location.search);
  for(const key of ['service','industry','package','interest']){
    const value=params.get(key);
    if(value&&/^[a-zA-Z0-9 &+/-]{1,60}$/.test(value)){
      form.elements.context.value=value.replaceAll('-',' ');
      break;
    }
  }
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(form);
    const body=['Please review my website and enquiry process.','Business or website: '+data.get('business'),'Market or service: '+data.get('context'),'What I want to improve: '+data.get('goal')].join('\n');
    const result=document.querySelector('#draft');
    result.hidden=false;
    result.querySelector('textarea').value=body;
    result.focus();
    location.href='mailto:starter@growthclarityco.com?subject=Free%20website%20review&body='+encodeURIComponent(body);
  });
  form.querySelector('button').disabled=false;
}
