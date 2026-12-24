// Find nurses in Dhaka. The same copy is used on screen, without scripts, on paper and for local speech.
// Listings come from /providers.js, which the build limits to publishable entries.
const helpName='Find nurses|নার্স খুঁজুন'
const helpSubtitle='How to find a home nurse and what to check first|বাড়ির জন্য নার্স কীভাবে খুঁজবেন ও আগে কী যাচাই করবেন'
const helpIntro='This page covers Dhaka city only. Call first to confirm services, hours and fees. A listing is not a recommendation.|এই পাতায় শুধু ঢাকা শহরের তথ্য আছে। আগে ফোন করে সেবা, সময় ও খরচ জেনে নিন। তালিকায় থাকা মানে সুপারিশ নয়।'
const helpNotUrgent='These services are not for emergencies. In immediate danger or sudden illness, call 999.|এই সেবাগুলো জরুরি অবস্থার জন্য নয়। তাৎক্ষণিক বিপদে বা হঠাৎ অসুস্থ হলে ৯৯৯ নম্বরে কল করুন।'
const helpLater='Get urgent care first. Use this page afterwards, for follow-up care.|আগে জরুরি চিকিৎসা নিন। এই পাতা পরের চিকিৎসা ও যত্নের জন্য।'
const findTitle='How to find a nurse|কীভাবে নার্স খুঁজবেন',checkTitle='Before anyone enters your home|কাউকে বাড়িতে আনার আগে'
const findList=['Ask your doctor or hospital whether they can refer you to a home-nursing service.|আপনার ডাক্তার বা হাসপাতালকে জিজ্ঞেস করুন, তাঁরা বাড়িতে নার্সিং সেবার জন্য কোথাও রেফার করতে পারেন কি না।','Contact a home-care provider and ask for a registered nurse if clinical care is needed.|বাড়িতে সেবা দেয় এমন প্রতিষ্ঠানে যোগাযোগ করুন। চিকিৎসা-সেবা দরকার হলে নিবন্ধিত নার্স চান।','Use the checklist below before you agree to anything.|কোনো কিছুতে রাজি হওয়ার আগে নিচের তালিকা মিলিয়ে নিন।']
const findEmpty='We have no phone-confirmed providers to list yet.|ফোনে নিশ্চিত করা কোনো সেবাদাতা এখনও তালিকায় নেই।'
const whoTitle='Caregiver or nurse?|কেয়ারগিভার নাকি নার্স?'
const whoList=[['Trained caregiver|প্রশিক্ষিত কেয়ারগিভার','Washing, meals, company, routine and supervision.|গোসল, খাবার, সঙ্গ দেওয়া, দৈনন্দিন রুটিন ও দেখাশোনা।'],['Registered nurse|নিবন্ধিত নার্স','Injections, wound care, catheters, feeding tubes and other clinical care.|ইনজেকশন, ক্ষতের যত্ন, ক্যাথেটার, খাওয়ানোর নল ও অন্যান্য চিকিৎসা-সেবা।']]
const whoNotes=['Not every home caregiver is a nurse. Ask who will come and what they are qualified to do.|বাড়িতে সেবা দেন এমন সবাই নার্স নন। কে আসবেন এবং কোন কাজের যোগ্যতা তাঁর আছে জিজ্ঞেস করুন।','A doctor or nurse should help decide what clinical care is needed.|কী ধরনের চিকিৎসা-সেবা দরকার তা ঠিক করতে ডাক্তার বা নার্সের সাহায্য নিন।','If you want a case worker, ask the provider whether they have a “care coordinator or nursing supervisor”. Not every provider has one.|কেস ওয়ার্কার চাইলে সেবাদাতাকে জিজ্ঞেস করুন তাঁদের “কেয়ার কো-অর্ডিনেটর বা নার্সিং সুপারভাইজার” আছেন কি না। সব প্রতিষ্ঠানে নাও থাকতে পারেন।']
const nurseURL='https://bncdb.bnmc.gov.bd/verify/',nurseLink='Verify a nurse’s registration with BNMC|বিএনএমসিতে নার্সের নিবন্ধন যাচাই করুন'
const nurseNote='You can use the official Bangladesh Nursing and Midwifery Council verification service to check a nurse’s registration details.|নার্সের নিবন্ধনের তথ্য যাচাই করতে বাংলাদেশ নার্সিং ও মিডওয়াইফারি কাউন্সিলের অফিসিয়াল যাচাই সেবা ব্যবহার করতে পারেন।'
const checkGroups=[
 ['Before the first visit|প্রথম দিনের আগে',[
  'Get the person’s full name, photo ID and role.|তাঁর পুরো নাম, ছবিসহ পরিচয়পত্র ও দায়িত্ব জেনে নিন।',
  'For a nurse, get the registration number and check it with the nursing council. The search needs the number and course name. Match the result to their photo ID.|নার্স হলে নিবন্ধন নম্বর নিয়ে নার্সিং কাউন্সিলে যাচাই করুন। খুঁজতে নম্বর ও কোর্সের নাম লাগবে। ফলাফল তাঁর ছবিসহ পরিচয়পত্রের সঙ্গে মিলিয়ে দেখুন।',
  'Ask about dementia experience and training.|ডিমেনশিয়া বিষয়ে অভিজ্ঞতা ও প্রশিক্ষণ আছে কি না জিজ্ঞেস করুন।',
  'Ask what police or background checks were done, and ask to see proof.|পুলিশি বা অতীত রেকর্ডের কী যাচাই হয়েছে জিজ্ঞেস করুন ও প্রমাণ দেখতে চান।',
  'Call two recent family references.|সম্প্রতি সেবা নিয়েছেন এমন দুটি পরিবারকে ফোন করে মতামত নিন।',
  'Get the duties, hours, total price, replacement policy, complaints contact and emergency plan in writing.|কাজের তালিকা, সময়, মোট খরচ, বদলি লোকের নিয়ম, অভিযোগ জানানোর ঠিকানা ও জরুরি পরিকল্পনা লিখিত নিন।',
  'Involve the person receiving care and ask what they are comfortable with.|যিনি সেবা নেবেন তাঁকে সঙ্গে রাখুন এবং কীসে তিনি স্বস্তি পান জিজ্ঞেস করুন।']],
 ['On the first day|প্রথম দিনে',[
  'Check that the person who arrives matches the name and photo ID.|যিনি এসেছেন তাঁর নাম ও ছবিসহ পরিচয়পত্র মিলিয়ে দেখুন।',
  'Have a trusted person stay for a supervised trial shift.|প্রথম দিন পরীক্ষামূলক কাজের সময় বিশ্বস্ত কেউ সঙ্গে থেকে দেখুন।',
  'Lock away cash, valuables, bank cards and important documents.|নগদ টাকা, দামি জিনিস, ব্যাংক কার্ড ও জরুরি কাগজপত্র তালাবদ্ধ রাখুন।',
  'Share the care routine, allergies, emergency contacts and a doctor-approved medicine list.|যত্নের রুটিন, অ্যালার্জি, জরুরি যোগাযোগ ও ডাক্তারের অনুমোদিত ওষুধের তালিকা দিন।',
  'Agree who may give medicines and how each dose is written down.|কে ওষুধ দিতে পারবেন এবং প্রতিটি ডোজ কীভাবে লিখে রাখা হবে ঠিক করুন।']],
 ['Keep checking|নিয়মিত খেয়াল রাখুন',[
  'Visit or call at different times, and ask the person how they feel.|বিভিন্ন সময়ে দেখতে যান বা ফোন করুন, আর তিনি কেমন বোধ করছেন জিজ্ঞেস করুন।',
  'Act on unexplained injuries, fear, missing money or medicines, or a carer who blocks private conversations. Make sure the person is safe, stop the visits and contact the provider. In immediate danger, call 999.|কারণ জানা নেই এমন আঘাত, ভয়, টাকা বা ওষুধ হারানো, কিংবা একান্তে কথা বলতে বাধা দিলে ব্যবস্থা নিন। তাঁর নিরাপত্তা নিশ্চিত করুন, সেবা বন্ধ করুন ও সেবাদাতাকে জানান। তাৎক্ষণিক বিপদে ৯৯৯ নম্বরে কল করুন।']]
]
const ticksNote='Ticks are not saved or sent. They clear when you leave this page or change the language or display.|টিক চিহ্ন সেভ বা পাঠানো হয় না। পাতা ছাড়লে অথবা ভাষা বা ডিসপ্লে বদলালে মুছে যায়।'
const helpStale='Not recently confirmed. Please check before relying on this.|সম্প্রতি নিশ্চিত করা হয়নি। নির্ভর করার আগে যাচাই করে নিন।'
const helpLife=90
const dhakaToday=()=>new Date(Date.now()+21600000).toISOString().slice(0,10)
// First day on which a confirmation is more than 90 days old.
const staleFrom=day=>new Date(Date.parse(day)+(helpLife+1)*864e5).toISOString().slice(0,10)
const confirmedLine=day=>['Confirmed by phone: ','ফোনে নিশ্চিত করা হয়েছে: '].map((label,i)=>label+new Date(day).toLocaleDateString(i?'bn-BD':'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})).join('|')
const banglaDigits=s=>s.replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d])
const callText=phone=>'Call '+phone+'|'+banglaDigits(phone)+' নম্বরে কল করুন'
const spokenDigits=phone=>'Phone '+[...phone].join(' ')+'|ফোন '+[...phone].map(d=>['শূন্য','এক','দুই','তিন','চার','পাঁচ','ছয়','সাত','আট','নয়'][d]).join(' ')
const helpList=()=>typeof providers==='undefined'?[]:providers
const outside=(tx,url,label)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+tx(label)+tx(' · external site ↗| · অন্য সাইট ↗')+'</a>'
const staleNote=tx=>'<p class="notice">'+tx(helpStale)+'</p>'
// The server adds the stale note to the no-script page, using data-stale.
function listing(tx,e,today){
 const safe=s=>tx(s).replaceAll('&','&amp;')
 return '<article class="listing">'+(e.hidden?'<p class="warning">'+tx(e.hidden)+'</p>':'')+'<h3>'+safe(e.name)+'</h3>'+
 (e.area?'<p>'+tx('Area: |এলাকা: ')+safe(e.area)+'</p>':'')+(e.address?'<p>'+safe(e.address)+'</p>':'')+'<p>'+safe(e.description)+'</p>'+
 (e.phone?'<p><a class="call" href="tel:'+e.phone+'">'+tx(callText(e.phone))+'</a></p>':'')+
 '<p>'+outside(safe,e.website||e.source,e.name)+'</p>'+
 (e.phoneConfirmed?'<p class="confirmed" data-stale="'+staleFrom(e.phoneConfirmed)+'">'+tx(confirmedLine(e.phoneConfirmed))+'</p>'+(today>=staleFrom(e.phoneConfirmed)?staleNote(tx):''):'')+'</article>'
}
// o.care is the way to the doctors guide: a button in the app, so answers stay, or a link without scripts. Paper has neither.
function helpBody(tx,o){
 const h2=(s,id)=>'<h2'+(id?' id="'+id+'" tabindex="-1"':'')+'>'+tx(s)+'</h2>',h3=s=>'<h3>'+tx(s)+'</h3>',para=s=>'<p>'+tx(s)+'</p>',ul=list=>'<ul>'+list.map(s=>'<li>'+s+'</li>').join('')+'</ul>'
 const jump=(id,s)=>'<a href="'+o.path+'#'+id+'" data-jump="'+id+'">'+tx(s)+'</a>'
 const tick=s=>o.paper?'□ '+tx(s):'<label><input type="checkbox" autocomplete="off"><span>'+tx(s)+'</span></label>'
 return para(helpIntro)+'<div class="notice"><p>'+tx(helpNotUrgent)+'</p>'+(o.paper?'':'<a class="call" href="tel:999">'+tx('Call 999|৯৯৯ নম্বরে কল করুন')+'</a>')+'</div>'+
 (o.paper?'':'<nav class="jumps" aria-label="'+tx('On this page|এই পাতায়')+'">'+jump('find',findTitle)+jump('checklist',checkTitle)+'</nav>')+
 '<section>'+h2(findTitle,'find')+ul(findList.map(tx))+(o.list.length?o.list.map(e=>listing(tx,e,o.today)).join(''):para(findEmpty))+'</section>'+
 '<section>'+h2(whoTitle)+ul(whoList.map(([a,b])=>'<strong>'+tx(a)+'</strong>: '+tx(b)))+whoNotes.map(para).join('')+'</section>'+
 '<section class="homeCheck">'+h2(checkTitle,'checklist')+(o.paper?'':para(ticksNote))+
 checkGroups.map(([name,list],g)=>h3(name)+'<ul class="ticks">'+list.map((s,i)=>'<li>'+tick(s)+(g===0&&i===1?para(nurseNote)+'<p>'+outside(tx,nurseURL,nurseLink)+'</p>':'')+'</li>').join('')+'</ul>').join('')+(o.print||'')+'</section>'+
 (o.care?'<section>'+o.care+'</section>':'')
}
let helpReturn='home'
function helpLead(){
 return action()==='prompt'?guidance()+p(urgentWhere)+p(nearest)+p(helpLater):cautious()?cautionBox():''
}
function helpPage(){
 if(emergency||action()==='emergency')return emergencyView()
 return helpLead()+btn(helpReturn==='home'?'Home|শুরু':'Go back|ফিরে যান','helpBack','link')+title(helpName)+listenButton()+
 helpBody(t,{list:helpList(),today:dhakaToday(),path:routeFor('nurses',bn),care:btn(careName,'care'),print:btn('Print this page and checklist|এই পাতা ও তালিকা ছাপান','helpPrint','primary')+p('The printed boxes are blank.|ছাপানো ঘরগুলো ফাঁকা থাকবে।')})+guideActions()
}
function helpPrintout(){
 return printBrand()+p(urgent)+(action()==='prompt'?p(promptHelp)+p(urgentWhere)+p(nearest)+p(helpLater):cautious()?p(cautionText()):'')+title(helpName)+helpBody(t,{list:helpList(),today:dhakaToday(),paper:true})
}
function helpSpeech(){
 const today=dhakaToday()
 const listed=helpList().flatMap(e=>[e.name,e.address||e.area,e.description,e.phone&&spokenDigits(e.phone),e.phoneConfirmed&&confirmedLine(e.phoneConfirmed),e.phoneConfirmed&&today>=staleFrom(e.phoneConfirmed)&&helpStale]).filter(Boolean)
 return sentences([...(action()==='prompt'?[promptHelp,spokenEmergency,urgentWhere,nearest,helpLater]:cautious()?[cautionText(),spokenEmergency]:[]),helpName,helpIntro,aloud(helpNotUrgent),
  findTitle,...findList,...(listed.length?listed:[findEmpty]),whoTitle,...whoList.flat(),...whoNotes,
  checkTitle,...checkGroups.flatMap(([name,list])=>[name,...list.map(aloud)])])
}
if(typeof module!=='undefined')module.exports={helpBody,helpLife,staleFrom,staleNote,dhakaToday}
