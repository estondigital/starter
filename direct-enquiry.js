(()=>{
 const q=s=>document.querySelector(s)
 const form=q('#review')||q('#hospitality')||q('#find-form')
 if(!form)return
 const finder=form.id==='find-form',tour=form.id==='hospitality',source=finder?'finder':tour?'tourism':'contact'
 const panel=finder?form:q(tour?'#message':'#draft')
 const endpoint='https://www.growthclarityco.com/api/starter-enquiry'
 const track=name=>window.sglEvent?.(name)
 const box=document.createElement('div')
 box.style.cssText='margin:18px 0;display:grid;gap:12px;max-width:100%;min-width:0'
 box.innerHTML=(finder?'<label>Your name<input id="direct-person" autocomplete="name" maxlength="90"></label><label>Reply email<input type="email" id="direct-email" autocomplete="email" maxlength="120"></label>':'')+
 '<input name="fax" autocomplete="off" tabindex="-1" hidden><label style="display:flex;align-items:start;gap:8px;font-weight:400"><input type="checkbox" style="width:auto;min-height:auto;margin-top:5px" id="direct-ok"><span>I agree to Starter Growth Lab storing this enquiry in HubSpot and contacting me about it. <a href="/privacy/" target="_blank" rel="noopener">Privacy notice</a></span></label><div id="security"></div><button type="button" id="direct-send" style="background:#15f4a4;color:#082f30;border:0;border-radius:32px;cursor:pointer;font:inherit;font-weight:bold;padding:14px 18px">Send enquiry directly →</button><div id="direct-state" tabindex="-1" role="status" style="overflow-wrap:anywhere"></div><small>Or send through email or WhatsApp below.</small>'
 if(finder)q('#send').parentElement.before(box)
 else panel.querySelector(tour?'pre':'textarea').after(box)
 const ok=q('#direct-ok'),btn=q('#direct-send'),state=q('#direct-state')
 let token='',widget,loading=false,pending=false,reference='',last=''
 function status(text){state.textContent=text}
 function fail(){status('Online verification unavailable. Use email or WhatsApp below.');track('enquiry_verification_error');loading=false;return true}
 async function verify(){
  if(loading||widget!==undefined)return
  loading=true
  try{
   const res=await fetch(endpoint,{signal:AbortSignal.timeout(10000)})
   if(!res.ok)throw Error()
   const {sitekey}=await res.json()
   if(!window.turnstile)await new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.onload=resolve;script.onerror=reject;document.head.append(script)
   })
   widget=window.turnstile.render('#security',{sitekey,action:'enquiry',size:'compact',callback:v=>{token=v;status('')},'expired-callback':()=>{token=''},'error-callback':fail})
  }catch{fail()}
 }
 ok.onchange=()=>{if(ok.checked)verify()}
 form.addEventListener('input',()=>track('enquiry_start'),{once:true})
 function reset(){if(!pending){ok.checked=false;status('')}}
 if(!finder)q(tour?'#revise':'#edit').addEventListener('click',reset)
 btn.onclick=async()=>{
  if(pending)return
  let data
  if(finder){
   if(!form.reportValidity())return
   for(const el of [q('#direct-person'),q('#direct-email'),q('#firm')]){
    if(!el.value.trim()||!el.checkValidity()){status('Enter your name, business and valid reply email.');el.focus();return}
   }
   data=window.starterChoice?.()
   if(!data){status('Choose your business and problem first.');return}
   Object.assign(data,{company:q('#firm').value,name:q('#direct-person').value,email:q('#direct-email').value})
  }else{
   const f=form.elements
   data={name:f[tour?'name':'person'].value,email:f.email.value,company:f.business.value,industry:tour?f.namedItem('type').value:f.industry.selectedOptions[0].text,service:tour?f.service.value:f.need.value,message:tour?panel.querySelector('pre').textContent:panel.querySelector('textarea').value}
  }
  if(!ok.checked){status('Please confirm permission to contact you.');ok.focus();return}
  if(!token){status('Please complete the security check or use email or WhatsApp below.');verify();return}
  const current=JSON.stringify(data)
  if(last!==current){last=current;reference=crypto.randomUUID()}
  pending=true;btn.disabled=true;btn.textContent='Sending…'
  const edit=q(tour?'#revise':'#edit')
  if(edit)edit.disabled=true
  track('enquiry_submit')
  try{
   const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,source,reference,token,consent:true,fax:box.querySelector('[name=fax]').value}),signal:AbortSignal.timeout(58000)})
   const receipt=await res.json()
   if(!res.ok||receipt.saved!==true||receipt.reference!==reference)throw Error(String(res.status))
   if(!receipt.existing)track('generate_lead')
   const done=document.createElement('div')
   done.tabIndex=-1;done.setAttribute('role','status');done.style.cssText='background:#dcf7ee;padding:20px;border-radius:16px;color:#082f30;overflow-wrap:anywhere'
   done.textContent='Enquiry received. Our team will review it and reply by email. Reference '+reference
   panel.replaceChildren(done);done.focus()
  }catch(err){
   track('enquiry_error')
   status('Receipt unconfirmed. '+(err.message==='429'?'Wait a minute before retrying. ':'')+'Keep this reference if contacting us by email or WhatsApp. '+reference)
   pending=false;btn.disabled=false;btn.textContent='Retry direct enquiry'
   if(edit)edit.disabled=false
   token='';window.turnstile.reset(widget)
  }
 }
})()
