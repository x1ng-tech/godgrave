(()=>{
const root=document.documentElement
if(!root.classList.contains('gg-opening'))return
const host=document.createElement('div')
document.body.append(host)
const shadow=host.attachShadow({mode:'open'})
shadow.innerHTML=`<style>
dialog{position:fixed;inset:0;margin:0;padding:0;width:100%;height:100%;max-width:none;max-height:none;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y pinch-zoom;scrollbar-width:none;background:transparent;color:#ffe1b0;border:none;outline:none}
dialog::backdrop{background:transparent}
dialog::-webkit-scrollbar{display:none}
section{height:100%;position:sticky;top:0;pointer-events:none;overflow:hidden}
canvas{width:100%;height:100%;display:block}
p{position:absolute;margin:0;bottom:6%;width:100%;text-align:center;font:17px Forum,serif;letter-spacing:.14em;text-shadow:0 2px 6px black}
p:before{content:'';display:block;margin:0 auto 13px;width:7px;height:7px;transform:rotate(45deg);background:#ffd28b;box-shadow:0 0 11px #ff8c25,4px 4px 0 2px #271215,5px 5px #ffda92}
@media(pointer:coarse){p{font-size:16px}}
</style><dialog aria-label="God Grave. Прокрутите вниз или нажмите Enter, чтобы открыть мир"><section><canvas></canvas><p>Прокрутите вниз</p></section><div style="height:clamp(280px,44dvh,420px)"></div></dialog>`
const dialog=shadow.querySelector('dialog'),hint=shadow.querySelector('p')
if(matchMedia('(pointer:coarse)').matches)hint.textContent='Проведите вверх'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const controller=new AbortController(),signal=controller.signal
let done=false,frame=0,progress=0,prev=0,auto=false
function finish(){
 if(done)return
 done=true;controller.abort();cancelAnimationFrame(frame)
 dialog.close();host.remove();root.classList.remove('gg-opening','gg-ready')
 const url=new URL(location.href);url.searchParams.delete('intro')
 try{history.replaceState(history.state,'',url.href)}catch{}
}
const fail=setTimeout(()=>{if(!root.classList.contains('gg-ready'))finish()},8000)
try{
const screen=shadow.querySelector('canvas'),out=screen.getContext('2d')
const c=document.createElement('canvas'),ctx=c.getContext('2d')
const bg=new Image(),logo=new Image(),step=-10000
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
let w,h,d,fire,halo,time=0
function poly(color,...points){
 ctx.fillStyle=color;ctx.beginPath()
 points.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fill()
}
function glow(x,y,r,color){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent')
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function guard(t){
 const stride=Math.min(1,(t-step)/620),lift=Math.sin(Math.PI*stride),turn=Math.max(0,Math.sin(t/3400))**12
 const breeze=Math.sin(t/620)*4+Math.sin(t/257)*2
 ctx.save()
 // The foot on the ledge bears the weight while the other boot lifts.
 if(lift>.01){
 ctx.drawImage(bg,770,400,17,36,725,402,17,36)
 ctx.drawImage(bg,727,399,15,37,727-3*lift,399-9*lift,15,37)
 ctx.translate(-2*lift,-4*lift)
 ctx.drawImage(bg,717,303,59,101,717,303,59,101)
 }
 ctx.save();ctx.translate(745,305);ctx.rotate(-.16*turn)
 ctx.drawImage(bg,734,282,22,24,-11,-23,22,24);ctx.restore()
 for(let n=0;n<12;n++){
 const f=((t+n*49)%4700)/1900
 if(f<1){ctx.globalAlpha=.38*Math.sin(f*Math.PI);glow(737-46*f,298-14*f+Math.sin(n)*f*6,3+f*10,'#e1cfcc')}
 }
 ctx.globalAlpha=1
 // Torn mantle with separate pleats, pinned at the pauldrons.
 const x=696+breeze+lift*6,y=399+breeze*.6
 poly('#190e18',[732,310],[758,310],[752,348],[748,406],[737,402],[732,410],[721,399],[712,404],[x,y-8],[712,367])
 poly('#41212a',[732,311],[747,321],[729,330],[716,367],[x,y-8],[711,362])
 poly('#301620',[748,326],[736,362],[732,408],[723,393],[712,403],[728+breeze,358])
 poly('#120d16',[745,326],[725,359],[x+10,y-4],[717,377])
 poly('#804638',[732,312],[743,320],[734,318],[723,342])
 poly('#623335',[x,y-8],[712,401],[721,396],[712,404])
 ctx.drawImage(bg,740,313,16,14,740,313,16,14)
 ctx.restore()
}
function horizon(t,span){
 const phase=t%125000,k=Math.floor(phase/25000),u=(phase%25000-5500)/[2300,16000,12500,8000,13000][k]
 if(u<0||u>1)return
 ctx.save();ctx.globalAlpha=Math.sin(u*Math.PI)
 if(span<740&&k!==3){
 // Bring the sky events into the upper strip above the crest.
 const f=span/850
 ctx.translate(512+(k===4 ? .27 : -.32)*span, k===1?258:65)
 ctx.scale(f,f);ctx.translate(-[350,320,180,0,795][k],-[135,258,94,0,100][k])
 }
 if(k===0){
 glow(346,190,168,'#f3817288')
 poly('#ffb197',[370,89],[345,159],[356,154],[329,229],[350,160],[340,164])
 }else if(k===1){
 for(let i=0;i<7;i++){
 const x=290+u*156-i*14,y=258+Math.sin(i)*3
 poly('#1d1320',[x-4,y],[x-3,y-6],[x+2,y-8],[x+5,y],[x+2,y-2])
 glow(x+4,y-4,6,'#ed803c');ctx.fillStyle='#ffcb85';ctx.fillRect(x+4,y-5,1.8,1.8)
 }
 }else if(k===2){
 ctx.translate(74+u*265,92+Math.sin(5*u)*13)
 ctx.fillStyle='#1c10235c';ctx.beginPath();ctx.moveTo(-182,-14)
 ctx.bezierCurveTo(-75,45,-45,-56,46,-7);ctx.lineTo(27,-28);ctx.lineTo(76,6)
 ctx.quadraticCurveTo(49,25,11,19);ctx.lineTo(-34,55);ctx.lineTo(-13,15);ctx.quadraticCurveTo(-97,40,-182,-14);ctx.fill()
 }else if(k===3){
 for(let i=0;i<520;i++){
 const x=(i*131+u*2300)%1060,y=i*67%576+12*Math.sin(i+u*16)
 poly('#f7d8bd66',[x,y],[x+10,y-3],[x+3,y+1])
 }
 }else{
 glow(795,100,98,'#fa985d');ctx.fillStyle='#ffdc96';ctx.beginPath();ctx.arc(795,100,37,0,7);ctx.fill()
 ctx.fillStyle='#211523';ctx.beginPath();ctx.arc(790+u*10,100,36,0,7);ctx.fill()
 ctx.fillStyle='#160c204d';ctx.fillRect(0,0,1024,576)
 }
 ctx.restore()
}

function layer(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h;return el
}
// Only warm mineral seams brighter than the nearby rock conduct the fire.
function minerals(){
 fire=layer(1024,576)
 const a=fire.getContext('2d')
 a.drawImage(bg,0,0)
 const pixels=a.getImageData(0,0,1024,576),data=pixels.data
 for(let i=0;i<data.length;i+=4){
  const x=i/4%1024,y=Math.floor(i/4096),r=data[i],b=data[i+2]
  let heat=clamp((r-b-7)/37)*clamp((r-41)/49)*smooth((y-260)/35)
  if(x>708&&x<779&&y<440)heat=0
  data[i]=255;data[i+1]=60+heat*140;data[i+2]=heat*94;data[i+3]=255*heat**.72
 }
 a.putImageData(pixels,0,0)
 halo=layer(1024,576)
 const g=halo.getContext('2d')
 for(const radius of [3,13,28]){
  g.filter='blur('+radius+'px)'
  g.drawImage(fire,0,0)
 }
}
function resize(){
 d=Math.min(devicePixelRatio,1.5,1900/dialog.clientWidth)
 w=c.width=screen.width=Math.round(dialog.clientWidth*d)
 h=c.height=screen.height=Math.round(dialog.clientHeight*d)
}
function scene(p){
 const s=Math.max(w/1024,h/576),left=(w-1024*s)/2
 const lit=smooth(p/.37)
 ctx.save();ctx.translate(left,(h-576*s)/2);ctx.scale(s,s)
 ctx.drawImage(bg,0,0)
 if(!reduced.matches)horizon(time,w/s)
 if(lit){
  ctx.save()
  const wave=ctx.createLinearGradient(0,0,0,576)
  const edge=clamp(1.12-p*1.35)
  wave.addColorStop(clamp(edge-.105),'transparent');wave.addColorStop(clamp(edge+.105),'#ff4400')
  ctx.globalCompositeOperation='lighter'
  ctx.globalAlpha=lit*.63
  ctx.drawImage(halo,0,0)
  ctx.globalAlpha=lit*.78;ctx.drawImage(fire,0,0)
  ctx.save();ctx.beginPath();ctx.rect(0,edge*576,1024,576);ctx.clip()
  ctx.globalAlpha=lit*.38;ctx.drawImage(halo,0,0);ctx.drawImage(fire,0,0)
  ctx.restore()
  ctx.globalAlpha=lit*.08;ctx.fillStyle=wave;ctx.fillRect(0,0,1024,576)
  ctx.restore()
 }
 if(left+778*s>w){
  const scale=Math.min(.76,w/s/540),x=(w-left)/s-65*scale
  if(left+709*s<w)ctx.drawImage(bg,610,276,88,157,704,276,88,157)
  ctx.translate(x-745*scale,292-283*scale);ctx.scale(scale,scale)
  ctx.save();ctx.beginPath();ctx.moveTo(736,280);ctx.lineTo(755,280);ctx.lineTo(784,333);ctx.lineTo(767,422);ctx.lineTo(829,453);ctx.lineTo(820,507);ctx.lineTo(676,507);ctx.lineTo(681,440);ctx.lineTo(720,420);ctx.lineTo(709,324);ctx.clip();ctx.drawImage(bg,0,0);ctx.restore()
 }
 guard(time);ctx.restore()
 const shade=ctx.createLinearGradient(0,0,0,h)
 shade.addColorStop(0,'#10081877');shade.addColorStop(.42,'#11051212');shade.addColorStop(.77,'#19061322');shade.addColorStop(1,'#08050bd9')
 ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
 for(let i=0;i<60+lit*150;i++){
  const yy=h-((i*73+time*(.008+i%4*.006))%h)
  ctx.fillStyle=i%4?'#ef844d9c':'#ffe3a3cd'
  ctx.fillRect((i*179+Math.sin(yy/56+i)*14)%w,yy,d*(1+i%2),d)
 }
}

// Outer profile of the cathedral, measured in fractions of the square crest.
const profile=[[-.04,0],[0,.105],[.055,.23],[.14,.32],[.24,.39],[.38,.435],[.46,.47],[.57,.49],[.67,.51],[.71,.51],[.79,.46],[.85,.44],[.89,.30],[.92,.09],[1,.034],[1.045,0]]
function edge(dir){
 const size=Math.min(.87*w,.54*h,620*d),top=h*.36-size/2
 const path=new Path2D()
 path.moveTo(w/2,h+2)
 for(let i=0;i<=320;i++){
  const u=i/320,y=h*(1-u),t=(y-top)/size
  const j=profile.findIndex(([v])=>v>=t)
  let radius=0
  if(j>0){
   const [a,r]=profile[j-1],[b,q]=profile[j]
   radius=(r+(q-r)*(t-a)/(b-a))*size
  }
  const split=smooth(radius/(size*.065))
  const rock=.026*Math.sin(16*u)+.011*Math.sin(47*u)+.005*Math.sin(139*u)
  const chip=.003*Math.sin(978*u)+.003*Math.sin(387*u)
  const rim=dir*(radius+size*(.023+.011*Math.sin(87*u+dir)+.008*Math.sin(192*u)+.006*Math.sin(256*u+dir)))
  path.lineTo(w/2+rim*split+Math.min(w,h)*(chip+rock*(1-split)),y)
 }
 path.lineTo(w/2,-2)
 return path
}
function vein(path,wide){
 out.lineJoin='round'
 const core=out.createLinearGradient(0,0,0,h)
 for(const [y,color] of [[0,'#976739'],[.24,'#d7ad64'],[.46,'#b58246'],[.62,'#f1cb85'],[.78,'#b78d50'],[.94,'#767159'],[1,'#765f36']])core.addColorStop(y,color)
 out.shadowColor='#c75b20aa'
 for(const [color,size,blur] of [['#733f2c65',wide?17:9,13],['#a75728ac',wide?10:5,6],['#bc7838',wide?6:3,3],[core,wide?3.8:1.9,1]]){
  out.strokeStyle=color;out.lineWidth=size*d;out.shadowBlur=blur*d;out.stroke(path)
 }
}
function tear(p){
 drawEdges(p)
 const fade=smooth((p-.52)/.19)
 if(fade>=1)return
 const size=Math.min(.87*w,.54*h,620*d),y=h*.36-size/2
 out.save()
 out.globalAlpha=1-fade
 out.shadowBlur=14*d;out.shadowColor='#08040b'
 out.drawImage(logo,(w-size)/2,y,size,size)
 out.shadowBlur=0
 const r=size*(.033+.04*smooth(p/.37)),cy=y+size*.333
 const light=out.createRadialGradient(w/2,cy,0,w/2,cy,r)
 light.addColorStop(0,'#ff3e0a');light.addColorStop(1,'#ff3e0a00')
 out.globalCompositeOperation='lighter'
 out.globalAlpha=(1-fade)*(.4+.2*Math.sin(time/1300)+.4*smooth(p/.37))
 out.fillStyle=light;out.fillRect(w/2-r,cy-r,r*2,r*2)
 out.restore()
}
function drawEdges(p){
 out.clearRect(0,0,w,h)
 if(reduced.matches||p<=0){
  out.globalAlpha=reduced.matches?1-smooth(p):1
  out.drawImage(c,0,0);out.globalAlpha=1;return
 }
 const reach=clamp(p/.54)**.78,open=smooth((p-.54)/.46)
 const left=edge(-1),right=edge(1)
 if(!open){
  out.drawImage(c,0,0)
  out.save()
  out.beginPath();out.rect(0,h*(1-reach),w,h);out.clip()
  const pair=new Path2D(left);pair.addPath(right)
  vein(pair,false)
  out.restore()
  return
 }
 // The central fragment stays still as the two sides separate.
 if(p<.71){
  const island=new Path2D(left);island.addPath(right)
  out.save();out.clip(island,'evenodd')
  out.globalAlpha=1-smooth((p-.54)/.17)
  out.drawImage(c,0,0);out.restore()
 }
 for(const dir of [-1,1]){
  const ridge=dir<0?left:right
  const mask=new Path2D(ridge)
  mask.lineTo(dir<0?-2:w+2,-2);mask.lineTo(dir<0?-2:w+2,h+2);mask.closePath()
  out.save()
  out.translate(dir*w*.71*open,-h*.015*open)
  out.translate(w/2,0);out.rotate(-dir*open*.09);out.translate(-w/2,0)
  out.fillStyle='#10080a';out.shadowBlur=22*d;out.shadowColor='#080509';out.fill(mask);out.shadowBlur=0
  out.clip(mask);out.drawImage(c,0,0)
  out.beginPath();out.rect(0,h*(1-reach),w,h);out.clip()
  vein(ridge,true)
  out.restore()
 }
}
function tick(now){
 if(done)return
 const dt=Math.min(70,now-prev)
 if(dt<16&&!reduced.matches){frame=requestAnimationFrame(tick);return}
 prev=now
 if(!reduced.matches)time+=dt
 const target=auto?1:clamp(dialog.scrollTop/Math.max(1,dialog.scrollHeight-dialog.clientHeight-1))
 progress=reduced.matches?target:progress+Math.sign(target-progress)*Math.min(Math.abs(target-progress),dt/630)
 hint.style.opacity=1-smooth(progress/.18)
 scene(progress);tear(progress)
 if(progress>=.999){finish();return}
 if(!reduced.matches)frame=requestAnimationFrame(tick)
}
function update(){if(reduced.matches){cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)}}
function key(e){
 if(!['ArrowDown','ArrowUp','PageDown','PageUp',' ','Enter','Escape','End','Home'].includes(e.key))return
 e.preventDefault();e.stopImmediatePropagation()
 if(e.key==='Escape'){finish();return}
 auto=['Enter','End',' ','PageDown'].includes(e.key)
 if(!auto)dialog.scrollTop+=e.key==='ArrowDown'?130:e.key==='ArrowUp'?-130:-2000
 update()
}
bg.src='data:image/webp;base64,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';logo.src='images/god-grave.png'
Promise.all([bg.decode(),logo.decode()]).then(()=>{
 if(done)return
 minerals();dialog.showModal();resize();scene(0);tear(0)
 root.classList.add('gg-ready');clearTimeout(fail)
 window.addEventListener('keydown',key,{capture:true,signal})
 window.addEventListener('hashchange',finish,{signal})
 window.addEventListener('resize',()=>{resize();scene(progress);tear(progress)},{signal})
 dialog.addEventListener('scroll',update,{signal})
 dialog.addEventListener('cancel',finish,{signal})
 reduced.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)},{signal})
 frame=requestAnimationFrame(tick)
}).catch(e=>{finish();console.error(e)})
}catch(e){finish();console.error(e)}
})()

