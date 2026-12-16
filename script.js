const experience=document.getElementById('experience');
const welcome=document.getElementById('welcome');
const scenes=[...document.querySelectorAll('.scene')];
const progress=document.getElementById('progress');
const counter=document.getElementById('counter');
const pauseButton=document.getElementById('pauseButton');
const endScreen=document.getElementById('endScreen');
let index=0,playing=false,startedAt=0,elapsedBeforePause=0,raf=0,hasStarted=false;
const duration=()=>Number(scenes[index].dataset.duration);
function showScene(n){index=Math.max(0,Math.min(n,scenes.length-1));scenes.forEach((scene,i)=>{scene.classList.toggle('active',i===index)});counter.textContent=String(index+1).padStart(2,'0')+' / '+String(scenes.length).padStart(2,'0');progress.style.width='0%';elapsedBeforePause=0;startedAt=0;}
function animate(now){if(!playing)return;if(!startedAt)startedAt=now;const elapsed=elapsedBeforePause+(now-startedAt);progress.style.width=Math.min(100,elapsed/duration()*100)+'%';if(elapsed>=duration()){if(index<scenes.length-1){showScene(index+1)}else{finish();return}}raf=requestAnimationFrame(animate)}
function play(){if(playing)return;playing=true;startedAt=0;pauseButton.textContent='Ⅱ Pause';raf=requestAnimationFrame(animate)}
function pause(){if(!playing)return;elapsedBeforePause+=performance.now()-startedAt;playing=false;cancelAnimationFrame(raf);pauseButton.textContent='▶ Resume'}
function begin(){if(hasStarted)return;hasStarted=true;experience.classList.add('opened');welcome.classList.add('hidden');setTimeout(()=>{experience.classList.add('started');showScene(0);play()},1450)}
function finish(){playing=false;cancelAnimationFrame(raf);experience.classList.remove('started');endScreen.classList.add('show')}
document.getElementById('openButton').addEventListener('click',begin);
pauseButton.addEventListener('click',()=>playing?pause():play());
document.getElementById('restartButton').addEventListener('click',()=>{endScreen.classList.remove('show');experience.classList.add('started');showScene(0);play()});
document.getElementById('kannadaButton').addEventListener('click',()=>{if(!hasStarted){begin();setTimeout(()=>{pause();showScene(scenes.length-1);play()},1600);return}endScreen.classList.remove('show');experience.classList.add('started');showScene(scenes.length-1);play()});
document.getElementById('replayButton').addEventListener('click',()=>{endScreen.classList.remove('show');experience.classList.add('started');showScene(0);play()});
showScene(0);
