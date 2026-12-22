import {phrases} from './english.mjs'

export const defaults=Object.freeze({language:'fa',baseName:'',q:'auto',camera:'shoulder',mouse:100,sound:85,shake:100})
export const cleanName=value=>Array.from(String(value??'').normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069<>]/g,'').replace(/\s+/gu,' ').trim()).slice(0,24).join('')
export function preferences(){
 const p={...defaults}
 try{
  const old=JSON.parse(localStorage.skyPref||'{}')
  if(old.language==='en')p.language='en'
  if(['low','medium','high','ultra','auto'].includes(old.q))p.q=old.q
  if(old.camera==='classic')p.camera='classic'
  p.baseName=cleanName(old.baseName)
  for(const [k,min,max] of [['mouse',30,175],['sound',0,100],['shake',0,100]])if(Number.isFinite(old[k]))p[k]=Math.max(min,Math.min(max,old[k]))
 }catch{}
 return p
}
let en=false,custom='',watching=false
const listeners=new Set()
export const onLocale=(fn,usesName=false)=>{const item={fn,usesName};listeners.add(item);return ()=>listeners.delete(item)}
export const english=()=>en
export const baseName=()=>custom||(en?'Mountain Base':'پایگاه کوهستان')
const letters=/[\u0621-\u065f\u0670-\u06ef\u200c]+(?:[ \u200e\u200f]+[\u0621-\u065f\u0670-\u06ef\u200c]+)*/g
const needs=/[\u0600-\u06ff]/
const direct=new Map([
 ['آسمانِ آتش','Sky of Fire'],
 ['تعامل، سوار و پیاده شدن','Interact / enter / exit'],
 ['تا چهار راننده، هشت ایستگاه در دره. برای ثبت عبور مشترک، در فاصلهٔ ۲۵ متری ایستگاه کنار هم رانندگی کنید.','Drive through eight stations with up to four players. Stay together within 25 m of each station to earn a shared crossing.'],
 ['برای بازی با دوستان وارد حساب Melty شو. حالت‌های تک‌نفره در منوی اصلی در دسترس‌اند.','Sign in to Melty to drive with friends. You can also play solo from the main menu.'],
 ['این کد پیدا نشد. کد گروه را دوباره بررسی کن.','Convoy not found. Check your code and try again.'],
 ['موشک از سکو جدا شد. مسیر پرواز نرمال است.','Liftoff confirmed. Flight path nominal.']
])
function phrase(s){
 if(Object.hasOwn(phrases,s))return phrases[s]
 const words=s.split(/ +/)
 const out=[]
 for(let j=0;j<words.length;){
  let k=words.length,t
  while(k>j){t=phrases[words.slice(j,k).join(' ')];if(t!==undefined)break;k--}
  if(k===j)out.push(words[j++])
  else{if(t)out.push(t);j=k}
 }
 return out.join(' ')
}
export function tx(v){
 if(!en||typeof v!=='string'||!needs.test(v))return v
 if(direct.has(v))return direct.get(v)
 const out=v.replace(letters,phrase).replace(/[۰-۹]/g,d=>String(d.charCodeAt(0)-1776)).replace(/،/g,',').replace(/٪/g,'%').replace(/؛/g,',').replace(/؟/g,'?').replace(/«|»/g,'"').replace(/\u200f/g,'')
 return out.replace(/Cluster \(Cluster\)/g,'Cluster').replace(/Fragmentation-High explosive/g,'High-explosive fragmentation')
  .replace(/(\d+) (Drone squad|Missile|Launcher|Squad)\b/g,(_,n,k)=>n+' '+k.toLowerCase()+(+n===1?'':'s'))
  .replace(/ +([,.)])/g,'$1').replace(/, (Near the target|Without drones|Drones saturate|Standard payloads|Ordinary missiles|Each radar-seeker|Destroy the defenses)/g,'. $1')
  .replace('Six launchers, Six missiles','Six launchers and six missiles')
}
// Keep canonical Persian strings for live text and put them back on a language change.
// Map coordinates, key bindings, local names and user input never pass through HTML parsing.
const memo=new WeakMap()
const skip='script,style,.brand,[translate=no],#language,.wingList b,.roomCode,.invite,[data-base]'
function render(n,key){
 const raw=n[key]
 if(!raw)return
 const old=memo.get(n),prev=old?.[key]
 const source=prev&&raw===prev.output?prev.source:raw
 const output=tx(source)
 if(output!==raw){
  if(en)memo.set(n,{...old,[key]:{source,output}})
  n[key]=output
 }
}
function applyNode(n){
 if(n.nodeType===3){
  if((en?!needs.test(n.data):!memo.has(n))||n.parentElement?.closest(skip))return
  render(n,'data')
 }else if(n.nodeType===1){
  if(n.matches(skip))return
  if(n.hasAttribute('title'))render(n,'title')
  if(n.hasAttribute('placeholder'))render(n,'placeholder')
  if(n.hasAttribute('aria-label'))render(n,'ariaLabel')
  for(let v=n.firstChild;v;v=v.nextSibling)applyNode(v)
 }
}
const observer=new MutationObserver(updates=>{
 for(const u of updates){
  if(u.type==='childList'){for(const node of u.addedNodes)applyNode(node)}
  else if(u.type==='attributes')render(u.target,u.attributeName==='aria-label'?'ariaLabel':u.attributeName)
  else applyNode(u.target)
 }
})
export function setLocale(p){
 const next=p.language==='en',name=cleanName(p.baseName)
 const changed=next!==en||!watching,renamed=name!==custom
 en=next;custom=name
 if(changed){
  watching=true
  document.documentElement.lang=en?'en':'fa'
  document.documentElement.dir=en?'ltr':'rtl'
  observer.disconnect()
  applyNode(document.body)
  if(en)observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder']})
 }
 if(changed||renamed){
  for(const el of document.querySelectorAll('[data-base]'))el.textContent=baseName()
  for(const {fn,usesName} of listeners)if(changed||usesName)fn()
 }
}
