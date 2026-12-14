(() => {
  if (location.hostname !== 'starter.growthclarityco.com') return;
  const id='G-FJXPD41M4H', key='starter-analytics-v1';
  let accepted=false, saved;
  try { saved=localStorage.getItem(key); } catch {}
  const panel=document.createElement('aside');
  panel.setAttribute('aria-label','Analytics preferences');
  panel.style.cssText='position:relative;z-index:3;background:#082f30;color:white;padding:12px 4%;font:15px/1.5 Arial';
  panel.innerHTML='<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px"><span>Allow Google Analytics cookies to help us understand visits? <a style="text-decoration:underline" href="/privacy/">Privacy</a></span><button class="choice">Allow</button><button class="choice">Decline</button></div>';
  const [yes,no]=panel.querySelectorAll('button');
  for(const btn of [yes,no])btn.style.cssText='padding:8px 18px;background:#15f4a4;color:#082f30;font-weight:600;border:0;border-radius:28px';
  const settings=document.createElement('button');
  settings.textContent='Cookie settings';
  settings.style.cssText='color:inherit;background:none;padding:0;border:0;font:inherit;text-decoration:underline';
  document.querySelector('footer a[href="/privacy/"]').after(settings);
  document.body.prepend(panel);
  settings.onclick=()=>{panel.hidden=false;yes.focus()};
  function enable(){
    if(accepted)return;
    if(location.search)history.replaceState(history.state,'',location.pathname+location.hash);
    accepted=true;
    window.dataLayer=window.dataLayer||[];
    function gtag(){window.dataLayer.push(arguments)}
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none'});
    gtag('event','page_view',{send_to:id,page_location:location.origin+location.pathname,page_referrer:document.referrer?new URL(document.referrer).origin:'',
      allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none'});
    const tag=document.createElement('script');
    tag.async=true;
    tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(tag);
  }
  function choose(value){
    panel.hidden=true;
    try{localStorage.setItem(key,value)}catch{}
    if(value==='yes')enable();
    else {
      window['ga-disable-'+id]=true;
      for(const name of ['_ga','_ga_FJXPD41M4H'])document.cookie=name+'=; Max-Age=0; path=/; Secure';
      if(accepted)location.reload();
    }
  }
  yes.onclick=()=>{window['ga-disable-'+id]=false;choose('yes')};
  no.onclick=()=>choose('no');
  panel.hidden=!!saved;
  if(saved==='yes')document.addEventListener('DOMContentLoaded',enable,{once:true});
})();
