let easy=false,contrast=false,assisted=false,reading=null
function preferences(){
 const toggle=(a,label,on)=>btn(label,a,'pref').replace('<button','<button aria-pressed="'+on+'"')
 return '<div class="prefs">'+toggle('easy','Easy mode|সহজ মোড',easy)+toggle('contrast','High contrast|বেশি কনট্রাস্ট',contrast)+'</div>'
}
function promptFor(k,other=family){
 const i=core.indexOf(k)
 if(i>=0)return (other?supporterPrompts:selfPrompts)[i]
 return ({
 before:'How does this compare with the usual routine?|আগের অভ্যাসের সঙ্গে এখনকার কী পার্থক্য?',
 story:other?'What did you notice most recently?|সম্প্রতি কী লক্ষ করেছেন?':'What happened most recently?|সম্প্রতি কী ঘটেছে?',
 priority:'Which change matters most to you?|কোন পরিবর্তনটি আপনার কাছে সবচেয়ে গুরুত্বপূর্ণ?',
 ask:'What would you like to ask the doctor?|ডাক্তারকে কী জিজ্ঞেস করতে চান?'
 })[k]||fields[k][0]
}
function tipFor(k){
 return examples[core.indexOf(k)]||({
 story:assisted?'':family?'Where you can, talk with them about this first and share what you write. Put down only what you have seen. Please do not test, question or pressure them. Caring for someone does not mean you may share everything about them.|সম্ভব হলে আগে তাঁর সঙ্গে এ নিয়ে কথা বলুন এবং যা লিখছেন তাঁকে জানান। আপনি নিজে যা দেখেছেন শুধু তা লিখুন। তাঁকে পরীক্ষা, জেরা বা চাপ দেবেন না। যত্ন নেন বলেই তাঁর সব কথা অন্যকে জানানো যায় না।':'Think about what is usual for you.|আপনার স্বাভাবিক অভ্যাসের কথা ভাবুন।',
 danger:assisted?'Ask permission first. Read each question and enter the person’s own answer. They can skip or stop at any time. Danger can mean getting lost or leaving a cooker on.|আগে অনুমতি নিন। প্রতিটি প্রশ্ন পড়ে তাঁর নিজের উত্তর লিখুন। তিনি যেকোনো সময় বাদ দিতে বা থামতে পারেন। পথ হারানো বা চুলা জ্বালিয়ে রাখা বিপদের উদাহরণ।':'For example, getting lost or leaving a cooker on.|যেমন পথ হারানো বা চুলা জ্বালিয়ে রাখা।',
 priority:'If you change this later, we will ask before removing linked example and timing details.|পরে বিষয় বদলালে সংশ্লিষ্ট উদাহরণ ও সময়ের তথ্য মোছার আগে জিজ্ঞেস করা হবে।',
 when:'An approximate time is fine.|আনুমানিক সময় দিলেই হবে।',
 view:'Share their words only with permission.|শুধু অনুমতি নিয়ে তাঁর কথা লিখুন।',
 why:'A change of role can have many reasons.|দায়িত্ব বদলের অনেক কারণ থাকতে পারে।'
 })[k]||''
}
function choices(k){
 if(k==='priority')return [...core.filter(changed),'another'].map(id=>[id,id==='another'?'Something else|অন্য কিছু':fields[id][0]])
 return (fields[k][1]||[]).map((label,i)=>[i,label])
}
const sentences=list=>list.map(t).map(s=>/[.?!।]$/.test(s)?s:s+(bn?'।':'.')).join(' ')
const spokenEmergency='In Bangladesh call nine nine nine. If you are not with the person, ask someone near them to call.|বাংলাদেশে নয় নয় নয় নম্বরে কল করুন। আপনি তাঁর কাছে না থাকলে কাছাকাছি আছেন এমন কাউকে কল করতে বলুন।'
function speechText(){
 if(page==='care')return careSpeech()
 if(page==='nurses')return helpSpeech()
 if(Object.hasOwn(articles,page))return articleSpeech()
 if(page==='unsure')return sentences([unsureTitle,urgent,spokenEmergency,unsureExamples,...unsureReplies])
 if(page==='caution')return sentences([cautionHelp,urgent,spokenEmergency])
 if(page!=='questions')return (['gate','recheck'].includes(page)?t('Did any of these signs appear suddenly? |এগুলোর কোনোটি কি হঠাৎ দেখা দিয়েছে? '):'')+t(urgent)+' '+t(spokenEmergency)
 // Never pass responses, free text, selected topics or answer-dependent lists to synthesis.
 return sentences([promptFor(step),tipFor(step),...(step==='priority'?[]:choices(step).map(v=>v[1]))].filter(Boolean))
}
function stopVoice(){
 if(!reading)return
 reading=null
 window.speechSynthesis?.cancel()
}
function listenButton(){
 // Some browsers populate the local list asynchronously on first access.
 try{window.speechSynthesis?.getVoices()}catch{}
 return '<div class="listen">'+btn('Listen|শুনুন','listen','link')+'<span id="voiceStatus" role="status"></span></div>'
}
function speak(){
 const button=$('[data-a="listen"]'),status=$('#voiceStatus')
 const idle=()=>{button.textContent=t('Listen|শুনুন');status.textContent=''}
 if(reading){stopVoice();idle();return}
 const fallback=()=>{reading=null;idle();status.textContent=t('No working local English voice. Enable an offline English voice on this device and try again, or ask someone to read.|এই ডিভাইসে বাংলা কণ্ঠ চালু নেই। অফলাইন বাংলা কণ্ঠ চালু করে আবার চেষ্টা করুন বা কাউকে পড়ে দিতে বলুন।')}
 try{
  const engine=window.speechSynthesis,lang=bn?'bn-BD':'en-GB'
  const voices=engine.getVoices().filter(v=>v.localService===true&&v.lang.toLowerCase().split(/[-_]/)[0]===lang.slice(0,2))
  const voice=voices.find(v=>v.lang===lang)||voices[0]
  if(!voice)return fallback()
  const u=new window.SpeechSynthesisUtterance(speechText())
  u.voice=voice;u.lang=voice.lang;u.rate=.88
  reading=u
  u.onend=()=>{if(reading===u){reading=null;idle()}}
  u.onerror=()=>{if(reading===u)fallback()}
  button.textContent=t('Stop|থামান')
  status.textContent=t('Local voice · headphones help keep this private.|ডিভাইসের কণ্ঠ · গোপনীয়তার জন্য হেডফোন ব্যবহার করুন।')
  engine.speak(u)
 }catch{fallback()}
}
document.onvisibilitychange=()=>{if(document.hidden&&reading)speak()}
const drawings={
 concern:'M7 9h31v20H24l-8 7v-7H7z M15 16h15m-15 6h9 M41 18h12v22h-6v6l-8-6h-9v-7',
 danger:'M30 5L55 47H5Z M30 19v12m0 7v1',
 story:'M13 6h32v42H13z M9 14h8M9 24h8M9 34h8M23 17h14M23 25h11M23 33h8',
 q0:'M9 12h42v34H9z M9 21h42M19 6v11M41 6v11M23 33l5 5 10-11',
 q1:'M13 14h27v15H25l-6 5v-5h-6z M43 20h6a7 7 0 0 1 0 14l-4 0m5-5-5 5 5 5M34 41H16a10 10 0 0 1-9-10M23 19q7-4 5 1l-2 2m0 3v.2',
 q2:'M6 9h47v29H31l-12 9v-9H6z M15 23h2m11 0h2m11 0h2',
 q3:'M8 17l35-9v9M8 17h43v28H8z M51 26H35v11h16M40 31h2',
 q4:'M9 8h23v8H9z M12 16v29h17V16M12 24h17M12 36h17M36 32l8-8a6 6 0 0 1 9 9l-8 8a6 6 0 0 1-9-9M40 28l9 9',
 q5:'M6 20l13-10 13 10M10 18v17h15V20M44 40Q32 26 33 20a11 11 0 0 1 22 0Q55 27 44 40M48 20a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 43h3m6 0h3m6 0h3',
 q6:'M9 23h36v12q0 10-10 10H19Q9 45 9 35z M45 26q17-2 6 10l-7 2M17 16q6-4 0-10m11 10q6-4 0-10m11 10q6-4 0-10',
 q7:'M30 46V14M30 31L14 15M30 31l16-16M14 24v-9h9M37 15h9v9M24 15l6-7 6 7',
 q8:'M30 45V21M30 35Q9 37 9 18q20 0 21 17M30 29Q30 9 50 9q0 20-20 20M18 45h24',
 q9:'M8 26h42m-9-9 9 9-9 9M10 13h16v9M10 30v11h16v-8',
 onset:'M30 8a19 19 0 1 0 19 19M30 8l-7-5M30 8l-7 6M30 17v11l10 5',
 trend:'M7 8v37h46M14 32l10-12 10 8 15-15M40 13h9v9',
 frequency:'M8 13h44v31H8zM8 22h44M18 8v9M42 8v9M17 29h3m8 0h3m8 0h3M17 37h3m8 0h3',
 context:'M10 15h40v31H10zM22 14V8h16v6M30 23v15M22 30h16',
 role:'M23 18a7 7 0 1 1-14 0 7 7 0 1 1 14 0M6 42q10-26 21 0M50 18a7 7 0 1 1-14 0 7 7 0 1 1 14 0M33 42q10-26 21 0',
 priority:'M30 6l7 14 16 2-12 11 3 15-14-7-14 7 3-15L7 22l16-2z'
}
function illustration(k){
 const alias={task:'q9',why:'q1',before:'story',when:'q0',impact:'role',view:'q2',agree:'concern',ask:'q1'}
 return '<svg class="picture" aria-hidden="true" viewBox="0 0 90 66"><ellipse cx="44" cy="34" rx="40" ry="30" fill="#fff0ec"/><circle cx="70" cy="20" r="13" fill="#f9c6b4"/><path d="M8 48q14-12 27 5t42-4" fill="none" stroke="#c4ded4" stroke-width="8" stroke-linecap="round"/><path transform="translate(14 5)" d="'+drawings[alias[k]||k]+'" fill="none" stroke="#7b2441" stroke-linejoin="round" stroke-linecap="round" stroke-width="3"/></svg>'
}
function questionView(){
 const i=core.indexOf(step),tip=tipFor(step),opts=choices(step),intro=sections().intro,n=intro.indexOf(step),last=step==='ask'||step===intro.at(-1)
 let s='<div class="qtop">'+illustration(step)+'<div><small>'+who()+'</small>'
 if(i>=0)s+='<div class=meter>'+t('Everyday changes|দৈনন্দিন পরিবর্তন')+' · '+(i+1)+' / 10</div><progress aria-label="'+t('Question|প্রশ্ন')+'" value="'+(i+1)+'" max="10"></progress>'
 if(n>=0)s+='<div class=meter>'+t('Short questions|ছোট প্রশ্ন')+' · '+(n+1)+' / '+intro.length+'</div><progress aria-label="'+t('Question|প্রশ্ন')+'" value="'+(n+1)+'" max="'+intro.length+'"></progress>'
 s+='</div>'+listenButton()+'</div>'
 if(action()==='prompt')s+=guidance()
 else if(step==='danger'&&answers.danger===3)s+=cautionBox()
 if(n===0)s+=notice()
 s+='<h1 id="question">'+t(promptFor(step))+'</h1>'
 if(tip)s+=p(tip)
 if(opts.length)s+='<div role="group" aria-labelledby="question">'+opts.map(([v,label],j)=>btn(label,'pick'+j,'option').replace('<button','<button aria-pressed="'+(answers[step]===v)+'"')).join('')+'</div>'
 else s+='<small id="anon">'+t('Use fictional examples only. Leave out names and contact details.|শুধু কাল্পনিক উদাহরণ দিন। নাম ও যোগাযোগের তথ্য দেবেন না।')+'</small><textarea aria-labelledby="question" aria-describedby="anon" data-key="'+step+'" maxlength="600" autocomplete="off" spellcheck="false">'+esc(answers[step]||'')+'</textarea>'
 return s+row(editing?'':btn('Back|পেছনে','back'),btn(editing?'Save & review|সারাংশে ফিরুন':last?'View summary|সারাংশ দেখুন':'Continue|এগিয়ে যান','next','primary'),...(editing?[btn('Cancel|বাতিল করুন','cancel')]:[]),...(has(step)?[btn('Remove answer|উত্তর মুছুন','remove','link')]:editing?[]:[btn('Skip|বাদ দিন','skip','link')]))+(editing?'':(last||easy?'':overview())+btn('Leave the questions and see the guides|প্রশ্ন ছেড়ে নির্দেশিকা দেখুন','memory','link'))
}
function worksheet(other){
 const sections=[
 ['Start here. These five are enough.|এখান থেকে শুরু করুন। এই পাঁচটিই যথেষ্ট।',['danger','story','onset','trend','impact']],
 ['Everyday changes|দৈনন্দিন পরিবর্তন',core],
 ['If a responsibility changed hands|দায়িত্ব বদলে থাকলে',['task','role','why']],
 ['One change to discuss, if any|আলোচনার জন্য একটি পরিবর্তন থাকলে',['priority','before','when','frequency']],
 ['Other information|অন্যান্য তথ্য',['context','concern',...(other?['view','agree']:[]),'ask']]]
 let s='<article class="worksheet">'+printBrand()+''+title(other?'Family questionnaire|পরিবারের প্রশ্নপত্র':'Personal questionnaire|নিজের প্রশ্নপত্র')+p('Date __________   Tick one option or write an answer. Skip any question. A helper may write your answers with permission. Keep this sheet private. This cannot diagnose dementia.|তারিখ __________   একটি ঘরে টিক দিন বা উত্তর লিখুন। যেকোনো প্রশ্ন বাদ দিতে পারেন। অনুমতি নিয়ে কেউ উত্তর লিখে দিতে পারেন। কাগজটি গোপন রাখুন। এটি দিয়ে ডিমেনশিয়া নির্ণয় করা যায় না।')+p(urgent)+p('Bangladesh 999 · If you are not with the person, ask someone near them to call. If in immediate danger, stop and get help now.|বাংলাদেশ ৯৯৯ · আপনি তাঁর কাছে না থাকলে কাছাকাছি আছেন এমন কাউকে কল করতে বলুন। তাৎক্ষণিক বিপদে থামুন ও এখনই সাহায্য নিন।')
 let n=0
 for(const [name,keys] of sections){
  s+='<h2>'+t(name)+'</h2>'
  for(const k of keys){
   const opts=k==='priority'?[]:k==='concern'?['The person concerned|সংশ্লিষ্ট ব্যক্তি','Someone close|কাছের মানুষ','Both|দুজনেই','No current concern|এখন কোনো উদ্বেগ নেই',unsure]:fields[k][1]
   s+='<section><b>'+ (++n)+'. '+t(promptFor(k,other))+'</b><div>'+(opts?.length?opts.map(v=>'<span>□ '+t(v)+'</span>').join(' '):'<hr><hr>')+'</div></section>'
  }
 }
 $('#paper').innerHTML=s+p(checklist)+'</article>';window.print()
}
