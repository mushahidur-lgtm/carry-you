// Explicit answers only. The visual groups are for reading, never for scoring.
const areas=[
 ['health','Recent memory|সাম্প্রতিক স্মৃতি',['q0','q1']],
 ['talk','Communication|যোগাযোগ',['q2']],
 ['wallet','Financial management|টাকা ও বিলের হিসাব',['q3']],
 ['pin','Familiar surroundings|পরিচিত জায়গা',['q5']],
 ['home','Daily independence|দৈনন্দিন কাজে স্বনির্ভরতা',['q4','q6','q7','q9']],
 ['other','Behaviour and interests|আচরণ ও আগ্রহ',['q8']]
]
const unreported='Unanswered|উত্তর দেওয়া হয়নি'
// Skipped and never answered both mean unknown. Only the label differs, never the routing.
const blank=k=>skipped[k]?'Unanswered (skipped)|উত্তর দেওয়া হয়নি (বাদ দেওয়া হয়েছে)':unreported
function observation([symbol,name,keys]){
 const positive=keys.filter(changed)
 const unanswered=keys.filter(k=>answers[k]===undefined)
 const unknown=keys.filter(k=>answers[k]===(k==='q9'?2:3))
 const daily=keys.includes('q9')
 const independent=answers.impact
 let status='No changes reported|পরিবর্তনের কথা জানানো হয়নি',tone='plain'
 if(daily&&(independent===2||independent===3)){
  status='Additional assistance|অতিরিক্ত সাহায্য লাগে';tone='focus'
 }else if(daily&&independent===1){
  status='More effort needed|বেশি চেষ্টা লাগে';tone='focus'
 }else if(positive.length){
  status='Changes reported|পরিবর্তন জানানো হয়েছে';tone='focus'
 }else if(unknown.length||daily&&independent===4){
  status=unsure;tone='unknown'
 }else if(unanswered.length){
  status=unanswered.length===keys.length?unreported:'Partly answered|আংশিক উত্তর';tone='unknown'
 }else if(keys.every(k=>answers[k]===(k==='q9'?3:4))){
  status=keys.length===1?fields[keys[0]][1][4]:'Not applicable|প্রযোজ্য নয়';tone='unknown'
 }
 const detail=keys.map(k=>t(fields[k][0])+' · '+(value(k)||t(blank(k))))
 if(daily&&value('impact'))detail.unshift(value('impact'))
 if(daily&&value('why'))detail.push(t('Reason for handover|দায়িত্ব বদলের কারণ')+' · '+value('why'))
 return {symbol,name:t(name),status:t(status),tone,detail,positive}
}
function trendRow(){
 return {symbol:'clock',name:t('Progression|পরিবর্তনের ধারা'),status:value('trend')||t(unreported),
 tone:answers.trend===undefined||answers.trend===5?'unknown':'plain',
 detail:['onset','when','frequency','trend'].map(k=>t(fields[k][0])+' · '+(value(k)||t(blank(k))))}
}
function areaView(r){
 return '<details class="area '+r.tone+'"><summary><span>'+icon(r.symbol)+r.name+'</span><b>'+r.status+'</b></summary><ul>'+r.detail.map(v=>'<li>'+v+'</li>').join('')+'</ul></details>'
}
function joinAreas(names){
 if(names.length<2)return names.join('')
 return names.slice(0,-1).join(', ')+t(' and | ও ')+names.at(-1)
}
function completeNoChange(){
 return answers.concern===3&&answers.danger===2&&answers.agree!==0&&core.every(k=>answers[k]===(k==='q9'?1:0))&&!answers.story?.trim()&&!answers.view?.trim()&&!answers.context?.trim()
}
function resultLead(rows){
 const names=rows.filter(r=>r.positive.length||r.tone==='focus').map(r=>bn?r.name:r.name.toLowerCase())
 if(names.length)return bn?'আপনি '+joinAreas(names)+' বিষয়ে পরিবর্তনের কথা জানিয়েছেন।':'You reported changes in '+joinAreas(names)+'.'
 if(concerned())return t('You raised a concern. A specific example can help a doctor understand it.|আপনি উদ্বেগের কথা বলেছেন। একটি নির্দিষ্ট উদাহরণ চিকিৎসককে বুঝতে সাহায্য করতে পারে।')
 if(completeNoChange())return t('You reported no changes in the activities covered here.|এখানে উল্লেখ করা কাজে আপনি কোনো পরিবর্তনের কথা জানাননি।')
 return t('Some details are missing or unclear. You can still prepare for a visit.|কিছু তথ্য অসম্পূর্ণ বা অস্পষ্ট। তবুও চিকিৎসকের সঙ্গে দেখা করার প্রস্তুতি নিতে পারেন।')
}
function functionalImpact(){
 const lines=[]
 if(value('impact'))lines.push(t('Day-to-day support|দৈনন্দিন সহায়তা')+' · '+value('impact'))
 if(answers.q9===0){
  lines.push(t('Someone else took over a task.|অন্য কেউ একটি দায়িত্ব নিয়েছেন।'))
  if(value('why'))lines.push(t('Reason given|জানানো কারণ')+' · '+value('why'))
 }
 if(!lines.length&&['q3','q4','q5','q6','q7'].some(changed))lines.push(t('You described a change in a routine activity. How much support is needed is unclear.|নিয়মিত কাজে পরিবর্তনের কথা জানিয়েছেন। কতটা সহায়তা দরকার তা স্পষ্ট নয়।'))
 if(!lines.length)lines.push(t('The amount of help needed was not specified.|কতটা সহায়তা দরকার তা উল্লেখ করা হয়নি।'))
 if(answers.agree===0)lines.push(t('Your perspectives differ. Bring both accounts to the visit.|আপনাদের মত আলাদা। চিকিৎসককে দুজনের কথাই জানান।'))
 return lines.map(x=>'<p>'+x+'</p>').join('')
}
function discussion(){
 const prompts=[]
 if(answers.danger===1)prompts.push('What can we do about the recent safety incident today?|সম্প্রতি ঘটে যাওয়া ঝুঁকির বিষয়ে আজই কী করতে পারি?')
 if(changed('q0')||changed('q1'))prompts.push('Which examples of forgetfulness would help you understand what changed?|কী ধরনের ভুলে যাওয়ার উদাহরণ দিলে পরিবর্তনটি বুঝতে সুবিধা হবে?')
 if(changed('q2'))prompts.push('What could make finding familiar words harder?|পরিচিত শব্দ খুঁজে পেতে অসুবিধার কারণ কী হতে পারে?')
 if(changed('q3'))prompts.push('How can we support bill payments while keeping the person involved?|তাঁকে সক্রিয় রেখে কীভাবে বিল পরিশোধে সাহায্য করা যায়?')
 if(changed('q4'))prompts.push('Can we review the medicine list and how to keep track of doses?|ওষুধের তালিকা ও সেবনের হিসাব রাখার উপায় কি দেখে নিতে পারি?')
 if(changed('q5'))prompts.push('What support would help with familiar journeys?|পরিচিত পথে চলার সময় কী সহায়তা কাজে আসতে পারে?')
 if(changed('q8'))prompts.push('Could mood or sleep be affecting everyday interests?|মন বা ঘুমের কারণে কি দৈনন্দিন কাজে আগ্রহ বদলাতে পারে?')
 if(changed('q6')||changed('q7')||changed('q9')||[1,2,3].includes(answers.impact))prompts.push('Which daily tasks need support, and what can still be done independently?|কোন কাজে সাহায্য দরকার আর কোন কাজ নিজে করা সম্ভব?')
 prompts.push('What could explain the concern, what checks would help and when should we follow up?|উদ্বেগের কারণ কী হতে পারে, কী পরীক্ষা দরকার এবং আবার কবে দেখা করব?')
 return '<ul>'+prompts.map(x=>'<li>'+t(x)+'</li>').join('')+'</ul>'
}
function outcomes(){
 const route=action()
 if(route==='emergency')return emergencyView()
 const rows=areas.map(observation)
 const prompt=route==='prompt'
 const next=prompt?guidance():route==='visit'?p('Arrange an appointment with a primary care doctor. You can do this even if everyday tasks are still manageable.|এখনই একজন সাধারণ চিকিৎসকের সঙ্গে দেখা করার সময় নিন। দৈনন্দিন কাজ নিজে করতে পারলেও দেখা করতে পারেন।'):p('These answers cannot rule out a problem. If you or someone close to you is worried, arrange a medical visit.|এই উত্তর থেকে সমস্যা নেই বলা যায় না। আপনি বা কাছের কেউ চিন্তিত হলে চিকিৎসকের সঙ্গে দেখা করুন।')
 const reason=answers.danger===1?'You mentioned a recent safety incident.|আপনি সম্প্রতি একটি ঝুঁকির ঘটনার কথা জানিয়েছেন।':answers.trend===2?'You described rapid worsening.|আপনি দ্রুত অবনতির কথা জানিয়েছেন।':answers.onset===1?'You described a sudden start.|আপনি হঠাৎ শুরু হওয়ার কথা জানিয়েছেন।':''
 let s=row(back(),'<small>'+t(assisted?'Self observation with help|সহায়তা নিয়ে নিজের পর্যবেক্ষণ':family?'Family observation|পরিবারের পর্যবেক্ষণ':'Self observation|নিজের পর্যবেক্ষণ')+'</small>')
 s+=title('What you noticed|আপনার পর্যবেক্ষণ')
 if(prompt)s+=next+p(reason)
 if(answers.danger===3||cautious())s+=cautionBox()
 s+=skippedNote()
 s+='<p class="lead">'+resultLead(rows)+'</p>'
 if(route==='visit'||route==='learn'&&!cautious())s+='<section class="next"><h2>'+t('Your next step|পরবর্তী পদক্ষেপ')+'</h2>'+next+'</section>'
 if(page==='preview')s+=btn('Return to questions|প্রশ্নে ফিরুন','questions','primary')
 s+='<h2>'+t('What you told us|আপনি যা জানিয়েছেন')+'</h2><ul>'+['concern',...sections().intro].map(k=>'<li>'+fieldName(k)+' · <b>'+(esc(value(k))||t(blank(k)))+'</b></li>').join('')+'</ul>'
 if(unanswered())s+=btn('Tell us more (optional)|আরও জানান (ঐচ্ছিক)','more','link')
 s+=btn('Edit answers & prepare PDF|উত্তর বদলান ও পিডিএফ তৈরি করুন','notes','link')
 if(core.some(has)){
 s+='<h2>'+t('Everyday changes|দৈনন্দিন পরিবর্তন')+'</h2><small>'+t('Open an area to see your answers. These observations cannot diagnose dementia.|উত্তর দেখতে একটি বিষয় খুলুন। এই পর্যবেক্ষণ দিয়ে ডিমেনশিয়া নির্ণয় করা যায় না।')+'</small>'
 if(value('priority'))s+=p(t('When and how often refer to your chosen topic · |কবে ও কত ঘন ঘন, তা আপনার বাছাই করা বিষয়ের জন্য · ')+value('priority'))
 s+='<div class=areas>'+[...rows,trendRow()].map(areaView).join('')+'</div>'
 }
 s+='<h2>'+t('Everyday support|দৈনন্দিন সহায়তা')+'</h2>'+functionalImpact()
 s+='<h2>'+t('Why discuss this?|কেন আলোচনা করবেন?')+'</h2>'+p('Changes from a familiar routine can have several causes, including sleep difficulties, mood or medicines. A doctor can look for treatable causes. If changes continue or worsen after a visit, arrange follow-up.|পরিচিত কাজে পরিবর্তনের পেছনে ঘুমের সমস্যা, মন বা ওষুধসহ বিভিন্ন কারণ থাকতে পারে। চিকিৎসক চিকিৎসাযোগ্য কারণ খুঁজতে পারেন। দেখা করার পরও পরিবর্তন থাকলে বা বাড়লে আবার যোগাযোগ করুন।')
 s+='<h2>'+t('Questions for your doctor|ডাক্তারকে যা জিজ্ঞেস করতে পারেন')+'</h2>'+discussion()
 s+='<h2>'+t(remindersTitle)+'</h2><ul>'+reminders.map(x=>'<li>'+t(x)+'</li>').join('')+'</ul>'+row(btn('Prepare for a doctor visit|ডাক্তার দেখানোর প্রস্তুতি নিন','care','primary'),btn('Prepare consultation PDF|সাক্ষাতের পিডিএফ তৈরি করুন','notes'))+'<aside class="safety">'+icon('urgent')+'<strong>'+t('When to get immediate help|কখন জরুরি সাহায্য নেবেন')+'</strong>'+alertText()+'</aside>'
 return s
}
