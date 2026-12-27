(()=>{
const $=id=>document.getElementById(id), STORE='vbg_aadhaar_tracker_v3';
let data=[], confirmed=false, matchedIndex=null;
const norm=v=>String(v??'').trim().toLowerCase().replace(/\s+/g,' '), digits=v=>String(v??'').replace(/\D/g,''), esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const masked=v=>{let d=digits(v);return d.length>=4?'XXXX XXXX '+d.slice(-4):'जाँचें'};
const suffix=job=>{let m=String(job??'').trim().match(/\/\s*([^/]+)\s*$/);return m?m[1].trim():''};
const readStore=()=>{try{return JSON.parse(localStorage.getItem(STORE)||'{"events":[]}')}catch{return {events:[]}}};
const saveStore=s=>localStorage.setItem(STORE,JSON.stringify(s));
const workerKey=w=>[norm(w.job),norm(w.name),norm(w.appNo)].join('|');
const eventsFor=k=>readStore().events.filter(e=>e.key===k);
const latestFor=k=>{let a=eventsFor(k);return a.length?a[a.length-1]:null};
const statusFor=w=>latestFor(workerKey(w))?.status||'PENDING';
const aliases={no:['no','sno','serial no','s no'],panchayat:['gram panchayat','panchayat'],village:['village','gram'],job:['job card','job card no','job card number'],name:['applicant name','name','worker name'],aadhaar:['aadhaar number','aadhar number','aadhaar','aadhar'],appNo:['app no','applicant no','applicant number']};
function parse(rows){
 if(!rows.length)throw Error('Excel खाली है।');
 let h=rows[0].map(norm),ix={};
 for(let k of ['no','panchayat','village','job','name','aadhaar']){ix[k]=h.findIndex(x=>aliases[k].includes(x));if(ix[k]<0)throw Error('आवश्यक कॉलम नहीं मिला: '+k)}
 ix.appNo=h.findIndex(x=>aliases.appNo.includes(x));
 return rows.slice(1).filter(r=>r.some(x=>String(x??'').trim())).map((r,i)=>({no:r[ix.no]||i+1,panchayat:r[ix.panchayat],village:r[ix.village],job:String(r[ix.job]??'').trim(),name:String(r[ix.name]??'').trim(),aadhaar:r[ix.aadhaar],appNo:ix.appNo>=0?String(r[ix.appNo]??'').trim():''}));
}
function render(){
 let q=norm($('search').value),shown=data.filter(w=>norm([w.job,w.name,w.panchayat,w.village,suffix(w.job),w.appNo].join(' ')).includes(q));
 $('rows').innerHTML=shown.map(w=>{let s=statusFor(w);return `<tr><td>${esc(w.no)}</td><td>${esc(w.panchayat)}</td><td>${esc(w.village)}</td><td>${esc(w.job)}</td><td>${esc(suffix(w.job)||'—')}</td><td>${esc(w.appNo||'नहीं दिया')}</td><td>${esc(w.name)}</td><td>${masked(w.aadhaar)}</td><td class="status status-${esc(s)}">${esc(s)}</td></tr>`}).join('')||'<tr><td colspan="9">रिकॉर्ड नहीं मिला</td></tr>';
 $('worker').innerHTML='<option value="">मजदूर चुनें</option>'+data.map((w,i)=>`<option value="${i}">${esc(w.job)} · App ${esc(w.appNo||'—')} · ${esc(w.name)} · /${esc(suffix(w.job))}</option>`).join('');
 let c={PENDING:0,SAVED:0,ISSUES:0};data.forEach(w=>{let s=statusFor(w);if(s==='SAVED'||s==='ALREADY_SAVED')c.SAVED++;else if(s==='PENDING')c.PENDING++;else c.ISSUES++});
 $('total').textContent=data.length;$('pending').textContent=c.PENDING;$('saved').textContent=c.SAVED;$('issues').textContent=c.ISSUES;
 const has=!!data.length;
 ['clear','confirm','search','worker','export','history'].forEach(id=>$(id).disabled=!has);
 $('match').disabled=!has||!confirmed;
 $('status').disabled=matchedIndex===null;$('log').disabled=matchedIndex===null;
}
function clearMatch(){matchedIndex=null;$('matchState').textContent='मिलान बाकी है।';$('matchState').className='muted';render()}
$('file').addEventListener('change',async e=>{let f=e.target.files[0];if(!f)return;try{let wb=XLSX.read(await f.arrayBuffer(),{type:'array'}),ws=wb.Sheets[wb.SheetNames[0]];data=parse(XLSX.utils.sheet_to_json(ws,{header:1,defval:'',raw:false}));confirmed=false;clearMatch();let p=[...new Set(data.map(x=>x.panchayat))],v=[...new Set(data.map(x=>x.village))],bad=data.filter(x=>digits(x.aadhaar).length!==12).length,missing=data.filter(x=>!x.appNo).length;$('fileName').textContent=f.name;$('summary').innerHTML=`कुल रिकॉर्ड: <b>${data.length}</b><br>पंचायत: ${esc(p.join(', '))}<br>गाँव: ${esc(v.join(', '))}<br>12 अंकों से अलग Aadhaar रिकॉर्ड: ${bad}<br>Applicant No. अनुपलब्ध: ${missing}<br><b>Family ID Search:</b> Job Card के आखिरी / के बाद का हिस्सा, जैसे /1091 → 1091`;$('confirmState').textContent='';render();}catch(err){alert(err.message)}});
$('search').addEventListener('input',render);
$('worker').addEventListener('change',clearMatch);
$('confirm').onclick=()=>{if(!data.length)return;confirmed=true;$('confirmState').textContent=`${data.length} रिकॉर्ड की सूची Confirm हुई।`;render();alert('सूची की संख्या Confirm हुई। यह पोर्टल Save या Aadhaar Verify नहीं है।')};
$('clear').onclick=()=>{if(!confirm('वर्तमान सूची हटाएँ? Portal Log सुरक्षित रहेगा।'))return;data=[];confirmed=false;matchedIndex=null;$('file').value='';$('fileName').textContent='फाइल नहीं चुनी गई';$('summary').textContent='Excel अपलोड करें।';$('confirmState').textContent='';$('rows').innerHTML='<tr><td colspan="9">सूची उपलब्ध नहीं</td></tr>';render()};
$('match').onclick=()=>{
 if(!confirmed){alert('पहले सूची Confirm करें।');return}
 let i=$('worker').value;if(i===''){alert('Excel मजदूर चुनें।');return}
 let w=data[+i],pj=norm($('portalJob').value),pa=norm($('portalAppNo').value),pn=norm($('portalName').value);
 if(!w.appNo){matchedIndex=null;$('matchState').textContent='Excel में Applicant No. नहीं है। Manual Review आवश्यक है।';$('matchState').className='error';render();return}
 if(!pj||!pa||!pn){alert('पोर्टल के तीनों विवरण भरें।');return}
 if(pj===norm(w.job)&&pa===norm(w.appNo)&&pn===norm(w.name)){
 matchedIndex=+i;$('matchState').textContent='तीनों विवरण सटीक मिले। अब पोर्टल संदेश दर्ज कर सकते हैं।';$('matchState').className='success';
 }else{matchedIndex=null;$('matchState').textContent='MISMATCH: Job Card / Applicant No. / Name में अंतर है। आगे न बढ़ें; Manual Review करें।';$('matchState').className='error'}
 render();
};
$('log').onclick=()=>{
 let msg=$('message').value.trim();if(matchedIndex===null||!confirmed){alert('पहले सूची Confirm और रिकॉर्ड Match करें।');return}if(!msg){alert('पोर्टल का वास्तविक संदेश लिखें।');return}
 let w=data[matchedIndex],status=$('status').value,oldJob=$('oldJob').value.trim();
 if((status==='SAVED'||status==='ALREADY_SAVED')&&!/successfully\s+saved|record\s+saved|saved\s+successfully/i.test(msg)){alert('SAVED स्थिति के लिए पोर्टल का स्पष्ट Save Success संदेश आवश्यक है।');return}
 let s=readStore();s.events.push({key:workerKey(w),no:String(w.no),job:String(w.job),name:String(w.name),appNo:String(w.appNo),status,message:msg,oldJob,created:new Date().toISOString(),displayTime:new Date().toLocaleString('en-IN')});saveStore(s);
 $('message').value='';$('oldJob').value='';render();alert('Portal Message स्थानीय ब्राउज़र में सुरक्षित हुआ।');clearMatch();
};
$('history').onclick=()=>{let box=$('historyBox'),ev=readStore().events;box.classList.toggle('hidden');if(box.classList.contains('hidden'))return;box.innerHTML=ev.length?ev.slice().reverse().map(e=>`<div class="history-item"><b>${esc(e.status)}</b> · ${esc(e.job)} · App ${esc(e.appNo)} · ${esc(e.name)} · ${esc(e.displayTime)}<br>${e.oldJob?`पुराना Job Card: ${esc(e.oldJob)}<br>`:''}${esc(e.message)}</div>`).join(''):'अभी कोई Portal Message दर्ज नहीं है।'};
$('export').onclick=()=>{
 let events=readStore().events,head=['NO','GRAM PANCHAYAT','VILLAGE','JOB CARD','Family ID Search','Applicant No','Applicant Name','Aadhaar Masked','Latest Status','Latest Portal Message','Old Job Card','Updated'];
 let all=[head];data.forEach(w=>{let ev=events.filter(e=>e.key===workerKey(w)),last=ev.at(-1)||{};all.push([w.no,w.panchayat,w.village,w.job,suffix(w.job),w.appNo,w.name,masked(w.aadhaar),last.status||'PENDING',last.message||'',last.oldJob||'',last.displayTime||''])});
 let wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(all),'CURRENT STATUS');
 let eh=['Job Card','Applicant Name','Applicant No','Status','Portal Message','Old Job Card','Date Time'];XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([eh,...events.map(e=>[e.job,e.name,e.appNo,e.status,e.message,e.oldJob,e.displayTime])]),'ALL PORTAL EVENTS');
 ['SAVED','ALREADY_SAVED','ALREADY_EXISTS','NOT_FOUND','INVALID_AADHAAR','MISMATCH','ERROR','VERIFIED','PENDING','SKIPPED','MANUAL_REVIEW'].forEach(st=>XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([head,...all.slice(1).filter(r=>r[8]===st)]),st.slice(0,31)));
 XLSX.writeFile(wb,'VBGRAMG_Aadhaar_V3_Report.xlsx')
};
render();
})();