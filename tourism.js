(()=>{
const q=s=>document.querySelector(s)
const track=name=>{if(window.dataLayer&&!window['ga-disable-G-FJXPD41M4H'])(function(){window.dataLayer.push(arguments)})('event',name)}
track('tourism_page_view')
for(const group of document.querySelectorAll('.switches'))for(const button of group.querySelectorAll('button'))button.onclick=()=>{
 for(const b of group.querySelectorAll('button')){
 b.setAttribute('aria-pressed',b===button)
 document.getElementById(b.getAttribute('aria-controls')).hidden=b!==button
 }
}
const calc=q('#numbers'),out=q('#totals'),inr=n=>'₹'+Math.round(n).toLocaleString('en-IN')
function update(){
 if(!calc.checkValidity()){out.textContent='Check your figures. Percentages must be between 0 and 100.';return}
 const [r,p,o,a,c,s,m,b,f]=Array.from(calc.querySelectorAll('input'),i=>i.valueAsNumber)
 const total=r*p*30*o/100,ota=total*a/100,current=ota*c/100,moved=ota*s/100,saved=moved*c/100,net=saved-m-b-moved*f/100
 out.innerHTML='<strong>'+inr(net)+'</strong><p>'+inr(net*12)+' annualised</p>'+[['Room revenue',total],['OTA revenue',ota],['Current commission',current],['Remaining commission',current-saved],['Commission avoided',saved],['Extra direct costs',saved-net]].map(([k,v],i)=>'<div>'+k+' <b>'+inr(v)+'</b></div>'+([2,3].includes(i)?'<meter min="0" max="'+(current||1)+'" value="'+Math.max(0,v)+'"></meter>':'')).join('')
}
calc.oninput=update;calc.onreset=()=>setTimeout(update);calc.onsubmit=e=>e.preventDefault();update()
calc.addEventListener('input',()=>track('calculator_start'),{once:true})
calc.onchange=()=>{if(calc.checkValidity())track('calculator_complete')}
const demo=q('#preview'),d=demo.elements,info=demo.querySelector('p[role]')
d.arrival.min=new Date(Date.now()+19800000).toISOString().slice(0,10)
demo.oninput=()=>info.textContent=''
demo.onsubmit=e=>{
 e.preventDefault()
 const nights=(d.departure.valueAsNumber-d.arrival.valueAsNumber)/86400000
 if(nights<=0){info.textContent='Departure must be after arrival.';return}
 if(d.room.value==='4500'&&+d.guests.value>2){info.textContent='Select the suite or family package for more than two guests.';return}
 info.textContent='Sample request • Is the '+d.room.selectedOptions[0].text.split(' ·')[0]+' available from '+d.arrival.value+' to '+d.departure.value+' for '+d.guests.value+'? Estimated total for '+nights+' night(s) is '+inr(nights*d.room.value)+' before taxes. Please confirm availability. Nothing was sent.'
 track('demo_view')
}
const form=q('#hospitality'),sets=[...form.querySelectorAll('fieldset')],prev=q('#previous'),next=form.querySelector('.button'),alert=form.querySelector('[role]'),draft=q('#message')
let step=0
const plan=document.createElement('select')
plan.name='package'
for(const title of ['Help me choose','Digital Launch','Lead Growth','Booking & Conversion'])plan.add(new Option(title,title))
const label=document.createElement('label');label.textContent='Package';label.append(plan);sets[2].querySelector('div').append(label)
document.querySelectorAll('.pick').forEach(a=>a.onclick=()=>{plan.value=a.dataset.plan;track('package_view')})
function show(n){
 step=n;sets.forEach((s,i)=>s.hidden=s.disabled=i!==n);prev.hidden=!step;next.textContent=step===3?'Review my enquiry':'Continue';alert.textContent=''
 if(n>=0)sets[n].querySelector('input,select').focus({preventScroll:true})
}
sets.slice(1).forEach(s=>s.disabled=true)
prev.onclick=()=>show(step-1)
form.addEventListener('input',()=>track('enquiry_start'),{once:true})
form.onsubmit=e=>{
 e.preventDefault()
 if([...sets[step].querySelectorAll('input[required]')].some(i=>!i.value.trim())){alert.textContent='Please complete all required fields.';return}
 if(step===1&&!form.querySelector('input:checked')&&!form.elements.details.value.trim()){alert.textContent='Choose a challenge or describe another one.';return}
 if(step<3){show(step+1);return}
 sets.forEach(s=>s.disabled=false)
 const data=new FormData(form)
 const text=['Hospitality growth review',...Array.from(data,([key,v])=>key==='permission'||!v.trim()?'':key[0].toUpperCase()+key.slice(1)+': '+v.trim()).filter(Boolean)].join('\n')
 draft.querySelector('pre').textContent=text
 q('#emailDraft').href='mailto:starter@growthclarityco.com?subject=Hospitality%20review&body='+encodeURIComponent(text)
 q('#waDraft').href='https://wa.me/919895391057?text='+encodeURIComponent(text)
 form.hidden=true;draft.hidden=false;draft.scrollIntoView({block:'center'})
}
q('#revise').onclick=()=>{draft.hidden=true;form.hidden=false;show(3)}
q('#emailDraft').onclick=()=>track('email_click')
for(const a of document.querySelectorAll('#waDraft,.closing .second'))a.onclick=()=>track('whatsapp_click')
})()
