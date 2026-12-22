import {defaults,setLocale,cleanName,baseName,english} from './language.mjs'
import {melty} from '/_melty/sdk.js'
import {Patrol} from './patrol.mjs'
export {melty}
const modes=[['base','ورود به پایگاه','از میز فرماندهی مأموریت بگیر'],['drive','رانندگی با لانچر','از سالن لانچرها راهی تونل شو'],['jeep','گردش با جیپ','جادهٔ حلقه‌ای دره را کشف کن'],['field','میدان تمرین','زمان روز و تجهیزات را انتخاب کن']]
if(location.protocol!=='file:')modes.push(['patrol','گشت گروهی','گشت دره با حداکثر چهار راننده'])
const fa=n=>String(n).replace(/\d/g,v=>'۰۱۲۳۴۵۶۷۸۹'[v])
const convoyControls=[
 ['رانندگی','W A S D'],['ترمز دستی','Space'],['نقشه','M'],['علامت به گروه','P'],['دوربین','V'],['بازگشت به مسیر','Backspace'],['منوی گروه','Esc']
]
const controls=[
  ['حرکت و رانندگی','W A S D'],['دویدن','Shift'],['تعامل، سوار و پیاده شدن','E'],['چرخش و زوم','ماوس'],['فاصلهٔ دوربین','V'],['آسانسور','L'],['جیپ پشتیبان','J'],['نقشهٔ عملیات','M'],['جزئیات مأموریت','Tab'],['نمای بعدی','N'],['پایش پایگاه‌ها','K'],['ترمز دستی یا خروج از نما','Space'],['شتاب زمان پرواز','T'],['توقف','Esc']
]
let hostMuted=false, muted=true
export function setVolume(g){
  if(g?.audio?.master)g.audio.master.gain.setTargetAtTime(muted||hostMuted||g.mode==='paused'?0:g.pref.sound*.008,g.audio.ctx.currentTime,.025)
}
const achieved=new Set()
export function reward(key){
 if(!achieved.has(key)){achieved.add(key);melty.achievements.unlock(key).catch(()=>achieved.delete(key))}
}
const ops={best:{},alert:0}
export const book={
 async load(){
   const r=await melty.save.get('flightbook')
   if(r?.ok&&r.value.exists)Object.assign(ops,r.value.data)
   try{ops.best={...JSON.parse(localStorage.mc_best||'{}'),...ops.best}}catch{}
   return ops
 },
 write(best,alert){
   ops.best=best
   ops.alert=alert
   clearTimeout(ops.clock)
   const store=()=>melty.save.set({best:ops.best,alert:ops.alert},{slot:'flightbook'})
   if(!ops.lastWrite||Date.now()-ops.lastWrite>2100){ops.lastWrite=Date.now();store()}
   else ops.clock=setTimeout(()=>{ops.lastWrite=Date.now();store()},2150)
 }
}
export async function firstFrame(ui,options,begin,readGame,kit){
 const root=ui.el.menu
 const p=options
 const controlsScreen=ui.el.help=document.createElement('aside')
 controlsScreen.className='sheet hidden'; controlsScreen.id='help'
 const settings=ui.el.settings=document.createElement('aside')
 settings.className='sheet hidden';settings.id='settings'
 document.querySelector('#ui').append(controlsScreen,settings)
 const fields={language:'language',baseName:'baseName',quality:'q',camera:'camera',shake:'shake',volume:'sound',sensitivity:'mouse'}
 const renderSettings=()=>{
   const block=controlsScreen
   block.innerHTML='<div><h2>راهنمای کنترل</h2><div class="keys">'+(readGame()?.patrol?convoyControls:controls).map(([t,k])=>'<span>'+t+'</span><kbd dir="ltr">'+k+'</kbd>').join('')+'</div><button data-return>بازگشت</button></div>'
   settings.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="settingHead">
    <h2 id="settingHead">تنظیمات</h2>
    <label for="language">زبان بازی<select id="language" dir="auto" translate="no"><option value="fa">فارسی</option><option value="en">English</option></select></label>
    <label for="baseName">نام پایگاه<input id="baseName" type="text" maxlength="24" autocomplete="off" spellcheck="false" dir="auto" translate="no"></label>
    <label for="quality">کیفیت تصویر<select id="quality"><option value="auto">خودکار</option><option value="ultra">خیلی زیاد</option><option value="high">زیاد</option><option value="medium">متوسط</option><option value="low">کم</option></select></label>
    <p id="qualityInfo" translate="no"></p>
    <label for="camera">دوربین پیاده<select id="camera"><option value="shoulder">روی شانه</option><option value="classic">کلاسیک</option></select></label>
    ${[['shake','لرزش دوربین',0,100],['volume','صدای بازی',0,100],['sensitivity','حساسیت ماوس',30,175]].map(([id,name,min,max])=>'<label for="'+id+'">'+name+'<span class="rangeRow" dir="ltr"><input id="'+id+'" type="range" min="'+min+'" max="'+max+'"><output for="'+id+'"></output></span></label>').join('')}
    <div class="setActions"><button data-return>ذخیره و بازگشت</button><button data-reset>تنظیمات اولیه</button></div>
   </div>`
   for(const page of [block,settings])page.querySelector('[data-return]').onclick=()=>back()
   settings.querySelector('[data-reset]').onclick=()=>{Object.assign(p,defaults);apply();sync()}
   for(const [id,prop] of Object.entries(fields)){
    const el=settings.querySelector('#'+id)
    el.oninput=()=>{
     p[prop]=el.type==='range'? +el.value:el.id==='baseName'?cleanName(el.value):el.value
     apply()
    }
    if(id==='baseName'){
     el.onchange=()=>{p.baseName=cleanName(el.value);el.value=p.baseName;apply()}
     el.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();back()}}
    }
   }
 }
 const sync=()=>{
   for(const [id,prop] of Object.entries(fields))settings.querySelector('#'+id).value=p[prop]
   feedback()
 }
 const feedback=()=>{
   const view=english()
   settings.querySelector('#baseName').placeholder=view?'Mountain Base':'پایگاه کوهستان'
   const text={
    auto:['تنظیم خودکار وضوح برای حفظ سرعت بازی','Adaptive resolution for smooth play'],
    low:['وضوح ۶۲٪  ·  بدون سایه‌های پویا','62% resolution  ·  Dynamic shadows off'],
    medium:['وضوح ۸۵٪  ·  سایه‌های پویا','85% resolution  ·  Dynamic shadows'],
    high:['وضوح ۱۰۰٪  ·  سایه‌های دقیق و لبه‌های نرم','100% resolution  ·  Fine shadows and antialiasing'],
    ultra:['وضوح ۱۲۰٪  ·  بیشترین جزئیات زمین و سایه‌ها','120% resolution  ·  Maximum terrain and shadow detail']
   }
   settings.querySelector('#qualityInfo').textContent=text[p.q][view?1:0]
   for(const out of settings.querySelectorAll('output')){
    const v=p[fields[out.getAttribute('for')]]
    out.textContent=view?v+'%':fa(v)+'٪'
   }
 }
 const apply=()=>{
   try{localStorage.skyPref=JSON.stringify(p)}catch{}
   setLocale(p);feedback()
   const g=readGame()
   if(!g)return
   if(g.parts.selected.camera!==p.camera&&kit.choices.camera.includes(p.camera))g.parts.swap('camera',p.camera)
   if(g.quality!==p.q)g.setQuality(p.q)
   setVolume(g)
 }

 let page=null,opener=null,waiting=false
 let pendingRoom=0
 const back=()=>{pendingRoom++;page?.classList.add('hidden');page=null;opener?.focus({preventScroll:true})}
 const open=(el,button)=>{if(el===controlsScreen)renderSettings();page=el;opener=button;el.classList.remove('hidden');sync();page.querySelector('select,button')?.focus()}
 renderSettings()
 root.innerHTML='<img class="cover" alt="" src="assets/cover.webp"><div class="start"><h1 class="brand" dir="rtl"><span>آسمانِ</span><span>آتش</span></h1><nav>'+
 modes.map(([name,t,d])=>'<button data-mode="'+name+'" title="'+d+'">'+t+'</button>').join('')+'</nav></div><footer><div><button data-opt="settings">تنظیمات</button><button data-opt="help">راهنمای کنترل</button></div><div class="meta"><i></i><b dir="auto" data-base></b></div></footer>'
 const start=root.querySelector('[data-mode=base]');start.id='startBtn'
 const pause=ui.el.pause
 pause.innerHTML='<section><div class="pshead"><b class="brand">آسمانِ آتش</b><div class="pauseSide"><strong data-base dir="auto"></strong><span id="pauseZone"></span></div></div><div class="pauseList"><button id="resumeBtn">ادامهٔ بازی</button><button data-opt="help">راهنمای کنترل</button><button data-opt="settings">تنظیمات</button><button id="restart">شروع دوباره</button><button id="toMenu">منوی اصلی</button><button id="exit" aria-label="Close Game">بستن بازی</button></div><article id="wingPanel" hidden><h3>رانندگان گشت</h3><div class="wingList"></div><div class="roomCode" dir="ltr"></div><span class="invite" dir="ltr"></span><button class="copyWing">کپی پیوند دعوت</button></article></section>'
 const returnToTitle=()=>{const g=readGame();g?.patrol?.leave();g?.input.unlock();setVolume(g)
   if(melty.invite.code){try{sessionStorage.setItem('wingReturn',melty.invite.code)}catch{}}
   location.reload()}
 pause.querySelector('#exit').onclick=()=>{if(melty.env?.melty){readGame()?.patrol?.leave();melty.close()}else returnToTitle()}
 pause.querySelector('#toMenu').onclick=returnToTitle
 pause.querySelector('#restart').onclick=()=>{const g=readGame();g.resetSession();g.resume();if(!g.uiMode)g.input.lock()}
 pause.querySelector('#resumeBtn').onclick=()=>{const g=readGame();g.resume();if(!g.uiMode)g.input.lock()}
 document.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>open(ui.el[b.dataset.opt],b))
 const wing=document.createElement('aside')
 wing.id='wing';wing.className='sheet hidden'
 wing.innerHTML='<div><h2>گشت گروهی</h2><p>تا چهار راننده، هشت ایستگاه در دره. برای ثبت عبور مشترک، در فاصلهٔ ۲۵ متری ایستگاه کنار هم رانندگی کنید.</p><button id="createWing">ساخت گروه خصوصی</button><form><label>کد گروه<input id="wingCode" dir="ltr" placeholder="ABC123" maxlength="8" inputmode="text" autocapitalize="characters" autocomplete="off" spellcheck="false"></label><button id="joinWing" type="submit">پیوستن به گروه</button></form><p class="wingMessage" role="status"></p><button data-return>بازگشت</button></div>'
 document.querySelector('#ui').append(wing)
 setLocale(p);sync()
 const wingButton=root.querySelector('[data-mode=patrol]')
 const code=wing.querySelector('input')
 const msg=wing.querySelector('.wingMessage')
 const busy=v=>{for(const b of wing.querySelectorAll('button:not([data-return]),input'))b.disabled=v}
 const play=async(entry,room)=>{
   if(waiting||root.inert||readGame()?.mode!=='ready'){room?.close();return}
   waiting=true;muted=false
   root.classList.add('depart')
   ui.showLoading()
   try{
    if(room){
      const g=readGame()
      g.patrol=new Patrol(g,room)
      pause.querySelector('#restart').textContent='بازگشت به مسیر'
    }
    await begin(entry)
    root.classList.add('hidden')
    ui.hideLoading()
   }catch(e){console.error(e);ui.progress(0,'ورود ممکن نشد. برای تلاش دوباره کلیک کن.');ui.el.loading.style.pointerEvents='auto';ui.el.loading.onclick=returnToTitle}
 }
 const join=async requested=>{
   const serial=++pendingRoom
   busy(true)
   msg.textContent=requested?'در حال پیوستن به گروه…':'در حال ساخت گروه خصوصی…'
   const res=await melty.net.join(requested?{room:requested,maxPlayers:4}:{maxPlayers:4,visibility:'private',meta:{mode:'patrol'}})
   if(serial!==pendingRoom){if(res.ok)res.value.close();return}
   busy(false)
   if(!res.ok){
    msg.textContent=({signed_out:'برای بازی با دوستان وارد حساب Melty شو. حالت‌های تک‌نفره در منوی اصلی در دسترس‌اند.',room_full:'هر چهار جایگاه پر شده.',room_not_found:'این کد پیدا نشد. کد گروه را دوباره بررسی کن.'})[res.error]||'اتصال به گروه ممکن نشد. دوباره تلاش کن یا از منوی اصلی تنها بازی کن.'
    return
   }
   back();await play('patrol',res.value)
 }
 wing.querySelector('[data-return]').onclick=back
 wing.querySelector('#createWing').onclick=()=>join(null)
 wing.querySelector('form').onsubmit=e=>{
   e.preventDefault()
   const key=code.value.trim().toUpperCase().replace(/[\s-]/g,'')
   if(!/^[A-Z0-9]{6}$/.test(key)){msg.textContent='کد باید شش حرف یا عدد انگلیسی باشد.';code.focus();return}
   join(key)
 }
 const showWing=()=>{busy(false);msg.textContent='';open(wing,wingButton)}
 root.querySelectorAll('nav button').forEach(b=>b.onclick=()=>b===wingButton?showWing():play(b.dataset.mode))
 ui.startInvite=()=>{
   if(!wingButton||!melty.invite.code)return
   try{if(sessionStorage.getItem('wingReturn')===melty.invite.code){sessionStorage.removeItem('wingReturn');return}}catch{}
   showWing();join(melty.invite.code)
 }
 const moveFocus=(panel,d)=>{
   const items=[...panel.querySelectorAll('button:not([disabled])')]
   const i=items.indexOf(document.activeElement)
   items[(i+d+items.length)%items.length]?.focus()
 }
 window.addEventListener('keydown',e=>{
   const g=readGame()
   if(page){
    if(e.code==='Escape'||(e.code==='Enter'&&e.target.id==='baseName'&&!e.isComposing)){e.preventDefault();back()}
    e.stopImmediatePropagation();return
   }
   const title=!waiting&&(!g||g.mode==='ready'||g.mode==='boot')
   const paused=g?.mode==='paused'
   if(title||paused){
     if(e.code==='Escape'&&paused){e.preventDefault();pause.querySelector('#resumeBtn').click()}
     else if(e.code==='ArrowDown'||e.code==='ArrowUp'){
       e.preventDefault();moveFocus(paused?pause:root,e.code==='ArrowDown'?1:-1)
     }else if(e.code==='Enter'&&!(document.activeElement instanceof HTMLButtonElement)){
       e.preventDefault();(title?start:pause.querySelector('#resumeBtn')).click()
     }
     e.stopImmediatePropagation()
   }else if(g?.mode==='play'&&e.code==='Escape'&&(!g.uiMode)){
     e.stopImmediatePropagation();e.preventDefault()
     g.pause();g.input.unlock()
   }
 },true)
 melty.onMute(x=>{hostMuted=x;setVolume(readGame())})
 melty.onPause(x=>{if(x){const g=readGame();if(g?.mode==='play'&&(!g.uiMode)){g.pause();g.input.unlock()}}})
 ui.hideLoading()
 root.classList.remove('hidden')
 await Promise.all([document.fonts.ready,...[...document.images].map(img=>img.decode())])
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 start.focus({preventScroll:true})
}
export function onPause(g){
 document.querySelector('#pauseZone').textContent=(g.patrol?'گشت گروهی':g.mission?.title||(g.entry==='jeep'?'گردش با جیپ':'مرکز فرماندهی'))+'    /    '+fa(Math.floor(g.tod))+':'+fa(String(Math.floor(g.tod*60)%60).padStart(2,'0'))
 g.input.endFrame();g.input.buttons.clear()
 document.querySelector('#resumeBtn').focus({preventScroll:true})
 setVolume(g)
}
export function placePlayer(g,mode) {
 g.entry=mode
 if(mode==='drive'){
   g.takeMission(0)
   const tel=g.tels[0]
   tel.place(0,-267,0);g.board0(tel)
   g.cam.yaw=Math.PI-.25;g.cam.pitch=.254;g.cam.idle=0
 }else if(mode==='jeep'||mode==='patrol'){
   g.tripLeg=0;g.tod=16.4
   g.jeep.place(-2.8,22,0);g.board0(g.jeep)
   g.cam.yaw=Math.PI;g.cam.pitch=.23;g.cam.idle=0
   if(g.patrol){g.todFrozen=true;g.patrol.form()}
 }else if(mode==='field'){
   g.openSandbox()
 }else{
   g.tod=16.75
   g.player.place(0,-400.6,Math.PI)
   g.cam.pitch=.135
   g.ui.radio('فرماندهی','پروندهٔ مأموریت روی میز روبه‌روست.',4400)
 }
 g.cam.snap()
 g.cam.userDist=1
 g.inside=mode==='jeep'||mode==='patrol'?0:1
}
