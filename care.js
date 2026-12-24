// The same copy is compiled into the no-script page and used for print and local speech.
const careName='A Guide to Visiting a Doctor|ডাক্তার দেখানোর নির্দেশিকা'
const careSubtitle='How to choose a doctor, what to ask and a checklist to print|কীভাবে ডাক্তার বাছবেন, কী জিজ্ঞেস করবেন ও ছাপানোর মতো তালিকা'
const careIntro='You can see a doctor without answering the questions on this site. Choose who helps and what to share.|এই সাইটের প্রশ্নের উত্তর না দিয়েও ডাক্তার দেখানো যায়। কে সাহায্য করবেন আর কী জানাবেন তা আপনি ঠিক করুন।'
const scriptText='We’ve noticed changes in memory and everyday tasks. Could we arrange a visit with a doctor? What should we bring, and what will it cost?|স্মৃতি আর দৈনন্দিন কাজে কিছু পরিবর্তন লক্ষ করেছি। ডাক্তার দেখানোর জন্য কি সময় নেওয়া যাবে? কী কী সঙ্গে আনতে হবে আর খরচ কত?'
const items=['Examples and dates|উদাহরণ ও তারিখ','When the changes began|কখন পরিবর্তন শুরু হয়েছে','Daily tasks and help needed|দৈনন্দিন কাজ ও প্রয়োজনীয় সাহায্য','Current medicines|বর্তমান ওষুধ','Questions for the doctor|ডাক্তারকে করার প্রশ্ন']
const routine='For ongoing concerns, arrange a visit with a primary care doctor or general medicine clinic.|উদ্বেগ থাকলে সাধারণ চিকিৎসক বা মেডিসিন বিভাগে দেখা করার সময় নিন।'
const advice='For non-emergency advice or government hospital information, follow the phone prompts. Call charges may apply. If you are in another country, ask someone in Dhaka to call.|জরুরি নয় এমন পরামর্শ বা সরকারি হাসপাতালের তথ্যের জন্য ফোনের নির্দেশনা শুনুন। কল চার্জ প্রযোজ্য হতে পারে। আপনি অন্য দেশে থাকলে ঢাকায় থাকা কাউকে কল করতে বলুন।'
const registry='Search by area and facility type. Call before travelling to check services, hours and fees. A listing does not confirm specialist care.|এলাকা ও প্রতিষ্ঠানের ধরন দিয়ে খুঁজুন। যাওয়ার আগে ফোন করে সেবা, সময় ও খরচ জেনে নিন। তালিকায় থাকলেই বিশেষজ্ঞ সেবা নিশ্চিত নয়।'
// Urgent readers must not be told to phone ahead or compare fees first.
const urgentRegistry='Search by area and facility type. Do not delay care to check services, hours or fees.|এলাকা ও প্রতিষ্ঠানের ধরন দিয়ে খুঁজুন। সেবা, সময় বা খরচ যাচাই করতে গিয়ে চিকিৎসা নিতে দেরি করবেন না।'
const alternate='If you cannot connect, ask a nearby clinic or hospital reception for help arranging a visit.|যোগাযোগ না হলে কাছের ক্লিনিক বা হাসপাতালের অভ্যর্থনা ডেস্কে সাহায্য চান।'
const urgentWhere='Seek urgent care from an available clinician or health facility. Do not wait for a callback or report.|এখনই চিকিৎসক বা স্বাস্থ্যকেন্দ্রে জরুরি চিকিৎসা নিন। ফোন বা রিপোর্টের অপেক্ষা করবেন না।'
const nearest='Go to the nearest available medical facility for urgent assessment.|জরুরি মূল্যায়নের জন্য কাছের চিকিৎসাকেন্দ্রে যান।'
const notEmergency='16263 gives non-emergency advice. It does not replace 999. Do not wait for a callback before getting help.|১৬২৬৩ জরুরি নয় এমন পরামর্শ দেয়। এটি ৯৯৯-এর বিকল্প নয়। সাহায্য নিতে ফিরতি কলের অপেক্ষা করবেন না।'
// The blank stays empty on purpose. Answers are never copied into the script.
const urgentScript='We need a medical assessment today. This is what happened (say or write it here): ____________. Can a doctor see us today? If not, where should we go now?|আজই ডাক্তার দেখানো দরকার। যা ঘটেছে (এখানে বলুন বা লিখুন): ____________। আজ কি ডাক্তার দেখানো যাবে? না হলে এখন কোথায় যাব?'
const noDelay='Do not delay care to collect these.|এগুলো জোগাড় করতে গিয়ে চিকিৎসা নিতে দেরি করবেন না।'
// Source: contact check recorded in REVIEW.md. Update both dates together after re-checking every number and link.
const checked='2026-12-18',expiry='2027-01-18'
const checkedLine=['Last checked: ','সর্বশেষ যাচাই: '].map((label,i)=>label+new Date(checked).toLocaleDateString(i?'bn-BD':'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})).join('|')
const overdue='These details are due for another check. Please confirm the number, opening hours and fees before you rely on them.|এই তথ্য আবার যাচাই করার সময় হয়েছে। নির্ভর করার আগে নম্বর, সময় ও খরচ নিশ্চিত করে নিন।'
const urgentOverdue='These details are due for another check. If they do not work, go to the nearest medical facility or call 999.|এই তথ্য আবার যাচাই করার সময় হয়েছে। এতে কাজ না হলে কাছের চিকিৎসাকেন্দ্রে যান বা ৯৯৯ নম্বরে কল করুন।'
function resources(tx,fresh,urgentCare=false){
 return '<section class="services"><h2>'+tx('Bangladesh · nationwide|বাংলাদেশ · সারা দেশে')+'</h2>'+
 (urgentCare?'<p><strong>'+tx(notEmergency)+'</strong></p>':'')+'<p class="checked">'+tx(checkedLine)+'</p>'+(fresh?'':'<p class="notice">'+tx(urgentCare?urgentOverdue:overdue)+'</p>')+
 '<h3>'+tx('Shastho Batayon|স্বাস্থ্য বাতায়ন')+'</h3><p>'+tx(advice)+'</p><a class="call" href="tel:16263">'+tx('Call 16263|১৬২৬৩-এ কল করুন')+'</a><h3>'+tx('Find a facility|চিকিৎসাকেন্দ্র খুঁজুন')+'</h3><p>'+tx(urgentCare?urgentRegistry:registry)+'</p><a href="https://hris.mohfw.gov.bd/public/facility-registry" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+tx('DGHS directory · external site ↗|স্বাস্থ্য অধিদপ্তরের তালিকা · অন্য সাইট ↗')+'</a>'+
 (urgentCare?'':'<p>'+tx(alternate)+'</p>')+'</section>'
}
// Urgent readers get the short list. The guide has the full one.
function handout(tx){
 return '<section class="handout"><h2>'+tx('What to say when calling|ফোনে কী বলবেন')+'</h2><blockquote>“'+tx(urgentScript)+'”</blockquote><h2>'+tx('Bring to your visit|সঙ্গে নিন')+'</h2>'+'<p>'+tx(noDelay)+'</p><ul>'+items.map(v=>'<li>'+tx(v)+'</li>').join('')+'</ul></section>'
}
// The Doctors Guide. guideBody makes the screen, no-script and paper versions from the same copy.
const guideIntro='This page helps you choose a doctor, prepare for the visit and talk with the doctor. Carry You does not list or recommend doctors or hospitals.|ডাক্তার বেছে নেওয়া, দেখানোর আগে প্রস্তুতি নেওয়া ও ডাক্তারের সঙ্গে কথা বলতে এই পাতা সাহায্য করবে। Carry You কোনো ডাক্তার বা হাসপাতালের তালিকা দেয় না, সুপারিশও করে না।'
const guideSudden='Sudden confusion, or a sudden change in alertness, thinking or behaviour, needs urgent medical help. Do not wait for a routine appointment.|হঠাৎ বিভ্রান্তি, কিংবা সজাগ থাকা, চিন্তা বা আচরণে হঠাৎ বদল দেখা দিলে জরুরি চিকিৎসা দরকার। সাধারণ সাক্ষাতের জন্য অপেক্ষা করবেন না।'
const guideTicks='Ticks are not saved or sent. They clear when you leave this page or change the language or display.|টিক চিহ্ন সেভ বা পাঠানো হয় না। পাতা ছাড়লে অথবা ভাষা বা ডিসপ্লে বদলালে মুছে যায়।'
const bookTitle='Before booking an appointment|সাক্ষাতের সময় নেওয়ার আগে',askTitle='Questions to ask before booking|সময় নেওয়ার আগে যা জিজ্ঞেস করবেন',bringTitle='What to bring to the appointment|সাক্ষাতে যা সঙ্গে নেবেন',duringTitle='During the appointment|ডাক্তারের সঙ্গে কথা বলার সময়',afterTitle='After the appointment|ডাক্তার দেখানোর পরে'
const startTitle='Where to start|কোথা থেকে শুরু করবেন'
const startNotes=['A general physician is often a good place to start. They can listen to your concerns, look for common causes and refer you to a specialist if needed.|শুরুতে একজন সাধারণ চিকিৎসক বা মেডিসিনের ডাক্তার দেখানো অনেক ক্ষেত্রেই ভালো। তিনি আপনার কথা শুনে সাধারণ কারণগুলো খুঁজে দেখতে পারেন। দরকার হলে বিশেষজ্ঞের কাছে পাঠাতে পারেন।','Not everyone with memory changes needs a specialist straight away. It depends on the person’s health and what has changed. If things are getting worse quickly, seek medical advice promptly.|স্মৃতিতে পরিবর্তন হলেই সবার শুরুতে বিশেষজ্ঞ দেখানোর দরকার হয় না। এটি তাঁর স্বাস্থ্য ও পরিবর্তনের ধরনের ওপর নির্ভর করে। অবস্থা দ্রুত খারাপ হলে দেরি না করে চিকিৎসকের পরামর্শ নিন।']
const specialistTitle='Specialists you may be referred to|যেসব বিশেষজ্ঞের কাছে পাঠানো হতে পারে'
const specialists=[['Neurologist|নিউরোলজিস্ট (স্নায়ুরোগ বিশেষজ্ঞ)','Conditions of the brain and nerves.|মস্তিষ্ক ও স্নায়ুর রোগ দেখেন।'],['Psychiatrist|সাইকিয়াট্রিস্ট (মনোরোগ বিশেষজ্ঞ)','Mental health, mood and behaviour. Some also assess memory problems.|মানসিক স্বাস্থ্য, মন-মেজাজ ও আচরণের সমস্যা দেখেন। কেউ কেউ স্মৃতির সমস্যাও দেখেন।'],['Geriatrician|জেরিয়াট্রিশিয়ান (প্রবীণদের চিকিৎসক)','The overall health of older adults.|বয়স্ক মানুষের সার্বিক স্বাস্থ্য দেখেন।'],['Others|অন্যান্য','For example a hearing or eye specialist, if your doctor thinks another problem is playing a part.|যেমন কান বা চোখের ডাক্তার, যদি চিকিৎসক মনে করেন অন্য কোনো সমস্যাও এর সঙ্গে জড়িত।']]
const considerTitle='What to consider when choosing|ডাক্তার বাছাইয়ের সময় যা ভাববেন'
const consider=['Experience treating older adults|বয়স্ক মানুষের চিকিৎসার অভিজ্ঞতা','Experience assessing memory loss and changes in thinking|স্মৃতি কমে যাওয়া ও চিন্তার পরিবর্তন পরীক্ষা করার অভিজ্ঞতা','Experience with concerns about dementia, including Alzheimer’s disease|আলঝেইমারসহ ডিমেনশিয়া (স্মৃতি ও চিন্তাশক্তি কমে যাওয়ার রোগ) নিয়ে কাজের অভিজ্ঞতা','Qualifications, and current registration to practise as a doctor|শিক্ষাগত যোগ্যতা ও চিকিৎসক হিসেবে বর্তমান নিবন্ধন','A language the patient is comfortable speaking|রোগী স্বচ্ছন্দে বলতে পারেন এমন ভাষায় কথা বলার সুবিধা','Location, transport, stairs, lift and toilets|জায়গা, যাতায়াত, সিঁড়ি, লিফট ও টয়লেটের ব্যবস্থা','Consultation fees|ডাক্তার দেখানোর ফি','How long an appointment lasts|প্রতি সাক্ষাতে কতটা সময় দেওয়া হয়','Whether follow-up appointments are available|পরে আবার দেখানোর সুযোগ আছে কি না','Whether a family caregiver can come in too|পরিবারের কেউ সঙ্গে ভেতরে যেতে পারবেন কি না']
// Evidence and limits of this link are in REVIEW.md. The live search form has not been seen, so the page promises nothing about how it works.
const doctorRegTitle='Checking a doctor’s registration|ডাক্তারের নিবন্ধন যাচাই'
const doctorRegNotes=['Bangladesh Medical & Dental Council (BM&DC) registers doctors in Bangladesh. You can use its official service to check a doctor’s registration. You will probably need the registration number, so ask the doctor or clinic for it.|বাংলাদেশে ডাক্তারদের নিবন্ধন দেয় বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল (বিএমডিসি)। তাদের নিজস্ব সেবায় ডাক্তারের নিবন্ধন যাচাই করা যায়। এর জন্য সম্ভবত নিবন্ধন নম্বর লাগবে, তাই ডাক্তার বা ক্লিনিকের কাছ থেকে নম্বরটি জেনে নিন।','If the service does not open, contact BM&DC directly.|সেবাটি না খুললে সরাসরি বিএমডিসির সঙ্গে যোগাযোগ করুন।']
const doctorRegLimits='Registration helps confirm that someone is registered as a doctor. It does not tell you any of the following.|নিবন্ধন থেকে বোঝা যায় তিনি নিবন্ধিত ডাক্তার কি না। নিচের বিষয়গুলো এ থেকে জানা যায় না।'
const doctorRegList=['Whether they specialise in dementia or Alzheimer’s disease|তিনি ডিমেনশিয়া বা আলঝেইমার রোগের বিশেষজ্ঞ কি না','Whether an appointment is available|সাক্ষাতের সময় পাওয়া যাবে কি না','How good the consultation will be, or whether it will suit you|চিকিৎসা-পরামর্শ কেমন হবে বা আপনার জন্য উপযুক্ত হবে কি না']
const doctorRegLink='Check a doctor’s registration with BM&DC|বিএমডিসিতে ডাক্তারের নিবন্ধন যাচাই করুন'
const askIntro='Call the clinic or hospital. You do not need to ask everything. Choose what matters to you.|ক্লিনিক বা হাসপাতালে ফোন করুন। সব প্রশ্ন করার দরকার নেই। যেগুলো আপনার জন্য জরুরি সেগুলো বেছে নিন।'
const askList=['Does the doctor assess patients with memory loss or changes in thinking?|ডাক্তার কি স্মৃতি কমে যাওয়া বা চিন্তার পরিবর্তন আছে এমন রোগী দেখেন?','Does the doctor have experience with dementia-related concerns?|ডিমেনশিয়া-সংক্রান্ত সমস্যা নিয়ে ডাক্তারের কি অভিজ্ঞতা আছে?','Can a family caregiver come in with the patient?|রোগীর সঙ্গে পরিবারের কেউ কি ভেতরে যেতে পারবেন?','How long is the first consultation?|প্রথম সাক্ষাতে কতটা সময় পাওয়া যাবে?','What documents or medical records should we bring?|কী কী কাগজপত্র বা চিকিৎসার রেকর্ড আনতে হবে?','Are previous test results useful?|আগের পরীক্ষার রিপোর্ট কি কাজে লাগবে?','What is the consultation fee?|ডাক্তার দেখানোর ফি কত?','How are follow-up appointments arranged?|পরে আবার দেখানোর ব্যবস্থা কীভাবে হয়?','Is the clinic easy to use for an older person who has difficulty walking?|হাঁটাচলায় কষ্ট হয় এমন বয়স্ক মানুষের জন্য কি ক্লিনিকে সহজে যাওয়া-আসার ব্যবস্থা আছে?','Which languages can the doctor speak with us?|ডাক্তার আমাদের সঙ্গে কোন কোন ভাষায় কথা বলতে পারেন?']
const bringIntro='Bring what you have. Do not put off the visit because something is missing.|যা আছে তাই নিয়ে যান। কিছু না পেলেও সাক্ষাৎ পিছিয়ে দেবেন না।'
const bringGroups=[
 ['Patient information|রোগীর তথ্য',['ID and basic personal details|পরিচয়পত্র ও প্রয়োজনীয় ব্যক্তিগত তথ্য','Known medical conditions|আগে থেকে জানা অসুখ','Family medical history, if known|পরিবারে কার কী অসুখ ছিল, জানা থাকলে']],
 ['Medical records|চিকিৎসার কাগজপত্র',['Earlier medical reports|আগের চিকিৎসার রিপোর্ট','Test results and scans, if you have them|পরীক্ষার ফলাফল ও স্ক্যান, থাকলে','Hospital discharge papers, if any|হাসপাতালের ছাড়পত্র, থাকলে','Any diagnosis already given|আগে কোনো রোগ ধরা পড়ে থাকলে তার তথ্য']],
 ['Medicines|ওষুধ',['A list of current medicines|এখন যেসব ওষুধ চলছে তার তালিকা','The dose of each one, if known|প্রতিটির মাত্রা, জানা থাকলে','Vitamins and supplements|ভিটামিন ও সাপ্লিমেন্ট','Medicine allergies or past bad reactions|ওষুধে অ্যালার্জি বা আগে কোনো খারাপ প্রতিক্রিয়া']],
 ['Changes in memory and behaviour|স্মৃতি ও আচরণের পরিবর্তন',['When you first noticed the changes|কবে প্রথম পরিবর্তন লক্ষ করেছেন','Examples of memory difficulties|স্মৃতির সমস্যার উদাহরণ','Changes in behaviour, mood or personality|আচরণ, মেজাজ বা স্বভাবের পরিবর্তন','Changes in sleep, eating or daily activities|ঘুম, খাওয়া বা দৈনন্দিন কাজে পরিবর্তন','Whether the changes came slowly or suddenly|পরিবর্তন ধীরে ধীরে নাকি হঠাৎ এসেছে','How the changes affect everyday life|দৈনন্দিন জীবনে এর কী প্রভাব পড়ছে']],
 ['Questions for the doctor|ডাক্তারের জন্য প্রশ্ন',['A written list of concerns|উদ্বেগের বিষয়গুলোর লিখিত তালিকা','Questions the patient or caregiver wants answered|রোগী বা পরিবারের যেসব প্রশ্নের উত্তর দরকার']]
]
const notesTip='Keep short notes as things happen, with the date. It is hard to remember everything during the appointment.|কিছু ঘটলে তারিখসহ ছোট করে লিখে রাখুন। সাক্ষাতের সময় সব কথা মনে করা কঠিন।'
const duringIntro='The patient should stay involved in decisions about their own care as much as possible.|নিজের চিকিৎসার সিদ্ধান্তে রোগীকে যতটা সম্ভব সঙ্গে রাখুন।'
const duringList=['Let the patient explain their concerns first, where possible.|সম্ভব হলে রোগীকে আগে নিজের কথা বলতে দিন।','Respect their independence and dignity. Let them answer for themselves.|তাঁর স্বাধীনতা ও মর্যাদাকে সম্মান করুন। নিজের উত্তর তাঁকেই দিতে দিন।','Share what you have seen without speaking over them.|তাঁর কথার মাঝে কথা না বলে আপনি যা দেখেছেন তা জানান।','Give clear examples of changes in memory or behaviour.|স্মৃতি বা আচরণের পরিবর্তনের স্পষ্ট উদাহরণ দিন।','If you do not understand a medical word, ask what it means.|চিকিৎসার কোনো শব্দ না বুঝলে তার মানে জিজ্ঞেস করুন।','Write down what the doctor advises.|ডাক্তার যা পরামর্শ দেন তা লিখে রাখুন।','Ask whether tests, a referral to another doctor or a follow-up visit are needed.|কোনো পরীক্ষা, অন্য ডাক্তার দেখানো বা আবার আসার দরকার আছে কি না জিজ্ঞেস করুন।']
const afterList=['Go over the doctor’s advice together.|ডাক্তারের পরামর্শ একসঙ্গে আবার দেখে নিন।','Make sure you understand any prescribed medicine and its instructions.|কোনো ওষুধ দেওয়া হলে সেটি ও তার নিয়ম ঠিকমতো বুঝে নিন।','Contact the clinic about anything that is not clear.|কিছু পরিষ্কার না হলে ক্লিনিকে যোগাযোগ করে জেনে নিন।','Book any follow-up visits the doctor asked for.|ডাক্তার আবার আসতে বললে তার সময় নিয়ে রাখুন।','Keep reports, prescriptions and notes together.|রিপোর্ট, প্রেসক্রিপশন ও নোট এক জায়গায় গুছিয়ে রাখুন।','Watch for changes and write them down with the date.|পরিবর্তন খেয়াল করুন ও তারিখসহ লিখে রাখুন।','Know whom to contact if your concerns get worse.|উদ্বেগ বাড়লে কার সঙ্গে যোগাযোগ করবেন জেনে রাখুন।']
const sheetTitle='Appointment preparation checklist|ডাক্তার দেখানোর প্রস্তুতির তালিকা'
const sheetNote='Keep this sheet private. It does not give a diagnosis.|কাগজটি গোপন রাখুন। এটি রোগ নির্ণয় করে না।'
const contactsTitle='Useful contacts|দরকারি যোগাযোগ'
const script=tx=>'<section class="handout"><h3>'+tx('What to say when calling|ফোনে কী বলবেন')+'</h3><blockquote>“'+tx(scriptText)+'”</blockquote></section>'
// o.paper keeps only the checklist. o.away is the note for relatives who are elsewhere. o.later hides the routine call script, because the urgent one is already shown.
function guideBody(tx,o){
 const h2=(s,id)=>'<h2 id="'+id+'" tabindex="-1">'+tx(s)+'</h2>',h3=s=>'<h3>'+tx(s)+'</h3>',para=s=>'<p>'+tx(s)+'</p>',ul=list=>'<ul>'+list.map(s=>'<li>'+s+'</li>').join('')+'</ul>'
 const ticks=list=>'<ul class="ticks">'+list.map(s=>'<li>'+(o.paper?'□ '+tx(s):'<label><input type="checkbox" autocomplete="off"><span>'+tx(s)+'</span></label>')+'</li>').join('')+'</ul>'
 const groups=()=>bringGroups.map(([name,list])=>'<div class="group">'+h3(name)+ticks(list)+'</div>').join('')
 if(o.paper)return '<section class="visitSheet"><h1>'+tx(sheetTitle)+'</h1>'+para(sheetNote)+para('Date and time ____________________   Doctor or clinic ____________________|তারিখ ও সময় ____________________   ডাক্তার বা ক্লিনিক ____________________')+
  '<h2>'+tx(askTitle)+'</h2>'+ticks(askList)+'<h2>'+tx(bringTitle)+'</h2>'+groups()+'<div class="group">'+h3('My questions|আমার প্রশ্ন')+'<hr><hr><hr></div></section>'
 const sudden='<div class="notice"><p>'+tx(guideSudden)+'</p>'+'<a class="call" href="tel:999">'+tx('Call 999|৯৯৯ নম্বরে কল করুন')+'</a><p>'+tx(o.away)+'</p></div>'
 const jump=(id,s)=>'<a href="'+o.path+'#'+id+'" data-jump="'+id+'">'+tx(s)+'</a>'
 return '<nav class="jumps" aria-label="'+tx('On this page|এই পাতায়')+'">'+jump('guide-book',bookTitle)+jump('guide-ask',askTitle)+jump('guide-bring',bringTitle)+jump('guide-during',duringTitle)+jump('guide-after',afterTitle)+(o.later?'':jump('guide-contacts',contactsTitle))+'</nav>'+
 '<section>'+h2(bookTitle,'guide-book')+h3(startTitle)+startNotes.map(para).join('')+h3(specialistTitle)+ul(specialists.map(([a,b])=>'<strong>'+tx(a)+'</strong>: '+tx(b)))+h3(considerTitle)+ul(consider.map(tx))+
 h3(doctorRegTitle)+doctorRegNotes.map(para).join('')+'<p><a href="https://verify.bmdc.org.bd/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+tx(doctorRegLink)+tx(' · external site ↗| · অন্য সাইট ↗')+'</a></p>'+para(doctorRegLimits)+ul(doctorRegList.map(tx))+'</section>'+
 '<section>'+h2(askTitle,'guide-ask')+para(askIntro)+para(guideTicks)+ticks(askList)+'</section>'+(o.later?'':script(tx))+
 '<section>'+h2(bringTitle,'guide-bring')+para(bringIntro)+groups()+para(notesTip)+(o.print||'')+'</section>'+
 '<section>'+h2(duringTitle,'guide-during')+para(duringIntro)+ul(duringList.map(tx))+'</section>'+
 '<section>'+h2(afterTitle,'guide-after')+ul(afterList.map(tx))+sudden+'</section>'
}
let careReturn='home'
function currentResources(){return new Date(Date.now()+21600000).toISOString().slice(0,10)<expiry}
function carePage(){
 if(emergency||action()==='emergency')return emergencyView()
 const urgentCare=action()==='prompt'
 const lead=urgentCare?guidance()+p(urgentWhere)+p(nearest):(cautious()?cautionBox():'')+p(guideIntro)+p(scopeNote)+p(careIntro)
 const guide=print=>guideBody(t,{path:routeFor('care',bn),away:awayShort,later:urgentCare,print})
 const contacts=resources(t,currentResources(),urgentCare)
 const printing=btn(urgentCare?'Print call script and checklist|কথোপকথন ও তালিকা ছাপান':'Print appointment checklist|সাক্ষাতের তালিকা ছাপান','carePrint','primary')+p('The printed boxes are blank.|ছাপানো ঘরগুলো ফাঁকা থাকবে।')
 return btn(careReturn==='home'?'Home|শুরু':'Go back|ফিরে যান','careBack','link')+title(careName)+lead+listenButton()+
 (urgentCare?contacts+handout(t)+printing+p(helpLater)+guide(''):guide(printing)+'<h2 id="guide-contacts" tabindex="-1">'+t(contactsTitle)+'</h2>'+contacts)+
 p('Printing is optional. Refreshing clears your answers. The directory opens in another tab without your notes.|ছাপানো ঐচ্ছিক। রিফ্রেশ করলে উত্তর মুছে যায়। তালিকা নতুন ট্যাবে খুলবে, আপনার নোট যাবে না।')+
 '<div class="careLink">'+btn(helpName,'nurses')+'<span>'+t(helpSubtitle)+'</span></div>'+guideActions()
}
function carePrintout(){
 const urgentCare=action()==='prompt'
 return printBrand()+p(urgent)+(urgentCare?p(promptHelp):cautious()?p(cautionText()):'')+
 p('Bangladesh · 999 for emergencies|বাংলাদেশ · জরুরি সেবা ৯৯৯')+p(awayShort)+(urgentCare?p(urgentWhere)+p(nearest):'')+
 (urgentCare?resources(t,currentResources(),true)+handout(t)+p(helpLater):'')+guideBody(t,{paper:true})+
 (urgentCare?'':script(t)+resources(t,currentResources()))
}
// Voices read long numbers as thousands, so spell the digits. The script blank is not read.
const aloud=s=>t(s).replace(/ ?_+/,'').replace(':.','.').replace(':।','।').replace('16263','1 6 2 6 3').replace('999','nine nine nine').replace('১৬২৬৩','এক ছয় দুই ছয় তিন').replace('৯৯৯','নয় নয় নয়')
function spokenContacts(urgentCare){
 return [checkedLine,...(currentResources()?[]:[urgentCare?aloud(urgentOverdue):overdue]),t('Shastho Batayon 1 6 2 6 3. |স্বাস্থ্য বাতায়ন এক ছয় দুই ছয় তিন। ')+t(advice)]
}
function careSpeech(){
 if(action()==='prompt')return sentences([careName,promptHelp,spokenEmergency,urgentWhere,nearest,
  aloud(notEmergency),...spokenContacts(true),aloud(urgentScript),noDelay,...items])
 return sentences([careName,...(cautious()?[cautionText(),spokenEmergency]:[]),guideIntro,scopeNote,careIntro,
  bookTitle,startTitle,...startNotes,specialistTitle,...specialists.flat(),considerTitle,...consider,doctorRegTitle,...doctorRegNotes,doctorRegLimits,...doctorRegList,askTitle,askIntro,...askList,scriptText,
  bringTitle,bringIntro,...bringGroups.flatMap(([name,list])=>[name,...list]),notesTip,duringTitle,duringIntro,...duringList,afterTitle,...afterList,guideSudden,...(cautious()?[]:[spokenEmergency]),
  contactsTitle,...spokenContacts(),alternate])
}
if(typeof module!=='undefined')module.exports={resources,guideBody,guideIntro,contactsTitle,routine,checked,expiry}
