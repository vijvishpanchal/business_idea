const $=id=>document.getElementById(id);
let lang='en', step=0, unlocked=0, role='buyer', draft, timer;
const t=(en,kn,hi)=>({en,kn,hi}[lang]);
const esc=str=>String(str).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const money=rupees;
const example=()=>({item:t('Ragi chakli','ರಾಗಿ ಚಕ್ಕುಲಿ','रागी चकली'),town:t('Yadgir','ಯಾದಗಿರಿ','यादगिर'),budget:10000,cost:30,price:50,fixed:300,qty:30,yes:0});
let s=example(), original=null, custom=false;
function btn(id,label,cls='',extra=''){return '<button type="button" id="'+id+'" class="'+cls+'" '+extra+'>'+label+'</button>'}
function kv(k,v){return '<div class="kv"><span>'+k+'</span><b>'+v+'</b></div>'}
function input(k,label,type='number',full=false){
 const extra=type==='number'?'min="'+(['price','qty'].includes(k)?1:0)+'" max="999999" step="1" inputmode="numeric"':'maxlength="55"';
 return '<label class="'+(full?'wide':'')+'">'+label+'<input required autocomplete="off" id="'+k+'" type="'+type+'" '+extra+' value="'+esc(s[k])+'"></label>';
}
const next=label=>btn('next',label,'primary');
const gap='<div class="spacer"></div>';
function show(msg){clearTimeout(timer);$('alert').textContent=msg;timer=setTimeout(()=>$('alert').textContent='',4500)}
function currentTitle(){return [t('My idea','ನನ್ನ ಕಲ್ಪನೆ','मेरा विचार'),t('Costs','ವೆಚ್ಚ','लागत'),t('Ask buyers','ವಿಚಾರಿಸಿ','पूछें'),t('Replies','ಉತ್ತರ','जवाब'),t('Mentor','ಮಾರ್ಗದರ್ಶಿ','मार्गदर्शक')]}
function header(){
 document.documentElement.lang=lang;
 $('head').innerHTML='<div><div class="brand"><div class="logo">u</div><div>UdyamMitra <span>AI</span></div></div><div class="tools"><div class="tabs">'+
 ['English','ಕನ್ನಡ','हिन्दी'].map((a,i)=>btn(['en','kn','hi'][i],a,lang===['en','kn','hi'][i]?'on':'')).join('')+
 '</div>'+btn('listen',t('Listen','ಕೇಳಿ','सुनें'))+'</div></div>';
 $('steps').innerHTML='<nav>'+currentTitle().map((a,i)=>btn('nav'+i,'<span>0'+(i+1)+'</span>'+a,step===i?'current':'',i>unlocked?'disabled':step===i?'aria-current="step"':'')).join('')+'</nav>';
 $('foot').innerHTML='<span>'+t('Private session. Reloading clears your entries.','ಮಾಹಿತಿ ಈ ಅವಧಿಗೆ ಮಾತ್ರ. ಪುಟ ಮತ್ತೆ ತೆರೆದರೆ ಅಳಿಯುತ್ತದೆ.','जानकारी केवल इस सत्र में रहेगी। पेज दोबारा खोलने पर मिट जाएगी।')+'</span><div>'+btn('why',t('How it works','ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?','यह कैसे काम करता है?'),'link')+' '+btn('reset',t('Reset demo','ಮತ್ತೆ ಆರಂಭಿಸಿ','फिर शुरू करें'),'link')+'</div>';
}
function home(){
 return '<div class="home"><section><p class="eyebrow">'+t('FIRST BATCH PLANNER','ಮೊದಲ ಕಂತಿನ ಯೋಜನೆ','पहली खेप की योजना')+
 '</p><h1>'+t('How many packs should I make?','ಎಷ್ಟು ಪ್ಯಾಕೆಟ್ ತಯಾರಿಸಲಿ?','कितने पैकेट बनाऊँ?')+'</h1><p>'+t('Try the sample or enter your own idea.','ಉದಾಹರಣೆ ಬಳಸಿ ಅಥವಾ ನಿಮ್ಮ ವಿವರ ನಮೂದಿಸಿ.','उदाहरण आज़माएँ या अपना विचार लिखें।')+'</p><div class="fields">'+
 input('item',t('What will you sell?','ಏನು ಮಾರುತ್ತೀರಿ?','क्या बेचेंगे?'),'text',true)+input('town',t('Town or village','ಊರು','शहर या गाँव'),'text')+
 input('budget',t('Spending limit (₹)','ವೆಚ್ಚದ ಮಿತಿ (₹)','बजट (₹)'))+'</div><div class="actions">'+next(t('Check my costs','ವೆಚ್ಚ ಲೆಕ್ಕ ಹಾಕಿ','खर्च देखें'))+btn('speak',t('Say product name','ಹೆಸರು ಹೇಳಿ','नाम बोलें'),'link')+'</div></section><div class="art"></div></div>';
}
function costs(){
 return '<div class="heading"><h1>'+t('What will one batch cost?','ಒಂದು ಕಂತಿಗೆ ಎಷ್ಟು ವೆಚ್ಚ?','एक खेप की लागत क्या है?')+'</h1><p>'+esc(s.town)+' / '+esc(s.item)+'</p></div><div class="split"><section class="box"><h2>'+t('Your estimates','ನಿಮ್ಮ ಅಂದಾಜು','आपका अनुमान')+'</h2><p>'+t('Edit the sample amounts in whole rupees. Include your time, ingredients and packaging.','ನಿಮ್ಮ ಸಮಯ, ಸಾಮಗ್ರಿ ಮತ್ತು ಪ್ಯಾಕಿಂಗ್ ಸೇರಿಸಿ. ಪೂರ್ಣ ರೂಪಾಯಿಗಳಲ್ಲಿ ನಮೂದಿಸಿ.','पूरे रुपये भरें। अपना समय, सामग्री और पैकिंग जोड़ें।')+'</p><div class="fields">'+
 input('qty',t('Packs to make','ಪ್ಯಾಕೆಟ್ ಸಂಖ್ಯೆ','कितने पैकेट'))+input('price',t('Price per pack (₹)','ಮಾರಾಟ ಬೆಲೆ (₹)','प्रति पैकेट भाव (₹)'))+
 input('cost',t('Cost per pack (₹)','ಪ್ರತಿ ಪ್ಯಾಕೆಟ್ ವೆಚ್ಚ (₹)','प्रति पैकेट खर्च (₹)'))+input('fixed',t('Fixed batch cost (₹)','ಒಟ್ಟು ಸ್ಥಿರ ವೆಚ್ಚ (₹)','स्थिर खर्च (₹)'))+
 '</div><p class="small">'+t('Count delivery or equipment hire once in fixed costs. A new price clears earlier replies.','ಸ್ಥಿರ ವೆಚ್ಚದಲ್ಲಿ ಸಾಗಣೆ ಇತ್ಯಾದಿ ಒಮ್ಮೆ ಮಾತ್ರ ಸೇರಿಸಿ. ಬೆಲೆ ಬದಲಿಸಿದರೆ ಉತ್ತರ ಅಳಿಯುತ್ತದೆ.','डिलीवरी का खर्च एक बार जोड़ें। दाम बदलने पर पुराने जवाब मिटेंगे।')+'</p><div class="actions">'+next(t('Draft a price check','ಸಂದೇಶ ರಚಿಸಿ','संदेश बनाएँ'))+'</div></section><section class="dark" id="math" aria-live="polite"></section></div>';
}
function result(p){
 return '<p>'+t('Cash needed before the first sale','ಮೊದಲ ಮಾರಾಟದ ಮೊದಲು ಬೇಕಾದ ಹಣ','बिक्री से पहले ज़रूरी रकम')+'</p><div class="num">'+money(p.outlay)+'</div><p>'+money(p.fixed)+' + '+p.qty+' × '+money(p.cost)+'</p>'+gap+kv(t('Spend limit','ವೆಚ್ಚದ ಮಿತಿ','बजट'),money(p.budget))+kv(t('If all packs sell','ಎಲ್ಲವೂ ಮಾರಾಟವಾದರೆ','सब बिकने पर शेष'),money(p.full))+kv(t('Packs to recover costs','ವೆಚ್ಚ ಸರಿದೂಗಲು','खर्च निकालने के लिए'),p.need+' / '+p.qty)+
 '<div class="note '+(!p.over&&!p.short?'good':'')+'">'+(p.over?t('Over budget by ','ಮಿತಿ ಮೀರಿದೆ ','बजट से अधिक ')+money(p.over):p.short?t('Even a sellout leaves a loss of ','ಎಲ್ಲವೂ ಮಾರಾಟವಾದರೂ ನಷ್ಟ ','सब बिकने पर भी नुकसान ')+money(p.short):t('You can have up to '+(p.qty-p.need)+' unsold packs and still recover these costs.','ವೆಚ್ಚ ಸರಿದೂಗಲು ಮಾರಾಟವಾಗದೆ ಉಳಿಯಬಹುದಾದ ಪ್ಯಾಕೆಟ್‌ಗಳು '+(p.qty-p.need),'खर्च निकालने के बाद अधिकतम '+(p.qty-p.need)+' पैकेट बच सकते हैं।'))+'</div>';
}
function draftBox(mentor){
 const line=t('Review before copying. Nothing is sent automatically.','ನಕಲಿಸುವ ಮುನ್ನ ಪರಿಶೀಲಿಸಿ. ತಾನಾಗಿಯೇ ಕಳುಹಿಸುವುದಿಲ್ಲ.','कॉपी करने से पहले जाँचें। संदेश अपने आप नहीं जाता।');
 return '<section class="box"><h2>'+ (mentor?t('Ask for a second opinion','ಸಲಹೆ ಪಡೆಯಿರಿ','सलाह माँगें'):t('Ask about interest','ಆಸಕ್ತಿ ವಿಚಾರಿಸಿ','रुचि जानें'))+'</h2>'+
 (mentor?'':'<div class="tabs">'+btn('buyer',t('Neighbours','ನೆರೆಹೊರೆಯವರು','पड़ोसी'),role==='buyer'?'on':'')+btn('shop',t('Shopkeeper','ಅಂಗಡಿಯವರು','दुकानदार'),role==='shop'?'on':'')+'</div>')+
 '<div class="actions">'+btn('generate',t('Generate draft','ಸಂದೇಶ ರಚಿಸಿ','संदेश बनाएँ'),'primary')+btn('copy',t('Copy','ನಕಲಿಸಿ','कॉपी करें'))+'</div><textarea aria-label="'+t('Editable message','ಸಂದೇಶ','संदेश')+'" id="message" placeholder="'+t('Generate a message, then edit it here.','ಸಂದೇಶ ರಚಿಸಿ, ನಂತರ ಇಲ್ಲಿ ತಿದ್ದಿ.','संदेश बनाकर यहाँ बदलें।')+'"></textarea><p id="model" class="small"></p><p class="small">'+line+'</p></section>';
}
function ask(){
 return '<div class="heading"><h1>'+t('Test your price before you spend','ಖರ್ಚು ಮಾಡುವ ಮೊದಲು ಬೆಲೆ ಪರೀಕ್ಷಿಸಿ','खर्च से पहले दाम परखें')+'</h1></div><div class="split compact">'+draftBox(false)+'<section class="dark"><h2>'+t('One question at a time','ಒಂದೊಂದೇ ಪ್ರಶ್ನೆ','एक बार में एक सवाल')+'</h2><p>'+
 (role==='buyer'?t('Ask each neighbour how many packs they would buy. A compliment alone counts as zero.','ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಎಷ್ಟು ಪ್ಯಾಕೆಟ್ ಕೊಳ್ಳುತ್ತೀರಿ ಎಂದು ಕೇಳಿ. ಮೆಚ್ಚುಗೆಯ ಮಾತು ಮಾತ್ರ ಇದ್ದರೆ ಸೊನ್ನೆ ಎಂದು ಎಣಿಸಿ.','हर पड़ोसी से पैकेट की संख्या पूछें। केवल तारीफ़ को शून्य गिनें।'):t('Ask what similar packs cost. If the shop takes a margin, use the amount you would actually receive.','ಅಂಗಡಿಯ ಕಮಿಷನ್ ತೆಗೆದು ನಿಮಗೆ ಸಿಗುವ ನಿಜವಾದ ಬೆಲೆಯನ್ನು ಬಳಸಿ.','दुकानदार का मार्जिन घटाकर वही दाम रखें जो आपको मिलेगा।'))+'</p>'+gap+
 kv(t('Test price','ಪರೀಕ್ಷೆ ಬೆಲೆ','दाम'),money(s.price))+kv(t('Packs to cover costs','ವೆಚ್ಚ ಸರಿದೂಗಲು','खर्च निकालने के लिए'),project(s).need)+
 '<div class="note">'+t('Ask for feedback only. Check local requirements before taking orders.','ಅಭಿಪ್ರಾಯ ಮಾತ್ರ ಕೇಳಿ. ಆರ್ಡರ್ ಪಡೆಯುವ ಮೊದಲು ಸ್ಥಳೀಯ ನಿಯಮ ಪರಿಶೀಲಿಸಿ.','सिर्फ़ राय लें। ऑर्डर लेने से पहले स्थानीय नियम जाँचें।')+'</div>'+next(t('Record replies','ಉತ್ತರ ದಾಖಲಿಸಿ','जवाब दर्ज करें'))+'</section></div>';
}
function replies(){
 return '<div class="heading"><h1>'+t('Would these sales cover your costs?','ಈ ಮಾರಾಟದಿಂದ ವೆಚ್ಚ ಸರಿದೂಗುತ್ತದೆಯೇ?','क्या इतनी बिक्री से खर्च निकलेगा?')+'</h1></div><div class="split compact"><section class="box"><h2>'+t('How many packs did people want?','ಪ್ಯಾಕೆಟ್‌ಗಳ ಸಂಖ್ಯೆ ಎಣಿಸಿ','पैकेट गिनें')+'</h2><p>'+t('Add the quantities people mentioned at ','ಈ ಬೆಲೆಗೆ ಆಸಕ್ತಿ ತೋರಿದ ಪ್ಯಾಕೆಟ್‌ಗಳ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ ','इस दाम पर बताई गई संख्या जोड़ें ')+money(s.price)+'.</p><div class="tally">'+btn('less','−')+'<input id="yes" type="number" min="0" max="999999" required aria-label="'+t('Packs requested','ಪ್ಯಾಕೆಟ್‌ಗಳು','पैकेट')+'" value="'+s.yes+'">'+btn('more','+')+'</div><p class="small">'+t('Interest is tentative. No names, phone numbers or orders.','ಆಸಕ್ತಿ ತಾತ್ಕಾಲಿಕ. ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಆರ್ಡರ್ ಬೇಡ.','रुचि का मतलब पक्का ऑर्डर नहीं है। नाम या फ़ोन नंबर नहीं चाहिए।')+'</p><div id="compare"></div><div class="actions">'+next(t('Prepare mentor note','ಸಲಹೆಗಾಗಿ ಟಿಪ್ಪಣಿ','सलाह के लिए नोट'))+'</div></section><section id="math" class="dark" aria-live="polite"></section></div>';
}
function updateReply(p){
 const planned=t('Planned packs','ಯೋಜಿತ ಪ್ಯಾಕೆಟ್‌ಗಳು','योजना में पैकेट');
 $('math').innerHTML='<p>'+t('If all interested buyers pay','ಆಸಕ್ತರು ಖರೀದಿಸಿದರೆ ಉಳಿಕೆ','रुचि रखने वाले खरीदें तो शेष')+'</p><div class="num">'+money(p.net)+'</div><p>'+Math.min(p.yes,p.qty)+' × '+money(p.price)+' − '+money(p.outlay)+'</p>'+gap+
 kv(planned,p.qty)+kv(t('Packs to recover costs','ವೆಚ್ಚ ಸರಿದೂಗಲು','खर्च निकालने के लिए'),p.need)+kv(t('If interest falls by 2 packs','ಆಸಕ್ತಿ 2 ಪ್ಯಾಕೆಟ್ ಕಡಿಮೆಯಾದರೆ','रुचि 2 पैकेट कम हो तो'),money(p.stress))+
 '<div class="note '+(p.status==='ready'?'good':'')+'">'+(p.over?t('Above your limit. Reduce the batch or review costs.','ಮಿತಿ ಮೀರಿದೆ. ಪ್ರಮಾಣ ಅಥವಾ ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಿ.','बजट से अधिक। मात्रा या खर्च घटाएँ।'):p.short?t('A sellout still loses money. Revisit price or cost.','ಎಲ್ಲವೂ ಮಾರಾಟವಾದರೂ ನಷ್ಟ. ಬೆಲೆ ಅಥವಾ ವೆಚ್ಚ ಪರಿಶೀಲಿಸಿ.','सब बिकने पर भी घाटा। दाम या लागत जाँचें।'):p.gap?t('You need '+p.gap+' more pack sales to cover this batch.','ವೆಚ್ಚ ಸರಿದೂಗಲು ಇನ್ನೂ '+p.gap+' ಪ್ಯಾಕೆಟ್ ಮಾರಬೇಕು.','खर्च निकालने के लिए '+p.gap+' और पैकेट बेचने होंगे।'):t('Reconfirm quantities and check missing costs before spending.','ಖರ್ಚಿಗೆ ಮೊದಲು ಪ್ರಮಾಣ ಮತ್ತು ಬಿಟ್ಟ ವೆಚ್ಚ ಖಚಿತಪಡಿಸಿ.','खर्च से पहले संख्या और छूटे हुए खर्च जाँचें।'))+'</div>';
 const alt=p.yes>0&&p.yes<p.qty?project({...s,qty:p.yes}):null;
 $('compare').innerHTML=gap+(original?kv(t('Earlier plan','ಹಿಂದಿನ ಯೋಜನೆ','पहली योजना'),original.qty+' / '+money(original.net))+btn('undo',t('Restore earlier batch','ಹಿಂದಿನ ಪ್ರಮಾಣ ಬಳಸಿ','पहली मात्रा वापस लें'),'link'):alt?kv(t('Try making only','ಕಡಿಮೆ ಪ್ರಮಾಣ','सिर्फ़ इतने बनाएँ'),alt.qty)+kv(t('Cash needed','ಬೇಕಾದ ಹಣ','ज़रूरी रकम'),money(alt.outlay))+kv(t('If all sell','ಎಲ್ಲವೂ ಮಾರಾಟವಾದರೆ','सब बिकें तो'),money(alt.full))+btn('adjust',t('Try '+alt.qty+' packs',alt.qty+' ಪ್ಯಾಕೆಟ್ ಪ್ರಯತ್ನಿಸಿ',alt.qty+' पैकेट आज़माएँ')):'');
}
function mentor(){
 const links=[
 ['https://foscos.fssai.gov.in/','FoSCoS',t('Check food registration or licensing','ಆಹಾರ ನೋಂದಣಿ ಅಥವಾ ಪರವಾನಗಿ ಪರಿಶೀಲಿಸಿ','खाद्य पंजीकरण या लाइसेंस जाँचें')],
 ['https://udyamregistration.gov.in/','Udyam',t('Review MSME registration','ಉದ್ಯಮ ನೋಂದಣಿ ಪರಿಶೀಲಿಸಿ','उद्यम पंजीकरण देखें')],
 ['https://www.myscheme.gov.in/','myScheme',t('Check scheme criteria','ಯೋಜನೆಗಳ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ','योजना की पात्रता जाँचें')],
 ['https://wep.gov.in/','Women Entrepreneurship Platform',t('Explore mentoring options for women','ಮಹಿಳೆಯರಿಗೆ ಮಾರ್ಗದರ್ಶನ','महिलाओं के लिए मार्गदर्शन')]];
 return '<div class="heading"><h1>'+t('Take your plan to a mentor','ಮಾರ್ಗದರ್ಶಿಗೆ ಯೋಜನೆ ತೋರಿಸಿ','अपनी योजना पर सलाह लें')+'</h1>'+btn('save',t('Download plan','ಯೋಜನೆ ಡೌನ್‌ಲೋಡ್','योजना डाउनलोड करें'),'primary')+'</div><div class="split compact">'+draftBox(true)+'<section class="box links"><h2>'+t('Where to check next','ಮುಂದಿನ ಪರಿಶೀಲನೆ','अगली जाँच')+'</h2>'+links.map(([u,n,d])=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+n+' ↗<span>'+d+'</span></a>').join('')+'<p class="small">'+t('External sites need internet. Confirm current rules with the relevant office.','ಅಂತರ್ಜಾಲ ಬೇಕು. ನಿಯಮಗಳನ್ನು ಸಂಬಂಧಿಸಿದ ಕಚೇರಿಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.','इंटरनेट चाहिए। नियम संबंधित कार्यालय से जाँचें।')+'</p></section></div>';
}
function render(){
 header();draft=null;
 $('view').innerHTML=[home,costs,ask,replies,mentor][step]();
 if(!step)$('view').querySelector('.art').append($('portrait').content.cloneNode(true));
 if(step===1)$('math').innerHTML=result(project(s));
 if(step===3)updateReply(project(s));
}
function generate(){
 let r;
 for(let i=0;i<4;i++){
   r=compose(lang,step===4?'mentor':role,project(s));
   if(r.message!==draft?.message)break;
 }
 draft=r;$('message').value=r.message;
 $('model').textContent=t('On-device AI · ','ಸ್ಥಳೀಯ ಎಐ · ','स्थानीय एआई · ')+r.lines.length+t(' checked segments',' ಪರಿಶೀಲಿಸಿದ ಭಾಗಗಳು',' जाँचे गए अंश')+(r.fallback?t(' · fallback used',' · ಪರ್ಯಾಯ ಬಳಕೆ',' · वैकल्पिक अंश'):'');
 $('generate').textContent=t('Another draft','ಮತ್ತೊಂದು ಸಂದೇಶ','फिर बनाएँ');
}
function valid(){
 for(const e of document.querySelectorAll('input')){
   e.setCustomValidity(e.type==='text'&&!e.value.trim()?t('Please enter a value','ವಿವರ ನಮೂದಿಸಿ','जानकारी भरें'):'');
   if(!e.reportValidity())return false;
 }
 return true;
}
function go(i){
 if(!valid())return;
 step=i;unlocked=Math.max(unlocked,i);render();window.scrollTo(0,0);
}
function change(k,value){
 if(value===s[k])return;
 if(['item','town','price'].includes(k))s.yes=0;
 original=null;s[k]=value;
 if(['town','item'].includes(k))custom=true;
}
document.addEventListener('input',e=>{
 const el=e.target,k=el.id;
 if(k==='message'){$('model').textContent=t('Edited by you','ನೀವು ತಿದ್ದಿದ್ದೀರಿ','आपने बदला है');return}
 if(!(k in s))return;
 el.setCustomValidity('');
 if(!el.validity.valid){
   if($('math'))$('math').textContent=t('Enter a valid whole number.','ಪೂರ್ಣ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.','पूर्ण संख्या भरें।');
   if($('compare'))$('compare').innerHTML='';
   return;
 }
 change(k,el.type==='text'?el.value.trim():el.valueAsNumber);
 if(![...document.querySelectorAll('input')].every(x=>x.validity.valid))return;
 if(step===1)$('math').innerHTML=result(project(s));
 if(step===3)updateReply(project(s));
});
function save(){
 const p=project(s);
 let lines=['UdyamMitra AI   /   '+s.item+'   /   '+s.town,t('Illustrative plan. Interest is unconfirmed.','ಅಂದಾಜು ಯೋಜನೆ. ಖರೀದಿ ಖಚಿತವಾಗಿಲ್ಲ.','अनुमानित योजना। रुचि की पुष्टि बाकी है।'),'',
 t('Budget','ಮಿತಿ','बजट')+'   '+money(s.budget),
 t('Batch cost','ಒಟ್ಟು ವೆಚ್ಚ','कुल खर्च')+'   '+money(p.fixed)+' + '+p.qty+' × '+money(p.cost)+' = '+money(p.outlay),
 t('Price per pack','ಪ್ರತಿ ಪ್ಯಾಕೆಟ್ ಬೆಲೆ','प्रति पैकेट भाव')+'   '+money(p.price),
 t('Packs to cover costs','ವೆಚ್ಚ ಸರಿದೂಗಲು','लागत निकालने के लिए')+'   '+p.need+' / '+p.qty,
 t('Interest in packs','ಆಸಕ್ತಿ','रुचि')+'   '+p.yes,
 t('If interest converts','ಖರೀದಿಸಿದರೆ ಉಳಿಕೆ','अगर बिक्री हुई तो शेष')+'   '+money(p.net),
 t('If interest drops by two packs','ಎರಡು ಪ್ಯಾಕೆಟ್ ಕಡಿಮೆಯಾದರೆ','दो पैकेट कम होने पर')+'   '+money(p.stress),
 t('If all sell','ಎಲ್ಲವೂ ಮಾರಾಟವಾದರೆ','सब बिकने पर')+'   '+money(p.full),'',
 $('message').value,t('Check actual costs and local requirements before orders.','ಆರ್ಡರ್ ಮೊದಲು ವೆಚ್ಚ ಮತ್ತು ಸ್ಥಳೀಯ ನಿಯಮ ಪರಿಶೀಲಿಸಿ.','ऑर्डर से पहले लागत और स्थानीय नियम जाँचें।'),
 ...Array.from(document.querySelectorAll('.links a'),a=>a.href)];
 const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\n')],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='UdyamMitra-plan.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
}
const locale=()=>({en:'en-IN',kn:'kn-IN',hi:'hi-IN'}[lang]);
function listen(){
 const synth=window.speechSynthesis;
 const no=()=>show(t('No matching voice. You can read or type instead.','ಈ ಭಾಷೆಯ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಟೈಪ್ ಮಾಡಬಹುದು.','इस भाषा की आवाज़ उपलब्ध नहीं है। आप लिख सकते हैं।'));
 if(!synth)return no();
 const available=synth.getVoices();
 const voice=available.find(v=>v.lang===locale())||available.find(v=>v.lang.startsWith(lang));
 if(!voice)return no();
 const msg=new SpeechSynthesisUtterance($('message')?.value||$('view').innerText);
 msg.lang=locale();msg.voice=voice;msg.rate=.9;msg.onerror=no;
 synth.cancel();synth.speak(msg);
}
function speak(){
 const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
 const no=()=>show(t('Speech unavailable. Type the product name.','ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ಹೆಸರು ಟೈಪ್ ಮಾಡಿ.','आवाज़ उपलब्ध नहीं है। नाम लिखें।'));
 if(!Rec)return no();
 if(!confirm(t('Your browser may send audio to its speech service. Continue without personal information?','ಧ್ವನಿಯನ್ನು ಬ್ರೌಸರ್ ತನ್ನ ಸೇವೆಗೆ ಕಳುಹಿಸಬಹುದು. ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ನೀಡದೆ ಮುಂದುವರಿಯಬೇಕೇ?','ब्राउज़र ऑडियो अपनी सेवा को भेज सकता है। निजी जानकारी के बिना आगे बढ़ें?')))return;
 const el=$('item'),rec=new Rec();rec.lang=locale();rec.onerror=no;
 rec.onresult=e=>{if(el.isConnected){el.value=e.results[0][0].transcript.trim().slice(0,55);el.dispatchEvent(new Event('input',{bubbles:true}))}};
 try{rec.start()}catch{no()}
}
document.addEventListener('click',async e=>{
 const id=e.target.closest('button')?.id;if(!id)return;
 window.speechSynthesis?.cancel();
 if(['kn','hi','en'].includes(id)){
   if(!valid()||id===lang)return;
   lang=id;if(!custom){const d=example();s.item=d.item;s.town=d.town}render();return;
 }
 if(id.startsWith('nav'))return go(Number(id.slice(-1)));
 if(id==='next')return go(step+1);
 if(id==='buyer'||id==='shop'){role=id;render();return}
 if(id==='generate')return generate();
 if(id==='more'||id==='less'){change('yes',Math.min(999999,Math.max(0,s.yes+(id==='more'?1:-1))));render();return}
 if(id==='adjust'){original=project(s);s.qty=s.yes;render();return}
 if(id==='undo'){s.qty=original.qty;original=null;render();return}
 if(id==='listen')return listen();
 if(id==='speak')return speak();
 if(id==='save')return save();
 if(id==='copy'){
   if(!$('message').value)generate();
   try{await navigator.clipboard.writeText($('message').value);show(t('Copied','ನಕಲಿಸಲಾಗಿದೆ','कॉपी हो गया'))}
   catch{$('message').select();show(t('Selected. Use Copy on your device.','ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ. ನಕಲಿಸಿ.','संदेश चुन लिया है। कॉपी करें।'))}
 }
 if(id==='reset'&&confirm(t('Clear this session and restore the example?','ವಿವರ ಅಳಿಸಿ ಮತ್ತೆ ಆರಂಭಿಸಬೇಕೇ?','उदाहरण फिर से शुरू करें?'))){s=example();custom=false;step=unlocked=0;original=null;role='buyer';render()}
 if(id==='why')alert(t('A small neural model drafts one word at a time. A separate check accepts only reviewed segments. A calculator fills amounts. Draft edits are temporary. No accounts or tracking. Speech may use a browser service.','ಚಿಕ್ಕ ಎಐ ಮಾದರಿ ಒಂದೊಂದೇ ಪದ ರಚಿಸುತ್ತದೆ. ಪರಿಶೀಲಿಸಿದ ಭಾಗಗಳನ್ನು ಮಾತ್ರ ಬಳಸುತ್ತೇವೆ. ಲೆಕ್ಕ ಯಂತ್ರ ಮೊತ್ತ ತುಂಬುತ್ತದೆ. ಕರಡು ತಾತ್ಕಾಲಿಕ. ಧ್ವನಿಗೆ ಬ್ರೌಸರ್ ಸೇವೆ ಬಳಕೆಯಾಗಬಹುದು.','छोटा एआई मॉडल एक बार में एक शब्द बनाता है। जाँचे हुए अंश ही स्वीकार होते हैं। राशियाँ कैलकुलेटर भरता है। ड्राफ़्ट अस्थायी है। आवाज़ के लिए ब्राउज़र की सेवा लग सकती है।'));
});
window.speechSynthesis?.getVoices();render();
