/* CapanoGPT: scena low-poly originale. Nessuna foto privata viene inclusa nel sito. */
(() => {
const host=document.querySelector('#room'), loading=document.querySelector('#loading');
if(!window.THREE){loading.textContent='La scena 3D non è disponibile. Puoi usare tutti i pulsanti qui sotto per esplorare e parlare con CapanoGPT.';return;}
const T=THREE,mobile=()=>window.innerWidth<=900;let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let quality='auto',viewMode='close',minFrameMs=33,sceneReady=true;
let renderer;
try{renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});}catch{loading.textContent='Questo browser non supporta la scena 3D. La chat e i pulsanti rimangono disponibili.';return;}
renderer.setPixelRatio(Math.min(devicePixelRatio,mobile()?1.35:1.7));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.28;host.append(renderer.domElement);loading.remove();
const scene=new T.Scene(), camera=new T.PerspectiveCamera(36,1,.1,80), room=new T.Group();scene.add(room);
scene.add(new T.HemisphereLight(0xc9d8ff,0x443347,2.4));
const key=new T.DirectionalLight(0xffe6ce,3.8);key.position.set(-4,8,7);key.castShadow=true;key.shadow.mapSize.set(mobile()?512:1024,mobile()?512:1024);key.shadow.camera.left=-7;key.shadow.camera.right=7;key.shadow.camera.top=7;key.shadow.camera.bottom=-7;key.shadow.normalBias=.055;scene.add(key);
const purple=new T.PointLight(0xbb77ff,15,12);purple.position.set(3,3,1);scene.add(purple);const cyan=new T.PointLight(0x74ffdc,10,9);cyan.position.set(-1,2,-1);scene.add(cyan);
const mats={};function mat(c,emissive=false){const k=c+'-'+emissive;return mats[k] ||= new T.MeshStandardMaterial({color:c,roughness:.64,flatShading:false,...(emissive?{emissive:c,emissiveIntensity:.8}:{})});}
function box(w,h,d,c,x,y,z,parent=room){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function sphere(r,c,x,y,z,parent=room,sx=1,sy=1,sz=1){const m=new T.Mesh(new T.SphereGeometry(r,32,24),mat(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;parent.add(m);return m;}
function cylinder(r1,r2,h,c,x,y,z,parent=room){const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,20),mat(c));m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;}
function texture(draw,w=512,h=512){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=renderer.capabilities.getMaxAnisotropy();return tex;}
function panel(w,h,tex,x,y,z,parent=room){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));m.position.set(x,y,z);parent.add(m);return m;}
function words(title,sub,bg='#172b32',fg='#b8f58d',ratio=2.5){return texture((g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';let size=h*(sub?.39:.49);g.font='bold '+size+'px sans-serif';while(g.measureText(title).width>w*.88){size-=2;g.font='bold '+size+'px sans-serif';}g.fillText(title,w/2,h*(sub?.36:.5));if(sub){let ss=h*.2;g.font='600 '+ss+'px sans-serif';while(g.measureText(sub).width>w*.88){ss-=1;g.font='600 '+ss+'px sans-serif';}g.fillText(sub,w/2,h*.75);}},1024,Math.round(1024/ratio));}

const interactive=[];function target(group,id){group.traverse(m=>{if(m.isMesh){m.userData.objectId=id;interactive.push(m);}});}
// Architettura del piccolo diorama.
// Una stanza vera intorno alla camera: pavimento continuo e pareti senza base da diorama.
const floor=box(10,.3,13,'#48546c',1,-.17,3.6);box(10,5.5,.16,'#58617c',1,2.6,-2.8);box(.16,5.5,13,'#414e6b',-4,2.6,3.6);box(.16,5.5,13,'#485772',6,2.6,3.6);
const ceiling=box(10,.08,13,'#38465f',1,5.4,3.6);ceiling.castShadow=false;
box(10,.11,.08,'#9b9ba8',1,.08,-2.67);box(.08,.11,13,'#9b9ba8',-3.88,.08,3.6);box(.08,.11,13,'#9b9ba8',5.88,.08,3.6);


for(let x=-3.8;x<6;x+=.6)box(.008,.008,12.8,'#647087',x,.004,3.6);
for(let z=-2.6;z<10;z+=1)box(9.8,.008,.008,'#647087',1,.004,z);
box(2.4,.025,1.7,'#8e708e',-1,.035,1.15);box(2.13,.027,1.43,'#a5889c',-1,.04,1.15);
// Finestra notturna, insegna e decorazioni.
box(1.3,1.5,.1,'#a1a0b7',-2.85,2.75,-2.64);
panel(1.12,1.3,texture((g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#192a5c');gr.addColorStop(1,'#bd90ae');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#ffedbe';g.beginPath();g.arc(365,100,47,0,7);g.fill();g.fillStyle='#d5cdee';[[60,80],[190,140],[280,50],[100,230],[400,260]].forEach(([x,y])=>g.fillRect(x,y,5,5));for(let i=0;i<10;i++){g.fillStyle=i%2?'#253350':'#34415d';g.fillRect(i*60,320-i%3*35,55,200);}},512,512),-2.85,2.75,-2.57);
box(.045,1.36,.04,'#a1a0b7',-2.85,2.75,-2.54);box(1.15,.045,.04,'#a1a0b7',-2.85,2.75,-2.53);
// Insegna neon originale sulla parete sinistra.
const neonLogo=new T.Group();neonLogo.position.set(-3.87,2.52,.05);neonLogo.rotation.y=Math.PI/2;room.add(neonLogo);
box(3.55,1.08,.06,'#252b43',0,0,0,neonLogo);
const neonTex=texture((g,w,h)=>{g.clearRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.font='800 180px sans-serif';g.lineJoin='round';const gradient=g.createLinearGradient(w*.15,0,w*.85,0);gradient.addColorStop(0,'#91f7ff');gradient.addColorStop(.58,'#b6faff');gradient.addColorStop(1,'#e1b4ff');g.shadowBlur=30;g.shadowColor='#69d9ff';g.strokeStyle='#48bce0';g.lineWidth=4;g.strokeText('CapanoGPT',w/2,h*.46);g.fillStyle=gradient;g.fillText('CapanoGPT',w/2,h*.46);g.shadowBlur=14;g.shadowColor='#b27bff';g.strokeStyle='#b396ff';g.lineWidth=4;g.beginPath();g.moveTo(170,h*.8);g.lineTo(w-170,h*.8);g.stroke();},1536,436);

const neonFace=new T.Mesh(new T.PlaneGeometry(3.42,.97),new T.MeshBasicMaterial({map:neonTex,transparent:true,toneMapped:false,depthWrite:false}));neonFace.position.z=.04;neonLogo.add(neonFace);
const neonGlow=new T.Sprite(new T.SpriteMaterial({map:texture((g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,1,w/2,h/2,w/2);gr.addColorStop(0,'rgba(96,196,255,0.22)');gr.addColorStop(.45,'rgba(141,88,255,0.12)');gr.addColorStop(1,'rgba(90,160,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));neonGlow.position.set(-3.65,2.52,.05);neonGlow.scale.set(4.6,2.3,1);room.add(neonGlow);
const neonLight=new T.PointLight(0x79cfff,6,5);neonLight.position.set(-3.45,2.52,.05);room.add(neonLight);

// Foto frontale di Lautaro Martínez, Hossein Zohrevand / Tasnim, CC BY 4.0 — credito in CREDITI.html.
const lautaro=new T.Group();room.add(lautaro);lautaro.position.set(2.65,2.75,-2.55);
box(1.22,1.48,.13,'#c7a777',0,0,0,lautaro);
const portrait=panel(1.05,1.3,words('LAUTARO','EL TORO','#172b32','#b8f58d',1.05/1.3),0,0,.074,lautaro);
// Image+Canvas evita i limiti CORS delle texture caricate da file:// in alcuni browser.
const portraitImage=new Image();portraitImage.onload=()=>{const tex=texture((g,w,h)=>{g.fillStyle='#18283c';g.fillRect(0,0,w,h);const im=portraitImage,scale=Math.max(w/im.width,h/im.height),dw=im.width*scale,dh=im.height*scale;g.drawImage(im,(w-dw)/2,(h-dh)/2,dw,dh);});portrait.material.map.dispose();portrait.material.map=tex;portrait.material.needsUpdate=true;};portraitImage.onerror=()=>console.warn('Foto Lautaro non caricata; cornice testuale attiva.');portraitImage.src='data:image/jpeg;base64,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';target(lautaro,'lautaro');
// Tavolo del PC.
box(3.1,.16,1.05,'#b68c75',.6,1.15,-1.7);for(const x of [-.8,2])for(const z of [-2.06,-1.34])box(.095,1.13,.095,'#283343',x,.55,z);
const pc=new T.Group();pc.position.set(.35,1.36,-1.8);room.add(pc);
box(1.65,.96,.13,'#232a3d',0,.58,0,pc);panel(1.49,.79,texture((g,w,h)=>{g.fillStyle='#12292e';g.fillRect(0,0,w,h);g.fillStyle='#b8f58d';g.font='bold 92px monospace';g.fillText('CapanoGPT',55,140);g.fillStyle='#b4ddd4';g.font='48px monospace';g.fillText('> coding mode_',55,265);g.fillStyle='#dac0fa';g.font='44px monospace';g.fillText('AI · MUSIC · PARTY',55,390);},960,509),0,.58,.076,pc);box(.12,.28,.1,'#2d3344',0,-.02,0,pc);box(.55,.05,.32,'#303a4d',0,-.14,.02,pc);
box(1.08,.04,.32,'#333e50',.2,1.26,-1.35);for(let i=0;i<12;i++)for(let j=0;j<3;j++)box(.065,.015,.065,(i+j)%3?'#aab5bf':'#b8f58d',-.27+i*.082,1.29,-1.46+j*.09);
sphere(.09,'#ddd6d8',1,1.27,-1.36,room,1,.35,1.5);
const tower=box(.52,.98,.68,'#232a3c',1.85,1.74,-1.8);
for(let y=1.52;y<2.1;y+=.32){const fan=new T.Mesh(new T.TorusGeometry(.12,.025,8,24),mat('#b597f5',true));fan.position.set(1.85,y,-1.45);room.add(fan);fan.userData.objectId='pc';interactive.push(fan);}
tower.userData.objectId='pc';interactive.push(tower);target(pc,'pc');
// Visore VR sul tavolo, cliccabile separatamente.
const vr=new T.Group();vr.position.set(-.6,1.43,-1.45);room.add(vr);box(.62,.27,.25,'#d7d9de',0,0,0,vr);box(.48,.16,.03,'#293048',0,0,.145,vr);sphere(.045,'#8ce9e5',-.14,0,.168,vr);sphere(.045,'#8ce9e5',.14,0,.168,vr);const strap=new T.Mesh(new T.TorusGeometry(.22,.035,8,18,Math.PI),mat('#30364e'));strap.rotation.x=Math.PI/2;strap.position.set(0,.02,-.1);vr.add(strap);target(vr,'vr');
// Mensola del fantacalcio: coppa e lavagnetta della formazione.
box(1.25,.1,.4,'#b68c75',-2.9,1.39,-2.38);const fanta=new T.Group();fanta.position.set(-2.9,1.7,-2.3);room.add(fanta);cylinder(.19,.08,.28,'#edc16f',-.24,0,.02,fanta);cylinder(.035,.035,.15,'#edc16f',-.24,-.18,.02,fanta);box(.32,.08,.25,'#263143',-.24,-.29,.02,fanta);for(let dir of [-1,1]){const h=new T.Mesh(new T.TorusGeometry(.1,.025,6,16),mat('#edc16f'));h.position.set(-.24+dir*.18,.05,.02);fanta.add(h);}box(.47,.6,.05,'#d2ba92',.3,.03,-.05,fanta);panel(.4,.52,texture((g,w,h)=>{g.fillStyle='#274d41';g.fillRect(0,0,w,h);g.strokeStyle='#a5c0a3';g.lineWidth=5;g.strokeRect(25,70,w-50,h-95);g.beginPath();g.arc(256,270,55,0,7);g.stroke();g.fillStyle='#f2cf89';g.font='bold 37px monospace';g.textAlign='center';g.fillText('FANTA',256,49);[[256,410],[130,310],[380,310],[256,230],[130,130],[380,130]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,15,0,7);g.fill();});}),.3,.03,-.015,fanta);target(fanta,'fanta');
// Console da DJ a destra, con casse, piatti e cursori.
const dj=new T.Group();dj.position.set(2.15,0,.7);room.add(dj);box(2.2,.15,.95,'#b68c75',0,1.07,0,dj);for(const x of [-.9,.9])box(.1,1,.72,'#293347',x,.5,0,dj);box(1.8,.13,.69,'#212a3c',0,1.2,0,dj);
const records=[];for(const x of [-.58,.58]){cylinder(.24,.24,.05,'#101521',x,1.3,0,dj);const disc=cylinder(.12,.12,.058,'#b995d6',x,1.31,0,dj);records.push(disc);box(.07,.015,.025,'#e1c0d8',x+.07,1.345,0,dj);}
for(let i=0;i<4;i++){box(.025,.01,.3,'#53617b',-.14+i*.09,1.28,0,dj);box(.065,.045,.045,'#ddd8d5',-.14+i*.09,1.3,(i%2?.08:-.06),dj);}for(let i=0;i<6;i++)box(.065,.02,.055,i%2?'#8ce5c5':'#e89cae',-.4+i*.16,1.29,.25,dj);
for(const x of [-1.03,1.03]){box(.35,.52,.33,'#202a3e',x,1.48,-.17,dj);for(const y of [1.37,1.61]){const cone=new T.Mesh(new T.CylinderGeometry(.095,.09,.025,18),mat('#5a6081'));cone.rotation.x=Math.PI/2;cone.position.set(x,y,.006);dj.add(cone);}}
panel(1.25,.27,words('DJ CAPANO','','#2a344b','#dfcbff',1.25/.27),0,.73,.49,dj);target(dj,'dj');
// Dischi appesi e pannelli acustici.
for(let i=0;i<3;i++){box(.32,.9,.09,'#323b54',-1.6+i*.4,2.48,-2.64);for(let j=0;j<5;j++)box(.035,.84,.025,'#59617a',-1.72+i*.4+j*.06,2.48,-2.58);}
// Dettagli domestici: pianta, lampada e piccoli punti luce.
cylinder(.26,.2,.43,'#c3977c',3.3,.24,-2.05);for(let i=0;i<6;i++){const leaf=sphere(.22,i%2?'#729a82':'#89ac88',3.3+Math.sin(i*1.1)*.19,.67+i*.085,-2.05+Math.cos(i)*.12,room,.5,1.8,.4);leaf.rotation.z=Math.sin(i)*.5;}
const lampBase=cylinder(.2,.22,.07,'#d7c6a5',-1.08,1.3,-1.85);cylinder(.025,.025,.5,'#aa9c84',-1.08,1.56,-1.85);const shade=cylinder(.13,.25,.25,'#efdcb8',-1.08,1.86,-1.85);const deskLight=new T.PointLight(0xffdb9c,2,3);deskLight.position.set(-1.08,1.85,-1.6);room.add(deskLight);
// Mascotte morbida ispirata alle reference: occhiali grandi, capelli corti biondi, barba biondo scuro.

const avatar=new T.Group();avatar.position.set(-2.15,.06,1.3);avatar.rotation.y=.18;avatar.scale.setScalar(1.05);room.add(avatar);

const outfit=new T.Group();avatar.add(outfit);

const torso=sphere(.52,'#8293ae',0,1.23,0,avatar,.85,1.06,.53);

const legs=[];

for(const x of [-.18,.18]){const limb=new T.Group();limb.position.set(x,.85,0);avatar.add(limb);const thigh=sphere(.16,'#303747',0,-.2,0,limb,.9,1.6,.95);const lower=new T.Group();lower.position.y=-.4;limb.add(lower);sphere(.145,'#303747',0,-.17,0,lower,.92,1.5,.9);sphere(.17,'#e7e2d9',0,-.35,.1,lower,.9,.52,1.6);legs.push({limb,lower,thigh});}

sphere(.12,'#d7a47f',0,1.71,0,avatar,.9,1.1,.9);

const head=new T.Group();head.position.y=2.13;head.scale.setScalar(.91);avatar.add(head);

sphere(.49,'#dfb18a',0,.015,0,head,1,1.17,.92);

// Discreta ricrescita sulle tempie e sfumatura sulla sommità, fronte ampia.

sphere(.488,'#b09876',0,.12,-.12,head,.99,1,.85);

sphere(.477,'#e1b58f',0,.075,.035,head,.965,1.13,.91);

// Capelli corti biondo scuro con attaccatura naturale e ciuffo morbido.

const hairMaterial=new T.MeshStandardMaterial({color:'#b29258',roughness:.94});

const hairCap=new T.Mesh(new T.SphereGeometry(.493,40,20,0,Math.PI*2,0,.98),hairMaterial);hairCap.scale.set(1,1.18,.94);hairCap.position.set(0,.028,-.01);head.add(hairCap);

for(let i=0;i<8;i++){const tuft=sphere(.105,i%2?'#bfa36b':'#b4975d',-.27+i*.074,.47+Math.sin(i*.4)*.045,.17,head,.6,.6,1.05);tuft.rotation.z=-.2;}

for(const dir of [-1,1]){const temple=sphere(.15,'#af915b',dir*.428,.17,-.065,head,.3,1.4,1.15);temple.rotation.z=dir*.17;}

// Guance e struttura del volto.

// Guance senza volumi aggiunti: resta solo la superficie del viso.

const beard=sphere(.372,'#b1844c',0,-.25,.18,head,1,.86,.82);

sphere(.294,'#e2af88',0,-.1,.32,head,1,.75,.49);

sphere(.205,'#d6a17d',0,-.35,.39,head,1,.48,.28);

// Baffi ramati, sorriso e labbro.

for(const dir of [-1,1]){const mustache=sphere(.113,'#af834b',dir*.095,-.205,.459,head,1.05,.26,.23);mustache.rotation.z=dir*.13;}

const smile=new T.Mesh(new T.TorusGeometry(.117,.012,8,32,Math.PI*.78),mat('#805243'));smile.rotation.z=Math.PI*1.1;smile.position.set(0,-.267,.45);head.add(smile);

sphere(.067,'#e3b18a',0,-.08,.46,head,.85,1.15,1.15);

for(const dir of [-1,1]){sphere(.11,'#cc9876',dir*.49,-.015,-.015,head,.58,1.2,.7);sphere(.057,'#af795c',dir*.515,-.01,.04,head,.45,1.1,.5);

 const x=dir*.215;

 sphere(.115,'#f1eee0',x,.04,.382,head,1,.84,.48);

 sphere(.058,'#7c958b',x,.04,.439,head,.83,1,.25);

 sphere(.029,'#263637',x,.04,.454,head,.85,1,.3);

 sphere(.018,'#fff9e6',x-.016,.062,.464,head,1,1,.3);

 const brow=sphere(.14,'#aa8046',x,.222,.385,head,1,.21,.23);brow.rotation.z=-dir*.15;

 // Montatura pantos leggermente squadrata, ispirata alle foto: bordo superiore più dritto.
 const contour=new T.CurvePath();const points=[[-.158,.085],[-.12,.139],[.105,.139],[.157,.092],[.145,-.079],[.085,-.132],[-.087,-.132],[-.149,-.077]];
 for(let j=0;j<points.length;j++){const a=points[j],b=points[(j+1)%points.length],c=points[(j+2)%points.length];const start=new T.Vector3((a[0]+b[0])/2,(a[1]+b[1])/2,0),end=new T.Vector3((b[0]+c[0])/2,(b[1]+c[1])/2,0);contour.add(new T.QuadraticBezierCurve3(start,new T.Vector3(b[0],b[1],0),end));}
 const rim=new T.Mesh(new T.TubeGeometry(contour,72,.016,8,true),mat('#202732'));rim.position.set(x,.048,.431);head.add(rim);sphere(.014,'#818b96',x+dir*.147,.115,.437,head,1,.55,.3);

 const temple=box(.026,.03,.35,'#262d35',dir*.405,.105,.23,head);temple.rotation.y=dir*.12;

}

box(.1,.025,.025,'#262d35',0,.07,.45,head);

const arms=[];for(const dir of [-1,1]){const shoulder=new T.Group();shoulder.position.set(dir*.49,1.56,0);avatar.add(shoulder);const sleeve=sphere(.145,'#8293ae',0,-.23,0,shoulder,.88,2,.95);const hand=sphere(.12,'#deb08b',0,-.56,.015,shoulder,.85,1.12,.8);arms.push({shoulder,sleeve,hand});}

const leftArm=arms[0].shoulder,rightArm=arms[1].shoulder;

const fantaBadge=window.CAPANO_DIALOGHI?.domande?.fanta?.cartellino||{};
const phone=new T.Group();leftArm.add(phone);box(.17,.3,.025,'#171c29',0,-.57,.1,phone);panel(.14,.25,words(fantaBadge.titolo||'65.5','FANTA','#23473f','#d3f4a8',.14/.25),0,-.57,.116,phone);phone.visible=false;

const headphones=new T.Group();head.add(headphones);const band=new T.Mesh(new T.TorusGeometry(.54,.045,12,36,Math.PI),mat('#202735'));band.position.y=.02;headphones.add(band);for(const x of [-.52,.52])sphere(.145,'#272d3b',x,.025,0,headphones,.55,1.15,1);headphones.visible=false;

const wearableVr=new T.Group();head.add(wearableVr);box(.86,.3,.2,'#d7e1e4',0,.055,.47,wearableVr);box(.73,.2,.025,'#203d58',0,.055,.582,wearableVr);for(const x of [-.21,.21])sphere(.045,'#88c9df',x,.055,.6,wearableVr,1,1,.25);wearableVr.visible=false;
const cap=new T.Group();cap.position.set(0,.58,0);head.add(cap);box(.7,.055,.7,'#253044',0,0,0,cap).rotation.y=Math.PI/4;cylinder(.27,.29,.12,'#263045',0,-.07,0,cap);box(.018,.28,.018,'#eac56c',.4,-.14,.02,cap);

const bubble=new T.Sprite(new T.SpriteMaterial({map:words(fantaBadge.titolo||'65.5',fantaBadge.testo||'SERVE UN MIRACOLO','#fff0d0','#40313d',1.65/.65),depthTest:false}));bubble.scale.set(1.65,.65,1);bubble.position.set(0,3.2,0);avatar.add(bubble);bubble.visible=false;

let mode='graduate';

function clearOutfit(){while(outfit.children.length){const m=outfit.children[0];const ix=interactive.indexOf(m);if(ix>=0)interactive.splice(ix,1);outfit.remove(m);m.geometry?.dispose();}}

function setOutfit(next){if(beerReady&&next!=='beer'){drinkingSince=null;beerHeld=false;beer.position.copy(beerHome);beer.rotation.set(0,0,0);}mode=next;clearOutfit();wearableVr.visible=next==='vr';phone.visible=next==='fanta';bubble.visible=next==='fanta';headphones.visible=next==='dj';cap.visible=next==='graduate';

 const color=next==='inter'?'#123b9f':next==='dj'?'#171a24':next==='coding'?'#708d83':'#8293ae';torso.material=mat(color);arms.forEach(a=>a.sleeve.material=mat(color));

 if(next==='graduate'){panel(.45,.65,texture((g,w,h)=>{g.fillStyle='#eef0e9';g.fillRect(0,0,w,h);g.fillStyle='#233853';g.beginPath();g.moveTo(230,0);g.lineTo(282,0);g.lineTo(290,360);g.lineTo(256,415);g.lineTo(220,360);g.fill();}),0,1.31,.285,outfit);for(const dir of [-1,1]){const l=box(.16,.62,.06,'#91a2bc',dir*.23,1.33,.29,outfit);l.rotation.z=-dir*.25;}}

 if(next==='inter'){panel(.68,.77,texture((g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#101622':'#1746b4';g.fillRect(i*w/8,0,w/8,h);}g.fillStyle='#f0e2b9';g.textAlign='center';g.font='bold 34px sans-serif';g.fillText('★ ★',w/2,80);g.font='bold 60px sans-serif';g.fillText('INTER',w/2,235);g.font='bold 95px sans-serif';g.fillText('10',w/2,385);}),0,1.27,.295,outfit);}

 if(next==='coding'){const hood=sphere(.23,'#607e76',0,1.62,-.09,outfit,1.4,.7,.8);for(const x of [-.1,.1])box(.016,.23,.016,'#d9dfcf',x,1.45,.29,outfit);box(.4,.13,.025,'#607e76',0,1.04,.28,outfit);}

 if(next==='dj'){panel(.32,.13,words('CAPANO','DJ','#171a24','#d3badf',.32/.13),0,1.34,.285,outfit);}

 const names={vr:'🥽 Modalità realtà virtuale',beer:'🍺 Pausa Peroni',graduate:'🎓 Modalità laureato',inter:'⚫🔵 Modalità interista',dj:'🎧 Modalità DJ',fanta:'📱 Modalità fantacalcio',coding:'💻 Modalità programmatore'};document.querySelector('#avatar-mode').textContent=names[next];

 // Geometrie dinamiche dell'abito sono comunque cliccabili come avatar.

 outfit.traverse(m=>{if(m.isMesh)m.userData.objectId='avatar';});

}

setOutfit('graduate');target(avatar,'avatar');

// Sedia da programmatore davanti alla tastiera.
const chair=new T.Group();chair.position.set(.35,0,-.45);room.add(chair);cylinder(.34,.34,.12,'#3c475f',0,.64,0,chair);box(.61,.65,.1,'#3c475f',0,1.02,.27,chair);cylinder(.06,.06,.5,'#8a96a4',0,.32,0,chair);for(let i=0;i<5;i++){const spoke=box(.58,.04,.05,'#424e62',0,.12,0,chair);spoke.rotation.y=i*Math.PI/5;}
// Peroni: bottiglia 3D con etichetta originale disegnata, tavolino e animazione.
const beerTable=new T.Group();beerTable.position.set(-3.05,0,1.92);room.add(beerTable);cylinder(.34,.34,.07,'#b68c75',0,.73,0,beerTable);cylinder(.055,.055,.7,'#3a4358',0,.35,0,beerTable);cylinder(.24,.24,.04,'#3a4358',0,.03,0,beerTable);
const beer=new T.Group();room.add(beer);const beerHome=new T.Vector3(-3.05,.78,1.92);beer.position.copy(beerHome);
cylinder(.085,.085,.29,'#44783b',0,.145,0,beer);cylinder(.037,.082,.09,'#44783b',0,.335,0,beer);cylinder(.036,.036,.16,'#3b6b34',0,.46,0,beer);cylinder(.041,.041,.025,'#d7cba4',0,.55,0,beer);
const beerLabel=panel(.15,.21,texture((g,w,h)=>{g.fillStyle='#f3e7c7';g.fillRect(0,0,w,h);g.strokeStyle='#c83036';g.lineWidth=20;g.strokeRect(12,12,w-24,h-24);g.fillStyle='#c83036';g.fillRect(20,160,w-40,170);g.fillStyle='#fff5de';g.textAlign='center';g.font='bold 92px serif';g.fillText('PERONI',w/2,275);g.fillStyle='#37673c';g.font='bold 42px serif';g.fillText('BIRRA',w/2,115);g.font='30px serif';g.fillText('1846',w/2,410);}),0,.18,.087,beer);target(beer,'beer');target(beerTable,'beer');
let drinkingSince=null,beerHeld=false;var beerReady=true;

// Piccola rete neurale decorativa, sfera-pallone e libri.
const football=sphere(.22,'#ece8d9',-.8,.25,1.68);for(let i=0;i<5;i++){const dot=sphere(.063,'#2b3343',-.8+Math.sin(i*1.4)*.16,.27+Math.cos(i*1.4)*.14,1.81);dot.scale.z=.35;}
for(let i=0;i<4;i++)box(.14,.4+ i%2*.13,.24,['#a0b89b','#b38b9c','#cdb78c','#829cbb'][i],1.2+i*.16,1.45,-2.04);
// Navigazione con A* su griglia: il personaggio evita scrivania, console e pareti.
let cameraPan=-2,targetPan=-2;let yaw=0,targetYaw=0,drag=null,waveUntil=0,djOn=false,hover=null,path=[],arrival=null;
const extensionObstacles=[];const step=.24, minX=-3.3,minZ=-2.2,maxX=3.35,maxZ=2.28;
const blocked=(x,z)=> extensionObstacles.some(test=>test(x,z))||x<minX||x>maxX||z<minZ||z>maxZ||((x+3.05)**2+(z-1.92)**2<.24)||(x> -1.28&&x<2.55&&z< -1.02)||(x>.82&&x<3.48&&z> .02&&z<1.6);
function grid(p){return {x:Math.round((p.x-minX)/step),z:Math.round((p.z-minZ)/step)};}
function world(p){return new T.Vector3(minX+p.x*step,.06,minZ+p.z*step);}
const cellKey=p=>p.x+','+p.z;
function route(x,z,onArrival){x=Math.max(minX,Math.min(maxX,x));z=Math.max(minZ,Math.min(maxZ,z));if(blocked(x,z))return false;
 const a=grid(avatar.position),end=grid({x,z}),open=[a],came=new Map(),cost=new Map([[cellKey(a),0]]),closed=new Set();let found=null;
 const heuristic=p=>Math.abs(p.x-end.x)+Math.abs(p.z-end.z);
 for(let n=0;open.length&&n<1800;n++){open.sort((u,v)=>(cost.get(cellKey(u))+heuristic(u))-(cost.get(cellKey(v))+heuristic(v)));const cur=open.shift(),k=cellKey(cur);if(closed.has(k))continue;closed.add(k);if(cur.x===end.x&&cur.z===end.z){found=cur;break;}for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const next={x:cur.x+dx,z:cur.z+dz},wp=world(next),nk=cellKey(next);if(blocked(wp.x,wp.z)||closed.has(nk))continue;const nc=cost.get(k)+1;if(nc<(cost.get(nk)??Infinity)){cost.set(nk,nc);came.set(nk,cur);open.push(next);}}}
 if(!found)return false;const result=[];for(let p=found;cellKey(p)!==cellKey(a);p=came.get(cellKey(p)))result.unshift(world(p));result.push(new T.Vector3(x,.06,z));path=result;arrival=onArrival;return true;
}
function moveTo(x,z,callback){if(mode==='coding'){avatar.position.y=.06;legs.forEach(l=>{l.limb.rotation.x=0;l.lower.rotation.x=0;});}if(!route(x,z,callback)){path=[];arrival=null;const text=window.capanoFrase('percorsoBloccato','Lì non riesco a passare. Tocca uno spazio libero sul pavimento.');document.querySelector('#speech').textContent=text;window.dispatchEvent(new CustomEvent('capano-status',{detail:'Scegli un punto libero sul pavimento'}));}}
const ray=new T.Raycaster(),pointer=new T.Vector2();
function setRay(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);}
function shown(object){for(let p=object;p;p=p.parent){if(!p.visible)return false;if(p===scene)return true;}return false;}
function pick(e){setRay(e);const hits=ray.intersectObjects(room.children,true);for(const h of hits){if(!shown(h.object)||h.object.isSprite)continue;let p=h.object,id;while(p&&p!==room){id ||= p.userData.objectId;p=p.parent;}return {...h,id};}return null;}
function hit(e){const picked=pick(e);return picked?.id?{userData:{objectId:picked.id}}:null;}
renderer.domElement.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw:targetYaw,pan:targetPan,moved:false};});
renderer.domElement.addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)>7||Math.abs(dy)>15)drag.moved=true;if(Math.abs(dx)>Math.abs(dy)){if(mobile())targetPan=Math.max(-2.2,Math.min(2.4,drag.pan-dx*.009));else targetPan=Math.max(-2.2,Math.min(2.4,drag.pan-dx*.006));}}else{hover=hit(e);renderer.domElement.style.cursor=hover?'pointer':'grab';}});
renderer.domElement.addEventListener('pointerup',e=>{if(drag&&!drag.moved){const object=hit(e);if(object){window.capanoInteract(object.userData.objectId);}else{setRay(e);const ground=ray.intersectObject(floor)[0];if(ground&&pick(e)?.object===floor){const local=room.worldToLocal(ground.point.clone());setOutfit('graduate');window.dispatchEvent(new CustomEvent('capano-stop-dj'));moveTo(local.x,local.z);}}}drag=null;});
renderer.domElement.addEventListener('pointerleave',()=>{drag=null;hover=null;});renderer.domElement.addEventListener('pointercancel',()=>drag=null);
function walk(dir){const d={up:[0,-.65],down:[0,.65],left:[-.65,0],right:[.65,0]}[dir];if(!d)return;setOutfit('graduate');window.dispatchEvent(new CustomEvent('capano-stop-dj'));moveTo(avatar.position.x+d[0],avatar.position.z+d[1]);}
window.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)||document.querySelector('.chat-panel.open,.object-nav.open,dialog[open]'))return;const dir={w:'up',W:'up',ArrowUp:'up',s:'down',S:'down',ArrowDown:'down',a:'left',A:'left',ArrowLeft:'left',d:'right',D:'right',ArrowRight:'right'}[e.key];if(dir){e.preventDefault();walk(dir);}});document.querySelectorAll('[data-walk]').forEach(b=>b.addEventListener('click',()=>walk(b.dataset.walk)));
// Anche il click sulla sedia attiva la programmazione.
chair.traverse(m=>{if(m.isMesh){m.userData.objectId='pc';interactive.push(m);}});
function action(id){path=[];arrival=null;window.dispatchEvent(new CustomEvent('capano-status',{detail:window.capanoFrase(id,'Eccomi!')}));const focus={avatar:-2,lautaro:-1.85,dj:1.75,pc:.15,vr:-1.6,fanta:avatar.position.x-.12,beer:-2.2};if(mobile())targetPan=focus[id]??targetPan;if(id!=='beer'){drinkingSince=null;beerHeld=false;beer.position.copy(beerHome);beer.rotation.set(0,0,0);}
 if(id==='beer'){setOutfit('beer');beer.position.copy(beerHome);beer.rotation.set(0,0,0);drinkingSince=null;beerHeld=false;moveTo(-2.8,1.16,()=>{avatar.rotation.y=.15;beerHeld=true;drinkingSince=performance.now();});}
if(id==='avatar'){setOutfit('graduate');moveTo(-2.15,1.3,()=>{avatar.rotation.y=.2;waveUntil=performance.now()+2200;});}
 if(id==='lautaro'){setOutfit('inter');moveTo(-1.85,.9,()=>{avatar.rotation.y=.15;waveUntil=performance.now()+1800;});}
 if(id==='dj'){setOutfit('dj');moveTo(2.15,-.48,()=>avatar.rotation.y=0);}
 if(id==='fanta'){setOutfit('fanta');path=[];arrival=null;avatar.position.y=.06;avatar.rotation.y=.1;}
 if(id==='pc'){setOutfit('coding');moveTo(.35,-.65,()=>{avatar.rotation.y=Math.PI;avatar.position.y=-.19;});cyan.intensity=18;}
 if(id==='vr'){setOutfit('vr');vr.rotation.y+=Math.PI/8;moveTo(-1.6,.6,()=>{avatar.rotation.y=.1;waveUntil=performance.now()+1500;});}}
window.addEventListener('capano-object',e=>action(e.detail));window.addEventListener('capano-wave',()=>{if(mode==='graduate'||mode==='inter')waveUntil=performance.now()+1500;});window.addEventListener('capano-dj',e=>djOn=e.detail);
window.addEventListener('capano-stop-dj',()=>djOn=false);
document.querySelector('#camera').addEventListener('click',()=>{targetPan=targetPan>0?-1.8:1.8;});document.querySelector('#view-reset').addEventListener('click',()=>{targetYaw=0;targetPan=Math.max(-2.2,Math.min(2.4,avatar.position.x-.12));});
function updateCamera(){if(mobile()){camera.fov=viewMode==='close'?53:61;const depth=viewMode==='close'?7.15:8.7;camera.position.set(cameraPan+.25,2.9,depth);camera.lookAt(cameraPan,1.28,-.85);}else{camera.fov=viewMode==='close'?58:68;camera.position.set(3.0+cameraPan*.35,3.0,7.8);camera.lookAt(cameraPan*.45,1.42,-.8);}camera.updateProjectionMatrix();}

function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;updateCamera();}

new ResizeObserver(resize).observe(host);resize();
const markerPositions={avatar:new T.Vector3(),pc:new T.Vector3(.35,2.52,-1.7),lautaro:new T.Vector3(2.65,3.6,-2.5),fanta:new T.Vector3(-2.9,2.23,-2.2),dj:new T.Vector3(2.1,1.7,1.1),beer:new T.Vector3(-3.05,1.45,1.92)},markerScratch=new T.Vector3();
function applyQuality(next){quality=next;const cap=quality==='low'?1:quality==='high'?2:mobile()?1.35:1.7;renderer.setPixelRatio(Math.min(devicePixelRatio,cap));renderer.shadowMap.enabled=quality!=='low';key.shadow.mapSize.set(quality==='high'?1024:512,quality==='high'?1024:512);if(key.shadow.map){key.shadow.map.dispose();key.shadow.map=null;}renderer.shadowMap.needsUpdate=true;scene.traverse(o=>{if(o.isMesh){const materials=Array.isArray(o.material)?o.material:[o.material];materials.forEach(m=>m.needsUpdate=true);}});minFrameMs=quality==='high'?16:quality==='low'?42:33;resize();}
window.addEventListener('capano-settings',e=>{viewMode=e.detail.view;reduced=!e.detail.motion;if(quality!==e.detail.quality)applyQuality(e.detail.quality);else updateCamera();});
window.addEventListener('capano-reset-world',()=>{action('avatar');targetYaw=0;});
// Il tavolo e la tastiera sono anche comandi per il PC.
for(const object of room.children){if(object.isMesh&&!object.userData.objectId&&object.position.x> -1.2&&object.position.x<2.1&&object.position.y>1.1&&object.position.y<2.3&&object.position.z< -1.1&&object.position.z> -2.2)object.userData.objectId='pc';}
// Ponte per estensioni: nessun modello o dialogo precedente viene sostituito.
const extensionFrames=[];
window.CAPANO_WORLD={THREE:T,room,avatar,sphere,box,cylinder,panel,words,texture,register:(group,id)=>target(group,id),isFree:(x,z)=>!blocked(x,z),addObstacle:test=>extensionObstacles.push(test),onFrame:fn=>extensionFrames.push(fn),focus:x=>{targetPan=Math.max(-2.2,Math.min(3.65,x));},stand:()=>{path=[];arrival=null;setOutfit('graduate');avatar.position.y=.06;},walkTo:(x,z,cb)=>{setOutfit('graduate');avatar.position.y=.06;return route(x,z,cb);},poseShy:amount=>{rightArm.rotation.x=-.5*amount;rightArm.rotation.z=-.4*amount;leftArm.rotation.x=-.25*amount;avatar.rotation.z=-.025*amount;},project:point=>{const v=room.localToWorld(point.clone()).project(camera);return {x:(v.x*.5+.5)*host.clientWidth,y:(-v.y*.5+.5)*host.clientHeight,visible:v.z<1&&v.z> -1};}};
let last=0;
renderer.setAnimationLoop(time=>{if(document.hidden){last=time;return;}if(!sceneReady||time-last<minFrameMs)return;const dt=Math.min((time-last)/1000,.065);last=time;yaw+=(targetYaw-yaw)*.09;room.rotation.y=0;cameraPan+=(targetPan-cameraPan)*.07;updateCamera();
 const moving=path.length>0;if(mobile()&&moving)targetPan=Math.max(-2.2,Math.min(2.4,avatar.position.x-.12));
 if(moving){const dest=path[0],dx=dest.x-avatar.position.x,dz=dest.z-avatar.position.z,dist=Math.hypot(dx,dz);const speed=1.8*dt;if(dist<=speed){avatar.position.x=dest.x;avatar.position.z=dest.z;path.shift();if(!path.length&&arrival){const cb=arrival;arrival=null;cb();}}else{avatar.position.x+=dx/dist*speed;avatar.position.z+=dz/dist*speed;const desired=Math.atan2(dx,dz),turn=Math.atan2(Math.sin(desired-avatar.rotation.y),Math.cos(desired-avatar.rotation.y));avatar.rotation.y+=turn*.22;}avatar.position.y=.06+(reduced?0:Math.abs(Math.sin(time*.007))*.007);}
 const seated=mode==='coding'&&!moving&&avatar.position.z<-.4;

 legs.forEach((l,i)=>{l.limb.rotation.x=seated?-Math.PI/2:(moving&&!reduced?Math.sin(time*.01+i*Math.PI)*.32:0);l.lower.rotation.x=seated?Math.PI/2:0;});

 arms.forEach((a,i)=>{a.shoulder.rotation.x=seated?-1.35:(mode==='fanta'&&i===0?-.95:0);a.shoulder.rotation.z=0;});

 if(seated&&!reduced){leftArm.rotation.x+=Math.sin(time*.018)*.07;rightArm.rotation.x-=Math.sin(time*.018)*.07;}

 if(mode==='fanta'){leftArm.rotation.z=-.2;head.rotation.x=.12;}

 else head.rotation.x=0;

 if(mode==='dj'&&!moving){rightArm.rotation.z=2.5+(reduced?0:Math.sin(time*.009)*.15);leftArm.rotation.x=-1.1;}

 else if(time<waveUntil&&!reduced&&!moving&&(mode==='graduate'||mode==='inter'))rightArm.rotation.z=2.1+Math.sin(time*.012)*.25;

 else if(moving&&!reduced){leftArm.rotation.x=Math.sin(time*.01)*.2;rightArm.rotation.x=-Math.sin(time*.01)*.2;}

 if(!moving&&!seated)avatar.position.y=.06+(reduced?0:Math.sin(time*.002)*.006);

 if(!reduced){head.rotation.y=Math.sin(time*.0008)*.035;if(djOn){avatar.rotation.z=moving?0:Math.sin(time*.005)*.007;records.forEach(d=>d.rotation.y=time*.003);purple.intensity=18+Math.sin(time*.008)*9;cyan.intensity=11+Math.cos(time*.008)*5;}else{avatar.rotation.z=0;purple.intensity=15;}}

 if(mode==='beer'&&beerHeld&&drinkingSince!==null){const elapsed=(time-drinkingSince)/1000;let lift=elapsed<.8?elapsed/.8:elapsed<2.8?1:elapsed<3.6?1-(elapsed-2.8)/.8:0;lift=Math.max(0,Math.min(1,lift));const hand=new T.Vector3(.48,1.05,.22),sip=new T.Vector3(.5,1.77,.5);const local=hand.lerp(sip,lift);avatar.updateMatrixWorld();beer.position.copy(room.worldToLocal(avatar.localToWorld(local)));beer.rotation.z=lift*1.3;rightArm.rotation.x=-lift*1.8;rightArm.rotation.z=lift*.2;if(elapsed>4.2){beerHeld=false;beer.position.copy(beerHome);beer.rotation.set(0,0,0);document.querySelector('#speech').textContent=window.capanoFrase('dopoBirra','Ahhh. Ora possiamo discutere anche la tesi. 🍺');}}

 markerPositions.avatar.set(avatar.position.x+.15,3.13,avatar.position.z);
 room.updateMatrixWorld();camera.updateMatrixWorld();const occupied=[];for(const el of document.querySelectorAll('[data-hotspot]')){const v=markerScratch.copy(markerPositions[el.dataset.hotspot]);room.localToWorld(v).project(camera);const x=(v.x*.5+.5)*host.clientWidth,y=(-v.y*.5+.5)*host.clientHeight;let hide=v.z>1||v.z< -1||x<35||x>host.clientWidth-35||y<205||y>host.clientHeight-(mobile()?255:160);if(!hide&&occupied.some(p=>Math.abs(p.x-x)<85&&Math.abs(p.y-y)<44))hide=true;if(!hide)occupied.push({x,y});el.hidden=hide;if(!hide){el.style.left=Math.round(x)+'px';el.style.top=Math.round(y)+'px';}}
 for(const frame of extensionFrames)frame({time,dt,reduced,moving});
 renderer.render(scene,camera);});
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();sceneReady=false;const p=document.createElement('p');p.id='loading';p.textContent='La grafica si è fermata. Prova la qualità Leggera nelle Impostazioni oppure ricarica la pagina. La chat resta disponibile.';host.append(p);});
renderer.domElement.addEventListener('webglcontextrestored',()=>{sceneReady=true;document.querySelector('#loading')?.remove();applyQuality(quality);});
})();



