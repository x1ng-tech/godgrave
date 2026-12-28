const motion=matchMedia('(prefers-reduced-motion: reduce)')
let time=0, step=-10000, last=0
function resize(){
 c.width=Math.round(c.clientWidth/2);c.height=Math.round(c.clientHeight/2);draw(time)
}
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
function draw(t){
 if(!bg.naturalWidth)return
 const w=c.width,h=c.height,s=Math.max(w/1024,h/576),left=(w-1024*s)/2
 ctx.save();ctx.translate(left,(h-576*s)/2);ctx.scale(s,s)
 ctx.drawImage(bg,0,0)
 horizon(t,w/s)
 if(left+778*s>w){
 // Keep the entire rock visible on portrait screens.
 const scale=Math.min(.76,w/s/540),x=(w-left)/s-65*scale
 ctx.drawImage(bg,610,276,88,157,704,276,88,157)
 ctx.translate(x-745*scale,292-283*scale);ctx.scale(scale,scale)
 ctx.save();ctx.beginPath();ctx.moveTo(736,280);ctx.lineTo(755,280);ctx.lineTo(784,333);ctx.lineTo(767,422);ctx.lineTo(829,453);ctx.lineTo(820,507);ctx.lineTo(676,507);ctx.lineTo(681,440);ctx.lineTo(720,420);ctx.lineTo(709,324);ctx.clip();ctx.drawImage(bg,0,0);ctx.restore()
 }
 guard(t);ctx.restore()
 for(let i=0;i<90;i++){
 const y=(h*2-(i*83+t*(.002+i%7*.001))%h)%h,x=(i*179+Math.sin(y/25+i)*7)%w
 ctx.fillStyle=i%4?'#ef844d8a':'#ffe3a3b0';ctx.fillRect(Math.floor(x),Math.floor(y),i%7===0?2:1,1)
 }
}
function tick(now){
 if(document.hidden||paused()){last=0;return}
 if(now-last>40){time+=Math.min(70,now-last);last=now;draw(time)}
 requestAnimationFrame(tick)
}
function restart(){if(!last&&!document.hidden&&!paused()){last=performance.now();requestAnimationFrame(tick)}}
bg.onload=()=>{resize();restart()};window.onresize=resize
document.addEventListener('visibilitychange',restart)
