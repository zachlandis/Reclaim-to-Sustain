(() => {
  const btn = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#mobile-menu');
  const close=()=>{ if(!btn||!menu)return; menu.hidden=true; btn.setAttribute('aria-expanded','false'); btn.textContent='Menu'; };
  if(btn && menu){btn.addEventListener('click',()=>{if(menu.hidden){menu.hidden=false;btn.setAttribute('aria-expanded','true');btn.textContent='Close';}else close();});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));window.addEventListener('resize',()=>{if(window.innerWidth>820)close();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){close();btn.focus();}});}
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const filter = document.querySelector('#service-search');
  if(filter){const tiles=Array.from(document.querySelectorAll('[data-service]')); const groups=Array.from(document.querySelectorAll('[data-service-group]'));const status=document.querySelector('#search-status'); const apply=()=>{const query=filter.value.toLowerCase().trim();let count=0;for(const tile of tiles){tile.hidden=!tile.dataset.service.toLowerCase().includes(query);if(!tile.hidden)count++;}for(const group of groups){group.hidden=!group.querySelector('[data-service]:not([hidden])');}status.textContent=query?count+' matching services':tiles.length+' services';};filter.addEventListener('input',apply);apply();}
  const form=document.querySelector('#lead-form'), status=document.querySelector('#form-status');
  if(form && status){
    const requested=new URLSearchParams(location.search).get('service');
    const serviceAliases={"Garden Arbor Installation":"Custom Garden Arbors","Garden Arch Installation":"Custom Garden Arches","Garden Bench Installation":"Custom Garden Benches","Trellis Wall Installation":"Custom Trellis Walls"};
    const preferred=serviceAliases[requested]||requested;
    const select=form.querySelector('[name="project_type"]');
    if(preferred && select && Array.from(select.options).some(o=>o.value===preferred)) select.value=preferred;
    form.addEventListener('submit',async e=>{
      e.preventDefault();if(!form.reportValidity())return;
      const button=form.querySelector('button[type="submit"]'), original=button.textContent;
      button.disabled=true;button.textContent='Sending…';status.textContent='Sending your request…';status.className='form-status';
      try{const payload=Object.fromEntries(new FormData(form));payload.replyto=payload.email||'';const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});const result=await response.json();if(!response.ok||!result.success)throw new Error('Submission failed');form.reset();status.textContent='Thank you! Your request was sent. We will be in touch to discuss next steps.';status.className='form-status success';}catch(err){status.textContent='We couldn’t send your request. Please try again, book online, or call or text (720) 900-4542.';status.className='form-status error';}finally{button.disabled=false;button.textContent=original;}
    });
  }
})();
