const get=k=>{try{return localStorage.getItem(k)}catch{}}
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const paused=()=>q('main').classList.contains('still')
function motionState(stop){
 q('main').classList.toggle('still',stop)
 q('#pause').setAttribute('aria-pressed',stop)
 if(!stop)restart()
}
q('#pause').onclick=()=>{set('gg-still',paused()?'0':'1');motionState(!paused())}
motionState(motion.matches||get('gg-still')==='1')
motion.onchange=()=>motionState(motion.matches||get('gg-still')==='1')
const audio=q('audio'),sound=q('#sound')
function markSound(v){sound.setAttribute('aria-pressed',v);sound.title=v?'Выключить звук':'Включить звук'}
async function play(){
 if(document.hidden||get('gg-audio')!=='1')return
 audio.volume=.34
 try{await audio.play();markSound(!audio.paused)}catch{markSound(false)}
}
sound.onclick=()=>{
 if(!audio.paused){set('gg-audio','0');audio.pause();markSound(false)}
 else{set('gg-audio','1');play()}
}
document.addEventListener('visibilitychange',()=>document.hidden?audio.pause():play())
window.addEventListener('pageshow',play)
document.addEventListener('click',e=>{if(!sound.contains(e.target)&&audio.paused)play()})
q('.crest').onclick=()=>q('#start').click()
function refresh(){
 let h
 try{h=JSON.parse(get('gg-hero'))}catch{}
 const name=typeof h?.name==='string'&&h.name.trim(),cls=classes[h?.cls]
 q('#resume')?.remove()
 if(name&&typeof cls==='string'&&!h.draft&&h.stats&&h.origin&&h.sub&&h.lvl>=1&&h.lvl<=15&&h.ready!==false){
 const a=document.createElement('a'),info=document.createElement('small')
 a.href='book.html?resume=1#konstruktor';a.id='resume';a.textContent='Продолжить'
 const hero=document.createElement('span')
 hero.textContent=name
 info.append(hero,cls+' · Возвышение '+h.lvl)
 info.title=name+' · '+cls+' · Возвышение '+h.lvl
 a.append(info);q('nav').prepend(a)
 }
 items=[...document.querySelectorAll('nav>*')]
 items.forEach((a,i)=>{a.onmouseenter=a.onfocus=()=>select(i)})
 select(0)
}
refresh()
window.addEventListener('pageshow',e=>{if(e.persisted)refresh()})
window.addEventListener('storage',e=>{if(!e.key||['gg-hero'].includes(e.key))refresh()})



bg.src='images/img_1.webp'
