let assessmentDate,reportLanguage='',reportGeneration=0
function resetReport(){assessmentDate=null;reportLanguage='';reportGeneration++}
function allowed(k){
 return !hidden[k]&&!(k==='priority'&&hidden[answers.priority])
}
// Unanswered items are left out, except the short questions. A doctor should see which of those were skipped.
const noted=k=>value(k)||(sections().intro.includes(k)?t(blank(k)):'')
function syncPriority(){
 const input=m.querySelector('[data-id="priority"]')
 if(!input||!answers.priority)return
 input.disabled=!!hidden[answers.priority]
 input.checked=allowed('priority')
}
function reportControls(){
 const mode=reportLanguage||(bn?'bn':'en')
 let s='<section class="pdfbox"><h2>'+t('Consultation report|সাক্ষাতের রিপোর্ট')+'</h2>'
 s+='<label>'+t('PDF language|পিডিএফের ভাষা')+'<select id="format" autocomplete="off">'+[['en','English'],['bn','বাংলা'],['both','English + বাংলা']].map(([id,label])=>'<option value="'+id+'" '+(id===mode?'selected':'')+'>'+label+'</option>').join('')+'</select></label>'
 for(const [id,name] of [['date','Assessment date|মূল্যায়নের তারিখ'],['respondent','Respondent type|উত্তরদাতার ধরন'],['suggest','Suggested doctor questions|ডাক্তারের জন্য প্রস্তাবিত প্রশ্ন']]){
  s+='<label><input type="checkbox" data-id="'+id+'" '+(hidden[id]?'':'checked')+'> '+t(name)+'</label>'
 }
 return s+p('Created on this device. Typed notes stay in their original language. Review the selections below before sharing.|এই ডিভাইসেই তৈরি হবে। লেখা নোট মূল ভাষায় থাকবে। শেয়ার করার আগে নিচের তথ্য যাচাই করুন।')+btn('Preview PDF|পিডিএফ দেখে নিন','report','primary')+'</section>'
}
// Build only from the selected entries. The PDF renderer never reads the questionnaire.
function reportData(){
 const mode=reportLanguage||(bn?'bn':'en')
 const langs=mode==='both'?[0,1]:[Number(mode==='bn')]
 const pair=s=>langs.map(i=>s.split('|')[i]).join('  /  ')
 const groups=[]
 function group(label,lines,space=0){if(lines.length||space)groups.push({label:pair(label),lines,space})}
 const meta=[]
 if(!hidden.date&&assessmentDate)meta.push(pair('Assessment date|মূল্যায়নের তারিখ')+' · '+langs.map(i=>assessmentDate.toLocaleDateString(i?'bn-BD':'en-GB',{day:'numeric',month:'short',year:'numeric'})).join(' / '))
 if(!hidden.respondent)meta.push(pair(assisted?'Respondent · Self with assistance|উত্তরদাতা · সহায়তা নিয়ে নিজে':family?'Respondent · Family member or supporter|উত্তরদাতা · পরিবারের সদস্য বা সহায়তাকারী':'Respondent · Self|উত্তরদাতা · নিজে'))
 const live=Object.values(sections()).flat().filter(k=>allowed(k)&&noted(k))
 function entry(k){
  const free=!fields[k][1]&&k!=='priority'
  const label=k==='role'?'Support provided by|সহায়তাকারী':k==='story'?'Reported example|জানানো উদাহরণ':k==='view'?'Person’s account as relayed|অন্যের ভাষায় ব্যক্তির বক্তব্য':fields[k][0]
  if(!has(k))return langs.map(i=>label.split('|')[i]+' · '+blank(k).split('|')[i]).join('  /  ')
  if(free)return pair(label)+' · '+value(k)
  const choice=k==='priority'?(answers.priority==='another'?'Something else|অন্য কিছু':fields[answers.priority][0]):fields[k][1][answers[k]]
  if(k==='concern'&&answers[k]<2)return pair(label)+' · '+pair(answers[k]===0?'Person concerned|সংশ্লিষ্ট ব্যক্তি':'Someone close|কাছের মানুষ')
  return langs.map(i=>label.split('|')[i]+' · '+choice.split('|')[i]).join('  /  ')
 }
 const entries=keys=>keys.filter(k=>live.includes(k)).map(entry)
 group('Primary concerns|প্রধান উদ্বেগ',entries(['priority','concern',...core.filter(changed),...(!family||hidden.respondent?['story']:[]),'before']))
 group('Safety concerns|নিরাপত্তা সংক্রান্ত উদ্বেগ',entries(['danger']))
 group('Symptom timeline|পরিবর্তনের সময়রেখা',entries(['when','onset','frequency','trend']))
 group('Functional independence|দৈনন্দিন কাজে স্বনির্ভরতা',entries(['impact','task','role','why']))
 group('Family observations|পরিবারের পর্যবেক্ষণ',entries([...(family&&!hidden.respondent?['story']:[]),'view','agree']))
 group('Medical context|স্বাস্থ্য সংক্রান্ত তথ্য',entries(['context']))
 group('Other responses|অন্যান্য উত্তর',entries(core.filter(k=>!changed(k))))
 const questions=live.includes('ask')?[value('ask')]:[]
 if(!hidden.suggest){
  if(live.includes('danger')&&answers.danger===1)questions.push(pair('What safety measures are needed today?|আজ কী নিরাপত্তা ব্যবস্থা প্রয়োজন?'))
  if(live.includes('impact')&&[1,2,3].includes(answers.impact))questions.push(pair('Which activities need support?|কোন কাজে সাহায্য প্রয়োজন?'))
  questions.push(pair('What could explain these concerns and what checks would help?|সম্ভাব্য কারণ কী এবং কী পরীক্ষা দরকার?'),pair('When should we follow up?|আবার কবে দেখা করব?'))
 }
 group('Questions for the doctor|ডাক্তারের জন্য প্রশ্ন',questions)
 group('Clinical observations|চিকিৎসকের পর্যবেক্ষণ',[],3)
 group('Follow-up instructions|পরবর্তী নির্দেশনা',[],3)
 return {title:pair('Consultation report|সাক্ষাতের রিপোর্ট'),meta,groups,
 note:pair('Selected observations only. No diagnosis. Cannot rule out dementia. Omitted items are unknown.|ডিমেনশিয়া নাকচ করা যায় না। শুধু নির্বাচিত তথ্য। রোগ নির্ণয় নয়। বাদ পড়া তথ্য অজানা।'),
 footer:pair('Private   ·   Before diagnosis|ব্যক্তিগত   ·   রোগ নির্ণয়ের আগে')}
}
function reportView(){
 if(action()==='emergency')return emergencyView()
 const r=reportData()
 const paragraphs=lines=>lines.map(x=>'<p>'+esc(x)+'</p>').join('')
 const download=btn('Download PDF|পিডিএফ ডাউনলোড করুন','download','primary')
 return btn('Change language or information|ভাষা বা তথ্য বদলান','notes','link')+title('Report preview|রিপোর্টের পূর্বরূপ')+(action()==='prompt'?guidance():cautious()?cautionBox():'')+
 p('Check the content below. A downloaded or printed copy remains after you clear this tab. Related answers can reveal details you left out.|নিচের তথ্য যাচাই করুন। এই ট্যাব মুছলেও ডাউনলোড বা ছাপানো কপি থাকবে। অন্য উত্তর থেকে বাদ দেওয়া তথ্য বোঝা যেতে পারে।')+
 download+'<div id="reportStatus" role="status"></div><article class="sheet">'+printBrand()+'<h2>'+esc(r.title)+'</h2>'+paragraphs([...r.meta,r.note])+r.groups.map(g=>'<h3>'+esc(g.label)+'</h3>'+paragraphs(g.lines)+'<hr>'.repeat(g.space)).join('')+'</article>'+download
}

// Browser shaping keeps Bengali conjuncts intact. One A4 canvas is reused across pages.
function reportPages(data,canvas,logo){
 const scale=3,W=595,H=842,left=40,width=W-2*left,limit=784
 canvas.width=W*scale;canvas.height=H*scale
 const ctx=canvas.getContext('2d'),pages=[]
 ctx.scale(scale,scale)
 const ink='#302735',accent='#a62344',quiet='#5f5261'
 function font(size,bold=false){ctx.font=(bold?'700 ':'400 ')+size+'px DM, ReportBn, sans-serif'}
 function draw(text,x,y,color=ink){ctx.fillStyle=color;ctx.fillText(text,x,y)}
 function bar(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const segment=typeof Intl.Segmenter==='function'?new Intl.Segmenter('bn',{granularity:'grapheme'}):null
 function wrap(text,max=width){
  const lines=[]
  for(const para of text.split(/\r\n?|\n/)){
   let line=''
   for(let word of para.trim().split(/\s+/)){
    const next=line?line+' '+word:word
    if(ctx.measureText(next).width<=max){line=next;continue}
    if(line)lines.push(line)
    line=''
    if(ctx.measureText(word).width<=max){line=word;continue}
    for(const unit of segment?segment.segment(word):word){
     const char=unit.segment||unit
     if(ctx.measureText(line+char).width>max){lines.push(line);line=''}
     line+=char
    }
   }
   if(line)lines.push(line)
  }
  return lines
 }
 let y
 function start(){
  bar(0,0,W,H,'white');bar(0,0,W,5,accent)
  if(logo)ctx.drawImage(logo,114,212,1944,336,left,12,116,20)
  else{font(20,true);draw(brand,left,30,accent)}
  font(10);draw(tagline,left,46,quiet)
  font(14,true);draw(data.title,W-left-ctx.measureText(data.title).width,31)
  bar(left,54,width,1,'#e6dce1')
  y=74
 }
 function finish(){
  bar(left,800,width,1,'#e6dce1')
  font(9);draw(data.footer,left,819,quiet);draw(String(pages.length+1),535,819)
  const jpeg=canvas.toDataURL('image/jpeg',.94)
  if(!jpeg.startsWith('data:image/jpeg'))throw Error('JPEG unavailable')
  const bytes=atob(jpeg.split(',')[1])
  pages.push(Uint8Array.from(bytes,c=>c.charCodeAt(0)))
 }
 function advance(){finish();start()}
 start()
 font(11,true)
 for(const line of data.meta)for(const v of wrap(line)){draw(v,left,y);y+=17}
 font(10)
 for(const v of wrap(data.note)){draw(v,left,y,quiet);y+=15}
 y+=5
 for(const g of data.groups){
  font(11)
  const lines=g.lines.map(line=>wrap(line,width-16))
  const height=34+g.space*26+lines.reduce((a,b)=>a+b.length*17+4,0)
  if(y+Math.min(height,680)>limit)advance()
  function heading(){
   bar(left,y-9,width,23,'#fbf0f2');bar(left,y-9,3,23,accent)
   font(12,true);draw(g.label,left+10,y+7,accent);y+=32;font(11)
  }
  heading()
  for(const item of lines){
   if(y+item.length*17>limit&&item.length<35){advance();heading()}
   for(let i=0;i<item.length;i++){
    if(y>limit){advance();heading()}
    if(!i)bar(left+3,y-5,3,3,accent)
    draw(item[i],left+15,y);y+=17
   }
   y+=4
  }
  for(let i=0;i<g.space;i++){bar(left,y+9,width,.7,'#cfc3cb');y+=26}
  y+=6
 }
 finish();canvas.width=canvas.height=1
 return pages
}
// Image-only PDF. No source JSON, answer metadata, external URLs or remote fonts.
function pdfBlob(pages){
 const chunks=[],offsets=[0],encoder=new TextEncoder()
 let size=0
 function put(chunk){const bytes=typeof chunk==='string'?encoder.encode(chunk):chunk;chunks.push(bytes);size+=bytes.length}
 function obj(id,body){offsets[id]=size;put(id+' 0 obj\n'+body+'\nendobj\n')}
 put('%PDF-1.4\n%âãÏÓ\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>')
 pages.forEach((bytes,i)=>{
  const n=3+i*3,content='q 595 0 0 842 0 0 cm /Sheet Do Q\n'
  obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Sheet '+(n+2)+' 0 R >> >> /Contents '+(n+1)+' 0 R >>')
  obj(n+1,'<< /Length '+content.length+' >>\nstream\n'+content+'endstream')
  offsets[n+2]=size
  put((n+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width 1785 /Height 2526 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n')
  put(bytes);put('\nendstream\nendobj\n')
 })
 const xref=size
 put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
 for(const offset of offsets.slice(1))put(String(offset).padStart(10,'0')+' 00000 n \n')
 put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n')
 return new Blob(chunks,{type:'application/pdf'})
}
async function downloadReport(){
 if(page!=='report'||!active||!admitted||action()==='emergency')return
 const generation=++reportGeneration,status=$('#reportStatus')
 status.textContent=t('Preparing PDF…|পিডিএফ তৈরি হচ্ছে…')
 try{
  const logo=new Image()
  logo.src='carry-you.png'
  const ready=logo.decode().then(()=>logo).catch(()=>null)
  await Promise.all(['400 11px DM','700 12px DM','400 11px ReportBn','700 12px ReportBn'].map(f=>document.fonts.load(f,brand+' বাংলা')))
  const artwork=await ready
  if(generation!==reportGeneration)return
  const url=URL.createObjectURL(pdfBlob(reportPages(reportData(),document.createElement('canvas'),artwork)))
  setTimeout(()=>URL.revokeObjectURL(url),60000)
  const link=document.createElement('a')
  link.href=url;link.download='carry-you-consultation.pdf';document.body.append(link);link.click();link.remove();if(completed)count('pdf')
  status.textContent=t('Check your downloads or save the opened PDF.|ডাউনলোড দেখুন বা খোলা পিডিএফ সংরক্ষণ করুন।')
 }catch{
  if(generation===reportGeneration)status.textContent=t('Could not create the PDF. Try again or use Print selected notes.|পিডিএফ তৈরি হয়নি। আবার চেষ্টা করুন বা নির্বাচিত নোট ছাপান।')
 }
}
