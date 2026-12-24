const guides={
 about:['About Carry You|Carry You সম্পর্কে','A bilingual resource designed to support people experiencing memory changes and the families and friends who care about them.|স্মৃতিতে পরিবর্তন আসছে এমন মানুষ এবং তাঁদের আপনজনদের পাশে থাকার জন্য বাংলা ও ইংরেজিতে তৈরি একটি সহায়িকা।'],
 memory:['Understand memory changes|স্মৃতির পরিবর্তন সম্পর্কে জানুন','For anyone worried about their own memory or thinking, or about someone close to them.|যাঁরা নিজের স্মৃতি বা চিন্তাভাবনা নিয়ে, কিংবা কাছের কাউকে নিয়ে চিন্তিত, তাঁদের জন্য।'],
 support:['Supporting someone with an existing diagnosis|রোগ ধরা পড়েছে এমন কাউকে সহায়তা','For people living with a diagnosis, and for the family and friends who care for them. Start with whichever part helps today.|যাঁদের রোগ ধরা পড়েছে এবং যাঁরা তাঁদের যত্ন নেন, তাঁদের জন্য। আজ যে অংশটি কাজে লাগবে সেটি দিয়েই শুরু করুন।'],
 care:['A Guide to Visiting a Doctor|ডাক্তার দেখানোর নির্দেশিকা','How to choose a doctor, what to ask, what to bring and a checklist to print.|কীভাবে ডাক্তার বাছবেন, কী জিজ্ঞেস করবেন, কী সঙ্গে নেবেন ও ছাপানোর মতো তালিকা।'],
 nurses:['Finding and Checking a Home Nurse|বাড়ির জন্য নার্স খোঁজা ও যাচাই','Caregiver or nurse, what to ask, what to check and what to agree first.|কেয়ারগিভার নাকি নার্স, কী জিজ্ঞেস করবেন, কী যাচাই করবেন ও আগে কী ঠিক করে নেবেন।'],
 'after-appointment':['After the Appointment — What Happens Next?|ডাক্তার দেখানোর পর কী করবেন?','A short checklist for keeping track of what the doctor said.|ডাক্তার যা বলেছেন তা মনে রাখার ছোট একটি তালিকা।'],
 'home-care':['Care at home|বাড়িতে যত্ন','Practical examples to help your family think about what your home and routine need.|আপনার বাড়ি ও দৈনন্দিন রুটিনে কী দরকার তা ভাবতে সাহায্য করার কিছু বাস্তব উদাহরণ।'],
 home:['Help with memory changes and ongoing care|স্মৃতির পরিবর্তন ও চলমান যত্নে সহায়তা','Practical guidance and help preparing for the doctor. This site cannot diagnose or rule out dementia.|দরকারি পরামর্শ ও ডাক্তার দেখানোর প্রস্তুতিতে সাহায্য। এই সাইট দিয়ে ডিমেনশিয়া নির্ণয় বা নাকচ করা যায় না।'],
 signs:['Everyday changes|দৈনন্দিন পরিবর্তন','Was the same bill paid twice? One incident alone cannot tell you the cause.|একই বিল দুবার দেওয়া হয়েছে? একটি ঘটনা থেকে কারণ জানা যায় না।','Write down what changed, when it started and whether help was needed. Was the payment method new? Compare with the person’s usual routine.|কী বদলেছে, কবে থেকে আর সাহায্য লেগেছে কি না লিখুন। বিল দেওয়ার পদ্ধতি কি নতুন ছিল? আগের অভ্যাসের সঙ্গে মিলিয়ে দেখুন।'],
 talk:['Talking with family|পরিবারের সঙ্গে কথা','Choose a quiet time and ask permission. Listen without testing or arguing.|নিরিবিলি সময়ে কথা বলার অনুমতি নিন। পরীক্ষা বা তর্ক না করে শুনুন।'],
 visit:['Prepare for a doctor visit|ডাক্তার দেখানোর প্রস্তুতি','Bring examples, a timeline and a list of medicines. Include what the person can still do independently.|উদাহরণ, সময়ক্রম ও ওষুধের তালিকা আনুন। এখনও কোন কাজ নিজে করতে পারেন তা লিখুন।','Ask what might explain the change, which checks could help and when to return.|কী কারণে এমন হতে পারে, কোন পরীক্ষা দরকার আর আবার কবে আসবেন জিজ্ঞেস করুন।']
}
const sample='<section class="example"><strong>Fictional example · কাল্পনিক উদাহরণ</strong><p lang="en">Family observation · Last month, Mum paid one bill twice. She still shops independently. We now check receipts together.</p><p lang="bn">পরিবারের পর্যবেক্ষণ · গত মাসে মা একই বিল দুবার দিয়েছেন। এখনও নিজেই বাজার করেন। এখন আমরা একসঙ্গে রসিদ মিলিয়ে দেখি।</p><b>Could her new medicine play a role? · নতুন ওষুধের কোনো প্রভাব আছে কি?</b></section>'
const reviewLine='24 Dec 2026 · Clinical and Bangla review pending. Use fictional examples only.|২৪ ডিসেম্বর ২০২৬ · চিকিৎসক ও বাংলা ভাষা বিশেষজ্ঞের পর্যালোচনা বাকি। শুধু কাল্পনিক উদাহরণ ব্যবহার করুন।'
// Say only what the site itself does. Browsers and hosts are not ours to promise for.
const privacyNotes=['You do not need an account.|কোনো অ্যাকাউন্ট লাগে না।','Your answers are not uploaded to Carry You. They are held in this page only while you use it.|আপনার উত্তর Carry You-তে আপলোড হয় না। আপনি যতক্ষণ ব্যবহার করেন, উত্তর শুধু এই পাতায় থাকে।','The site does not save your answers, notes or ticks. Clear & exit, refreshing or closing the page clears them.|সাইটটি আপনার উত্তর, নোট বা টিক চিহ্ন সেভ করে না। “মুছে বের হন” চাপলে, রিফ্রেশ করলে বা পাতা বন্ধ করলে সেগুলো মুছে যায়।','You decide whether to print or download a copy. That copy is yours to look after. It stays on your device or on paper until you delete or destroy it.|কপি ছাপাবেন বা ডাউনলোড করবেন কি না তা আপনার সিদ্ধান্ত। সেই কপি সামলে রাখার দায়িত্বও আপনার। আপনি না মোছা বা নষ্ট না করা পর্যন্ত তা ডিভাইসে বা কাগজে থেকে যায়।','On a shared device, choose Clear & exit when you finish, and delete any downloads.|অন্যদের সঙ্গে ব্যবহার করা ডিভাইসে কাজ শেষে “মুছে বের হন” চাপুন এবং ডাউনলোড করা ফাইল মুছে ফেলুন।','Your browser may keep the site’s own files, such as pictures and fonts, so pages open faster. Those files do not contain your answers.|পাতা দ্রুত খোলার জন্য ব্রাউজার সাইটের নিজস্ব ফাইল, যেমন ছবি ও ফন্ট, রেখে দিতে পারে। সেসব ফাইলে আপনার উত্তর থাকে না।','Page addresses never contain your answers, but your browser history can show that you opened this site. The company hosting the site may receive normal connection details.|পাতার ঠিকানায় আপনার উত্তর থাকে না, তবে এই সাইট খোলার কথা ব্রাউজারের ইতিহাসে থাকতে পারে। সাইটের হোস্ট প্রতিষ্ঠান সংযোগের সাধারণ তথ্য পেতে পারে।','Links to other websites open those sites, which have their own privacy rules.|অন্য ওয়েবসাইটের লিংক সেই সাইট খোলে। তাদের গোপনীয়তার নিয়ম আলাদা।']
const routeFor=(key,lang)=>'/carry-you/'+(lang?'bn':'en')+'/'+(key==='home'?'':key+'/')
const inBrowser=typeof location!=='undefined'
const parts=inBrowser?location.pathname.slice(10).split('/'):[]
const channel=inBrowser?new URLSearchParams(location.search).get('channel'):null
const sourceChannel=['clinic','search','social'].includes(channel)?channel:'direct'
let consent=false,completed=false,choice='unset',deferred=false
const counted=new Set()
function resetPrivacy(){
 consent=false;choice='unset';deferred=false;counted.clear()
}
function count(){}
function choosePrivacy(allow){
 consent=allow;choice=allow?'yes':'no'
 deferred=allow&&active
 if(allow&&!deferred)count('visit')
}
function startCount(){
 if(deferred){deferred=false;count('visit')}
 count('start')
}
// history.state holds only a random visit ID and an index. The screens stay in memory, because even a question name can reveal an answer.
let trailId='',trail=[],at=-1,moving=false,journey=0
function forgetTrail(){trailId=Math.random().toString(36).slice(2);trail=[];at=-1}
forgetTrail()
if(inBrowser)history.scrollRestoration='manual'
const checkedPages=['questions','confirm','unsure','caution','preview','review','notes','report']
const journeyPages=[...checkedPages,'gate','recheck','exit']
function track(path){
 if(moving)return
 const key=[page,page==='questions'?step:'',editing,journeyPages.includes(page)?journey:''].join()
 const entry={key,page,step,editing,prev,careReturn,helpReturn,journey}
 if(at<0||trail[at].key===key){
  at=Math.max(at,0);trail[at]=entry;history.replaceState({id:trailId,at},'',path)
 }else if(at>0&&trail[at-1].key===key){
  // Returning to the previous screen steps back, so Back and Forward stay in order.
  trail[--at]=entry;moving=true;history.back()
 }else{
  trail.length=++at;trail[at]=entry;history.pushState({id:trailId,at},'',path)
 }
}
function route(){
 if(!inBrowser)return
 const isGuide=Object.hasOwn(guides,page)
 const path=isGuide?routeFor(page,bn):'/carry-you/'+(bn?'bn':'en')+'/prepare/'
 track(path)
 document.title=isGuide?t(guides[page][0])+' · carry you':'carry you'
 document.querySelector('meta[name=robots]').content='noindex,nofollow'
 document.querySelector('link[rel=canonical]').href=path
}
function pilot(){return ''}
function guideActions(){
 return row(btn('Share guide|নির্দেশিকা শেয়ার করুন','share'),btn('Copy link|লিংক কপি করুন','copy'))+'<output id="shared" aria-live="polite"></output>'+p(reviewLine)+btn('Sources & privacy|তথ্যসূত্র ও গোপনীয়তা','sources','link')
}
async function shareGuide(a){
 const url=location.origin+routeFor(page,bn),out=$('#shared')
 if(a==='share'&&navigator.share){
  try{await navigator.share({title:'carry you',url});return}catch(e){if(e.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(url);out.textContent=t('Link copied|লিংক কপি হয়েছে')}catch{out.textContent=url}
}
if(typeof module!=='undefined')module.exports={guides,routeFor,sample,reviewLine}
