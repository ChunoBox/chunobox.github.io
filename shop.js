const p=window.product||{}
const first=s=>document.querySelector(s)
const each=(s,fn)=>document.querySelectorAll(s).forEach(fn)
const put=(s,value)=>each(s,el=>el.textContent=value||'')
const money=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2})
const valid=Boolean(p.name?.trim()&&p.photo?.trim()&&Number.isFinite(p.price)&&p.price>0)
const live=valid && p.demo===false && p.available===true && typeof p.whatsapp==='string' && /^[1-9][0-9]{7,14}$/.test(p.whatsapp)
const modal=first('dialog')
let q=1
document.title='ChunoBox | '+(p.name||'Coming soon')+(p.demo?' Demo':'')
put('[data-name]',p.name||'Coming soon')
put('#line1',p.headline?.[0]||p.name)
put('#line2',p.headline?.[1])
put('#intro',p.intro)
put('#details',p.details)
put('#delivery',p.demo?'This is a sample product. No delivery terms have been set.':p.delivery)
put('#how',live?'Choose a quantity and review the message. Open WhatsApp and tap Send yourself. Wait for ChunoBox to confirm stock and delivery.':'Try changing the quantity and preview your message. Ordering is currently closed and nothing will be sent.')
put('#finish',p.finish)
put('#status',p.demo?'Demo store':live?'':'Orders closed')
put('#stock',live?'Available':p.demo?'Sample · Orders closed':'Orders closed')
put('[data-price-label]',p.demo?'Demo price':'Subtotal')
put('[data-info]',live?'Review and send it yourself. Delivery is extra if applicable.':p.demo?'Demo only. No WhatsApp number is connected. Nothing will be sent.':'Orders are closed. Nothing will be sent.')
put('[data-action]',live?'Order on WhatsApp':valid?'WhatsApp preview':'Unavailable')
put('[data-price]',valid?money(p.price):'—')
put('#itemDetail',[p.finish, valid?money(p.price)+' each':''].filter(Boolean).join(' · '))
each('#benefits span',(el,i)=>{el.textContent=p.benefits?.[i]||'';el.parentElement.hidden=!el.textContent})
first('#dark').src=p.night||p.photo||''
first('#dark').alt=p.alt||p.name||''
first('#light').src=p.day||p.photo||''
first('.sceneControls').hidden=!(p.day&&p.night)
each('#detailPhoto,.item img',el=>{if(p.photo)el.src=p.photo;el.alt=p.name||''})
for(const id of ['night','day']){
 first('#'+id).onclick=()=>{
  first('#top').classList.toggle('day',id==='day')
  for(const mode of ['day','night'])first('#'+mode).setAttribute('aria-pressed',String(mode===id))
 }
}
function update(delta){
 q=Math.max(1,Math.min(99,q+delta))
 put('[data-q]',String(q))
 put('[data-total]',valid?money(q*p.price):'—')
 each('[data-step]',b=>b.disabled=!valid||(b.dataset.step==='1'?q===99:q===1))
 if(!valid)return
 const msg="Hi ChunoBox! I’d like to order "+p.name+(p.finish?" ("+p.finish+")":"")+".\n\nQuantity: "+q+" × "+money(p.price)+"\nSubtotal: "+money(p.price*q)+"\n\nCould you confirm availability, delivery cost and timing?"
 put('#message',msg)
 if(live){
  first('#send').href='https://wa.me/'+p.whatsapp+'?text='+encodeURIComponent(msg)
  first('#send').hidden=false
 }
}
each('[data-step]',b=>b.onclick=()=>update(Number(b.dataset.step)))
each('[data-review]',b=>{
 b.disabled=!valid
 b.onclick=()=>{if(valid)modal.showModal()}
})
first('#close').onclick=()=>modal.close()
update(0)
