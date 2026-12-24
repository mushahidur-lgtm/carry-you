const guides={
 care:['A Guide to Visiting a Doctor|ডাক্তার দেখানোর নির্দেশিকা','How to choose a doctor, what to ask, what to bring and a checklist to print.|কীভাবে ডাক্তার বাছবেন, কী জিজ্ঞেস করবেন, কী সঙ্গে নেবেন ও ছাপানোর মতো তালিকা।'],
 nurses:['Find nurses|নার্স খুঁজুন','How to find a home nurse and what to check first.|বাড়ির জন্য নার্স কীভাবে খুঁজবেন ও আগে কী যাচাই করবেন।'],
 home:['Memory and doctor visit preparation|স্মৃতি নিয়ে ডাক্তার দেখানোর প্রস্তুতি','Organise what you’ve noticed for a doctor’s visit. This guide cannot diagnose or rule out dementia.|ডাক্তারের সঙ্গে কথা বলার জন্য যা লক্ষ করেছেন তা গুছিয়ে নিন। এই নির্দেশিকা দিয়ে ডিমেনশিয়া নির্ণয় বা নাকচ করা যায় না।'],
 signs:['Everyday changes|দৈনন্দিন পরিবর্তন','Was the same bill paid twice? One incident alone cannot tell you the cause.|একই বিল দুবার দেওয়া হয়েছে? একটি ঘটনা থেকে কারণ জানা যায় না।','Write down what changed, when it started and whether help was needed. Was the payment method new? Compare with the person’s usual routine.|কী বদলেছে, কবে থেকে আর সাহায্য লেগেছে কি না লিখুন। বিল দেওয়ার পদ্ধতি কি নতুন ছিল? আগের অভ্যাসের সঙ্গে মিলিয়ে দেখুন।'],
 talk:['Talking with family|পরিবারের সঙ্গে কথা','Choose a quiet time and ask permission. Listen without testing or arguing.|নিরিবিলি সময়ে কথা বলার অনুমতি নিন। পরীক্ষা বা তর্ক না করে শুনুন।','“Abba, you mentioned that paying bills feels harder. Can we talk about it? Would you like me to come to the doctor with you?”|“আব্বা, আপনি বলছিলেন বিল দিতে কষ্ট হচ্ছে। এ নিয়ে কি কথা বলতে পারি? ডাক্তার দেখাতে গেলে আমি কি সঙ্গে যাব?”'],
 visit:['Prepare for a doctor visit|ডাক্তার দেখানোর প্রস্তুতি','Bring examples, a timeline and a list of medicines. Include what the person can still do independently.|উদাহরণ, সময়ক্রম ও ওষুধের তালিকা আনুন। এখনও কোন কাজ নিজে করতে পারেন তা লিখুন।','Ask what might explain the change, which checks could help and when to return.|কী কারণে এমন হতে পারে, কোন পরীক্ষা দরকার আর আবার কবে আসবেন জিজ্ঞেস করুন।']
}
const sample='<section class="example"><strong>Fictional example · কাল্পনিক উদাহরণ</strong><p lang="en">Family observation · Last month, Mum paid one bill twice. She still shops independently. We now check receipts together.</p><p lang="bn">পরিবারের পর্যবেক্ষণ · গত মাসে মা একই বিল দুবার দিয়েছেন। এখনও নিজেই বাজার করেন। এখন আমরা একসঙ্গে রসিদ মিলিয়ে দেখি।</p><b>Could her new medicine play a role? · নতুন ওষুধের কোনো প্রভাব আছে কি?</b></section>'
const reviewLine='18 Dec 2026 · Clinical and Bangla review pending. Use fictional examples only.|১৮ ডিসেম্বর ২০২৬ · চিকিৎসক ও বাংলা ভাষা বিশেষজ্ঞের পর্যালোচনা বাকি। শুধু কাল্পনিক উদাহরণ ব্যবহার করুন।'
// The emergency and advice numbers are national, so this never sits next to them as a limit.
const scopeNote='Carry You is made for families in Dhaka city. Local service information may not apply in other places.|Carry You ঢাকা শহরের পরিবারগুলোর জন্য তৈরি। স্থানীয় সেবার তথ্য অন্য জায়গায় প্রযোজ্য নাও হতে পারে।'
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
if(typeof module!=='undefined')module.exports={scopeNote,guides,routeFor,sample,reviewLine}
