import {Sound,createSprintAudio} from './sprint-audio.mjs?v=bad52daebffa';
import {interfaceHitTest,uiWidth,uiHeight} from './sprint-interface.mjs?v=bad52daebffa';

const byId=id=>document.getElementById(id);
const stage=document.querySelector('.stage'),canvas=stage.querySelector('canvas');
const interfaceCanvas=byId('game-ui');
const controls={
  KeyW:'gas',ArrowUp:'gas',KeyS:'brake',ArrowDown:'brake',
  KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',
  Space:'slide',ShiftLeft:'boost',ShiftRight:'boost',KeyC:'rearView',KeyZ:'gun',
};
const actionKeys={KeyX:'rocket',KeyV:'mine'};
const ammoLabels=Object.fromEntries(['gun','rocket','mine'].map(name=>[name,byId(name+'-ammo')]));
const keys=new Set(),url=new URL(location.href);
const menu=byId('menu'),hudPanel=byId('hud'),overlay=byId('overlay'),helpOverlay=byId('help-overlay');
const start=byId('start'),pause=byId('pause'),resume=byId('resume'),next=byId('next'),help=byId('help');
const sound=byId('sound'),fullscreen=byId('fullscreen'),headlights=byId('headlights'),blur=byId('blur');
const loadStatus=byId('load-status'),message=byId('message'),combatNotice=byId('combat-notice');

let worker,engine,ready=false,failed=false,status;
let level=url.searchParams.get('level')==='night'?'night':'day',screen='menu',helpOpen=false;
const gameSound=new Sound({}, {bindControls:false,backgroundMusic:false});
let soundWanted=!gameSound.volumes.muted,mouseGun=false,lastWheel=-Infinity,lastShift=0,shiftUntil=0;
let hintUntil=0,initialScore=0;
let hover;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const interfaceState=()=>({screen,helpOpen,ready,level,hover,error:failed?loadStatus.textContent:'',
  focus:document.activeElement?.matches?.(':focus-visible')?document.activeElement.id:undefined,
  fullscreen:document.fullscreenEnabled,sound:sound.getAttribute('aria-pressed')==='true',
  hint:performance.now()<hintUntil,reduceMotion:reduceMotion.matches});
const updateInterface=()=>worker?.postMessage({ui:interfaceState()});
reduceMotion.addEventListener('change',updateInterface);
const isPlaying=()=>screen==='play'&&!helpOpen;
const setText=(node,text)=>{if(node.textContent!==text)node.textContent=text;};

function updateLevel(selected){
  level=selected;
  stage.dataset.course=selected;
  if(selected==='night')url.searchParams.set('level','night');
  else url.searchParams.delete('level');
  history.replaceState(null,'',url);
}

function input(){
  const actions=new Set(isPlaying()?[...keys].map(code=>controls[code]):[]);
  const has=name=>actions.has(name);
  worker?.postMessage({rearView:has('rearView'),input:{throttle:Number(has('gas')),brake:Number(has('brake')),
    steer:Number(has('right'))-Number(has('left')),slide:has('slide'),boost:has('boost'),
    gun:has('gun')||isPlaying()&&mouseGun}});
}

function clearControls(){
  keys.clear();mouseGun=false;lastWheel=-Infinity;hintUntil=0;
  input();
}

function setScreen(nextScreen,{focus=true}={}){
  screen=nextScreen;
  stage.dataset.screen=screen;
  menu.hidden=screen!=='menu';
  menu.inert=helpOpen;
  hudPanel.hidden=screen==='menu'||screen==='finish';
  pause.hidden=screen!=='play'||helpOpen;
  overlay.hidden=screen!=='pause'&&screen!=='finish';
  overlay.inert=helpOpen;
  resume.hidden=screen!=='pause';
  next.hidden=screen!=='finish'||level!=='day';
  byId('result').hidden=screen!=='finish';
  byId('overlay-course').textContent=level==='night'?'После заката':'По побережью';
  byId('overlay-title').textContent=screen==='finish'?(status?.rank===1?'Победа':'Финиш'):'Пауза';
  helpOverlay.hidden=!helpOpen;
  clearControls();
  updateSound();
  if(!focus)return;
  if(helpOpen){byId('help-close').focus();return;}
  if(screen==='play')canvas.focus({preventScroll:true});
  if(screen==='menu')(ready?start:help).focus({preventScroll:true});
  if(screen==='pause')resume.focus({preventScroll:true});
  if(screen==='finish')(next.hidden?byId('restart'):next).focus({preventScroll:true});
  updateInterface();
}

function startRace(){
  if(!ready||helpOpen)return;
  if(soundWanted)void enableSound();
  status=undefined;
  lastShift=0;shiftUntil=0;
  setScreen('play');
  message.textContent='3';
  combatNotice.textContent='';
  worker.postMessage({reset:true,level,initialScore});
}

function pauseRace(){
  if(!isPlaying())return;
  worker.postMessage({paused:true});
  setScreen('pause');
}

function resumeRace(){
  if(screen!=='pause'||helpOpen)return;
  setScreen('play');
  worker.postMessage({paused:false});
}

function exitRace(){
  helpOpen=false;
  status=undefined;
  initialScore=0;
  updateLevel('day');
  setScreen('menu');
  worker?.postMessage({reset:true,level,play:false});
}

function showHelp(open){
  if(open&&isPlaying())pauseRace();
  helpOpen=open;
  setScreen(screen);
}

function setHud(hud){
  status=hud;
  setText(byId('place'),hud.rank+' / 4');
  setText(byId('speed'),String(hud.speed));
  setText(byId('gear'),hud.gear<0?'R':String(hud.gear));
  const rpm=Math.round(Math.max(0,Math.min(7600,hud.rpm)));
  setText(byId('rpm'),String(rpm));
  byId('tach').setAttribute('aria-valuenow',String(rpm));
  byId('tach-fill').style.transform='scaleX('+rpm/7600+')';
  if(hud.shiftId>lastShift)shiftUntil=hud.elapsed+.24;
  if(hud.shiftId<lastShift)shiftUntil=0;
  lastShift=hud.shiftId;
  byId('gear').toggleAttribute('data-shifting',hud.elapsed<shiftUntil);
  setText(byId('time'),hud.elapsed.toFixed(2).padStart(5,'0'));
  setText(byId('score'),String(hud.score));
  byId('route').value=hud.progress;
  byId('boost').value=hud.boost;
  const bonus=byId('drive-bonus');
  const bonusLabel={nearMiss:'Близкий проезд + нитро',draft:'В воздушном кармане',drift:'Дрифт + нитро',oncoming:'Встречная + нитро'}[hud.driveBonus];
  bonus.hidden=!bonusLabel;
  if(bonusLabel)setText(bonus,bonusLabel);
  byId('health').value=hud.health;
  setText(byId('health-value'),Math.ceil(hud.health)+'%');
  byId('health').toggleAttribute('data-critical',hud.health<33);
  for(const [name,label] of Object.entries(ammoLabels)){
    const equipped=hud.equipped[name];
    setText(label,equipped?String(hud.ammo[name]):'—');
    label.parentElement.toggleAttribute('data-unarmed',!equipped);
    label.parentElement.toggleAttribute('data-empty',equipped&&hud.ammo[name]===0);
  }
  const feedback=hud.done?'':hud.respawn?'Возврат на трассу через '+hud.respawn.toFixed(1)+' с':
    hud.incoming?'Ракета приближается':hud.shield?'Защита после респауна':hud.notice||
    (performance.now()<hintUntil?'Подбери оружие на трассе':'');
  setText(combatNotice,feedback);
  byId('hit-marker').hidden=!hud.confirmed;
  if(hud.done&&(screen==='play'||screen==='pause')){
    const wasPaused=screen==='pause';
    byId('result').textContent=hud.rank+' место из 4 · '+hud.elapsed.toFixed(2)+' с · Очки '+hud.score;
    setScreen('finish');
    if(wasPaused)worker.postMessage({paused:false});
  }else if(isPlaying())setText(message,hud.count?String(hud.count):hud.elapsed<.58?'Старт!':'');
  updateSound();
}

function updateSound(){
  const enabled=Boolean(soundWanted&&engine?.context.state==='running');
  const label=enabled?'Выключить звук':'Включить звук';
  sound.setAttribute('aria-pressed',String(enabled));
  sound.setAttribute('aria-label',label);
  sound.title=label;
  engine?.update(status,enabled&&isPlaying()&&!document.hidden);
}

async function enableSound(){
  try{
    if(!engine){
      gameSound.unlock();
      if(!gameSound.ctx)return;
      engine=createSprintAudio(gameSound);
      engine.context.addEventListener('statechange',updateSound);
    }
    if(engine.context.state!=='running')await engine.context.resume();
    updateSound();
    updateInterface();
  }catch{
    sound.title='Браузер не запустил звук';
  }
}

async function toggleFullscreen(){
  try{
    if(document.fullscreenElement===stage)await document.exitFullscreen();
    else await stage.requestFullscreen();
  }catch{
    fullscreen.title='Браузер не разрешил полноэкранный режим';
  }
}

function updateEffects(){
  worker?.postMessage({headlights:headlights.checked,blur:blur.checked});
}

function aimHint(kind){
  if(status&&!status.equipped[kind]){
    hintUntil=performance.now()+1250;
    updateInterface();
  }
}

function action(kind){
  if(!isPlaying())return;
  aimHint(kind);
  worker.postMessage({action:kind});
}

start.addEventListener('click',startRace);
pause.addEventListener('click',pauseRace);
resume.addEventListener('click',resumeRace);
byId('restart').addEventListener('click',startRace);
byId('stop').addEventListener('click',exitRace);
next.addEventListener('click',()=>{initialScore=status?.score??0;updateLevel('night');startRace();});
help.addEventListener('click',()=>showHelp(true));
byId('help-close').addEventListener('click',()=>showHelp(false));
sound.addEventListener('click',()=>{
  soundWanted=sound.getAttribute('aria-pressed')!=='true';
  gameSound.set({muted:!soundWanted});
  if(soundWanted)void enableSound();
  updateSound();
  updateInterface();
});
fullscreen.hidden=!document.fullscreenEnabled;
fullscreen.addEventListener('click',()=>void toggleFullscreen());
document.addEventListener('fullscreenchange',()=>{
  const active=document.fullscreenElement===stage;
  fullscreen.setAttribute('aria-pressed',String(active));
  fullscreen.setAttribute('aria-label',active?'Выйти из полного экрана':'Полный экран');
  updateInterface();
});
headlights.addEventListener('change',updateEffects);
blur.addEventListener('change',updateEffects);

window.addEventListener('keydown',event=>{
  if(event.code==='Tab'&&(helpOpen||screen==='pause'||screen==='finish')){
    const active=(helpOpen?helpOverlay:overlay).querySelectorAll('button:not([hidden])');
    const first=active[0],last=active[active.length-1];
    if(event.shiftKey&&document.activeElement===first||!event.shiftKey&&document.activeElement===last){
      event.preventDefault();
      (event.shiftKey?last:first).focus();
    }
    return;
  }
  if(event.code==='Escape'){
    if(helpOpen){event.preventDefault();showHelp(false);}
    else if(screen==='pause'){event.preventDefault();resumeRace();}
    else if(isPlaying()){event.preventDefault();pauseRace();}
    return;
  }
  if(event.code==='KeyF'&&!event.repeat&&document.fullscreenEnabled){
    event.preventDefault();void toggleFullscreen();return;
  }
  if(helpOpen)return;
  if(event.code==='KeyR'&&!event.repeat&&(screen==='play'||screen==='pause')){
    event.preventDefault();startRace();return;
  }
  if(!isPlaying()||event.altKey||event.ctrlKey||event.metaKey)return;
  if(event.code==='KeyL'&&!event.repeat){
    headlights.checked=!headlights.checked;updateEffects();return;
  }
  if(event.code==='Space'&&event.target.matches?.('button,input,a'))return;
  if(actionKeys[event.code]){
    event.preventDefault();
    if(!event.repeat)action(actionKeys[event.code]);
  }else if(controls[event.code]){
    event.preventDefault();
    if(keys.has(event.code))return;
    keys.add(event.code);
    if(controls[event.code]==='gun')action('gun');
    input();
  }
});
window.addEventListener('keyup',event=>{if(keys.delete(event.code))input();});
canvas.addEventListener('pointerdown',event=>{
  if(event.button===0){
    const id=hitAt(event);
    if(id){event.preventDefault();byId(id).click();return;}
  }
  if(!isPlaying()||event.pointerType!=='mouse'||![0,1,2].includes(event.button))return;
  event.preventDefault();
  canvas.focus({preventScroll:true});
  if(event.button===0){
    mouseGun=true;action('gun');input();
  }else action(event.button===2?'rocket':'mine');
});
function hitAt(event){
  const bounds=canvas.getBoundingClientRect();
  return interfaceHitTest(interfaceState(),(event.clientX-bounds.left)*uiWidth/bounds.width,
    (event.clientY-bounds.top)*uiHeight/bounds.height);
}
canvas.addEventListener('pointermove',event=>{
  const target=hitAt(event);
  if(target===hover)return;
  hover=target;canvas.style.cursor=hover?'pointer':'';
  updateInterface();
});
canvas.addEventListener('pointerleave',()=>{
  hover=undefined;canvas.style.cursor='';updateInterface();
});
stage.addEventListener('focusin',updateInterface);
window.addEventListener('pointerup',event=>{
  if(event.button===0&&mouseGun){mouseGun=false;input();}
});
window.addEventListener('pointercancel',clearControls);
canvas.addEventListener('contextmenu',event=>{if(isPlaying())event.preventDefault();});
canvas.addEventListener('auxclick',event=>{if(isPlaying())event.preventDefault();});
canvas.addEventListener('wheel',event=>{
  if(!isPlaying()||!event.deltaY||event.ctrlKey)return;
  event.preventDefault();
  const now=performance.now(),newGesture=now-lastWheel>230;
  lastWheel=now;
  if(newGesture)action('mine');
},{passive:false});
window.addEventListener('blur',clearControls);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    pauseRace();
  }
  worker?.postMessage({hidden:document.hidden});
  updateSound();
});

function fail(error){
  failed=true;
  ready=false;
  start.disabled=true;
  if(screen!=='menu')setScreen('menu');
  loadStatus.textContent=error;
  stage.dataset.error=error;
  updateInterface();
}

updateLevel(level);
if(!canvas.transferControlToOffscreen)fail('Для игры нужен браузер с WebGPU.');
else{
  worker=new Worker('./sprint-worker.mjs?v=bad52daebffa',{type:'module'});
  const timeout=setTimeout(()=>fail('Трасса не загрузилась. Обнови страницу, чтобы повторить.'),62000);
  worker.onerror=()=>{clearTimeout(timeout);fail('Не удалось запустить заезд.');};
  worker.onmessage=({data})=>{
    if(failed)return;
    if(data.error){clearTimeout(timeout);fail(data.error);return;}
    if(data.hud)setHud(data.hud);
    if(data.ready){
      clearTimeout(timeout);
      ready=true;
      start.disabled=false;
      loadStatus.textContent='';
      updateInterface();
    }
  };
  const offscreen=canvas.transferControlToOffscreen();
  const uiCanvas=interfaceCanvas.transferControlToOffscreen();
  worker.postMessage({canvas:offscreen,interfaceCanvas:uiCanvas,ui:interfaceState(),hidden:document.hidden,
    headlights:headlights.checked,blur:blur.checked,level},[offscreen,uiCanvas]);
}
