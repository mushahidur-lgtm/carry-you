// The two journeys and their guide pages. One set of copy makes the screen, no-script, paper and Listen versions.
const journeyCards={
 memory:['signs','I’m concerned about memory or thinking changes.|স্মৃতি বা চিন্তাভাবনায় পরিবর্তন নিয়ে আমি চিন্তিত।','For yourself, a family member or a friend. Understand changes you have noticed, prepare for a doctor’s visit and learn when to seek medical advice.|নিজের জন্য, পরিবারের কারও জন্য বা বন্ধুর জন্য। কী বদলেছে বুঝুন, ডাক্তার দেখানোর প্রস্তুতি নিন এবং কখন চিকিৎসকের পরামর্শ নেবেন জানুন।','Understand memory changes|স্মৃতির পরিবর্তন সম্পর্কে জানুন'],
 support:['other','Someone already has a diagnosis or needs more support.|রোগ আগেই ধরা পড়েছে, অথবা এখন আরও সাহায্য দরকার।','Find guidance on changing care needs, follow-up appointments, support at home and finding or checking a caregiver or nurse.|যত্নের প্রয়োজন বদলানো, আবার ডাক্তার দেখানো, বাড়িতে সহায়তা এবং কেয়ারগিভার বা নার্স খোঁজা ও যাচাই নিয়ে পরামর্শ পাবেন।','Explore ongoing care and support|চলমান যত্ন ও সহায়তা দেখুন']
}
const journeyNames={home:'Home|শুরু',memory:'Memory changes|স্মৃতির পরিবর্তন',support:'Ongoing care|চলমান যত্ন'}
const suddenHelp='Sudden confusion, a rapid change, severe symptoms or an unexpected decline may need urgent medical help. Do not wait for a routine appointment.|হঠাৎ বিভ্রান্তি, দ্রুত পরিবর্তন, গুরুতর লক্ষণ বা অপ্রত্যাশিত অবনতি হলে জরুরি চিকিৎসা লাগতে পারে। সাধারণ সাক্ষাতের জন্য অপেক্ষা করবেন না।'
// Shown wherever someone might take the site for a medical opinion.
const reminders=['Nothing here is a diagnosis. It cannot rule out dementia or any other condition.|এখানকার কিছুই রোগ নির্ণয় নয়। এটি দিয়ে ডিমেনশিয়া বা অন্য কোনো রোগ নেই বলা যায় না।','Symptoms that this site does not mention still matter.|এই সাইটে উল্লেখ নেই এমন লক্ষণও গুরুত্বপূর্ণ।','See a doctor if you are worried, if things get worse, or if what you see does not match the examples here.|চিন্তা হলে, অবস্থা খারাপ হলে বা এখানকার উদাহরণের সঙ্গে না মিললে ডাক্তার দেখান।','Do not delay an appointment to finish the questions or a checklist.|প্রশ্ন বা তালিকা শেষ করার জন্য ডাক্তার দেখাতে দেরি করবেন না।']
// The emergency and advice numbers are national, so this never sits next to them as a limit.
const scopeNote='Carry You is designed for people living in Dhaka city and the families who support them. A family member may be using it from elsewhere.|Carry You ঢাকা শহরে থাকা মানুষ ও তাঁদের পাশে থাকা পরিবারের জন্য তৈরি। পরিবারের কেউ অন্য জায়গা থেকেও এটি ব্যবহার করতে পারেন।'
const remindersTitle='Please remember|মনে রাখবেন'
// Each section may have text, list, talk (who says what), ticks with a heading before and a note, closing text (after), sudden (urgent notice) and links.
const articles={
 about:{sections:[
  {title:'Why it exists|কেন তৈরি',text:['Understanding memory changes, arranging medical appointments and managing ongoing care can be stressful and confusing.|স্মৃতির পরিবর্তন বোঝা, ডাক্তার দেখানোর ব্যবস্থা করা এবং দীর্ঘদিন যত্ন নেওয়া মানসিক চাপের ও বিভ্রান্তিকর হতে পারে।','Carry You brings together practical information, observation and appointment-preparation tools, family communication guidance and resources for arranging care at home.|Carry You-তে এক জায়গায় আছে দরকারি তথ্য, যা লক্ষ করছেন তা গুছিয়ে নেওয়া ও ডাক্তার দেখানোর প্রস্তুতির উপায়, পরিবারের সঙ্গে কথা বলার পরামর্শ এবং বাড়িতে যত্নের ব্যবস্থা করার সহায়িকা।','It does not diagnose medical conditions or replace a healthcare professional. Its purpose is to help people prepare for consultations, understand their next steps and feel better informed while navigating care.|এটি রোগ নির্ণয় করে না এবং চিকিৎসকের বিকল্প নয়। এর উদ্দেশ্য ডাক্তার দেখানোর প্রস্তুতি নিতে, পরের পদক্ষেপ বুঝতে এবং যত্নের পথে আরও জেনেবুঝে এগোতে সাহায্য করা।']},
  {title:'Who it is for|কাদের জন্য',text:[scopeNote]},
  {title:remindersTitle,list:reminders,sudden:true},
  {title:'Review status|পর্যালোচনার অবস্থা',text:['A clinician and a Bangla language reviewer have not yet approved this site. Use fictional examples only for now.|কোনো চিকিৎসক বা বাংলা ভাষা বিশেষজ্ঞ এখনও এই সাইট অনুমোদন করেননি। আপাতত শুধু কাল্পনিক উদাহরণ ব্যবহার করুন।'],links:['memory','support']}
 ]},
 memory:{sections:[
  {title:'When to seek medical advice|কখন চিকিৎসকের পরামর্শ নেবেন',text:['If you are concerned, arrange a medical appointment. You do not need to answer any questions here first.|চিন্তা থাকলে ডাক্তার দেখানোর সময় নিন। এর আগে এখানকার কোনো প্রশ্নের উত্তর দেওয়ার দরকার নেই।'],sudden:true},
  {title:remindersTitle,list:reminders}
 ]},
 support:{
  sheet:{title:'Follow-up appointment checklist|আবার ডাক্তার দেখানোর তালিকা',text:['Date ____________________   Doctor or clinic ____________________|তারিখ ____________________   ডাক্তার বা ক্লিনিক ____________________','Keep this sheet private. It does not give a diagnosis.|কাগজটি গোপন রাখুন। এটি রোগ নির্ণয় করে না।'],lines:6},
  sections:[
  {id:'changes',title:'Changes in condition and when to seek help|অবস্থার পরিবর্তন ও কখন সাহায্য নেবেন',
   text:['Write down what you notice, with the date. These are examples, not a test.|যা লক্ষ করছেন তারিখসহ লিখে রাখুন। এগুলো উদাহরণ, কোনো পরীক্ষা নয়।'],
   list:['Memory problems are increasing.|স্মৃতির সমস্যা বাড়ছে।','Talking, or following a conversation, is harder.|কথা বলা বা কথা বুঝতে বেশি কষ্ট হচ্ছে।','Mood or behaviour has changed.|মন-মেজাজ বা আচরণ বদলেছে।','Sleep or the daily routine has changed.|ঘুম বা প্রতিদিনের রুটিন বদলেছে।','Eating, dressing, bathing or familiar tasks are harder.|খাওয়া, কাপড় পরা, গোসল বা পরিচিত কাজ কঠিন হয়ে গেছে।','The person needs more help from the family than before.|পরিবারের কাছ থেকে আগের চেয়ে বেশি সাহায্য লাগছে।','There is a new safety concern, such as a fall, getting lost or leaving the cooker on.|নতুন কোনো ঝুঁকি দেখা দিয়েছে, যেমন পড়ে যাওয়া, পথ হারানো বা চুলা জ্বালিয়ে রাখা।','The changes are getting in the way of everyday life.|পরিবর্তনগুলোর কারণে দৈনন্দিন জীবনে সমস্যা হচ্ছে।'],
   after:['Do not assume that getting worse is just the dementia. Another health problem may be the cause, and it may be treatable. Only a healthcare professional can find out why.|অবস্থা খারাপ হলে ধরে নেবেন না যে এটি শুধু ডিমেনশিয়ার কারণে। অন্য কোনো অসুস্থতাও কারণ হতে পারে, আর তার চিকিৎসাও থাকতে পারে। কারণ খুঁজে বের করতে চিকিৎসকের সাহায্য দরকার।','Contact the doctor if things are getting worse, or if what you see does not match these examples.|অবস্থা খারাপ হতে থাকলে বা আপনার দেখা বিষয় এই উদাহরণের সঙ্গে না মিললে ডাক্তারের সঙ্গে যোগাযোগ করুন।'],sudden:true},
  {id:'followup',title:'Preparing for a follow-up appointment|আবার ডাক্তার দেখানোর প্রস্তুতি',
   list:['Call the doctor or clinic that already knows the person. Say what has changed and ask how soon they can be seen.|যে ডাক্তার বা ক্লিনিক তাঁকে আগে থেকে চেনে সেখানে ফোন করুন। কী বদলেছে বলুন এবং কত তাড়াতাড়ি দেখানো যাবে জিজ্ঞেস করুন।','Ask what to do if things get worse before the appointment.|সাক্ষাতের আগে অবস্থা খারাপ হলে কী করবেন জিজ্ঞেস করুন।','Ask the person what they want to talk about, and take them with you.|তিনি কী নিয়ে কথা বলতে চান জিজ্ঞেস করুন এবং তাঁকে সঙ্গে নিয়ে যান।'],
   before:'Write these down before you go|যাওয়ার আগে এগুলো লিখে নিন',
   ticks:['What has changed since the last appointment|আগের সাক্ষাতের পর কী বদলেছে','When the change started|পরিবর্তন কবে শুরু হয়েছে','How often it happens|কত ঘন ঘন হয়','Whether more help is needed now, and with what|এখন আরও সাহায্য লাগে কি না, কোন কাজে','Any new safety concerns|নতুন কোনো ঝুঁকি','Questions about the current care plan|এখনকার যত্ন বা চিকিৎসার পরিকল্পনা নিয়ে প্রশ্ন','Questions about extra support|বাড়তি সহায়তা নিয়ে প্রশ্ন'],links:['care','after-appointment']},
  {id:'at-home',title:'Finding additional support at home|বাড়িতে বাড়তি সহায়তা খোঁজা',
   text:['Think about which tasks need help and how often. A caregiver can help with daily life. Clinical care needs a registered nurse.|কোন কাজে কত ঘন ঘন সাহায্য লাগে ভেবে দেখুন। কেয়ারগিভার দৈনন্দিন কাজে সাহায্য করতে পারেন। চিকিৎসা-সেবার জন্য নিবন্ধিত নার্স দরকার।'],links:['nurses','home-care','talk']},
  {title:remindersTitle,list:reminders}
 ]},
 'after-appointment':{
  sheet:{title:'After the appointment: checklist|ডাক্তার দেখানোর পরের তালিকা',text:['Date ____________________   Doctor or clinic ____________________|তারিখ ____________________   ডাক্তার বা ক্লিনিক ____________________','Follow what your doctor told you. This list only helps you keep track.|ডাক্তার যা বলেছেন তা মেনে চলুন। এই তালিকা শুধু হিসাব রাখতে সাহায্য করে।'],lines:3},
  sections:[
  {title:'The doctor’s instructions come first|ডাক্তারের নির্দেশই আগে',text:['Follow what your doctor told you. This list only helps you keep track. Use it during the visit or afterwards.|ডাক্তার যা বলেছেন তা মেনে চলুন। এই তালিকা শুধু হিসাব রাখতে সাহায্য করে। সাক্ষাতের সময় বা পরে এটি ব্যবহার করুন।']},
  {title:'Doctor’s instructions|ডাক্তারের নির্দেশ',ticks:['Write down what the doctor recommended.|ডাক্তার যা পরামর্শ দিয়েছেন তা লিখে নিন।','Note any tests the doctor asked for.|ডাক্তার কোনো পরীক্ষা করতে বললে লিখে রাখুন।','Note any other doctor or service you were referred to.|অন্য ডাক্তার বা সেবার কাছে পাঠালে তা লিখে রাখুন।','Confirm when to come back.|আবার কবে আসতে হবে নিশ্চিত করুন।']},
  {title:'Medicines and care|ওষুধ ও যত্ন',ticks:['Go over the doctor’s medicine instructions.|ওষুধ নিয়ে ডাক্তারের নির্দেশ আবার দেখে নিন।','Ask the doctor or pharmacist about anything unclear.|কিছু পরিষ্কার না হলে ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন।','Note any change the doctor told you to make.|ডাক্তার কোনো পরিবর্তন করতে বললে লিখে রাখুন।'],ticksNote:'Do not stop or change a prescribed medicine because of anything on this site.|এই সাইটের কোনো কথায় ডাক্তারের দেওয়া ওষুধ বন্ধ করবেন না বা বদলাবেন না।'},
  {title:'Follow-up|পরবর্তী কাজ',ticks:['Write down questions that still need answers.|যেসব প্রশ্নের উত্তর এখনও দরকার লিখে রাখুন।','Write down which changes the family should watch for.|পরিবার কোন পরিবর্তনের দিকে খেয়াল রাখবে লিখে রাখুন।','Decide who will arrange the follow-up.|পরের সাক্ষাৎ বা পরীক্ষার ব্যবস্থা কে করবেন ঠিক করুন।','Know whom to contact if things get worse.|অবস্থা খারাপ হলে কার সঙ্গে যোগাযোগ করবেন জেনে রাখুন।']},
  {title:'If things get worse|অবস্থা খারাপ হলে',sudden:true}
 ]},
 'home-care':{
  sheet:{title:'Care at home: checklist|বাড়িতে যত্নের তালিকা',text:['Use what fits your home. This is not a safety certificate or a medical assessment.|আপনার বাড়ির জন্য যা দরকার সেটুকু ব্যবহার করুন। এটি নিরাপত্তার সনদ বা চিকিৎসা-মূল্যায়ন নয়।'],lines:0},
  sections:[
  {title:'How to use this page|এই পাতা কীভাবে ব্যবহার করবেন',text:['Pick one or two things to start with, and decide together with the person. This is not a safety certificate or a medical assessment.|শুরুতে এক-দুটি বিষয় বেছে নিন এবং তাঁর সঙ্গে মিলে ঠিক করুন। এটি নিরাপত্তার সনদ বা চিকিৎসা-মূল্যায়ন নয়।']},
  {title:'Home safety|ঘরের নিরাপত্তা',ticks:['Clear loose rugs and wires from where people walk.|হাঁটার পথ থেকে আলগা পাপোশ ও তার সরিয়ে রাখুন।','Put a light where the person walks at night, such as on the way to the toilet.|রাতে তিনি যে পথে হাঁটেন, যেমন টয়লেটে যাওয়ার পথে, আলো রাখুন।','Decide who checks that the gas and cooker are off.|গ্যাস ও চুলা বন্ধ আছে কি না কে দেখবেন ঠিক করুন।']},
  {title:'Daily routines and personal care|দৈনন্দিন রুটিন ও ব্যক্তিগত যত্ন',ticks:['Keep waking, washing, meals and sleep at about the same time each day.|ঘুম থেকে ওঠা, গোসল, খাওয়া ও ঘুমানো প্রতিদিন কাছাকাছি সময়ে রাখুন।','Let the person do what they can. For example, lay out clothes and let them dress.|তিনি যতটা পারেন নিজে করতে দিন। যেমন কাপড় গুছিয়ে দিন, পরাটা তাঁকেই করতে দিন।','Ask before helping with washing or the toilet, and give privacy.|গোসল বা টয়লেটে সাহায্য করার আগে জিজ্ঞেস করুন এবং তাঁর আড়াল বজায় রাখুন।']},
  {title:'Medication coordination|ওষুধের সমন্বয়',ticks:['Keep one up-to-date list of medicines, as the doctor prescribed them.|ডাক্তার যেভাবে দিয়েছেন সেভাবে ওষুধের একটি হালনাগাদ তালিকা রাখুন।','Choose one person to keep track, and write down each dose given.|হিসাব রাখার দায়িত্ব একজনকে দিন এবং প্রতিটি ডোজ দেওয়ার পর লিখে রাখুন।','Ask the doctor or pharmacist what to do about a missed dose.|কোনো ডোজ বাদ পড়লে কী করবেন ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন।']},
  {title:'Food and hydration|খাবার ও পানি',ticks:['Keep water within reach and offer it through the day, unless a doctor has set a limit.|হাতের কাছে পানি রাখুন ও সারা দিন খেতে দিন, যদি ডাক্তার পরিমাণ বেঁধে না দিয়ে থাকেন।','Serve familiar food at a calm time.|শান্ত সময়ে পরিচিত খাবার দিন।','Tell the doctor about choking, trouble swallowing or weight loss.|গলায় খাবার আটকানো, গিলতে কষ্ট বা ওজন কমলে ডাক্তারকে জানান।']},
  {title:'Supervision and support|দেখাশোনা ও সহায়তা',ticks:['List the times when someone should be with the person.|কোন কোন সময়ে তাঁর সঙ্গে কারও থাকা দরকার তার তালিকা করুন।','Put a name and phone number in their pocket or bag in case they get lost.|পথ হারালে কাজে লাগবে এমন একটি নাম ও ফোন নম্বর তাঁর পকেটে বা ব্যাগে রাখুন।','Plan regular rest for the main carer.|যিনি প্রধানত যত্ন নেন তাঁর নিয়মিত বিশ্রামের ব্যবস্থা রাখুন।']},
  {title:'Caregiver responsibilities|কেয়ারগিভারের দায়িত্ব',ticks:['Write down who does what, on which days.|কে কোন দিন কী কাজ করবেন লিখে রাখুন।','Agree what a paid caregiver may and may not do. Clinical care needs a registered nurse.|বেতনভুক্ত কেয়ারগিভার কী করতে পারবেন আর কী পারবেন না ঠিক করুন। চিকিৎসা-সেবার জন্য নিবন্ধিত নার্স দরকার।','Keep a short daily note for the next person: meals, sleep, medicines and anything unusual.|পরের জনের জন্য প্রতিদিন ছোট নোট রাখুন: খাবার, ঘুম, ওষুধ ও অস্বাভাবিক কিছু।'],links:['nurses']},
  {title:'Backup arrangements|বিকল্প ব্যবস্থা',ticks:['Name one person who can come if the usual carer cannot.|নিয়মিত যিনি যত্ন নেন তিনি না পারলে কে আসবেন ঠিক রাখুন।','Leave a spare key and the care notes with someone you trust.|বিশ্বস্ত কারও কাছে বাড়তি চাবি ও যত্নের নোট রাখুন।']},
  {title:'Emergency preparedness|জরুরি অবস্থার প্রস্তুতি',ticks:['Put emergency numbers, your address and a nearby landmark by the phone.|জরুরি নম্বর, বাসার ঠিকানা ও কাছের পরিচিত কোনো জায়গার নাম ফোনের পাশে লিখে রাখুন।','Keep the medicine list, reports and ID together, ready to take.|ওষুধের তালিকা, রিপোর্ট ও পরিচয়পত্র একসঙ্গে গুছিয়ে রাখুন, যেন সঙ্গে সঙ্গে নেওয়া যায়।','Decide how you would get to the nearest hospital, by day and by night.|দিনে ও রাতে কাছের হাসপাতালে কীভাবে যাবেন ঠিক রাখুন।'],sudden:true}
 ]},
 talk:{sections:[
  {title:'Starting the conversation|কথা শুরু করা',list:['Pick a calm time and a private place. Avoid times when anyone is tired, rushed or upset.|শান্ত সময় ও নিরিবিলি জায়গা বেছে নিন। কেউ ক্লান্ত, ব্যস্ত বা মন খারাপ থাকলে তখন নয়।','Start with one thing you noticed, not a list of mistakes.|ভুলের তালিকা নয়, আপনার চোখে পড়া একটি বিষয় দিয়ে শুরু করুন।','Ask how they feel about it, then listen.|এ নিয়ে তাঁর কেমন লাগছে জিজ্ঞেস করুন, তারপর শুনুন।'],
   talk:[['Daughter|মেয়ে','Abba, you mentioned that paying bills feels harder. Can we talk about it?|আব্বা, আপনি বলছিলেন বিল দিতে কষ্ট হচ্ছে। এ নিয়ে কি কথা বলতে পারি?'],['Father|বাবা','I get mixed up sometimes. I did not want to worry you.|মাঝে মাঝে গুলিয়ে ফেলি। তোমাদের চিন্তায় ফেলতে চাইনি।'],['Daughter|মেয়ে','Thank you for telling me. We can look at it together.|বলার জন্য ধন্যবাদ, আব্বা। আমরা একসঙ্গে দেখব।']]},
  {title:'Without blame or arguments|দোষ না দিয়ে, তর্ক না করে',list:['Say “I noticed” rather than “you always forget”.|“আপনি সব সময় ভুলে যান” না বলে “আমি খেয়াল করেছি” বলুন।','Do not quiz them or try to prove a point.|প্রশ্ন করে পরীক্ষা নেবেন না, নিজের কথা প্রমাণ করার চেষ্টাও করবেন না।','If it gets tense, stop and try another day.|উত্তেজনা তৈরি হলে থামুন, অন্য দিন চেষ্টা করুন।']},
  {title:'Offering help without embarrassment|বিব্রত না করে সাহায্য করা',list:['Talk in private, not in front of guests or children.|অতিথি বা ছোটদের সামনে নয়, একান্তে কথা বলুন।','Offer to do things together, and leave them the parts they do well.|একসঙ্গে করার কথা বলুন, আর যেটুকু তিনি ভালো পারেন সেটুকু তাঁকেই করতে দিন।'],
   talk:[['Son|ছেলে','Amma, shall we go through the shopping list together? You know the prices better than I do.|আম্মা, বাজারের তালিকাটা একসঙ্গে দেখি? দাম তো আপনি আমার চেয়ে ভালো জানেন।']]},
  {title:'If they do not want to see a doctor|ডাক্তার দেখাতে না চাইলে',list:['Ask what worries them. It may be the cost, the journey or bad news.|কী নিয়ে চিন্তা জিজ্ঞেস করুন। খরচ, যাতায়াত বা খারাপ খবরের ভয় হতে পারে।','Suggest a general check-up, and be honest that you will mention memory.|সাধারণ স্বাস্থ্য পরীক্ষার কথা বলুন। স্মৃতির কথাও যে তুলবেন তা খোলাখুলি জানান।','Give it time and ask again. You can ask a doctor for advice about what to do next.|সময় দিন, পরে আবার বলুন। এরপর কী করবেন তা নিয়ে আপনি নিজেও ডাক্তারের পরামর্শ নিতে পারেন।'],
   talk:[['Mother|মা','There is nothing wrong with me. I am not going to a doctor.|আমার কিছু হয়নি। আমি ডাক্তারের কাছে যাব না।'],['Son|ছেলে','I understand. What worries you most about going?|বুঝতে পারছি, আম্মা। যেতে কোন বিষয়টা সবচেয়ে খারাপ লাগছে?'],['Mother|মা','They will say I am old and send me home.|বলবে বয়স হয়েছে, তারপর বাসায় পাঠিয়ে দেবে।'],['Son|ছেলে','I will come with you, and you can speak first. Shall we go for one check-up?|আমি সঙ্গে যাব, আপনি আগে নিজের কথা বলবেন। একবার শুধু দেখিয়ে আসি?']],sudden:true},
  {title:'Respecting their wishes|তাঁর ইচ্ছাকে সম্মান করা',list:['Ask what they want to keep doing, and what help they would accept.|কোন কাজ নিজে করে যেতে চান আর কোন সাহায্য নিতে রাজি, জিজ্ঞেস করুন।','Ask before you share their health information, even with relatives.|আত্মীয়দেরও তাঁর স্বাস্থ্যের কথা জানানোর আগে অনুমতি নিন।']},
  {title:'Sharing the care between relatives|আত্মীয়দের মধ্যে দায়িত্ব ভাগ',list:['Include the person in family talks about their care.|তাঁর যত্ন নিয়ে পারিবারিক আলোচনায় তাঁকেও রাখুন।','Agree who goes to appointments, who handles money and who gives the main carer a break.|কে ডাক্তারের কাছে যাবেন, কে টাকার হিসাব রাখবেন আর প্রধান যত্নকারীকে কে বিশ্রাম দেবেন ঠিক করুন।','Relatives who live far away can help too, for example with calls or costs.|দূরে থাকা আত্মীয়রাও সাহায্য করতে পারেন, যেমন ফোন করে বা খরচ দিয়ে।'],
   talk:[['Sister|বোন','I am tired. I cannot do every day alone.|আমি ক্লান্ত। প্রতিদিন একা পারছি না।'],['Brother|ভাই','I will take Friday and Saturday. Let us write down who does what.|শুক্র আর শনিবার আমি দেখব। কে কী করবে, চলো লিখে ফেলি।']],links:['care']}
 ]}
}
// o.link makes a button in the app, so answers stay, or a link without scripts. o.paper prints only the checklist.
function articleBody(tx,key,o){
 const {sheet,sections}=articles[key],h2=(s,id)=>'<h2'+(id?' id="'+id+'" tabindex="-1"':'')+'>'+tx(s)+'</h2>',para=s=>'<p>'+tx(s)+'</p>',ul=list=>'<ul>'+list.map(s=>'<li>'+tx(s)+'</li>').join('')+'</ul>'
 const ticks=list=>'<ul class="ticks">'+list.map(s=>'<li>'+(o.paper?'□ '+tx(s):'<label><input type="checkbox" autocomplete="off"><span>'+tx(s)+'</span></label>')+'</li>').join('')+'</ul>'
 if(o.paper)return '<section class="visitSheet"><h1>'+tx(sheet.title)+'</h1>'+sheet.text.map(para).join('')+
  sections.filter(x=>x.ticks).map(x=>'<div class="group">'+h2(x.title)+ticks(x.ticks)+(x.ticksNote?para(x.ticksNote):'')+'<hr>'.repeat(sheet.lines)+'</div>').join('')+'</section>'
 const named=sections.filter(x=>x.id),last=sections.findLast(x=>x.ticks)
 let noted=false
 return (named.length?'<nav class="jumps" aria-label="'+tx('On this page|এই পাতায়')+'">'+named.map(x=>'<a href="'+o.path+'#'+x.id+'" data-jump="'+x.id+'">'+tx(x.title)+'</a>').join('')+'</nav>':'')+sections.map(x=>{
  const first=x.ticks&&!noted&&o.note;if(first)noted=true
  return '<section>'+h2(x.title,x.id)+(x.text||[]).map(para).join('')+(x.list?ul(x.list):'')+
  (x.talk||[]).map(([who,line])=>'<blockquote><b>'+tx(who)+'</b> “'+tx(line)+'”</blockquote>').join('')+
  (x.before?'<h3>'+tx(x.before)+'</h3>':'')+(first?para(o.note):'')+(x.ticks?ticks(x.ticks):'')+(x.ticksNote?para(x.ticksNote):'')+(x===last&&o.print||'')+(x.after||[]).map(para).join('')+
  (x.sudden?'<div class="notice"><p>'+tx(suddenHelp)+'</p><a class="call" href="tel:999">'+tx('Call 999|৯৯৯ নম্বরে কল করুন')+'</a></div>':'')+
  (x.links?'<div class="more">'+x.links.map(o.link).join('')+'</div>':'')+'</section>'
 }).join('')
}
function articleSpeech(){
 return sentences([guides[page][0],...(action()==='prompt'?[promptHelp,spokenEmergency]:cautious()?[cautionText(),spokenEmergency]:[]),guides[page][1],
  ...articles[page].sections.flatMap(x=>[x.title,...(x.text||[]),...(x.list||[]),...(x.talk||[]).flat(),...(x.before?[x.before]:[]),...(x.ticks||[]),...(x.ticksNote?[x.ticksNote]:[]),...(x.after||[]),...(x.sudden?[suddenHelp,spokenEmergency]:[])])].map(aloud))
}
// The same three places are at the top of every guide page.
function journeyNav(){
 return '<div class="journeyNav">'+Object.entries(journeyNames).filter(([k])=>k!==page).map(([k,name])=>btn(name,k,'link')).join('')+'</div>'
}
const tile=(symbol,name,about,a)=>btn('<i aria-hidden=true>'+icon(symbol)+'</i><span>'+t(name)+'<small>'+t(about)+'</small></span>',a,'tile')
const resumeRow=()=>row(btn('Resume · '+who()+'|আবার শুরু করুন · '+who(),'resume','primary'),btn('Start over|নতুন করে শুরু','reset'))
function homeCards(){
 return '<div class="journeys">'+Object.entries(journeyCards).map(([k,[symbol,name,about,go]])=>'<section class="journey '+k+'"><i>'+icon(symbol)+'</i><h2>'+t(name)+'</h2><p>'+t(about)+'</p>'+btn(go,k,'primary')+'</section>').join('')+'</div>'
}
function memoryStart(){
 return '<h2>'+t('Who are you concerned about?|আপনি কাকে নিয়ে চিন্তিত?')+'</h2>'+p('A few short questions help you put what you noticed in order. Skip any question, or leave at any time.|অল্প কয়েকটি ছোট প্রশ্ন আপনার দেখা বিষয়গুলো গুছিয়ে নিতে সাহায্য করবে। যেকোনো প্রশ্ন বাদ দিতে পারেন, যেকোনো সময় বের হতে পারেন।')+
 (active?resumeRow():row(btn('I’m concerned about myself|আমি নিজেকে নিয়ে চিন্তিত','self','primary'),btn('I’m concerned about someone else|আমি অন্য কাউকে নিয়ে চিন্তিত','other','primary'))+btn('Someone is helping me answer|উত্তর দিতে কেউ আমাকে সাহায্য করছেন','assisted','link'))+
 '<h2>'+t('Or go straight to a guide|অথবা সরাসরি নির্দেশিকা দেখুন')+'</h2><div class="grid">'+
 [['signs','Early signs|প্রাথমিক লক্ষণ','Compare everyday examples|দৈনন্দিন উদাহরণ দেখুন','signs'],['visit',careName,careSubtitle,'care'],['talk','Family conversations|পরিবারের সঙ্গে কথা','How to start a conversation|কথা শুরু করার উপায়','talk'],['clock',...guides['after-appointment'],'after-appointment'],['health','Brain health|মস্তিষ্কের যত্ন','Habits that may lower risk|ঝুঁকি কমাতে সহায়ক অভ্যাস','health']].map(x=>tile(...x)).join('')+
 '</div><div class="forms">'+btn('See a sample note|নমুনা নোট দেখুন','visit','link')+btn('Print blank questionnaire|খালি প্রশ্নপত্র ছাপান','forms','link')+'</div>'
}
function articlePage(){
 if(action()==='emergency')return emergencyView()
 return journeyNav()+helpLead()+title(guides[page][0])+listenButton()+p(guides[page][1])+(page==='memory'?memoryStart():'')+
 articleBody(t,page,{path:routeFor(page,bn),note:ticksNote,link:k=>btn(guides[k][0],k),print:btn('Print a blank checklist|খালি তালিকা ছাপান','articlePrint','primary')})+guideActions()
}
function articlePrintout(){return printBrand()+p(urgent)+articleBody(t,page,{paper:true})}
if(typeof module!=='undefined')module.exports={scopeNote,journeyCards,articles,articleBody}
