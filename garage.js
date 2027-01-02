const phone='919370054439', price=549, verifiedMRP=null, enableOrders=false;
const wa=text=>'https://wa.me/'+phone+'?text='+encodeURIComponent(text);
const cars=[['Flame Sprint','FLAME','#ff5925'],['Lime Pickup','LIME','#c2e235'],['Solar Spider','SOLAR','#ffc727'],['Night Rod','NIGHT','#a7a9b7'],['Green GT','GREEN','#65df83'],['Crimson RS','RED','#ff5261'],['Cobalt V8','BLUE','#509ffd'],['Black Ace','ACE','#e2b67b']];
let idx=0,draw,paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
function graphics(){
 const T=THREE,r=new T.WebGLRenderer({alpha:true,antialias:true}),world=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,100);
 scene.append(r.domElement);r.setPixelRatio(Math.min(2,devicePixelRatio));
 world.add(new T.HemisphereLight(0xfffaff,0x948690,1.8));
 for(const [x,y,z,p] of [[4,6,3,2],[-4,3,-4,3],[0,1,5,.6]]){let l=new T.DirectionalLight(0xffffff,p);l.position.set(x,y,z);world.add(l)}
 let car=new T.Group(),angle=-.6;
 function rebuild(){
 world.remove(car);car.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});car=new T.Group();world.add(car);
 const dark=0x13161d,chrome=0xbec5cc,glass=0x182939,paint=[3,7].includes(idx)?0x272634:cars[idx][2],truck=idx===1,rod=[3,6,7].includes(idx),trim=rod?0xff9821:dark;
 function add(g,c,x,y,z){let o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,metalness:c===chrome?.55:.22,roughness:.29}));o.position.set(x,y,z);car.add(o);return o}
 const box=(x,y,z,w,h,d,c)=>add(new T.BoxGeometry(w,h,d),c,x,y,z);
 function body(points,w,c){let s=new T.Shape(points.map(a=>new T.Vector2(...a)));return add(new T.ExtrudeGeometry(s,{depth:w,bevelSize:.055,bevelThickness:.065,bevelSegments:4}),c,0,0,-w/2)}
 box(0,-.4,0,4.25,.15,1.74,dark);
 body([[-2.08,-.28],[-2.1,.23],[-1.44,.32],[.68,.21],[1.86,truck?.2:.03],[2.08,-.12],[2.02,-.32]],1.66,paint);
 let a=truck?-.68:rod?-1.31:-1.57,b=truck?.83:rod?.48:1.04,h=truck?1:rod?.77:.61;
 body([[a,.26],[truck?-.62:-.84,h],[rod?-.12:.18,h],[b,.21]],1.36,glass);
 if(idx!==2)box(-.31,h+.06,0,truck?.86:1.05,.08,1.49,paint);
 if(truck)box(-1.42,.33,0,1.22,.06,1.5,dark);
 if(rod){box(1.13,.28,0,.68,.35,.72,chrome);box(1.2,.47,0,.5,.12,.58,trim)}
 for(let k of [-1,1]){
 box(-.61,h/2+.13,k*.73,.09,h-.15,.055,paint);
 box(.02,-.12,k*.904,1.72,.09,.018,trim).rotation.z=.06;
 box(.67,.27,k*.91,.24,.11,.2,paint);
 box(2.08,-.13,k*.58,.09,.115,.46,0xfff4c9);
 box(-2.14,.08,k*.55,.06,.16,.53,0xff1520);
 if([0,3,4,7].includes(idx)){box(-1.88,.44,k*.55,.1,.34,.06,dark);box(-1.91,.61,0,.33,.07,1.94,trim)}
 for(let x of [-1.36,1.36]){
 let y=-.34;
 function disc(rad,d,z,c){add(new T.CylinderGeometry(rad,rad,d,48),c,x,y,k*z).rotation.x=Math.PI/2}
 disc(.5,.38,.84,dark);disc(.402,.04,1.03,chrome);disc(.351,.045,1.04,0x21232a);disc(.112,.07,1.06,chrome);
 for(let j=0;j<5;j++)box(x,y,k*1.072,.06,.73,.034,idx===7?trim:chrome).rotation.z=j*Math.PI/5;
 }}
 box(2.1,-.29,0,.08,.185,.62,dark);
 angle=-.6;render()
 }
 function render(){car.rotation.y=angle;r.render(world,cam)}
 function resize(){let w=scene.clientWidth,h=scene.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();let d=Math.max(9.6,11.8/cam.aspect);cam.position.set(0,d*.34,d);cam.lookAt(0,.31,0);render()}
 new ResizeObserver(resize).observe(scene);resize();
 let last=0;function tick(t){requestAnimationFrame(tick);if(paused||t-last<32||stage.getBoundingClientRect().bottom<0)return;angle-=Math.min(t-last,60)*.00033;last=t;car.position.y=.085*Math.sin(t/690);render()}requestAnimationFrame(tick);return rebuild
}
try{draw=graphics()}catch{pause.hidden=true;draw=()=>{scene.innerHTML='<svg viewBox="0 0 500 350"><g stroke="#171822" stroke-width="9"><path fill="'+cars[idx][2]+'" d="M46 224L52 156 120 149 182 98H278L350 154 447 180 459 222Z"/><path fill="#233143" d="M150 151L195 112H272L325 151Z"/><path d="M175 195H312"/><circle cx="127" cy="220" r="45"/><circle cx="377" cy="220" r="45"/></g><g fill="silver"><circle cx="127" cy="220" r="27"/><circle cx="377" cy="220" r="27"/></g></svg>'}}
function motion(){pause.textContent=paused?'▶':'II';pause.ariaLabel=paused?'Play rotation':'Pause rotation'}
pause.onclick=()=>{paused=!paused;motion()};motion()
cars.forEach(([name,,c],i)=>{let bt=document.createElement('button');bt.title=name;bt.ariaLabel=name;bt.innerHTML='<span style="background:'+([3,7].includes(i)?i===3?'#484853':'black':c)+'"></span>';bt.onclick=()=>select(i);colors.append(bt);dots.append(document.createElement('i'))})
function select(n){
 idx=(n+cars.length)%cars.length;let [name,title,c]=cars[idx];model.textContent=short.textContent=name;document.querySelector('#type').textContent=title;num.textContent='Style 0'+(idx+1)+' / 08';stage.style.setProperty('--tone',c);
 cars.forEach((_,i)=>{colors.children[i].setAttribute('aria-pressed',idx===i);dots.children[i].className=idx===i?'active':''});
 single.href=wa('Hi ChunoBox! Can we discuss a single metal toy car? Style preference: '+name+'. Please share available designs and price.');
 draw();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)scene.animate([{transform:'translateX(70%)',filter:'blur(16px)',opacity:.2},{transform:'none',filter:'none',opacity:1}],{duration:540,easing:'ease-out'})
}
next.onclick=()=>select(idx+1);prev.onclick=()=>select(idx-1);select(0);
let start,swipe=false;scene.onpointerdown=e=>{start=e.clientX;swipe=false};scene.onpointerup=e=>{if(Math.abs(e.clientX-start)>40){swipe=true;select(idx+(e.clientX<start?1:-1))}};scene.onclick=e=>{if(!swipe||!e.detail)openOrder()};
stage.onwheel=e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>18){e.preventDefault();if(!stage.busy){select(idx+Math.sign(e.deltaX));stage.busy=true;setTimeout(()=>stage.busy=false,550)}}}
copy.innerHTML=terms.innerHTML;
const key='chuno.terms.v1';let stamp;
function clearMsg(){message.hidden=send.hidden=true;message.textContent='';send.removeAttribute('href');total.textContent=(+qty.value*3)+' cars · ₹'+(+qty.value*price)+' + delivery'}
function record(){clearMsg();stamp=new Date().toISOString();try{if(agree.checked)localStorage.setItem(key,JSON.stringify({version:1,style:model.textContent,time:stamp}));else localStorage.removeItem(key);saved.textContent=agree.checked?'Accepted · saved on this browser':''}catch{saved.textContent='Browser storage unavailable. Session only.'}}
agree.onchange=record;checkout.oninput=clearMsg;
function openOrder(){choice.textContent=model.textContent+' · Preference only';clearMsg();saved.textContent='';try{let old=JSON.parse(localStorage.getItem(key));if(old?.style===model.textContent)saved.textContent='Previously accepted '+old.time.slice(0,10)+' · Please confirm again.'}catch{}order.showModal()}
order.onclose=()=>{checkout.reset();clearMsg()}
checkout.onsubmit=e=>{e.preventDefault();if(!agree.checked||!stamp)return;message.textContent=['ChunoBox • 3 metal cars per pack',choice.textContent,qty.value+' pack(s) · '+total.textContent,speed.value+' requested · No COD',buyer.value,mobile.value,address.value,pin.value,'Accepted policies v1 · '+stamp,'Please confirm assortment, MRP, stock and delivery quote.'].join('\n');message.hidden=false;if(enableOrders&&verifiedMRP>=price&&!location.hostname.endsWith('github.io')){send.href=wa(message.textContent);send.hidden=false}message.scrollIntoView()}
let blob;file.onchange=()=>{URL.revokeObjectURL(blob);photo.removeAttribute('src');let f=file.files[0];if(!f)return;if(f.size>5000000||!/^image\/(jpeg|png|webp)$/.test(f.type)){file.value='';alert('Choose a JPEG, PNG or WebP up to 5 MB.');return}photo.src=blob=URL.createObjectURL(f)}
feedback.onsubmit=e=>{e.preventDefault();draft.hidden=false;draft.textContent=stars.value+'\n'+notes.value};review.onclose=()=>{feedback.reset();file.onchange();draft.textContent='';draft.hidden=true}
