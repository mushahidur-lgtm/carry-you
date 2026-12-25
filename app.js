const brand='carry you',tagline='Because no one should have to do this alone.'
// Display the original transparent artwork with its outer padding excluded.
const wordmark=()=>'<span class="wordmark" lang="en"><img src="carry-you.png" width="2172" height="724" alt="'+brand+'"></span>'
const printBrand=()=>'<div lang="en" class="printBrand">'+wordmark()+'<i>'+tagline+'</i></div>'
function masthead(){
 const logo=emergency?'<strong class="logo">'+wordmark()+'</strong>':btn(wordmark(),'home','logo')
 if(page==='home')return logo
 return '<div class="identity" lang="en">'+logo+'<i>'+tagline+'</i></div>'
}
const $=s=>document.querySelector(s), m=$('main'), t=s=>s.split('|')[bn]||s.split('|')[0],esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let bn=Number(parts[1]==='bn'),page=Object.hasOwn(guides,parts[2])?parts[2]:'home',prev='home',family=false,answers={},hidden={},skipped={},step='danger',emergency=false,editing=false,active=false
const topics=[
['Recent memory|সাম্প্রতিক স্মৃতি','Forgetting a name and recalling it later|নাম ভুলে গেলেও পরে মনে পড়া','Repeatedly forgetting a recent conversation or asking the same question|সাম্প্রতিক কথা বারবার ভুলে যাওয়া বা একই প্রশ্ন বারবার করা'],
['Familiar activities|পরিচিত কাজ','Taking longer with a new phone|নতুন ফোন ব্যবহার শিখতে সময় লাগা','Struggling to follow a recipe or use an appliance that was once familiar|পরিচিত রান্নার ধাপ বা যন্ত্রের ব্যবহার ভুলে যাওয়া'],
['Time and place|সময় ও স্থান','Mixing up the day and then remembering|বার ভুল করে পরে মনে পড়া','Losing the way in a familiar neighbourhood|নিজের পরিচিত এলাকায় পথ হারানো'],
['Language|ভাষা','Pausing to find a word|শব্দ মনে করতে একটু সময় লাগা','Often losing track of conversations or struggling with everyday words|বারবার কথার খেই হারানো বা পরিচিত শব্দ খুঁজে না পাওয়া'],
['Planning and safety|পরিকল্পনা ও নিরাপত্তা','Occasional calculation errors|মাঝে মাঝে হিসাবে ভুল','New difficulty paying routine bills or leaving the cooker on repeatedly|নিয়মিত বিল দিতে নতুন সমস্যা বা বারবার চুলা জ্বালিয়ে রেখে দেওয়া'],
['Mood and social life|মন ও সামাজিক জীবন','Occasionally wanting quiet time|মাঝে মাঝে একা থাকতে চাওয়া','Lasting withdrawal from favourite activities or unusual suspicion|প্রিয় কাজে দীর্ঘদিন ধরে অনীহা বা অস্বাভাবিক সন্দেহ'],
['Other changes or unsure|অন্য পরিবর্তন বা নিশ্চিত নই','','Describe what happened in your own words.|নিজের ভাষায় ঘটনাটি লিখুন।']]
const btn=(s,a,c='')=>'<button class="'+c+'" data-a="'+a+'"> '+(icons[a]&&c!=='tile'?icon(a):'')+t(s)+'</button>', title=s=>'<h1>'+t(s)+'</h1>',p=s=>'<p>'+t(s)+'</p>',row=(...s)=>'<div class=row>'+s.join('')+'</div>', back=()=>btn('Home|শুরু','home','link'),who=()=>t(assisted?'Myself with help|সহায়তা নিয়ে নিজে':family?'Someone I care about|আমার কাছের মানুষ':'Myself|আমি নিজে')
const urgent='Sudden confusion, facial droop, weakness in one arm or sudden speech difficulty? Get emergency medical help immediately, even if stroke symptoms pass.|হঠাৎ বিভ্রান্তি, মুখ বেঁকে যাওয়া, এক হাত দুর্বল হওয়া বা হঠাৎ কথা বলতে সমস্যা? এখনই জরুরি চিকিৎসা নিন। স্ট্রোকের লক্ষণ চলে গেলেও দেরি করবেন না।'
const visit='If you are concerned, arrange a medical appointment. You can do this now, even without finishing these questions. Sleep problems, stress, depression and other conditions can also affect memory.|উদ্বেগ থাকলে চিকিৎসকের সঙ্গে দেখা করুন। সব প্রশ্নের উত্তর দেওয়ার জন্য অপেক্ষা করবেন না। ঘুমের সমস্যা, মানসিক চাপ, বিষণ্নতা বা অন্য কারণেও স্মৃতির সমস্যা হতে পারে।'
const checklist='Bring a current medicine list and examples of changes. Ask what might explain them, what checks are needed and when to return. Invite a trusted person if you wish.|ওষুধের তালিকা ও পরিবর্তনের উদাহরণ নিন। কারণ, প্রয়োজনীয় পরীক্ষা ও পরবর্তী সাক্ষাৎ নিয়ে প্রশ্ন করুন। চাইলে বিশ্বস্ত কাউকে সঙ্গে নিন।'
const icons={
 wallet:'M20 8H4V5l14-2v5 M4 8v12h16V8 M20 12h-6v4h6',
 pin:'M12 22Q5 15 5 9a7 7 0 1 1 14 0Q19 15 12 22 M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 6v6l4 2',
 home:'M3 10l9-7 9 7v10H3z M9 20v-7h6v7',
 self:'M5 21a7 7 0 0 1 14 0 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 other:'M2 21a7 7 0 0 1 14 0 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 4q6 3 0 7M17 14q5 1 5 7',
 urgent:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18 M12 8v8M8 12h8',
 lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
 lang:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M3 12h18M12 3q-8 9 0 18 8-9 0-18',
 signs:'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14 M15 15l6 6M6 10h2l2-3 2 6 2-3',
 health:'M12 5C8-1 1 5 5 9Q0 13 5 16Q4 22 12 20Q20 22 19 16Q24 13 19 9C23 5 16-1 12 5V20M5 9q4 0 4 3M19 9q-4 0-4 3M5 16h3M19 16h-3',
 visit:'M8 5H4v16h16V5h-4M8 3h8v4H8z M8 14l3 3 5-6',
 talk:'M4 16Q-1 4 12 4T20 17Q16 21 9 19L4 22Z M8 12h.2M12 12h.2M16 12h.2',
 print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6z',
 clear:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7'
}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+icons[k]+'"/></svg>'}
function clear(){
 careReturn=helpReturn="home";completed=false;assisted=false;resetReport();admitted=dangerSettled=false;suddenChecked=false;pending=snap=null;journey++;answers={};hidden={};skipped={};step='danger';active=family=emergency=editing=false
 page=prev='home';$('#paper').replaceChildren()
}
const overview=()=>btn('View summary so far|এ পর্যন্ত সারাংশ দেখুন','preview','link')
const notice=()=>'<div class="notice">'+t('You can arrange a visit now. All questions are optional.|এখনই চিকিৎসকের সঙ্গে দেখা করতে পারেন। সব প্রশ্ন ঐচ্ছিক।')+'</div>'
const dangerLink=()=>'<a class=urgent href="tel:999">'+t('Bangladesh · Call 999|বাংলাদেশ · ৯৯৯ কল করুন')+'</a>'
const alertText=()=>p(urgent)+dangerLink()+p('If you cannot call, ask someone nearby to call now. Do not wait for this guide.|নিজে না পারলে পাশের কাউকে এখনই কল করতে বলুন। অপেক্ষা করবেন না।')+p(awayHelp)
function emergencyView(){
 const checking=['gate','recheck'].includes(page)
 return title(checking?'Any immediate danger or sudden warning signs?|এখন কোনো বিপদ বা হঠাৎ কোনো লক্ষণ দেখা দিয়েছে কি?':'Get emergency help now|এখনই জরুরি সাহায্য নিন')+listenButton()+alertText()+(checking?p(guides.home[1])+p("Ask permission when helping. Nobody monitors your answers.|সহায়তার আগে অনুমতি নিন। কেউ আপনার উত্তর পর্যবেক্ষণ করছেন না।"):"")+
 (checking?row(btn('Yes|হ্যাঁ','danger','urgent'),btn('Possibly happening now|এখনও ঘটছে মনে হচ্ছে','danger','urgent'),btn('No danger or sudden signs|বিপদ বা হঠাৎ লক্ষণ নেই','begin','primary'))+back():
 emergency?btn('Correct my answer|আমার উত্তর সংশোধন করুন','correct','link'):btn('Go back|ফিরে যান','return'))
}
const cautionHelp='You are not sure whether there has been any danger. Seek medical advice promptly. If danger or a sudden sign appears, get emergency help immediately.|কোনো বিপদ হয়েছে কি না আপনি নিশ্চিত নন। দ্রুত চিকিৎসকের পরামর্শ নিন। বিপদ বা হঠাৎ কোনো লক্ষণ দেখা দিলে এখনই জরুরি সাহায্য নিন।'
const dangerSkipped='You have not answered the question about danger, so this site cannot assess it. If something unsafe happened recently, or you are not sure, seek medical advice promptly. If there is danger now or a sudden sign appears, get emergency help immediately.|বিপদ নিয়ে প্রশ্নের উত্তর দেওয়া হয়নি, তাই এই সাইট তা বিবেচনা করতে পারছে না। সম্প্রতি ঝুঁকির কিছু ঘটলে বা আপনি নিশ্চিত না হলে দ্রুত চিকিৎসকের পরামর্শ নিন। এখন বিপদ থাকলে বা হঠাৎ কোনো লক্ষণ দেখা দিলে এখনই জরুরি সাহায্য নিন।'
const unsureTitle='Not sure about danger? Check these signs first.|বিপদ নিয়ে নিশ্চিত নন? আগে এই লক্ষণগুলো দেখুন।'
const unsureExamples='Danger can mean getting lost, leaving a cooker or gas on, taking the wrong medicine, or a fall or injury.|পথ হারানো, চুলা বা গ্যাস জ্বালিয়ে রাখা, ভুল ওষুধ খাওয়া, পড়ে যাওয়া বা আঘাত পাওয়া বিপদের উদাহরণ।'
const unsureReplies=['There is danger now|এখন বিপদ আছে','Something happened recently, but it is safe now|সম্প্রতি কিছু ঘটেছে, তবে এখন নিরাপদ','No danger that I know of|আমার জানা মতে কোনো বিপদ নেই','Still unsure|এখনও নিশ্চিত নই']
// PENDING CLINICAL APPROVAL. Provisional routing for the reply to the "Unsure" danger follow-up.
// Replies 0–2 match the danger answers and use their existing routes. Reply 3 keeps the answer as Unsure.
function unsureDangerRoute(reply){
 return ['emergency','prompt','continue','caution'][reply]
}
// PENDING CLINICAL APPROVAL. A skipped danger question gets a caution too. It is never treated as "no danger".
function cautious(){
 const route=action()
 return route==='caution'||active&&answers.danger===undefined&&!['emergency','prompt'].includes(route)
}
const changeSkipped='You have not answered how the change began or how it is changing, so this site cannot assess that. If it began suddenly or is getting worse quickly, seek urgent medical advice.|পরিবর্তন কীভাবে শুরু হয়েছে বা কীভাবে বদলাচ্ছে তার উত্তর দেওয়া হয়নি, তাই এই সাইট তা বিবেচনা করতে পারছে না। হঠাৎ শুরু হলে বা দ্রুত খারাপ হলে জরুরি চিকিৎসা পরামর্শ নিন।'
// Skipped timing never reads as "gradual" or "stable". Urgent advice, when shown, already covers it.
const skippedNote=()=>action()!=='prompt'&&(!has('onset')||!has('trend'))?'<p class="notice">'+t(changeSkipped)+'</p>':''
const cautionText=()=>answers.danger===undefined?dangerSkipped:cautionHelp
function cautionBox(){
 const skipped=answers.danger===undefined
 return '<div class="takeCare" role="note"><strong>'+fieldName('danger')+' · '+(skipped?t(blank('danger')):value('danger'))+'</strong><p>'+t(cautionText())+'</p>'+dangerLink()+p(awayShort)+(skipped?btn('Answer this question|এই প্রশ্নের উত্তর দিন','askDanger'):'')+'</div>'
}
function unsureView(){
 return btn('Back|পেছনে','dangerBack','link')+title(unsureTitle)+listenButton()+alertText()+p(unsureExamples)+
 '<div class="replies">'+unsureReplies.map((label,i)=>btn(label,'reply'+i,i?'option':'option urgent')).join('')+'</div>'
}
function cautionView(){
 return title('Seek medical advice promptly|দ্রুত চিকিৎসকের পরামর্শ নিন')+listenButton()+p(cautionHelp)+alertText()+btn('Continue|এগিয়ে যান','settled','primary')
}
const isChange=(id,v)=>id==='q9'?v===0:[1,2].includes(v)
function changed(id){
 return isChange(id,answers[id])
}
function concerned(){
 return answers.concern<3 ||core.some(changed)||!!answers.story?.trim()||answers.danger===1
}
function action(){
 if(emergency||answers.danger===0)return 'emergency'
 if(answers.danger===1||answers.trend===2||answers.onset===1)return 'prompt'
 if(answers.danger===3)return unsureDangerRoute(3)
 if(concerned()||answers.trend===1||answers.impact>0&&answers.impact<4||answers.before?.trim())return 'visit'
 return 'learn'
}
function follow(){
 return concerned()||answers.concern===4||core.some(k=>answers[k]===(k==='q9'?2:3))
}
// How the change began, its direction and the help needed are asked early, because action() uses them. PENDING CLINICAL APPROVAL.
// Who is concerned was already chosen at the start, so it is an optional question, for corrections.
// Only an explicit "No current concern" puts them off. A skipped question never does.
const course=['onset','trend','impact']
function sections(){
 const later=answers.concern===3&&!answers.story?.trim()&&answers.danger!==1
 const list={intro:['danger','story',...(later?[]:course)]}
 for(const k of core)list[k]=[k]
 if(answers.q9===0)list.help=['role','task','why']
 if(follow()||['priority',...details,...(later?course:[])].some(has)){
 list.example=['priority','before']
 list.timing=[...(later?course:[]),'when','frequency']
 }
 list.context=['context','concern',...(family?['view','agree']:[]),'ask']
 return list
}
const has=k=>answers[k]!==undefined&&String(answers[k]).trim()!==''
const details=['before','when','frequency']
// Everything after the short set is optional and waits behind "Tell us more".
const unanswered=()=>Object.entries(sections()).filter(([name])=>name!=='intro').flatMap(([,keys])=>keys).find(k=>!has(k))
// Follow-up answers that would stop making sense if question k were answered v.
function linked(k,v){
 const gone=[],topic=answers.priority
 if(k==='q9'&&v!==0)gone.push('role','task','why')
 if(k==='priority'&&topic&&topic!==v)gone.push(...details)
 if(k===topic&&!isChange(k,v))gone.push('priority',...details)
 return gone
}
function applyChange(k,v){
 for(const x of linked(k,v)){delete answers[x];delete hidden[x];delete skipped[x]}
 delete skipped[k]
 if(v===undefined){delete answers[k];delete hidden[k]}
 else{
  // Hiding "Unanswered" must not hide the answer given later.
  if(answers[k]===undefined)delete hidden[k]
  answers[k]=v
 }
}
// Returns false and asks first when the change would remove other answers.
let pending=null,snap=null
function change(k,v){
 const lost=linked(k,v).filter(has)
 if(!lost.length){applyChange(k,v);return true}
 pending={k,v,lost};page='confirm'
 return false
}
function confirmView(){
 const {k,v,lost}=pending,item=x=>fieldName(x)+' · '+esc(value(x)),old=item(k)
 const next=v===undefined?t('Remove answer|উত্তর মুছুন'):k==='priority'?t(v==='another'?'Something else|অন্য কিছু':fields[v][0]):t(fields[k][1][v])
 return '<section role="alertdialog" tabindex="-1" aria-labelledby="ask" aria-describedby="lost"><h1 id="ask">'+t('This change will remove other answers|এই পরিবর্তনে অন্য উত্তরও মুছে যাবে')+'</h1>'+
 '<div id="lost"><p>'+old+' → <b>'+next+'</b></p><p>'+t('These linked answers will be removed:|এই সংশ্লিষ্ট উত্তরগুলো মুছে যাবে:')+'</p><ul>'+lost.map(x=>'<li>'+item(x)+'</li>').join('')+'</ul></div>'+
 row(btn('Keep my original answer|আগের উত্তর রাখুন','keep','primary'),btn('Change and remove|বদলান ও মুছুন','replace'))+'</section>'
}
const snapshot=from=>({answers:{...answers},hidden:{...hidden},skipped:{...skipped},reportLanguage,dangerSettled,suddenChecked,from})
function startEdit(k){
 snap=snapshot(page)
 step=k;editing=true;page='questions'
}
function endEdit(){editing=false;snap=null}
function cancelEdit(){
 const from=snap.from
 answers={...snap.answers};hidden={...snap.hidden};skipped={...snap.skipped};reportLanguage=snap.reportLanguage;dangerSettled=snap.dangerSettled;suddenChecked=snap.suddenChecked
 endEdit();page=from
}
const say=s=>{$('#live').textContent=t(s)}
function value(k){
 const a=answers[k]
 if(k==='priority')return a==='another'?t('Something else|অন্য কিছু'):a?t(fields[a][0]):''
 return fields[k][1]?t(fields[k][1][a]||''):(a||'').trim()
}
const promptHelp='Seek urgent medical advice about this change or safety concern. For immediate danger, sudden confusion or stroke signs, get emergency help now.|এই পরিবর্তন বা ঝুঁকির জন্য জরুরি চিকিৎসা পরামর্শ নিন। তাৎক্ষণিক বিপদ, হঠাৎ বিভ্রান্তি বা স্ট্রোকের লক্ষণে এখনই জরুরি সাহায্য নিন।'
function guidance(){
 if(action()==='prompt')return '<div class=warning role=alert>'+t(promptHelp)+' '+dangerLink()+p(awayShort)+'</div>'
 return notice()
}
function fieldName(k){
 if(k==='story')return t(family?'Supporter’s observation|সহায়তাকারীর পর্যবেক্ষণ':'My observation|আমার পর্যবেক্ষণ')
 if(k==='view')return t('Person’s account as relayed by supporter|সহায়তাকারীর ভাষায় তাঁর নিজের কথা')
 return t(fields[k][0])
}
function summary(){
 let s=back()+title('Your notes for the doctor|ডাক্তারের জন্য আপনার নোট')
 if(!active||!admitted)return s+p(visit)+p(checklist)+row(btn('For myself|নিজের জন্য','self'),btn('For a family member|পরিবারের কারও জন্য','other'))+printInfo()
 s+=btn('View summary|সারাংশ দেখুন','review','link')
 const outcome=action()
 s+=outcome==='prompt'?guidance():(cautious()?cautionBox():'')+skippedNote()+(outcome==='visit'?p('Arrange a visit with a primary care doctor to discuss the change, even if daily tasks are still manageable.|দৈনন্দিন কাজ করতে পারলেও পরিবর্তন নিয়ে একজন সাধারণ চিকিৎসকের সঙ্গে দেখা করুন।'):cautious()?'':p('These answers cannot rule out a problem. If you or someone close to you has concerns, arrange a medical visit.|এই উত্তর থেকে সমস্যা নেই বলা যায় না। আপনি বা কাছের কেউ চিন্তিত হলে চিকিৎসকের সঙ্গে দেখা করুন।'))
 s+=p('These are observations only. If changes persist or worsen after a previous visit, arrange follow-up.|এগুলো শুধু পর্যবেক্ষণ। আগের সাক্ষাতের পরও সমস্যা থাকলে বা বাড়লে আবার চিকিৎসকের কাছে যান।')
 s+=reportControls()
 s+='<h2>'+who()+'</h2>'+p('Choose what to include in the PDF and printout. Unanswered items are omitted, except the short questions.|পিডিএফ ও প্রিন্টে কোন তথ্য রাখবেন বেছে নিন। উত্তর না দেওয়া তথ্য বাদ যাবে, তবে ছোট প্রশ্নগুলো থাকবে।')
 for(const [group,keys] of Object.entries(sections())){
  const names={intro:'Main points|মূল বিষয়',help:'Responsibilities|দায়িত্ব',example:'Example|উদাহরণ',timing:'Timing|সময়',context:'Other information|অন্যান্য তথ্য'}
  if(group==='q0')s+='<h3>'+t('Everyday changes|দৈনন্দিন পরিবর্তন')+'</h3>'
  s+='<div class=reviewGroup>'
  if(names[group])s+='<strong>'+t(names[group])+'</strong>'
  for(const k of keys){
   if(noted(k))s+='<label class=note><input type=checkbox data-id="'+k+'" '+(hidden[k]?'':'checked')+'> '+fieldName(k)+'<span>'+esc(noted(k))+'</span></label>'
   else s+='<span>'+fieldName(k)+' · '+t(blank(k))+'</span>'
   s+=btn('Edit|সম্পাদনা','edit-'+k,'link').replace('<button','<button aria-label="'+t('Edit |সম্পাদনা ')+fieldName(k)+'"')
  }
  s+='</div>'
 }
 return s+btn('Preview consultation report|রিপোর্ট দেখে নিন','report','primary')+p(checklist)+btn('Print selected notes|নির্বাচিত নোট ছাপান','print','primary')+printInfo()
}
function printInfo(){
 return btn('Print blank worksheet|খালি ফর্ম ছাপান','blank')+p('Printing or saving a PDF can leave a copy on this device or printer. Clear & exit cannot remove those copies.|পিডিএফ বা প্রিন্টের কপি যন্ত্রে থেকে যেতে পারে। মুছে বের হলেও সেই কপি থাকবে।')
}
function notesPaper(blank){
 const keys=blank?['story',...core,'before','onset','when','frequency','trend','impact','context','ask']:Object.values(sections()).flat()
 let html=printBrand()+p(guides.home[1])+title('Visit notes|সাক্ষাতের নোট')+(blank||hidden.respondent?'':who())
 for(const k of keys){
  if(!blank&&(!allowed(k)||!noted(k)))continue
  const label=blank&&core.includes(k)?t((family?supporterPrompts:selfPrompts)[core.indexOf(k)]):fieldName(k)
  html+='<div class=note><b>'+label+'</b><br>'+(blank?'____________________________':esc(noted(k)))+'</div>'
 }
 $('#paper').innerHTML=html+p(checklist)+p('Next step / follow-up date ___________________|পরবর্তী পদক্ষেপ / তারিখ ___________________')
}
function printNotes(blank){notesPaper(blank);window.print()}
// Ctrl+P: use the page's own sheet, so notes left unticked stay off paper. Other pages print as shown (style.css).
let printOpened=null
window.onbeforeprint=()=>{
 if(emergency||$('#paper').innerHTML)return
 // The emergency advice must reach the paper. It closes again afterwards if it was closed.
 if(page==='home'&&(printOpened=$('main .safety:not([open])')))printOpened.open=true
 if(page==='notes')notesPaper()
 else if(page==='care')$('#paper').innerHTML=carePrintout()
 else if(page==='nurses')$('#paper').innerHTML=helpPrintout()
 else if(articles[page]?.sheet)$('#paper').innerHTML=articlePrintout()
}
window.onafterprint=()=>{
 $('#paper').replaceChildren()
 if(printOpened)printOpened.open=false
 printOpened=null
}
// The follow-up screen still owed for a safety answer, if any.
function pendingCheck(){
 return answers.danger===3&&!dangerSettled?'unsure':answers.onset===1&&!suddenChecked?'recheck':''
}
// Every screen passes through here, so no route can skip a pending safety follow-up.
function guard(){
 if(page!=='confirm')pending=null
 else if(!pending)page='questions'
 if(emergency){page='urgent';return}
 if(!journeyPages.includes(page)||page==='exit')return
 if(!active){page='home';endEdit();return}
 if(checkedPages.includes(page)&&!admitted){page='gate';return}
 if(page==='recheck'&&answers.onset!==1)page='questions'
 if(page==='unsure'&&answers.danger!==3||page==='caution'&&answers.danger!==3)page='questions'
 if(page==='questions'&&!Object.values(sections()).flat().includes(step))step='q9'
 if(checkedPages.includes(page)&&page!=='unsure'&&!(page==='questions'&&['danger','onset'].includes(step)))page=pendingCheck()||page
}
function render(focus=true){
 guard()
 stopVoice();reportGeneration++
 document.documentElement.className=[easy?'easy':'',contrast?'contrast':''].join(' ')
 document.documentElement.lang=bn?'bn':'en'
 $('header').innerHTML=masthead()+'<nav>'+btn('বাংলা|English','lang','link')+btn('Urgent help|জরুরি সহায়তা','urgent','urgent')+'</nav>'
 $('footer').innerHTML=row(btn('About|পরিচিতি','about','link'),btn('Sources & privacy|তথ্যসূত্র ও গোপনীয়তা','sources','link'),btn('Clear & exit|মুছে বের হন','clear','link'))+t('Prototype · Use fictional examples only. No clinical diagnosis. No emergency monitoring.|নমুনা সংস্করণ · কাল্পনিক তথ্য ব্যবহার করুন। রোগ নির্ণয় বা জরুরি পর্যবেক্ষণ করা হয় না।')
 if(emergency){
  $('#paper').replaceChildren()
  $('header').innerHTML=masthead()+btn('বাংলা|English','lang','link')
  $('footer').innerHTML=btn('Clear & exit|মুছে বের হন','clear','link')+t('No emergency monitoring.|জরুরি পর্যবেক্ষণ করা হয় না।')
 }
 $('header').innerHTML+=preferences()
 route()
 if(!emergency&&!['urgent','exit'].includes(page))$('footer').innerHTML+=pilot()
 if(['health','sources',...Object.keys(guides)].includes(page)&&!['home','care','nurses','about'].includes(page))$('footer').innerHTML+=p(scopeNote)
 if(Object.hasOwn(guides,page))$('footer').innerHTML+=p('Pilot enquiries · Contact your inviting clinic without sending medical details.|পাইলট সম্পর্কে আমন্ত্রণকারী ক্লিনিকে যোগাযোগ করুন। চিকিৎসার তথ্য পাঠাবেন না।')
 let s=['forms','health',...Object.keys(guides)].includes(page)?journeyNav():back()
 if(page==='home'){
 s='<div class=hero><div class=intro>'+title('What do you need <em>help with today?</em>|আজ কোন বিষয়ে <em>সাহায্য দরকার?</em>')+p(guides.home[1])+(active?resumeRow():'')+'</div>'+$('#art').innerHTML+'</div>'+homeCards()
 s+='<small class=privacy>'+icon('pin')+t(scopeNote)+'</small><small class=privacy>'+icon('lock')+t('Free · No sign-in. Your answers are not saved. Refreshing or closing the page clears them.|বিনামূল্যে · লগইন লাগে না। আপনার উত্তর সেভ করা হয় না। পাতা রিফ্রেশ বা বন্ধ করলে উত্তর মুছে যায়।')+'</small><small class="approval">'+t(reviewLine)+'</small>'
 }
 if(page==='care')s=carePage()
 if(page==='nurses')s=helpPage()
 if(Object.hasOwn(articles,page))s=articlePage()
 if(page==='forms')s+=title('Print a blank questionnaire|খালি প্রশ্নপত্র ছাপান')+p('Select English or Bangla above. No saved answers are printed.|উপরে বাংলা বা ইংরেজি বাছুন। আগের উত্তর ছাপা হবে না।')+row(btn('Print for myself|নিজের জন্য ছাপান','printSelf','primary'),btn('Print for family|পরিবারের জন্য ছাপান','printFamily'))
 if(page==='home')s='<details class="safety"><summary>'+t('Sudden confusion or stroke signs? Get help now|হঠাৎ বিভ্রান্তি বা স্ট্রোকের লক্ষণ? এখনই সাহায্য নিন')+'</summary>'+alertText()+'</details>'+s
 if(['urgent','gate','recheck'].includes(page))s=emergencyView()
 if(page==='questions')s=questionView()
 if(page==='confirm')s=confirmView()
 if(page==='unsure')s=unsureView()
 if(page==='caution')s=cautionView()
 if(page==='report'&&active&&admitted)s=reportView()
 if(['preview','review'].includes(page)&&active&&admitted)s=outcomes()
 if(page==='notes')s=summary()
 if(page==='visit')s=journeyNav()+title(guides.visit[0])+p(guides.visit[1])+p(guides.visit[2])+sample
 if(page==='signs')s+=title('What feels different?|কী বদলেছে?')+p('Look for a change from what was usual. One example alone cannot tell you the cause.|আগের তুলনায় কী বদলেছে দেখুন। একটি উদাহরণ থেকে কারণ বোঝা যায় না।')+topics.slice(0,6).map(r=>'<details><summary>'+t(r[0])+'</summary>'+p(t('Sometimes common — |মাঝে মাঝে স্বাভাবিক — ')+t(r[1]))+p(t('Worth discussing — |আলোচনা করা ভালো — ')+t(r[2]))+'</details>').join('')+p(visit)+btn('Prepare for a visit|সাক্ষাতের প্রস্তুতি','visit')
 if(['visit','signs'].includes(page)){
  if(page==='signs')s=s.replace('</h1>','</h1>'+p(guides.signs[1])+p(guides.signs[2]))
  s+=row(active?btn('Resume|আবার শুরু করুন','resume','primary'):btn('Start preparing|প্রস্তুতি শুরু করুন','memory','primary'),btn('Print blank form|খালি ফর্ম ছাপান','forms'))+guideActions()
 }
 if(page==='health')s+=title('Looking after brain health|মস্তিষ্কের যত্ন')+p('These habits may reduce risk but cannot guarantee prevention. Choose one manageable step.|এগুলো ঝুঁকি কমাতে পারে, প্রতিরোধের নিশ্চয়তা দেয় না। ছোট একটি পদক্ষেপ নিন।')+p('Stay active within your abilities, keep in touch with people you enjoy and eat a varied, balanced diet.|সামর্থ্য অনুযায়ী শরীরচর্চা করুন, প্রিয়জনের সঙ্গে যোগাযোগ রাখুন ও সুষম খাবার খান।')+p('Avoid tobacco and harmful alcohol use. Ask a clinician about blood pressure, diabetes and any hearing or vision difficulties.|তামাক ও ক্ষতিকর মাত্রায় অ্যালকোহল এড়ান। রক্তচাপ, ডায়াবেটিস এবং শোনা বা দেখার সমস্যা নিয়ে চিকিৎসকের সঙ্গে কথা বলুন।')+btn('Explore early signs|প্রাথমিক লক্ষণ','signs')
 if(page==='sources')s+=p(reviewLine)+p('Original unscored questions. Guidance informs the topics. Local routing rules await approval.|নিজস্ব প্রশ্নে স্কোর নেই। বিষয়গুলো নির্দেশিকা থেকে নেওয়া। স্থানীয় নিয়মের অনুমোদন বাকি।')+title('Sources & privacy|তথ্যসূত্র ও গোপনীয়তা')+p('Listen uses voices marked local by your browser. It reads fixed prompts and choices only. No microphone is needed. Use headphones in shared rooms.|শুনুন বোতামটি ব্রাউজারে স্থানীয় হিসেবে চিহ্নিত কণ্ঠ ব্যবহার করে। শুধু নির্ধারিত প্রশ্ন ও বিকল্প পড়ে। মাইক্রোফোন লাগে না। অন্যরা থাকলে হেডফোন ব্যবহার করুন।')+'<h2>'+t('Your privacy|আপনার গোপনীয়তা')+'</h2><ul>'+privacyNotes.map(x=>'<li>'+t(x)+'</li>').join('')+'</ul><h2>'+t('Sources|তথ্যসূত্র')+'</h2>'+[['NICE · Assessment','www.nice.org.uk/guidance/ng97/chapter/Recommendations'],['DETeCD · Primary care','pmc.ncbi.nlm.nih.gov/articles/PMC12173843/'],['NHS · Dementia tests','www.nhs.uk/conditions/dementia/symptoms-and-diagnosis/tests/'],['NIA · Diagnosis and specialists','www.nia.nih.gov/health/alzheimers-symptoms-and-diagnosis/how-alzheimers-disease-diagnosed'],['NHS · Memory','www.nhs.uk/symptoms/memory-loss-amnesia/'],['NHS · Sudden confusion','www.nhs.uk/symptoms/confusion/'],['NHS · Stroke','www.nhs.uk/conditions/stroke/symptoms/'],['NIA · Early signs','www.nia.nih.gov/health/memory-forgetfulness-and-aging-whats-normal-and-whats-not'],['WHO · Dementia','www.who.int/news-room/fact-sheets/detail/dementia'],['Bangladesh Police · 999','telecom-police.portal.gov.bd/pages/static-pages/695e3b0cc4774958d7b72321']].map(([a,b])=>'<p><a target=_blank rel=noreferrer href="https://'+b+'">'+a+'</a></p>').join('')+btn('Return|ফিরুন','return')
 if(page==='report'||page==='notes')s+=p('Downloaded files remain on your device after clearing.|মুছে ফেললেও ডাউনলোড করা ফাইল ডিভাইসে থাকবে।')
 if(['review','preview','notes'].includes(page))s+=p(guides.home[1])
 if(page==='exit')s=title('Your answers have been cleared.|আপনার উত্তর মুছে ফেলা হয়েছে।')+back()
 if(['visit','report','notes','caution'].includes(page)&&action()!=='emergency'){
  const careLink='<div class="careLink">'+btn(careName,'care')+'<span>'+t(careSubtitle)+'</span></div>'
  if(page==='report')s=s.replace('<article class="sheet">',careLink+'<article class="sheet">')
  else s+=careLink
 }
 m.innerHTML=page==='home'?s:'<div class="panel '+(page==='preview'?'review':page)+'">'+(icons[page]?'<i>'+icon(page)+'</i>':'')+s+'</div>';if(page==='notes'||page==='visit')syncPriority();if(focus){(m.querySelector('[role=alertdialog]')||m).focus();scrollTo(0,0)}
}
let blockedAt='',admitted=false,dangerSettled=false,suddenChecked=false
// Move one question, or finish at the summary. The short set also ends at the summary.
function advance(by=1){
 const order=Object.values(sections()).flat(),i=order.indexOf(step)+by
 if(i<0)page='gate'
 else if(i>=order.length||by>0&&step===sections().intro.at(-1)){page='review';completed=true;count('summary')}
 else{step=order[i];page='questions'}
}
// After a safety follow-up, return to the edit or the interrupted question.
function carryOn(){
 if(editing||step!=='danger')page='questions'
 else advance()
}
document.oninput=e=>{
 const el=e.target
 if(el.tagName==='TEXTAREA'){
  const k=el.dataset.key
  delete skipped[k];if(answers[k]===undefined)delete hidden[k]
  answers[k]=el.value
 }
 // Checklist ticks have no data-id. They are not answers and stay on the page only.
 if(el.type==='checkbox'&&el.dataset.id){hidden[el.dataset.id]=!el.checked;syncPriority()}
}
document.onchange=e=>{
 const el=e.target
 if(el.id==='format')reportLanguage=el.value
}
function beginRole(a){
 clear();assisted=a==='assisted';assessmentDate=new Date();family=a==='other'
 fields.concern[1]=family?['The person concerned|তিনি নিজে','I did|আমি নিজে','Both|দুজনেই','No current concern|এখন কোনো উদ্বেগ নেই',unsure]:['I did|আমি নিজে','Someone close to me|আমার কাছের কেউ','Both|দুজনেই','No current concern|এখন কোনো উদ্বেগ নেই',unsure]
 // The button already says this. It stays editable, and routing reads it like any other answer. PENDING CLINICAL APPROVAL.
 answers.concern=family?1:0
 active=true;page='gate'
}
let calledAt=0
// True when leaving now would lose something, because answers exist only in this tab.
const atRisk=()=>active&&Object.keys(answers).some(k=>k!=='concern'&&has(k))
document.onclick=e=>{
 if(e.target.closest('a[href^="tel:"]'))calledAt=Date.now()
 // Jump without changing the address, so Back still returns to the previous screen.
 const jump=e.target.closest('a[data-jump]')?.dataset?.jump
 if(jump&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();$('#'+jump).focus();$('#'+jump).scrollIntoView();return}
 const a=e.target.closest('button')?.dataset.a
 if(!a)return
 if(!emergency&&['allow','decline'].includes(a)){
  choosePrivacy(a==='allow')
  $('footer').querySelector('.pilot').outerHTML=pilot()
  const summary=$('footer').querySelector('.pilot summary')
  if(deferred)summary.parentElement.open=true
  summary.focus();return
 }
 // Between the two pages, going back to where you came from never builds a loop.
 if(!emergency&&a==='care'&&page!=='care'){if(page!=='nurses'||helpReturn!=='care')careReturn=page;page='care';render();return}
 if(!emergency&&a==='nurses'&&page!=='nurses'){if(page!=='care'||careReturn!=='nurses')helpReturn=page;page='nurses';render();return}
 if(!emergency&&page==='nurses'){
  if(a==='helpBack'){page=helpReturn;render();return}
  if(a==='helpPrint'){$('#paper').innerHTML=helpPrintout();window.print();return}
 }
 if(!emergency&&page==='care'){
  if(a==='careBack'){page=careReturn;render();return}
  if(a==='carePrint'){
   $('#paper').innerHTML=carePrintout()
   window.print();return
  }
 }
 if(!emergency&&a==='articlePrint'){$('#paper').innerHTML=articlePrintout();window.print();return}
 if(!emergency&&['copy','share'].includes(a)){shareGuide(a);return}
 if(a==='listen'){speak();return}
 if(a==='easy'||a==='contrast'){
  if(a==='easy')easy=!easy
  else contrast=!contrast
  render(false);$('header').querySelector('[data-a="'+a+'"]').focus();return
 }
 if(a==='lang')bn=1-bn
 else if(a==='clear'||a==='reset'){forgetTrail();clear();if(a==='clear'){page='exit';resetPrivacy()}}
 else if(emergency){
  if(a==='correct'){
   emergency=false;admitted=false
   if(blockedAt==='safety'){delete answers.danger;page='gate'}
   else page=blockedAt
  }
 }else if(a==='danger'){blockedAt=page;emergency=true;page='urgent'}
 else if(a==='urgent'||a==='sources'){if(!['urgent','sources'].includes(page))prev=page;page=a}
 else if(a==='return')page=prev
 else if(['other','self','assisted'].includes(a)){beginRole(a);startCount()}
 else if(a==='resume'){admitted=false;page='gate'}
 else if(a==='begin'){admitted=suddenChecked=true;page='questions'}
 else if(a.startsWith('pick')){
  const v=choices(step)[Number(a.slice(4))][0]
  if(!change(step,v)){render();return}
  if(step==='danger'&&v===0){blockedAt='safety';emergency=true;page='urgent';render();return}
  if(step==='danger'&&v===3){dangerSettled=false;page='unsure';render();return}
  if(step==='onset'&&v===1){suddenChecked=false;page='recheck';render();return}
  render(false)
  if(action()==='prompt')scrollTo(0,0)
  m.querySelector('[data-a="'+a+'"]').focus({preventScroll:true});return
 }
 else if(a.startsWith('edit-'))startEdit(a.slice(5))
 else if(a==='askDanger'){
  // Before the first summary, carry on from the danger question. Afterwards, return to the summary.
  if(completed)startEdit('danger')
  else{endEdit();step='danger';page='questions'}
 }
 else if(a==='cancel'){cancelEdit();say('Changes cancelled. Your earlier answers are back.|পরিবর্তন বাতিল হয়েছে। আগের উত্তর ফিরে এসেছে।')}
 else if(a==='remove'){if(change(step,undefined))say('Answer removed.|উত্তর মুছে ফেলা হয়েছে।')}
 else if(a==='keep'){page='questions';say('Your original answer was kept.|আগের উত্তর রাখা হয়েছে।')}
 else if(a==='replace'){applyChange(pending.k,pending.v);page='questions';say('Answer changed. Linked answers were removed.|উত্তর বদলানো হয়েছে। সংশ্লিষ্ট উত্তর মুছে ফেলা হয়েছে।')}
 else if(a==='dangerBack'){step='danger';page='questions'}
 else if(page==='unsure'&&a.startsWith('reply')){
  const reply=Number(a.slice(5)),outcome=unsureDangerRoute(reply)
  if(outcome!=='caution')answers.danger=reply
  if(outcome==='emergency'){blockedAt='safety';emergency=true;page='urgent'}
  else if(outcome==='caution'){dangerSettled=true;page='caution'}
  else carryOn()
 }
 else if(a==='more'){step=unanswered()||'q0';page='questions'}
 else if(a==='settled')carryOn()
 else if(a==='next'&&['danger','onset'].includes(step)&&pendingCheck())page=pendingCheck()
 else if(['next','back','skip'].includes(a)){
  // Skip only moves on. Remove answer is the one action that deletes.
  if(a==='skip'&&!has(step))skipped[step]=true
  if(editing){endEdit();page='review'}
  else advance(a==='back'?-1:1)
 }
 else if(a==='download'){downloadReport();return}
 else if(['blank','printSelf','printFamily'].includes(a)){worksheet(a==='blank'?family:a==='printFamily');return}
 else if(a==='print'){printNotes(false);return}
 else {endEdit();page=a}
 render()
}
// Leaving wipes this tab. Nothing is kept on the device.
window.onpagehide=()=>{resetPrivacy();clear();moving=true;render(false)}
window.onpageshow=e=>{if(e.persisted){moving=false;forgetTrail();render(false)}}
window.onbeforeunload=e=>{
 // A phone link does not leave the page, so never put a warning in front of a call.
 if(!atRisk()||Date.now()-calledAt<2000)return
 e.preventDefault();return e.returnValue='unsaved'
}
window.onpopstate=e=>{
 const s=e.state,x=s?.id===trailId?trail[s.at]:null
 if(moving){moving=false;if(x)at=s.at;else forgetTrail();route();return}
 // An active emergency screen stays until the answer is corrected.
 if(emergency){
  if(x&&s.at!==at){moving=true;history.go(at-s.at)}
  else if(!x){forgetTrail();render()}
  return
 }
 if(x){
  at=s.at;({page,prev,careReturn,helpReturn,editing}=x)
  if(x.journey!==journey&&journeyPages.includes(page))page='home'
  // Other pages keep the current question, so Resume continues from it.
  else if(checkedPages.includes(page))step=x.step
  if(!editing||page==='home')endEdit()
  else snap??=snapshot('notes')
 }else{
  const name=location.pathname.slice(10).split('/')[2]
  forgetTrail();endEdit();page=Object.hasOwn(guides,name)?name:'home'
 }
 render()
}
// Earlier versions could save answers on the device. Delete that copy, and only that one, whichever page opens first.
try{window.localStorage.removeItem('carry-you-draft')}catch{}
render(false)
