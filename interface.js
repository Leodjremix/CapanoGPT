(() => {
const chat=document.querySelector('#chat-panel'),explore=document.querySelector('#explore-panel'),scrim=document.querySelector('#sheet-scrim');
const talk=document.querySelector('#dock-talk'),invite=document.querySelector('#dock-invite'),exploreButton=document.querySelector('#dock-explore');
let lastFocus=null,opened=null;
function close(){document.body.classList.remove("panel-open");chat.classList.remove('open');explore.classList.remove('open');scrim.classList.remove('visible');exploreButton.setAttribute('aria-expanded','false');talk.setAttribute('aria-expanded','false');chat.removeAttribute('aria-modal');chat.removeAttribute('role');explore.removeAttribute('aria-modal');explore.removeAttribute('role');opened=null;if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});}
function open(panel){document.body.classList.add("panel-open");lastFocus=document.activeElement;chat.classList.remove('open');explore.classList.remove('open');panel.classList.add('open');scrim.classList.add('visible');panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');opened=panel;talk.setAttribute('aria-expanded',String(panel===chat));exploreButton.setAttribute('aria-expanded',String(panel===explore));(panel===chat?document.querySelector('#close-chat'):document.querySelector('#close-explore')).focus({preventScroll:true});}
talk.addEventListener('click',()=>open(chat));
invite.addEventListener('click',()=>{open(chat);window.capanoOpenInvite();});
exploreButton.addEventListener('click',()=>opened===explore?close():open(explore));
document.querySelector('#close-chat').addEventListener('click',close);document.querySelector('#close-explore').addEventListener('click',close);scrim.addEventListener('click',close);
window.addEventListener('capano-object',e=>{close();if(e.detail==='avatar')open(chat);});
window.addEventListener('keydown',e=>{if(!opened)return;if(e.key==='Escape'){e.preventDefault();close();}if(e.key==='Tab'){const elements=[...opened.querySelectorAll('button:not(:disabled),a[href]')].filter(el=>el.getClientRects().length);const first=elements[0],last=elements.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}});
let startY=null;document.querySelector('.chat-title').addEventListener('touchstart',e=>startY=e.touches[0].clientY,{passive:true});document.querySelector('.chat-title').addEventListener('touchend',e=>{if(startY!==null&&e.changedTouches[0].clientY-startY>65)close();startY=null;},{passive:true});
const names={avatar:['💬','Capano'],pc:['💻','Programma'],lautaro:['⚽','Il Toro'],fanta:['🏆','Fanta'],dj:['🎧','DJ set'],beer:['🍺','Peroni']};
for(const [id,[icon,label]]of Object.entries(names)){const b=document.createElement('button');b.type='button';b.className='hotspot';b.dataset.hotspot=id;b.hidden=true;b.setAttribute('aria-label',`Interagisci: ${label}`);b.textContent=icon+' '+label;b.addEventListener('click',()=>window.capanoInteract(id));document.querySelector('#hotspots').append(b);}
talk.setAttribute('aria-expanded','false');
})();
