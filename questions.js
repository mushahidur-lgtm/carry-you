const selfPrompts=[
  "Is it harder to remember recent events?|সাম্প্রতিক ঘটনা মনে রাখা কি আগের চেয়ে কঠিন হচ্ছে?",
  "Do you repeat questions more than before?|আগের চেয়ে কি একই প্রশ্ন বেশি বার করছেন?",
  "Is it harder to find familiar words when speaking?|কথা বলার সময় পরিচিত শব্দ মনে করতে কি আগের চেয়ে বেশি কষ্ট হয়?",
  "Has handling money or paying bills become harder?|টাকা বা বিলের হিসাব রাখা কি আগের চেয়ে কঠিন হয়েছে?",
  "Is it harder to keep track of your usual medicines?|নিয়মিত ওষুধের হিসাব রাখতে কি আগের চেয়ে বেশি অসুবিধা হয়?",
  "Is it harder to find your way in familiar places?|পরিচিত জায়গায় পথ চিনতে কি আগের চেয়ে বেশি সমস্যা হয়?",
  "Has a familiar task at home become harder to complete?|বাড়ির পরিচিত কোনো কাজ শেষ করা কি আগের চেয়ে কঠিন হচ্ছে?",
  "Do everyday decisions take more effort than before?|দৈনন্দিন সিদ্ধান্ত নিতে কি আগের চেয়ে বেশি কষ্ট হয়?",
  "Have you noticed a change in your behaviour or interests?|নিজের আচরণ বা আগ্রহে কি কোনো পরিবর্তন লক্ষ করেছেন?",
  "Has someone taken over a task because it became difficult for you?|কোনো কাজ আপনার জন্য কঠিন হয়ে যাওয়ায় কি অন্য কেউ এখন সেটি করছেন?"
]
const supporterPrompts=[
'Do they have more difficulty remembering recent events?|সাম্প্রতিক ঘটনা মনে রাখতে কি তাঁর আগের চেয়ে বেশি অসুবিধা হচ্ছে?',
'Do they ask the same question more often than before?|তিনি কি আগের চেয়ে একই প্রশ্ন বেশি বার করছেন?',
'Is it harder for them to find familiar words when speaking?|কথা বলার সময় পরিচিত শব্দ মনে করতে কি তাঁর আগের চেয়ে বেশি কষ্ট হয়?',
'Has handling money or paying bills become harder for them?|টাকা বা বিলের হিসাব রাখা কি তাঁর জন্য আগের চেয়ে কঠিন হয়েছে?',
'Is it harder for them to keep track of their usual medicines?|নিয়মিত ওষুধের হিসাব রাখতে কি তাঁর আগের চেয়ে বেশি অসুবিধা হয়?',
'Do they have more trouble finding their way in familiar places?|পরিচিত জায়গায় পথ চিনতে কি তাঁর আগের চেয়ে বেশি সমস্যা হয়?',
'Does a familiar task at home now seem harder for them?|বাড়ির পরিচিত কোনো কাজ শেষ করা কি তাঁর জন্য আগের চেয়ে কঠিন হচ্ছে?',
'Do everyday decisions seem to take them more effort than before?|দৈনন্দিন সিদ্ধান্ত নিতে কি তাঁর আগের চেয়ে বেশি কষ্ট হয়?',
'Have you noticed a change in their behaviour or interests?|তাঁর আচরণ বা আগ্রহে কি কোনো পরিবর্তন লক্ষ করেছেন?',
'Has someone taken over a task because it became difficult for them?|কোনো কাজ তাঁর জন্য কঠিন হয়ে যাওয়ায় কি অন্য কেউ এখন সেটি করছেন?']
const examples=[
'Recalling a recent visit or what happened yesterday.|সম্প্রতি কারও সঙ্গে দেখা হওয়া বা গতকালের ঘটনা মনে করা।',
'Asking when a visitor is coming soon after hearing the answer.|উত্তর শোনার কিছুক্ষণ পরেই অতিথি কখন আসবেন তা আবার জিজ্ঞেস করা।',
'Naming an everyday object during a conversation.|কথা বলার সময় দৈনন্দিন ব্যবহারের কোনো জিনিসের নাম বলা।',
'Paying the same electricity bill twice. Consider whether the payment method changed.|একই বিদ্যুৎ বিল দুবার দেওয়া। বিল দেওয়ার পদ্ধতি বদলেছে কি না ভাবুন।',
'Remembering whether a regular dose was already taken.|নিয়মিত ওষুধটি আগেই নেওয়া হয়েছে কি না মনে রাখা।',
'Remembering the usual route home from the market.|বাজার থেকে বাড়ি ফেরার পরিচিত পথ মনে রাখা।',
'Following the steps of a familiar recipe.|পরিচিত রান্নার ধাপগুলো অনুসরণ করা।',
'Deciding what to buy for a usual meal.|প্রতিদিনের খাবারের জন্য কী কিনবেন তা ঠিক করা।',
'Losing interest in a favourite activity or becoming unusually withdrawn.|পছন্দের কাজে আগ্রহ কমে যাওয়া বা অস্বাভাবিকভাবে গুটিয়ে যাওয়া।',
'A relative now checks bills. Consider why that changed.|এখন পরিবারের কেউ বিল দেখেন। কেন এই পরিবর্তন হলো ভাবুন।']
const unsure='Not sure|নিশ্চিত নই', yes='Yes|হ্যাঁ', no='No|না'
const labels=['Recent events|সাম্প্রতিক ঘটনা','Repeated questions|একই প্রশ্ন বারবার করা','Finding words|শব্দ মনে করা','Money and bills|টাকা ও বিল','Medicines|ওষুধ','Finding the way|পথ চেনা','Tasks at home|ঘরের কাজ','Decisions|সিদ্ধান্ত','Behaviour and interests|আচরণ ও আগ্রহ','Shared responsibilities|দায়িত্বের পরিবর্তন']
const fields={
 concern:['Who has noticed a change?|পরিবর্তনটি কে লক্ষ করেছেন?', ['The person concerned|যাঁর বিষয়ে উদ্বেগ, তিনি নিজে','Someone close to them|তাঁর কাছের কেউ','Both|দুজনেই','No current concern|এখন কোনো উদ্বেগ নেই',unsure]],
 danger:['Any danger or recent safety incident?|এখন কোনো বিপদ বা সম্প্রতি কোনো ঝুঁকির ঘটনা ঘটেছে কি?', ['Immediate danger|এই মুহূর্তে বিপদ','Recent incident, safe now|সম্প্রতি ঘটেছে, এখন নিরাপদ','None known|এমন কোনো ঘটনা জানি না',unsure]],
 story:['Most recent example|সাম্প্রতিক উদাহরণ'],
 role:['Who helps now? Give only their role.|এখন কে সাহায্য করেন? শুধু সম্পর্ক লিখুন।'],
 task:['What responsibility changed hands?|কোন দায়িত্বটি অন্য কেউ নিয়েছেন?'],
 why:['What led to the change?|কেন এই পরিবর্তন হয়েছে?', ['Memory or thinking|স্মৃতি বা চিন্তায় সমস্যা','Physical, hearing or vision difficulty|শারীরিক, শ্রবণ বা দৃষ্টির সমস্যা','Convenience|সুবিধার জন্য','Another reason|অন্য কারণ',unsure]],
 priority:['Main topic|মূল বিষয়'],
 before:['What was usual before? What happens now?|আগে কী হতো? এখন কী হয়?'],
 onset:['How did the change begin?|কীভাবে শুরু হয়েছিল?', ['Gradually|ধীরে ধীরে','Suddenly|হঠাৎ',unsure]],
 when:['When did it begin?|কবে শুরু হয়েছিল?', ['Days ago|কয়েক দিন আগে','Weeks ago|কয়েক সপ্তাহ আগে','Months ago|কয়েক মাস আগে','Years ago|কয়েক বছর আগে',unsure]],
 frequency:['How often?|কত ঘন ঘন?', ['Once|একবার','Sometimes|মাঝে মাঝে','Often|প্রায়ই',unsure]],
 trend:['How is it changing?|কীভাবে বদলাচ্ছে?', ['Stable|একই আছে','Getting worse|বাড়ছে','Getting worse rapidly|খুব দ্রুত বাড়ছে','Improving|কমছে','Comes and goes|কমে আবার বাড়ে',unsure]],
 impact:['What help is needed now?|এখন কী সাহায্য দরকার?', ['Independent as before|আগের মতোই নিজে করতে পারেন','Independent with more effort|নিজে করতে পারেন, তবে বেশি চেষ্টা লাগে','Occasional help|মাঝে মাঝে সাহায্য লাগে','Regular help|নিয়মিত সাহায্য লাগে',unsure]],
 context:['Any changes in sleep, mood, illness, hearing, vision or medicines?|ঘুম, মন, অসুস্থতা, শ্রবণ, দৃষ্টি বা ওষুধে কোনো পরিবর্তন?'],
 view:['What does the person say, if they wish to share?|তিনি চাইলে তাঁর নিজের কথাও লিখুন।'],
 agree:['Do your accounts differ?|আপনাদের অভিজ্ঞতা কি আলাদা?', ['We see it differently|আমাদের মত আলাদা','We agree|আমাদের মত মেলে','We haven’t discussed it|আমরা কথা বলিনি',unsure]],
 ask:['Questions for the doctor|ডাক্তারের জন্য প্রশ্ন']
}
const core=labels.map((label,i)=>{
 const id='q'+i
 fields[id]=[label,i===9?[yes,no,unsure,'Not applicable|প্রযোজ্য নয়']:['No change|পরিবর্তন নেই','Some change|কিছুটা পরিবর্তন','Considerable change|অনেকটা পরিবর্তন',unsure,...(i>=3&&i<=7?['Never did this|আগে কখনো এই কাজ করেননি']:[])]]
 return id
})
