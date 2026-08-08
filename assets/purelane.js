
document.addEventListener('DOMContentLoaded',()=>{
  async function addItems(btn, items){
    if(!items.length) return;
    btn.disabled=true;
    const old=btn.textContent; btn.textContent='Adding…';
    try{
      const r=await fetch('/cart/add.js',{
        method:'POST',
        headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify({items:items.map(id=>({id:Number(id),quantity:1}))})
      });
      if(!r.ok) throw new Error('add failed');
      btn.textContent='Added';
      document.dispatchEvent(new CustomEvent('cart:refresh'));
      setTimeout(()=>{btn.textContent=old;btn.disabled=false},1200);
    }catch(e){
      btn.textContent='Try again';
      setTimeout(()=>{btn.textContent=old;btn.disabled=false},1200);
    }
  }
  document.querySelectorAll('[data-pl-add]').forEach(btn=>{
    btn.addEventListener('click',()=>addItems(btn,[btn.getAttribute('data-pl-add')].filter(Boolean)));
  });
  document.querySelectorAll('[data-pl-add-many]').forEach(btn=>{
    btn.addEventListener('click',()=>addItems(btn,(btn.getAttribute('data-pl-add-many')||'').split(',').filter(Boolean)));
  });
});
