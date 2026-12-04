/* Estensione facoltativa e isolata: Iron + COCAPANO. */
(() => {
const W=window.CAPANO_WORLD,T=window.THREE,C=window.CAPANO_EXTRA||{};
if(!W||!T)return;
const root=W.room,actor=W.avatar,seen=new Set(),total=6,speech=document.querySelector('#speech');
const dogCfg={nome:'Iron',...C.iron},fridgeCfg=C.cocapano||{};
let enabled=false,petting=null,doorOpen=false,doorAngle=0;
function announce(text){window.dispatchEvent(new CustomEvent('capano-status',{detail:text}));}
function say(question,text,bubble){window.addMessage?.(question,true);window.addMessage?.(text);speech.textContent=bubble||text;}
function count(){document.querySelector('#discoveries').textContent=`Segreti trovati: ${seen.size} / ${total}`;}
function discover(id){seen.add(id);count();document.querySelector(`[data-extra="${id}"]`)?.classList.add('discovered');}
window.addEventListener('capano-object',e=>{if(['lautaro','fanta','dj','vr'].includes(e.detail))discover(e.detail);if(petting){petting=null;dogWaiting=0;}});
count();
function ellipsoid(r,c,x,y,z,parent,sx=1,sy=1,sz=1){return W.sphere(r,c,x,y,z,parent,sx,sy,sz);}
// Labrador crema, orecchie morbide, naso scuro, linguetta e pettorina.
const dog=new T.Group();dog.name='Iron';dog.position.set(-1.3,0,1.9);dog.visible=false;root.add(dog);
ellipsoid(.34,'#e5d7b7',0,.53,-.08,dog,.95,.87,1.5);
ellipsoid(.28,'#ebdfc3',0,.62,.27,dog,1,1.05,1);
const dogHead=new T.Group();dogHead.position.set(0,.84,.48);dog.add(dogHead);
ellipsoid(.25,'#eee1c4',0,0,0,dogHead,1.05,1.02,1.1);
for(const side of [-1,1]){const ear=ellipsoid(.15,'#cdb78d',side*.235,-.05,-.075,dogHead,.48,1.5,.9);ear.rotation.z=-side*.16;ellipsoid(.034,'#342c27',side*.115,.056,.216,dogHead,1,.95,.5);ellipsoid(.009,'#fff9ea',side*.112-.008,.066,.235,dogHead);}
ellipsoid(.155,'#e7d9ba',0,-.077,.211,dogHead,1.12,.8,1);
ellipsoid(.112,'#3b302b',0,-.15,.282,dogHead,1,.7,.25);
ellipsoid(.084,'#d58f9c',0,-.207,.307,dogHead,.67,1.13,.14);
ellipsoid(.079,'#49362d',0,-.035,.336,dogHead,1,.7,.5);
for(const side of [-1,1])ellipsoid(.018,'#231e1c',side*.026,-.036,.368,dogHead,.8,.55,.3);
const dogLegs=[];
for(const x of [-.205,.205])for(const z of [-.39,.31]){const pivot=new T.Group();pivot.position.set(x,.43,z);dog.add(pivot);ellipsoid(.089,'#dccdaf',0,-.15,0,pivot,.92,1.9,.95);ellipsoid(.094,'#eee1c8',0,-.35,.04,pivot,1,.62,1.22);dogLegs.push(pivot);}
const tail=new T.Group();tail.position.set(0,.61,-.58);tail.rotation.x=-1.05;dog.add(tail);const tailMesh=W.cylinder(.032,.068,.48,'#d9c6a0',0,.22,0,tail);ellipsoid(.035,'#d9c6a0',0,.47,0,tail);
const collar=new T.Mesh(new T.TorusGeometry(.205,.023,8,28),new T.MeshStandardMaterial({color:'#293c4f',roughness:.7}));collar.rotation.x=Math.PI/2;collar.position.set(0,.69,.30);dog.add(collar);
W.box(.045,.03,.77,'#263a4d',0,.839,-.06,dog);
for(const x of [-.30,.30])W.box(.03,.31,.045,'#263a4d',x,.64,.04,dog);
const tag=W.panel(.14,.071,W.words(dogCfg.nome,'','#bcc1c5','#334453',2),0,.57,.45,dog);
W.register(dog,'iron');
// Frigo retro COCAPANO: cassa rossa, vetrina e sportello incernierato.
const fridge=new T.Group();fridge.position.set(4.10,0,-1.92);root.add(fridge);
const red='#b93442',darkRed='#8a2736';
W.box(.94,2.11,.10,darkRed,0,1.12,-.33,fridge);
for(const x of [-.445,.445])W.box(.075,2.11,.68,red,x,1.12,0,fridge);
W.box(.94,.12,.72,red,0,2.14,0,fridge);W.box(.94,.17,.72,red,0,.13,0,fridge);
W.box(.79,1.86,.025,'#c9d7dc',0,1.13,-.265,fridge);
for(const y of [.53,.99,1.45]){W.box(.79,.027,.56,'#bfc9ce',0,y,0,fridge);for(const x of [-.25,0,.25]){W.cylinder(.063,.063,.23,'#c83c48',x,y+.135,.08,fridge);W.cylinder(.06,.06,.012,'#d1d7d9',x,y+.258,.08,fridge);W.panel(.09,.13,W.words('COCA','PANO','#c83c48','#fff3df',.69),x,y+.14,.147,fridge);}}
const door=new T.Group();door.position.set(-.43,1.11,.365);fridge.add(door);
for(const x of [0,.86])W.box(.065,1.98,.09,red,x,0,0,door);
for(const y of [-.955,.955])W.box(.91,.065,.09,red,.43,y,0,door);
const glass=new T.Mesh(new T.PlaneGeometry(.76,1.78),new T.MeshStandardMaterial({color:'#9ac4d7',transparent:true,opacity:.22,roughness:.15,metalness:.1,side:T.DoubleSide,depthWrite:false}));glass.position.set(.43,0,.008);door.add(glass);
const brand=W.texture((g,w,h)=>{g.fillStyle='#bc3040';g.fillRect(0,0,w,h);g.fillStyle='#fff5e8';g.textAlign='center';g.textBaseline='middle';g.font='italic bold 83px Georgia, serif';g.fillText('COCAPANO',w/2,h*.45);g.strokeStyle='#fff5e8';g.lineWidth=7;g.beginPath();g.moveTo(60,h*.74);g.bezierCurveTo(250,h*.96,480,h*.57,w-55,h*.78);g.stroke();},768,230);
W.panel(.82,.246,brand,.43,.70,.065,door);
W.box(.045,.38,.07,'#e9d8c6',.79,.02,.08,door);
W.panel(.67,.14,W.words('FRESCA DI LAUREA','','#b93442','#fff2dd',4.78),.43,-.82,.065,door);
for(const x of [-.31,.31])for(const z of [-.23,.23])W.cylinder(.05,.06,.1,'#253042',x,.055,z,fridge);
const fridgeLight=new T.PointLight(0xffe6dc,0,2);fridgeLight.position.set(0,1.5,.15);fridge.add(fridgeLight);
W.register(fridge,'cocapano');W.addObstacle((x,z)=>Math.abs(x-4.1)<.7&&Math.abs(z+1.92)<.6);
// Percorsi autonomi di Iron sulla stessa mappa libera del personaggio.
const step=.24,minX=-3.3,minZ=-2.2;
function free(x,z){return W.isFree(x,z)&&W.isFree(x-.14,z-.14)&&W.isFree(x+.14,z+.14);}
const key=p=>p.x+','+p.z;
function route(from,to){const a={x:Math.round((from.x-minX)/step),z:Math.round((from.z-minZ)/step)},end={x:Math.round((to.x-minX)/step),z:Math.round((to.z-minZ)/step)},open=[a],came=new Map(),cost=new Map([[key(a),0]]),closed=new Set();let found=null;const distance=p=>Math.abs(p.x-end.x)+Math.abs(p.z-end.z);for(let n=0;open.length&&n<1800;n++){open.sort((a,b)=>(cost.get(key(a))+distance(a))-(cost.get(key(b))+distance(b)));const p=open.shift(),pk=key(p);if(closed.has(pk))continue;closed.add(pk);if(pk===key(end)){found=p;break;}for(const [dx,dz]of [[1,0],[-1,0],[0,1],[0,-1]]){const next={x:p.x+dx,z:p.z+dz},nk=key(next);if(!free(minX+next.x*step,minZ+next.z*step)||Math.hypot(minX+next.x*step-actor.position.x,minZ+next.z*step-actor.position.z)<.62||closed.has(nk))continue;const nc=cost.get(pk)+1;if(nc<(cost.get(nk)??Infinity)){cost.set(nk,nc);came.set(nk,p);open.push(next);}}}if(!found)return[];const path=[];for(let p=found;key(p)!==key(a);p=came.get(key(p)))path.unshift(new T.Vector3(minX+p.x*step,0,minZ+p.z*step));return path;}
const stops=[[-1.4,1.85],[-1.65,.3],[.2,-.55],[.15,1.95],[2.55,1.95],[2.9,-.65]];
let dogPath=[],dogWaiting=1,dogTarget=0;
function nextWalk(){for(let i=0;i<stops.length;i++){dogTarget=(dogTarget+1)%stops.length;const [x,z]=stops[dogTarget];if(Math.hypot(x-actor.position.x,z-actor.position.z)<.7)continue;const path=route(dog.position,new T.Vector3(x,0,z));if(path.length){dogPath=path;return;}}dogWaiting=2;}
function enabledIron(value){enabled=value;dog.visible=value;document.querySelector('#enable-iron').checked=value;try{localStorage.setItem('capano-iron-enabled-v1',String(value));}catch{}if(!value){dogPath=[];if(petting){petting=null;W.stand();}}else{dogWaiting=1;announce('Iron è entrato! Toccalo per le coccole.');}updateIronButton();}
function approachIron(){if(!enabled){document.querySelector('#open-settings').click();document.querySelector('#enable-iron').focus();return;}discover('iron');window.dispatchEvent(new CustomEvent('capano-stop-dj'));W.stand();dogPath=[];dogWaiting=30;const target=dog.position.clone();const direction=actor.position.clone().sub(target);direction.y=0;if(direction.length()<.1)direction.set(0,0,1);direction.normalize();let destination=null;for(let i=0;i<12;i++){const angle=i/12*Math.PI*2;const dir=direction.clone().applyAxisAngle(new T.Vector3(0,1,0),angle);const p=target.clone().addScaledVector(dir,1.05);if(W.isFree(p.x,p.z)){destination=p;break;}}if(!destination){announce('Iron ti aspetta: prova tra un momento.');dogWaiting=1;return;}speech.textContent=dogCfg.avvicinamento;petting={phase:'walking',until:0};const ok=W.walkTo(destination.x,destination.z,()=>{if(!enabled){petting=null;return;}actor.rotation.y=Math.atan2(dog.position.x-actor.position.x,dog.position.z-actor.position.z);dog.rotation.y=Math.atan2(actor.position.x-dog.position.x,actor.position.z-dog.position.z);petting={phase:'shy',until:performance.now()+2400};say(dogCfg.domanda,dogCfg.risposta,dogCfg.fumetto);document.querySelector('#avatar-mode').textContent='🐾 Coccole… a distanza';});if(!ok){petting=null;dogWaiting=1;announce('Iron si è spostato. Riprova a chiamarlo.');}W.focus(target.x);}
function openFridge(){discover('cocapano');window.dispatchEvent(new CustomEvent('capano-stop-dj'));petting=null;dogWaiting=1;W.stand();doorOpen=!doorOpen;W.walkTo(3.12,-.62,()=>{actor.rotation.y=Math.atan2(4.1-actor.position.x,-1.92-actor.position.z);W.focus(3.4);});W.focus(3.4);say(fridgeCfg.domanda,fridgeCfg.risposta,fridgeCfg.fumetto);document.querySelector('#avatar-mode').textContent='🥤 Segreto COCAPANO';}
const previousInteract=window.capanoInteract;window.capanoInteract=id=>id==='iron'?approachIron():id==='cocapano'?openFridge():previousInteract(id);
// Nuovi controlli aggiunti ai pannelli esistenti, senza cambiare impostazioni precedenti.
const row=document.createElement('label');row.className='setting-row';row.htmlFor='enable-iron';row.innerHTML='<div><strong>Iron nella stanza</strong><small>Il Labrador gira libero e aspetta le coccole</small></div><input id="enable-iron" type="checkbox" role="switch">';document.querySelector('.settings-help').before(row);row.querySelector('input').addEventListener('change',e=>enabledIron(e.target.checked));
function activity(id,label){const b=document.createElement('button');b.type='button';b.dataset.extra=id;b.textContent=label;b.addEventListener('click',()=>{document.querySelector('#close-explore').click();window.capanoInteract(id);});document.querySelector('#explore-panel').append(b);return b;}
const ironButton=activity('iron','🐾 Attiva Iron nelle Impostazioni');activity('cocapano','🥤 Apri il frigo COCAPANO');
function updateIronButton(){ironButton.textContent=enabled?'🐾 Fai le coccole a Iron':'🐾 Attiva Iron nelle Impostazioni';}
function marker(id,label){const b=document.createElement('button');b.type='button';b.className='hotspot extra-hotspot';b.setAttribute('aria-label','Interagisci: '+label);b.textContent=label;b.hidden=true;b.addEventListener('click',()=>window.capanoInteract(id));document.querySelector('#hotspots').append(b);return b;}
const ironMarker=marker('iron','🐾 Iron'),fridgeMarker=marker('cocapano','🥤 COCAPANO');
function placeMarker(button,point,visible){const p=W.project(point),h=innerHeight;button.hidden=!visible||!p.visible||p.x<45||p.x>innerWidth-45||p.y<205||p.y>h-255;button.style.left=Math.round(p.x)+'px';button.style.top=Math.round(p.y)+'px';}
window.addEventListener('capano-reset-world',()=>{petting=null;dogWaiting=1;doorOpen=false;});
W.onFrame(({time,dt,reduced,moving})=>{if(petting?.phase==='shy'&&moving){petting=null;dogWaiting=1;}doorAngle=reduced?(doorOpen?-1.12:0):doorAngle+((doorOpen?-1.12:0)-doorAngle)*.09;door.rotation.y=doorAngle;fridgeLight.intensity=doorOpen?2.3:.3;
 if(enabled){const walking=dogPath.length>0;if(!petting){if(walking){const next=dogPath[0],dx=next.x-dog.position.x,dz=next.z-dog.position.z,dist=Math.hypot(dx,dz),step=.53*dt;if(dist<step){dog.position.copy(next);dogPath.shift();if(!dogPath.length)dogWaiting=2.2;}else if(Math.hypot(next.x-actor.position.x,next.z-actor.position.z)>.62){dog.position.x+=dx/dist*step;dog.position.z+=dz/dist*step;const angle=Math.atan2(dx,dz),turn=Math.atan2(Math.sin(angle-dog.rotation.y),Math.cos(angle-dog.rotation.y));dog.rotation.y+=turn*.12;}else{dogPath=[];dogWaiting=.5;}}else{dogWaiting-=dt;if(dogWaiting<=0)nextWalk();}}
 dogLegs.forEach((leg,i)=>leg.rotation.x=walking&&!petting&&!reduced?Math.sin(time*.008+(i===0||i===3?0:Math.PI))*.28:0);tail.rotation.z=reduced?0:Math.sin(time*.011)*(petting?.3:.18);dogHead.rotation.x=reduced?0:Math.sin(time*.0015)*.025;
 if(petting?.phase==='shy'){W.poseShy(reduced?.6:1);if(time>petting.until){petting=null;dogWaiting=1.3;}}placeMarker(ironMarker,dog.position.clone().add(new T.Vector3(0,1.28,0)),true);}else ironMarker.hidden=true;
 placeMarker(fridgeMarker,new T.Vector3(4.1,2.45,-1.92),true);
 });
let initial=dogCfg.attivoAllInizio===true;try{const saved=localStorage.getItem('capano-iron-enabled-v1');if(saved!==null)initial=saved==='true';}catch{}enabledIron(initial);
})();
