'use strict';
function quoteDraft(fields) {
  const t = key => String(fields.get(key) ?? '').trim();
  const lines=['Scaffolding quote enquiry', '', 'Name: '+t('name'), 'Job postcode: '+t('postcode'), 'Type of work: '+(t('service')||'Not specified'), 'Target dates: '+(t('dates')||'Not specified'), '', 'Project details:', t('details')];
  return 'mailto:info@cityscaffglasgow.co.uk?subject='+encodeURIComponent('Scaffolding quote enquiry')+'&body='+encodeURIComponent(lines.join('\r\n'));
}
if(typeof module!=='undefined') module.exports={quoteDraft};
if(typeof document!=='undefined'){
  const form=document.querySelector('#quote-form');
  if(form){
    form.hidden=false;
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!form.reportValidity())return;
      const fields=new FormData(form);
      document.querySelector('#quote-status').textContent='Your email app should open a draft. If it doesn’t, use the email link to send the enquiry directly.';
      window.location.href=quoteDraft(fields);
    });
  }
}
