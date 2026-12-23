// Optional copy of the draft in this browser. Off until the person turns it on. Nothing here is sent anywhere.
const draftKey='carry-you-draft',draftVersion=1,draftLife=7*864e5
let saving=false,saveFailed=false
function forgetDraft(){
 try{window.localStorage.removeItem(draftKey)}catch{}
}
function validAnswer(k,v){
 if(!Object.hasOwn(fields,k))return false
 if(k==='priority')return v==='another'||core.includes(v)
 const options=fields[k][1]
 // Immediate danger is never stored, so a saved copy cannot skip the emergency screen.
 return options?Number.isInteger(v)&&v>=0&&v<options.length&&!(k==='danger'&&v===0):typeof v==='string'&&v.length<=600
}
function validDraft(d){
 const age=Date.now()-d.saved
 return d.version===draftVersion&&age>-864e5&&age<draftLife&&['self','other','assisted'].includes(d.mode)&&Object.hasOwn(fields,d.step)&&
  Number.isFinite(d.started)&&['','en','bn','both'].includes(d.reportLanguage)&&
  Object.entries(d.answers).every(([k,v])=>validAnswer(k,v))&&
  Object.entries(d.hidden).every(([k,v])=>typeof v==='boolean'&&(Object.hasOwn(fields,k)||['date','respondent','suggest'].includes(k)))
}
// Damaged, outdated and expired copies are deleted as soon as they are seen.
function readDraft(){
 try{
  const raw=window.localStorage.getItem(draftKey)
  if(!raw)return null
  const d=JSON.parse(raw)
  if(validDraft(d))return d
 }catch{}
 forgetDraft()
 return null
}
function saveDraft(){
 if(!saving||!active)return
 // During an edit, keep the last confirmed answers.
 const from=snap||{answers,hidden,reportLanguage},kept={...from.answers}
 // Danger reported during an edit also withdraws the earlier danger answer.
 const stopped=answers.danger===0||kept.danger===0
 if(stopped)delete kept.danger
 try{
  window.localStorage.setItem(draftKey,JSON.stringify({version:draftVersion,saved:Date.now(),started:assessmentDate?.getTime()??Date.now(),
   mode:assisted?'assisted':family?'other':'self',step:stopped?'danger':step,answers:kept,hidden:from.hidden,reportLanguage:from.reportLanguage}))
  saveFailed=false
 }catch{saveFailed=true}
}
const saveFailure='This browser could not save your latest answers. They are only in this tab. Keep it open, or print your notes before you leave.|এই ব্রাউজারে আপনার সর্বশেষ উত্তর সেভ করা যায়নি। উত্তর শুধু এই ট্যাবে আছে। ট্যাবটি খোলা রাখুন অথবা বের হওয়ার আগে নোট ছাপান।'
const saveOff='Off. Anyone who uses this device could open saved answers, so keep this off on a shared device. If you turn it on, answers stay in this browser until you delete them, or until this site is next opened more than 7 days after you last used the guide.|বন্ধ আছে। এই ডিভাইস যাঁরা ব্যবহার করেন তাঁরা সেভ করা উত্তর দেখতে পারেন। তাই অন্যদের সঙ্গে ব্যবহার করা ডিভাইসে এটি বন্ধ রাখুন। চালু করলে উত্তর এই ব্রাউজারে থাকবে, যতক্ষণ না আপনি মুছে ফেলেন। শেষ ব্যবহারের ৭ দিন পরে এই সাইট আবার খুললে উত্তর নিজে থেকে মুছে যাবে।'
const saveOn='On. Answers stay in this browser until you delete them, or until this site is next opened more than 7 days after you last used the guide. Anyone who uses this device could open them. Turn this off or choose Clear & exit to delete the saved copy.|চালু আছে। আপনি মুছে না ফেলা পর্যন্ত উত্তর এই ব্রাউজারে থাকবে। শেষ ব্যবহারের ৭ দিন পরে এই সাইট আবার খুললে উত্তর নিজে থেকে মুছে যাবে। এই ডিভাইস যাঁরা ব্যবহার করেন তাঁরা এগুলো দেখতে পারেন। সেভ করা কপি মুছতে এটি বন্ধ করুন অথবা “মুছে বের হন” চাপুন।'
const saveText=()=>t(saving?saveFailed?saveFailure:saveOn:saveOff)
function saveBox(){
 return '<section class="saveBox">'+btn('Save on this device|এই ডিভাইসে সেভ করুন','save','pref').replace('<button','<button aria-pressed="'+saving+'" aria-describedby="saveState"')+'<p id="saveState">'+saveText()+'</p></section>'
}
function draftOffer(d){
 const day=ms=>['en-GB','bn-BD'].map(l=>new Date(ms).toLocaleDateString(l,{day:'numeric',month:'long',year:'numeric'}))
 const [a,b]=[day(d.saved),day(d.saved+draftLife)]
 return '<p>'+t('You have answers saved on this device from '+a[0]+'. If this site is opened after '+b[0]+', they will be deleted.|এই ডিভাইসে '+a[1]+' তারিখে সেভ করা উত্তর আছে। '+b[1]+' তারিখের পর এই সাইট খুললে এগুলো মুছে যাবে।')+'</p>'+
 row(btn('Resume saved answers|সেভ করা উত্তর থেকে শুরু করুন','restore','primary'),btn('Delete saved answers|সেভ করা উত্তর মুছুন','discard'))
}
// True when leaving now would lose something.
function atRisk(){
 return active&&Object.keys(answers).some(has)&&(!saving||saveFailed||!!snap)
}
