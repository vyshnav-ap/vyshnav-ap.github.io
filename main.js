const projects = [
 {
  name:'Tank level monitor', album:'level', categories:['Hardware','Automation'],
  summary:'Measuring water level without putting a sensor in the tank.',
  tags:['STM32','VL53L1X','LoRa'],
  challenge:'When a pump starts, ripples can make the measured distance change abruptly. One bad reading can look like a nearly full tank.',
  work:'I built a prototype around an STM32 and a VL53L1X time-of-flight sensor. The firmware collects six readings per cycle, rejects out-of-range samples and calculates a median. I also explored LoRa for sending measurements to a remote controller.',
  detail:'A median filters isolated spikes, but a whole group of readings can be wrong. I investigated holding the previous estimate until subsequent measurement cycles agreed on a large change.',
  focus:'Handling sudden changes'
 },
 {
  name:'Multi-board programmer', art:'programmer', categories:['Hardware'],
  summary:'A single fixture for flashing firmware across nine STM32 boards.',
  tags:['ESP32','UART','PCB design'],
  challenge:'Programming a batch of boards meant moving the serial connection from one target to the next. I wanted to select each board electronically.',
  work:'I designed a programming device using an ESP32 and a multiplexer. It routes the programming connection to one STM32 target at a time. I used STM32CubeProgrammer to test the workflow.',
  detail:'During bring-up, I checked for the bootloader acknowledgement on UART. A 1 kΩ series resistor on the serial line resolved a synchronization issue in the test setup.',
  focus:'Debugging the serial link'
 },
 {
  name:'SmartBin Pro', album:'smartbin', categories:['Robotics','Automation'],
  summary:'A reverse vending robot that connects image recognition to motor control.',
  tags:['YOLO','OpenCV','Firebase'],
  challenge:'A waste classifier can return a label, but a collection machine also needs to detect an item, move it and keep the app in sync.',
  work:'For this team project, I worked on sensor integration, device control and testing. We used YOLO and OpenCV for classification and connected the hardware to a mobile app through Firebase.',
  detail:'The prototype combined infrared and ultrasonic sensing with stepper motors and a servo. I tested the interaction between the sensors, the control sequence and the app.',
  focus:'From detection to movement'
 },
 {
  name:'Bengaluru Airport irrigation',album:'irrigation', categories:['Automation'],tags:['RS-485','Valve control','Flow sensing'],
  summary:'A watering prototype for the hanging gardens in Terminal 2.',
  challenge:'The hanging plants needed controlled watering across multiple zones. The prototype also needed a way to check whether water was flowing as expected.',
  work:'I helped integrate the electronics, write control logic and test the prototype for Terminal 2. The design connected a main controller to three valve controllers over RS-485.',
  detail:'The design paired valve commands with feedback from a digital water meter. I worked on checking for both insufficient flow and overflow during a watering cycle.',
  focus:'Checking water delivery'
 },
 {
  name:'Water meter test bench',album:'bench',categories:['Hardware','Automation'],tags:['Calibration','Functional testing'],
  summary:'A shared setup for testing and checking multiple water meters.',
  challenge:'Testing several meters on a bench requires a way to distinguish faults in the equipment from problems in a meter under test.',
  work:'I supported hardware validation, functional testing and calibration checks on a multi-meter test bench. My tasks included troubleshooting the equipment and checking connections.',
  detail:'I checked the wiring and the response of the connected equipment as part of the functional tests, then worked with the engineering team to review issues found during testing.',
  focus:'Bench testing'
 },
 {
  name:'Custom PCB development',album:'pcb',categories:['Hardware'],tags:['EasyEDA','Tinkercad','Fusion 360'],
  summary:'Circuit boards and enclosures, from schematic capture to prototype bring-up.',
  challenge:'The layout, the enclosure and the firmware all have to work together when the first physical board arrives.',
  work:'I designed circuits and routed PCBs in EasyEDA, generated Gerber files for fabrication and supported assembly and testing. I modeled enclosures in Tinkercad and Fusion 360.',
  detail:'On assembled prototypes, I checked component connections and tested communication with peripherals to isolate hardware and firmware problems.',
  focus:'First power-up'
 },
 {
  name:'Joystick transmitter',album:'transmitter',categories:['Hardware','Robotics'],tags:['ESP32-S3','LoRa','OLED'],
  summary:'A handheld radio prototype with live input readings.',
  work:'I mounted two joysticks, two rotary encoders and an OLED on perfboard around an ESP32-S3. The display lets me see the joystick values and button states while I hold the transmitter.',
  focus:'Radio setup',
  detail:'I used the same display to check the E220 radio configuration separately from the control inputs.'
 },
 {
  name:'Motor controller',album:'controller',categories:['Hardware','Automation'],tags:['ESP32','IBT-2','Wiring'],
  summary:'An ESP32 and motor driver wired into a compact enclosure.',
  work:'I wired an ESP32 development board to an IBT-2 motor driver and fitted the electronics into a small enclosure.',
  focus:'Enclosure layout',
  detail:'The switches sit on the cover. A separate opening leaves the screw terminals accessible with the enclosure closed.'
 },
 {
  name:'Quadcopter assembly',album:'drone',categories:['Robotics','Hardware'],tags:['UAV','Motors','ESC'],
  summary:'A bench build of a four-motor airframe.',
  work:'I assembled the frame and fitted the motors and three-blade propellers. The photo shows the build on my workbench, with the electronic speed controller and motor leads exposed.'
 }
]
const $ = s => document.querySelector(s)
const plus = '<svg aria-hidden="true"><use href="#plus"/></svg>'
const tags = p => '<div class="tags">'+ p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'
const art = p => p.art ? '<img class="art" alt="" width="600" height="316" src="'+p.art+'.svg">' : photoCover(p)
function photoCover(p){
 const [file,,,alt,pos]=projectPhotos[p.album][0]
 return '<img class="art build" loading="lazy" style="object-position:50% '+pos+'%" src="'+photoPath(file)+'" alt="'+alt+'">'
}
function projectMedia(p){
 if(p.art) return art(p)
 const n=projectPhotos[p.album].length
 return '<button class="album" type="button" aria-haspopup="dialog" data-album="'+p.album+'">'+photoCover(p)+'<span><svg aria-hidden="true"><use href="#expandIcon"/></svg>View '+(n===1?'photo':n+' photos')+'</span></button>'
}
$('#cards').innerHTML = projects.map((p,i)=>'<article class="card">'+art(p)+'<div class="caption"><h3><button data-index="'+i+'" aria-haspopup="dialog">'+p.name+plus+'</button></h3><p>'+p.summary+'</p>'+tags(p)+'</div></article>').join('')
$('#airport-story').onclick = () => openProject(projects.findIndex(p=>p.album==='irrigation'))
$('#airport-count').textContent = 'View '+projectPhotos.irrigation.length+' photos'
const modal = $('#detail')
$('#cards').addEventListener('click', e => {
 const b=e.target.closest('button')
 if(!b) return
 openProject(b.dataset.index)
})
function openProject(index){
 const p=projects[index]
 const section = (title,body) => body ? '<h3>'+title+'</h3><p>'+body+'</p>' : ''
 $('#case').innerHTML=projectMedia(p)+'<div class="story"><h2 id="projectTitle">'+p.name+'</h2>'+tags(p)
   +section('The challenge',p.challenge)+section('My contribution',p.work)+section(p.focus,p.detail)
   +(p.art?'<small>Concept illustration</small>':'')+'</div>'
 modal.showModal()
 modal.scrollTop=0
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 $('.filters [aria-pressed=true]').setAttribute('aria-pressed','false')
 b.setAttribute('aria-pressed','true')
 Array.from($('#cards').children).forEach((card,i)=>card.hidden=b.textContent!=='All'&&!projects[i].categories.includes(b.textContent))
})
const menu=$('#menu')
function toggle(open){menu.setAttribute('aria-expanded',String(open));$('#nav').classList.toggle('open',open)}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){toggle(false);menu.focus()}})
const nav=[...document.querySelectorAll('nav a')]
function active(){
 const section=[...document.querySelectorAll('main>section')].filter(s=>s.getBoundingClientRect().top<=160).pop()
 nav.forEach(a=>a.hash==='#'+section?.id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
active()
window.addEventListener('scroll',active,{passive:true})
$('#copy').onclick=async()=>{
 try {await navigator.clipboard.writeText($('.emailrow a').textContent);$('#copied').textContent='Email copied'}
 catch {const r=document.createRange();r.selectNodeContents($('.emailrow a'));const s=getSelection();s.removeAllRanges();s.addRange(r);$('#copied').textContent='Email selected for copying'}
 setTimeout(()=>$('#copied').textContent='',2600)
}

// Each hotspot opens a related case study. Buttons also work with touch and the keyboard.
const components=[
 {name:'STM32 microcontroller',text:'I use firmware to turn a stream of noisy distance readings into a stable water level.',project:0},
 {name:'Programming interface',text:'On my programming fixture, a serial link switches between nine target boards.',project:1},
 {name:'I/O pins',text:'Controller inputs read sensors and outputs drive the motors that move items in SmartBin Pro.',project:2}
]
const pins=[...document.querySelectorAll('.pins button')]
function selectPin(index){
 pins.forEach((pin,i)=>pin.setAttribute('aria-pressed',String(i===index)))
 const part=components[index]
 $('#partInfo strong').textContent=part.name
 $('#partInfo p').textContent=part.text
 $('#partInfo button').textContent=projects[part.project].name+' case study'
 $('#partInfo button').onclick=()=>openProject(part.project)
}
pins.forEach((pin,i)=>pin.addEventListener('click',()=>selectPin(i)))
selectPin(0)

// Fade the trail out completely when the mouse stops. Touch screens need no hover emulation.
const root=document.documentElement
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const motion=$('#motion')
const photo=$('.portrait')
const trail=document.createElement('canvas')
trail.id='trail'
const light=document.createElement('div')
light.className='pointer-light'
for(const layer of [light,trail]){
 layer.setAttribute('aria-hidden','true')
 document.body.append(layer)
}
const paint=trail.getContext('2d')
let enabled=false,showing=false,frame=0,points=[],last=0,rect=null
let x=0,y=0,tx=0,ty=0,dx=0,dy=0
function sizeTrail(){
 const scale=Math.min(devicePixelRatio||1,2)
 trail.width=innerWidth*scale
 trail.height=innerHeight*scale
 paint.setTransform(scale,0,0,scale,0,0)
 rect=null
}
function movePhoto(){
 for(const [name,value] of Object.entries({lx:dx*38,ly:dy*28,px:dx*8,py:dy*5,wx:-dx*16,wy:-dy*12})){
  photo.style.setProperty('--'+name,value.toFixed(2)+'px')
 }
}
function stopTrail(){
 cancelAnimationFrame(frame)
 frame=0
 points=[]
 light.style.opacity='0'
 showing=false
 tx=ty=dx=dy=0
 movePhoto()
 paint.clearRect(0,0,innerWidth,innerHeight)
}
function draw(time){
 frame=0
 const elapsed=Math.max(1,Math.min(60,time-last))
 last=time
 const ease=1-Math.exp(-elapsed/105)
 dx+=(tx-dx)*ease
 dy+=(ty-dy)*ease
 movePhoto()
 paint.clearRect(0,0,innerWidth,innerHeight)
 points=points.filter(p=>time-p.t<380)
 paint.globalCompositeOperation='lighter'
 paint.lineCap='round'
 for(let i=0;i<points.length;i++){
  const p=points[i],age=Math.max(0,time-p.t),fade=1-age/380
  if(i&&p.connect){
   const prev=points[i-1]
   paint.beginPath()
   paint.moveTo(prev.x,prev.y)
   paint.lineTo(p.x,p.y)
   paint.lineWidth=2*fade
   paint.strokeStyle='rgba(74,151,255,'+(.68*fade*fade)+')'
   paint.stroke()
  }
  if(p.spark){
   const a=p.x+p.vx*age,b=p.y+p.vy*age,r=fade*p.r
   paint.fillStyle='rgba(62,138,255,'+.17*fade+')'
   paint.beginPath()
   paint.arc(a,b,4*r,0,Math.PI*2)
   paint.fill()
   paint.fillStyle='rgba(140,227,255,'+fade+')'
   paint.beginPath()
   paint.arc(a,b,r,0,Math.PI*2)
   paint.fill()
  }
 }
 if(points.length||Math.abs(tx-dx)+Math.abs(ty-dy)>.001)frame=requestAnimationFrame(draw)
}
function wake(){if(!frame)frame=requestAnimationFrame(draw)}
function updatePortrait(){
 if(!showing)return
 if(!rect)rect=$('#home').getBoundingClientRect()
 const inside=y>=rect.top&&y<=rect.bottom
 tx=inside?2*x/innerWidth-1:0
 ty=inside?2*(y-rect.top)/rect.height-1:0
 wake()
}
function follow(e){
 if(!enabled||e.pointerType!=='mouse'||document.querySelector('dialog[open]'))return
 const distance=Math.hypot(x-e.clientX,y-e.clientY)
 x=e.clientX
 y=e.clientY
 const t=performance.now()
 const prev=points.at(-1)
 const connect=showing&&prev&&t-prev.t<95&&distance<180
 showing=true
 light.style.opacity='1'
 light.style.transform='translate3d('+(x-180)+'px,'+(y-180)+'px,0)'
 if(!prev||distance>3||t-prev.t>14){
  points.push({x,y,t,connect,spark:!connect||Math.random()<.35,r:1+Math.random()*1.1,vx:(Math.random()-.5)*.095,vy:(Math.random()-.5)*.095})
  if(points.length>64)points.shift()
 }
 const card=e.target.closest('#cards article')
 if(card){
  const bounds=card.getBoundingClientRect()
  card.style.setProperty('--mx',x-bounds.left+'px')
  card.style.setProperty('--my',y-bounds.top+'px')
 }
 updatePortrait()
}
function setMotion(value){
 enabled=value
 root.classList.toggle('motion-off',!value)
 motion.textContent=value?'Motion on':'Motion off'
 motion.setAttribute('aria-pressed',String(value))
 if(!value)stopTrail()
}
function defaultMotion(){
 let off=false
 try{off=localStorage.getItem('portfolio-motion')==='off'}catch{}
 setMotion(!reduce.matches&&!off)
}
motion.onclick=()=>{
 setMotion(!enabled)
 try{localStorage.setItem('portfolio-motion',enabled?'on':'off')}catch{}
}
reduce.addEventListener('change',defaultMotion)
window.addEventListener('resize',sizeTrail)
window.addEventListener('scroll',()=>{rect=null;updatePortrait()},{passive:true})
document.addEventListener('pointermove',follow,{passive:true})
document.documentElement.addEventListener('pointerleave',stopTrail)
window.addEventListener('blur',stopTrail)
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('focusin',stopTrail))
sizeTrail()
defaultMotion()
