window.buildGarage=function(host,names,reduced){
 const T=THREE,world=new T.Scene(),r=new T.WebGLRenderer({antialias:true,alpha:true}),cam=new T.PerspectiveCamera(26,1,.1,100);
 host.replaceChildren(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
 const V=(...p)=>new T.Vector3(...p);
 // Broad studio reflectors and vertical strips for clear-coat highlights.
 const studio=new T.Scene();studio.background=new T.Color(0x80868c);
 function panel(x,y,z,w,h,intensity){
 const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color().setScalar(intensity),side:T.DoubleSide}));
 p.position.set(x,y,z);p.lookAt(0,0,0);studio.add(p)
 }
 panel(0,6,2,11,3,5);panel(0,4,-6,15,1.6,7);panel(3,1,6,12,1,4);panel(-5,2,1,1,6,5);panel(6,2,-1,2,7,4);panel(0,-5,0,30,30,.055);
 const gen=new T.PMREMGenerator(r);world.environment=gen.fromScene(studio,.04).texture;gen.dispose();
 const sun=new T.DirectionalLight(0xfff4e6,1.6);sun.position.set(2,6,4);world.add(sun);
 const shadow=document.createElement('canvas');shadow.width=shadow.height=128;
 const ctx=shadow.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64);gradient.addColorStop(0,'#12141bd9');gradient.addColorStop(.6,'#10121977');gradient.addColorStop(1,'#10121900');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
 const plane=new T.Mesh(new T.PlaneGeometry(6.7,3.35),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false}));plane.rotation.x=-Math.PI/2;plane.position.y=-.89;world.add(plane);
 const root=new T.Group();world.add(root);root.add(plane);
 const make=(color,m=.1,roughness=.35,coat=0)=>new T.MeshPhysicalMaterial({color,metalness:m,roughness,clearcoat:coat,clearcoatRoughness:.11,side:T.DoubleSide});
 const hub=make(0x6b6970,.8,.46),amber=make(0x6e2705,.45,.15,1),chrome=make(0xc0c6cb,.97,.16),rubber=make(0x121318,.03,.69),trim=make(0x08090b,.24,.32),glass=make(0x111a23,.52,.13,1),red=make(0x9e0804,.35,.16,1),lens=make(0xcfd8de,.68,.13,1),orange=make(0xfc5a02,.4,.22,1);
 let car,yaw=-.66,pitch=.28,scale=1,distance=12,dirty=true,delay=0,oldTime=0;
 const api={paused:reduced,load,rotate(dx,dy){yaw+=dx*.012;pitch=T.MathUtils.clamp(pitch+dy*.007,.035,1.38);dirty=true;delay=performance.now()+2200},
 zoom(factor){scale=T.MathUtils.clamp(scale*factor,.62,2.7);dirty=true},
 reset(){yaw=-.66;pitch=.28;scale=1;dirty=true}};
 function resize(){let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();distance=Math.max(8.7,13.5/cam.aspect);dirty=true}
 new ResizeObserver(resize).observe(host);resize();
 function mesh(g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);car.add(o);return o}
 function box(x,y,z,l,h,w,m){return mesh(new T.BoxGeometry(l,h,w),m,x,y,z)}
 function disc(x,y,z,rad,depth,m){let o=mesh(new T.CylinderGeometry(rad,rad,depth,48),m,x,y,z);o.rotation.x=Math.PI/2;return o}
 function ring(x,y,z,radius,t,m){return mesh(new T.TorusGeometry(radius,t,8,56),m,x,y,z)}
 function line(points,m,t=.012){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),24,t,6,false),m)}
 function oval(x,y,z,w,h,d,m){let o=mesh(new T.SphereGeometry(1,24,14),m,x,y,z);o.scale.set(w,h,d);return o}
 // Smooth longitudinal surfaces with curved shoulders, bonnet and wheel cutouts.
 function shell(stations,mat,cabin=false){
 const data=stations.map(([x,y,w,b])=>{let h=y-b;
 return (cabin?[[0,1],[.62,.98],[.82,.87],[.92,.53],[1,.01],[0,0]]:[[0,1],[.53,1.01],[.78,1.08],[.91,1.08],[.985,.96],[1,.73],[.987,.43],[.96,.07],[.85,0],[0,0]]).map(([z,p])=>V(x,b+p*h,z*w))});
 const paths=data[0].map((_,j)=>new T.CatmullRomCurve3(data.map(a=>a[j]),false,'catmullrom',.36));
 for(let sign of [-1,1]){
 const vertices=[],indices=[],cols=paths.length;
 for(let i=0;i<=96;i++)paths.forEach((path,j)=>{
 const p=path.getPoint(i/96);p.z*=sign;
 if(!cabin&&j>4){let d=Math.abs(Math.abs(p.x)-1.38),arch=Math.sqrt(Math.max(0,.536**2-d*d))-.34;
 if(d<.536)p.y=Math.max(p.y,arch-(1-Math.min(1,(j-4)/3))*.04)}
 vertices.push(p.x,p.y,p.z);let k=i*cols+j;
 if(i&&j){const tri=[k-cols-1,k-cols,k,k-cols-1,k,k-1];indices.push(...(sign===1?tri.reverse():tri))}
 });
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();mesh(g,mat)
 }
 }
 let body;
 function load(id){
 if(car){root.remove(car);car.traverse(o=>o.geometry?.dispose());body.dispose()}
 car=new T.Group();root.add(car);body=make([0x141619,0x65da18,0xe51f35,0xffbc00,0x0171ce][id],.46,.215,1);
 const muscle=id===4,gt=id===0,open=id===3,coupe=id===2;
 const waist=muscle?.27:coupe?.23:.16;
 const roof=muscle?.8:coupe?.72:.60;
 const end=muscle?2.36:2.29;
 shell([[-2.25,.08,.66,-.27],[-2.21,waist+.03,.84,-.35],[-1.93,waist+.12,.955,-.39],[-1.4,waist+.16,.99,-.37],[-.8,waist+.075,.94,-.41],[0,waist,.935,-.41],[.79,waist+.05,.95,-.4],[1.39,waist+.1,.99,-.38],[1.91,muscle?.23:.034,.94,-.4],[end-.06,muscle?.2:-.085,.82,-.36],[end,muscle?.13:-.15,.67,-.27]],body);
 box(-2.21,-.125,0,.08,.41,1.34,body);box(end-.052,-.205,0,.085,muscle?.58:.19,1.36,body);box(0,-.391,0,4.24,.115,1.55,trim);
 const aft=muscle?-1.28:-1.59,front=muscle?.79:1.08,top=muscle?.26:.12;
 shell([[aft,waist+.1,.66,waist],[-.89,roof-.075,.78,waist],[-.61,roof,.79,waist],[top,roof,.78,waist],[front,waist+.047,.82,waist-.018]],gt?amber:glass,true);
 if(!open)oval(-.28,roof-.014,0,.62,.075,.71,body);
 for(let k of [-1,1]){
 const side=(x,y,z,l,h,d,m)=>box(x,y,k*z,l,h,d,m);
 if(!open){
 line([[aft,waist+.112,k*.72],[-.79,roof-.015,k*.65],[top,roof-.024,k*.61],[front,waist+.06,k*.784]],body,.044);
 line([[-.66,roof-.01,k*.654],[-.73,waist+.07,k*.81]],body,.053);
 }
 side(0,-.35,.935,1.78,.085,.094,trim);
 side(0,-.28,.93,1.61,.04,.071,gt?orange:body);
 line([[-.67,waist+.096,k*.905],[-.76,.043,k*.953],[-.66,-.255,k*.939],[.61,-.255,k*.946],[.72,.01,k*.948],[.82,waist+.067,k*.914]],trim,.008);
 side(-.48,waist-.034,.947,.205,.034,.022,chrome);
 oval(.59,waist+.123,k*.994,.145,.068,.088,body);
 side(.61,waist+.08,.898,.095,.048,.18,trim);
 if(id===1||id===3){side(-.48,-.083,.955,.37,.196,.022,trim).rotation.z=.29;side(-.09,-.19,.954,.82,.056,.023,trim)}
 if(muscle){for(let j=0;j<4;j++)side(-.6+j*.095,.05,.951,.055,.145,.013,trim).rotation.z=-.65}
 let light=oval(end-.232,muscle?.235:.013,k*.65,.225,.043,.138,lens);light.rotation.z=muscle?0:-.31;light.rotation.y=k*.28;
 side(-2.228,.006,.53,.072,.109,.46,red);
 side(-2.268,.019,.53,.013,.022,.37,orange);
 let exhaust=disc(-2.205,-.315,k*.54,.085,.225,chrome);exhaust.rotation.y=Math.PI/2;exhaust.rotation.x=0;
 let hole=disc(-2.32,-.315,k*.54,.064,.01,trim);hole.rotation.y=Math.PI/2;hole.rotation.x=0;
 for(let x of [-1.38,1.38]){
 let y=-.34,z=1.047*k;
 disc(x,y,k*.88,.477,.305,rubber);ring(x,y,k*.993,.428,.073,rubber);
 ring(x,y,z,.383,.023,chrome);disc(x,y,z,.36,.015,trim);
 disc(x,y,1.062*k,.27,.012,hub);disc(x,y,1.074*k,.213,.014,trim);
 side(x-.218,y,.0+1.073,.082,.223,.022,red);
 for(let j=0;j<5;j++){
 const a=j*Math.PI*.4+.31;
 for(let bend of [-1,1])line([[x,y,k*1.101],[x+.20*Math.cos(a),y+.20*Math.sin(a),k*1.09],[x+.37*Math.cos(a+bend*.19),y+.37*Math.sin(a+bend*.19),k*1.088]],chrome,.023);
 disc(x+.062*Math.cos(a),y+.062*Math.sin(a),k*1.125,.014,.02,trim)
 }
 ring(x,y,k*1.088,.36,.019,chrome);disc(x,y,k*1.1,.096,.042,chrome);disc(x,y,k*1.123,.044,.012,trim);
 }
 }
 box(end-.025,-.286,0,.078,.152,1.35,trim);
 for(let j=-2;j<=2;j++)box(end+.02,-.285+j*.026,0,.023,.008,1.26,chrome);
 box(end-.13,-.389,0,.3,.05,1.76,gt?orange:trim);
 if(gt){for(let k of [-1,1])box(-1.97,.477,k*.57,.075,.379,.041,trim);box(-2,.659,0,.34,.074,2,body);box(1.39,.262,0,.44,.13,.55,orange)}
 if(muscle){box(1.36,.405,0,.54,.2,.48,chrome);for(let j=-2;j<=2;j++)box(1.36+j*.097,.532,0,.071,.115,.49,orange)}
 if(open){for(let k of [-1,1])line([[1.16,.278,k*.35],[1.44,.276,k*.31],[1.55,.23,k*.39],[1.83,.098,k*.35]],trim,.025)}
 api.reset()
 }
 function tick(t){
 requestAnimationFrame(tick);
 if(!car||host.hidden||document.hidden||t-oldTime<30)return;
 if(!api.paused&&t>delay){yaw-=Math.min(48,t-oldTime)*.00032;dirty=true}
 oldTime=t;if(!dirty)return;
 root.rotation.y=yaw;cam.position.set(0,distance*Math.sin(pitch)/scale,distance*Math.cos(pitch)/scale);cam.lookAt(0,-.28/scale,0);r.render(world,cam);dirty=false
 }
 requestAnimationFrame(tick);return api
}
