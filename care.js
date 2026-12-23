// The same copy is compiled into the no-script page and used for print and local speech.
const careName='Find doctors|ডাক্তার খুঁজুন'
const careIntro='You can contact a doctor without completing this guide. Choose who helps and what to share.|এই নির্দেশিকা শেষ না করেও ডাক্তার দেখানো যায়। কে সাহায্য করবেন আর কী জানাবেন তা আপনি ঠিক করুন।'
const scriptText='We’ve noticed changes in memory and everyday tasks. Could we arrange a visit with a doctor? What should we bring, and what will it cost?|স্মৃতি আর দৈনন্দিন কাজে কিছু পরিবর্তন লক্ষ করেছি। ডাক্তার দেখানোর জন্য কি সময় নেওয়া যাবে? কী কী সঙ্গে আনতে হবে আর খরচ কত?'
const items=['Examples and dates|উদাহরণ ও তারিখ','When the changes began|কখন পরিবর্তন শুরু হয়েছে','Daily tasks and help needed|দৈনন্দিন কাজ ও প্রয়োজনীয় সাহায্য','Current medicines|বর্তমান ওষুধ','Questions for the doctor|ডাক্তারকে করার প্রশ্ন']
const localCare='Contact a local primary care doctor or general medicine clinic. In an emergency call your local emergency number.|স্থানীয় সাধারণ চিকিৎসক বা মেডিসিন বিভাগে যোগাযোগ করুন। জরুরি অবস্থায় স্থানীয় জরুরি নম্বরে কল করুন।'
const routine='For ongoing concerns, arrange a visit with a primary care doctor or general medicine clinic.|উদ্বেগ থাকলে সাধারণ চিকিৎসক বা মেডিসিন বিভাগে দেখা করার সময় নিন।'
const advice='For non-emergency advice or government hospital information, follow the phone prompts. Call charges may apply.|জরুরি নয় এমন পরামর্শ বা সরকারি হাসপাতালের তথ্যের জন্য ফোনের নির্দেশনা শুনুন। কল চার্জ প্রযোজ্য হতে পারে।'
const registry='Search by area and facility type. Call before travelling to check services, hours and fees. A listing does not confirm specialist care.|এলাকা ও প্রতিষ্ঠানের ধরন দিয়ে খুঁজুন। যাওয়ার আগে ফোন করে সেবা, সময় ও খরচ জেনে নিন। তালিকায় থাকলেই বিশেষজ্ঞ সেবা নিশ্চিত নয়।'
// Urgent readers must not be told to phone ahead or compare fees first.
const urgentRegistry='Search by area and facility type. Do not delay care to check services, hours or fees.|এলাকা ও প্রতিষ্ঠানের ধরন দিয়ে খুঁজুন। সেবা, সময় বা খরচ যাচাই করতে গিয়ে চিকিৎসা নিতে দেরি করবেন না।'
const alternate='If you cannot connect, ask a nearby clinic or hospital reception for help arranging a visit.|যোগাযোগ না হলে কাছের ক্লিনিক বা হাসপাতালের অভ্যর্থনা ডেস্কে সাহায্য চান।'
const urgentWhere='Seek urgent care from an available clinician or health facility. Do not wait for a callback or report.|এখনই চিকিৎসক বা স্বাস্থ্যকেন্দ্রে জরুরি চিকিৎসা নিন। ফোন বা রিপোর্টের অপেক্ষা করবেন না।'
const nearest='Go to the nearest available medical facility for urgent assessment.|জরুরি মূল্যায়নের জন্য কাছের চিকিৎসাকেন্দ্রে যান।'
const abroadUrgent='Seek urgent medical advice. For immediate danger call local emergency services.|জরুরি চিকিৎসা নিন। বিপদে স্থানীয় জরুরি নম্বরে কল করুন।'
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
 return '<section class="services"><h2>'+tx('Bangladesh|বাংলাদেশ')+'</h2>'+
 (urgentCare?'<p><strong>'+tx(notEmergency)+'</strong></p>':'')+'<p class="checked">'+tx(checkedLine)+'</p>'+(fresh?'':'<p class="notice">'+tx(urgentCare?urgentOverdue:overdue)+'</p>')+
 '<h3>'+tx('Shastho Batayon|স্বাস্থ্য বাতায়ন')+'</h3><p>'+tx(advice)+'</p><a class="call" href="tel:16263">'+tx('Call 16263|১৬২৬৩-এ কল করুন')+'</a><h3>'+tx('Find a facility|চিকিৎসাকেন্দ্র খুঁজুন')+'</h3><p>'+tx(urgentCare?urgentRegistry:registry)+'</p><a href="https://hris.mohfw.gov.bd/public/facility-registry" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+tx('DGHS directory · external site ↗|স্বাস্থ্য অধিদপ্তরের তালিকা · অন্য সাইট ↗')+'</a>'+
 (urgentCare?'':'<p>'+tx(alternate)+'</p>')+'</section>'
}
function handout(tx,urgentCare=false){
 return '<section class="handout"><h2>'+tx('What to say when calling|ফোনে কী বলবেন')+'</h2><blockquote>“'+tx(urgentCare?urgentScript:scriptText)+'”</blockquote><h2>'+tx('Bring to your visit|সঙ্গে নিন')+'</h2>'+(urgentCare?'<p>'+tx(noDelay)+'</p>':'')+'<ul>'+items.map(v=>'<li>'+tx(v)+'</li>').join('')+'</ul></section>'
}
let abroad=false,careReturn='home'
function currentResources(){return new Date(Date.now()+21600000).toISOString().slice(0,10)<expiry}
function carePage(){
 if(emergency||action()==='emergency')return emergencyView()
 const urgentCare=action()==='prompt'
 const lead=urgentCare?(abroad?'<div class=warning role=alert>'+t(abroadUrgent)+'</div>'+p(urgent):guidance())+p(urgentWhere)+p(nearest):(cautious()?cautionBox(!abroad):'')+p(routine)+p(careIntro)
 return btn(careReturn==='home'?'Home|শুরু':'Go back|ফিরে যান','careBack','link')+title(careName)+lead+listenButton()+
 '<div class="countries">'+['Bangladesh|বাংলাদেশ','Outside Bangladesh|বাংলাদেশের বাইরে'].map((v,i)=>'<button aria-pressed="'+(Number(abroad)===i)+'" data-a="country'+i+'">'+t(v)+'</button>').join('')+'</div>'+
 (abroad?(urgentCare?'':p(localCare)):resources(t,currentResources(),urgentCare))+
 handout(t,urgentCare)+btn('Print call script and checklist|কথোপকথন ও তালিকা ছাপান','carePrint','primary')+
 p('Printing is optional. Refreshing clears your draft unless you saved it on this device. The directory opens in another tab without your notes.|ছাপানো ঐচ্ছিক। এই ডিভাইসে সেভ না করলে রিফ্রেশে খসড়া মুছে যায়। তালিকা নতুন ট্যাবে খুলবে, আপনার নোট যাবে না।')+
 '<div class="careLink">'+btn(helpName,'nurses')+'<span>'+t(helpSubtitle)+'</span></div>'+guideActions()
}
function carePrintout(){
 const urgentCare=action()==='prompt'
 return printBrand()+p(urgent)+(urgentCare?p(abroad?abroadUrgent:promptHelp):cautious()?p(cautionText()):'')+
 p(abroad?(urgentCare?'':localCare):'Bangladesh · 999 for emergencies|বাংলাদেশ · জরুরি সেবা ৯৯৯')+(urgentCare?p(urgentWhere)+p(nearest):'')+
 (abroad?'':resources(t,currentResources(),urgentCare))+handout(t,urgentCare)
}
// Voices read long numbers as thousands, so spell the digits. The script blank is not read.
const aloud=s=>t(s).replace(/ ?_+/,'').replace(':.','.').replace(':।','।').replace('16263','1 6 2 6 3').replace('999','nine nine nine').replace('১৬২৬৩','এক ছয় দুই ছয় তিন').replace('৯৯৯','নয় নয় নয়')
function spokenContacts(urgentCare){
 return [checkedLine,...(currentResources()?[]:[urgentCare?aloud(urgentOverdue):overdue]),t('Shastho Batayon 1 6 2 6 3. |স্বাস্থ্য বাতায়ন এক ছয় দুই ছয় তিন। ')+t(advice)]
}
function careSpeech(){
 if(action()==='prompt')return sentences([careName,...(abroad?[abroadUrgent,urgent]:[promptHelp,spokenEmergency]),urgentWhere,nearest,
  ...(abroad?[]:[aloud(notEmergency),...spokenContacts(true)]),aloud(urgentScript),noDelay,...items])
 return sentences([careName,...(cautious()?[cautionText(),...(abroad?[]:[spokenEmergency])]:[]),routine,careIntro,...(abroad?[localCare]:[...spokenContacts(),alternate]),scriptText,...items])
}
if(typeof module!=='undefined')module.exports={resources,handout,localCare,routine,checked,expiry}
