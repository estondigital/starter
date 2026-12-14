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
 const fields=form.elements;
 const params=new URLSearchParams(location.search);
 const context=['package','service','interest'].map(k=>{
   const value=params.get(k);
   return value&&/^[\p{L}\d &+/-]{1,70}$/u.test(value)?k+' — '+value.replaceAll('-',' '):'';
 }).filter(Boolean).join(', ');
 if(context){
   const box=document.querySelector('#context');
   box.hidden=false;box.textContent='Selected '+context;
 }
 const result=document.querySelector('#draft');
 const selector=fields.industry;
 function changeSector(){
   const [heading,label,needs,example]=JSON.parse(selector.selectedOptions[0].dataset.info);
   document.querySelector('.contact-intro h1').textContent=heading;
   fields.market.parentNode.firstChild.nodeValue=label;
   fields.need.replaceChildren(new Option('Choose one',''),...needs.split('|').map(n=>new Option(n,n)),new Option('Other / help me decide','Other / help me decide'));
   fields.goal.placeholder=example;
 }
 selector.addEventListener('change',changeSector);
 const requested=params.get('industry');
 if([...selector.options].some(o=>o.value===requested))selector.value=requested;
 changeSector();
 for(const el of form.querySelectorAll('input[required],textarea[required]')){
   el.addEventListener('input',()=>el.setCustomValidity(''));
 }
 form.addEventListener('submit',event=>{
   event.preventDefault();
   for(const el of form.querySelectorAll('input[required],textarea[required]')){
     if(!el.value.trim()){el.setCustomValidity('Please enter a value.');el.reportValidity();return;}
   }
   const sector=selector.selectedOptions[0].text;
   const subject=sector+' enquiry - '+fields.business.value.trim();
   const body=['Industry: '+sector,context,...['business','person','email','market','need','goal','website','role','timing'].map(k=>{
     const el=fields[k];
     return el.value.trim()?el.parentNode.firstChild.textContent.replace(/\?$/,'')+': '+el.value.trim():'';
   })].filter(Boolean).join('\n');
   result.querySelector('textarea').value=body;
   document.querySelector('#mail').href='mailto:starter@growthclarityco.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
   const chat=document.querySelector('#chat');
   chat.href=chat.dataset.url.split('?')[0]+'?text='+encodeURIComponent(body);
   form.hidden=true;result.hidden=false;result.focus();
 });
 document.querySelector('#edit').addEventListener('click',()=>{
   result.hidden=true;form.hidden=false;fields.business.focus();
 });
 form.querySelector('button').disabled=false;
}
