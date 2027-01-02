'use strict';
const $=id=>document.getElementById(id);
const gallery=[
 ['trio','Three-car pack 01','Black, green and orange cars in a three-car box'],
 ['race','Three-car pack 02','Red, black and blue cars in a three-car box'],
 ['sun','Single · Roadster','Yellow roadster in a single pack'],
 ['fire','Single · Racer','Orange racing car in a single pack'],
 ['truck','Single · Pickup','Lime green toy pickup in a single pack']
];
const models=['Black & orange GT','Green coupe','Red sport','Yellow roadster','Blue muscle'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const contact=text=>'https://wa.me/919370054439?text='+encodeURIComponent(text);
$('contact').href=contact('Hi ChunoBox, I have a question about your toy cars.');
let photo=0,model=0,mode=false,engine,loading;
const view=$('viewer'),hero=$('hero');
function show(n){
 const list=mode?models:gallery;
 n=(n+list.length)%list.length;
 if(mode){model=n;engine?.load(n)}else{
 photo=n;hero.src=list[n][0]+'.webp';hero.alt=list[n][2];
 [...$('thumbs').children].forEach((el,i)=>el.setAttribute('aria-pressed',i===n));
 }
 $('number').textContent='0'+(n+1)+' / 0'+list.length;
 $('caption').textContent=mode?models[n]:gallery[n][1];
 $('single').href=contact('Hi ChunoBox, could we discuss one metal toy car? '+(mode?'Design reference: '+models[n]:photo>=2?'Design reference: '+gallery[n][1]:'Please share single-car options and prices.'));
 if(!reduced)(mode?view:hero).animate([{transform:'translateX(25%)',opacity:.3,filter:'blur(8px)'},{transform:'none',opacity:1,filter:'none'}],{duration:340,easing:'ease-out'});
}
gallery.forEach(([src,label],i)=>{
 const b=document.createElement('button'),im=new Image();im.src=src+'.webp';im.alt=label;b.append(im);b.onclick=()=>show(i);$('thumbs').append(b)
});
function shift(d){show((mode?model:photo)+d)}
$('prev').onclick=()=>shift(-1);$('next').onclick=()=>shift(1);
function script(src){return new Promise((resolve,reject)=>{const el=document.createElement('script');el.onload=resolve;el.onerror=reject;el.src=src;document.head.append(el)})}
async function switchMode(next){
 mode=next;
 $('photos').setAttribute('aria-pressed',!mode);$('spin').setAttribute('aria-pressed',mode);
 hero.hidden=$('thumbs').hidden=mode;view.hidden=$('help').hidden=$('controls').hidden=!mode;
 if(!mode){show(photo);return}
 if(!engine){
 view.textContent='';$('help').textContent='Loading 3D view…';$('controls').hidden=true;
 try{
 loading??=script('three.min.js').then(()=>script('models.js')).then(()=>window.buildGarage(view,models,reduced));
 engine=await loading;
 }catch{engine=turntable()}
 }
 if(!mode)return;
 $('controls').hidden=false;$('help').textContent='Drag to rotate · Pinch to zoom · Flick to switch cars. Models are illustrative.';
 show(model);motion();
}
$('spin').onclick=()=>switchMode(true);$('photos').onclick=()=>switchMode(false);
function motion(){$('motion').textContent=engine.paused?'▷':'Ⅱ';$('motion').ariaLabel=engine.paused?'Play rotation':'Pause rotation'}
$('motion').onclick=()=>{engine.paused=!engine.paused;motion()};
$('minus').onclick=()=>engine.zoom(.83);$('plus').onclick=()=>engine.zoom(1.2);$('reset').onclick=()=>engine.reset();
view.onkeydown=e=>{if(['ArrowRight','ArrowLeft','+','-','='].includes(e.key)){e.preventDefault();if(e.key.startsWith('Arrow'))engine.rotate(e.key==='ArrowLeft'?-25:25,0);else engine.zoom(e.key==='-'?.85:1.15)}};
view.onwheel=e=>{if(!engine)return;e.preventDefault();engine.zoom(Math.exp(-e.deltaY*.0015))};
const touches=new Map();let first,dist=0;
function distance(){const [a,b]=[...touches.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
for(let el of [view,hero]){
 el.onpointerdown=e=>{
 if(e.button!==0)return;
 el.setPointerCapture(e.pointerId);
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(touches.size===1)first={x:e.clientX,y:e.clientY,t:performance.now()};
 else{first=null;dist=distance()}
 };
 el.onpointermove=e=>{
 const p=touches.get(e.pointerId);if(!p)return;
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(!mode||!engine)return;
 if(touches.size===2){const d=distance();if(dist>0)engine.zoom(d/dist);dist=d}
 else if(touches.size===1)engine.rotate(e.clientX-p.x,e.clientY-p.y)
 };
 el.onpointerup=e=>{
 if(!touches.delete(e.pointerId)||!first)return;
 const dx=e.clientX-first.x,dy=e.clientY-first.y,dt=performance.now()-first.t;
 if(Math.abs(dx)>Math.max(44,Math.abs(dy)*1.5)&&(!mode||(dt<300&&Math.abs(dx)>70)))shift(dx<0?1:-1);
 first=null;
 };
 el.onpointercancel=()=>{touches.clear();first=null};
}
show(0);
const form=$('checkout'),order=$('order'),agree=$('agree'),draft=$('draft'),policy=$('policy'),qty=$('qty');
const key='chunobox.car-policies.v2',unitPrice=549;
for(let i=1;i<=10;i++)qty.add(new Option(i,i));
'Andaman and Nicobar Islands|Andhra Pradesh|Arunachal Pradesh|Assam|Bihar|Chandigarh|Chhattisgarh|Dadra and Nagar Haveli and Daman and Diu|Delhi|Goa|Gujarat|Haryana|Himachal Pradesh|Jammu and Kashmir|Jharkhand|Karnataka|Kerala|Ladakh|Lakshadweep|Madhya Pradesh|Maharashtra|Manipur|Meghalaya|Mizoram|Nagaland|Odisha|Puducherry|Punjab|Rajasthan|Sikkim|Tamil Nadu|Telangana|Tripura|Uttar Pradesh|Uttarakhand|West Bengal'.split('|').forEach(s=>$('region').add(new Option(s,s)));
$('copy').innerHTML=$('terms').innerHTML;
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
let stamp='',locationPin='',requestId=0;
function clearDraft(){
 draft.hidden=true;draft.textContent='';
 $('total').textContent=qty.value*3+' cars · ₹'+(qty.value*unitPrice).toLocaleString('en-IN')+' + delivery';
}
function resetLocation(){
 requestId++;locationPin='';$('remove').hidden=true;$('locate').disabled=false;
 $('geo').textContent='Optional GPS pin. Please also enter your street address.';clearDraft()
}
function clearPrivate(){
 $('fields').disabled=$('fields').hidden=true;
 $('fields').querySelectorAll('input,select').forEach(el=>{if(el.tagName==='SELECT')el.selectedIndex=0;else el.value=''});
 resetLocation();stamp='';
}
function consent(){
 clearDraft();
 if(agree.checked){
 stamp=new Date().toISOString();
 $('fields').hidden=$('fields').disabled=false;
 }else clearPrivate();
 try{
 if(stamp)localStorage.setItem(key,JSON.stringify({version:2,acceptedAt:stamp}));
 else localStorage.removeItem(key);
 $('saved').textContent=stamp?'Accepted · saved in this browser':'Consent removed.';
 }catch{$('saved').textContent='Storage unavailable. Only this session will be updated.'}
}
agree.onchange=consent;
$('read').onclick=()=>{policy.showModal();policy.scrollTop=0};
$('accept').onclick=()=>{agree.checked=true;consent();policy.close();$('buyer').focus({preventScroll:true});$('fields').querySelector('h3').scrollIntoView({block:'start'})};
function openOrder(){
 form.reset();clearPrivate();$('saved').textContent='';
 $('choice').textContent=mode||photo>1?'Assorted pack':'Pack 0'+(photo+1)+' preferred';
 try{let old=JSON.parse(localStorage.getItem(key));if(old?.acceptedAt)$('saved').textContent='Last accepted '+old.acceptedAt.slice(0,10)+'. Confirm again for this draft.'}catch{}
 order.showModal();order.scrollTop=0
}
document.querySelectorAll('.open').forEach(b=>b.onclick=openOrder);
order.onclose=()=>{form.reset();clearPrivate()};
$('remove').onclick=resetLocation;
$('locate').onclick=()=>{
 if(!agree.checked||!order.open)return;
 resetLocation();const id=requestId;
 $('geo').textContent='Finding your location…';$('locate').disabled=true;$('remove').hidden=false;
 const current=()=>id===requestId&&agree.checked&&order.open;
 function error(){if(!current())return;resetLocation();$('geo').textContent='Location unavailable. Continue with your typed address.'}
 if(!navigator.geolocation){error();return}
 navigator.geolocation.getCurrentPosition(({coords:c})=>{
 if(!current())return;
 locationPin=c.latitude.toFixed(5)+','+c.longitude.toFixed(5);
 $('geo').textContent='GPS pin added · '+locationPin+' (±'+Math.ceil(c.accuracy)+' m)';
 $('locate').disabled=false;clearDraft()
 },error,{timeout:12000,maximumAge:0,enableHighAccuracy:true})
};
form.oninput=e=>{
 if(['mobile','pin'].includes(e.target.id))e.target.value=e.target.value.replace(/\D/g,'');
 clearDraft()
};
form.onsubmit=e=>{
 e.preventDefault();if(!agree.checked||!stamp||!form.reportValidity())return;
 const val=id=>$(id).value.trim();
 draft.textContent=['ChunoBox · Metal toy cars',qty.value+' pack(s) of 3 · '+$('choice').textContent,$('total').textContent,
 'Delivery request: '+val('speed')+' · No COD',val('buyer')+' · +91 '+val('mobile'),
 val('kind')+' address: '+['house','street','landmark','city','region','pin'].map(val).filter(Boolean).join(', '),
 locationPin?'GPS: https://maps.google.com/?q='+locationPin:'',
 'Policies v2 accepted '+stamp,'Please confirm the pack, MRP, availability and delivery fee.'].filter(Boolean).join('\n');
 draft.hidden=false;draft.scrollIntoView({block:'nearest'})
};
$('write').onclick=()=>$('review').showModal();
let blob;
$('file').onchange=()=>{
 URL.revokeObjectURL(blob);$('photo').removeAttribute('src');let f=$('file').files[0];if(!f)return;
 if(f.size>5000000||!/^image\/(jpeg|png|webp)$/.test(f.type)){$('file').value='';alert('Choose a JPEG, PNG or WebP up to 5 MB.');return}
 $('photo').src=blob=URL.createObjectURL(f)
};
$('feedback').onsubmit=e=>{e.preventDefault();$('summary').hidden=false;$('summary').textContent=$('stars').value+'\n'+$('notes').value};
$('review').onclose=()=>{$('feedback').reset();$('file').onchange();$('summary').textContent='';$('summary').hidden=true};

// The same meshes rendered at 15-degree intervals for browsers without WebGL.
function turntable(){
 const cvs=document.createElement('canvas'),ctx=cvs.getContext('2d');
 view.replaceChildren(cvs);cvs.style.cssText='width:100%;height:100%;display:block';
 let image,angle=0,scale=1,last=0,cool=0;
 const api={paused:reduced,load(i){
   image=new Image();image.onload=paint;image.onerror=()=>{if(mode){switchMode(false);$('help').hidden=false;$('help').textContent='360° view unavailable. Check your connection.'}};
   image.src='angles'+i+'.webp';api.reset();
 },reset(){angle=0;scale=1;paint()},rotate(dx){angle+=dx/13;cool=performance.now()+2000;paint()},
 zoom(f){scale=Math.min(2.7,Math.max(.62,scale*f));paint()}};
 function paint(){
 if(!image?.naturalWidth||!view.clientWidth)return;
 const w=view.clientWidth,h=view.clientHeight,p=Math.min(devicePixelRatio,2);
 cvs.width=w*p;cvs.height=h*p;ctx.scale(p,p);ctx.imageSmoothingQuality='high';
 const i=((Math.round(angle)%24)+24)%24,sw=Math.min(w,h*1.25)*scale;
 ctx.drawImage(image,480*(i%6),360*Math.floor(i/6),480,360,(w-sw)/2,h*.48-sw*.375,sw,sw*.75);
 }
 new ResizeObserver(paint).observe(view);
 function spin(t){requestAnimationFrame(spin);if(view.hidden||api.paused||t<cool||t-last<155)return;last=t;angle--;paint()}
 requestAnimationFrame(spin);return api;
}
