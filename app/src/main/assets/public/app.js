'use strict';
const $=s=>document.querySelector(s);
const thoughts=[
'श्रद्धा और धैर्य से हर दिन को बेहतर बनाया जा सकता है।','दया, सेवा और सच्चाई ही सच्ची भक्ति के सुंदर रूप हैं।','मन में शांति और कर्म में ईमानदारी रखें।','अच्छे विचार जीवन को सही दिशा देते हैं।','हर सुबह कृतज्ञता के साथ नई शुरुआत करें।','दूसरों के लिए किया गया छोटा अच्छा काम भी अनमोल है।','विश्वास रखें और अपने कर्तव्य को पूरी निष्ठा से निभाएँ।','विनम्रता मनुष्य का सबसे सुंदर आभूषण है।','जहाँ प्रेम और करुणा है, वहीं ईश्वर का अनुभव है।','कठिन समय में धैर्य रखना भी एक साधना है।','सच्ची पूजा अच्छे विचार और अच्छे कर्म हैं।','आज किसी एक व्यक्ति की सहायता अवश्य करें।','क्षमा से मन हल्का और संबंध मधुर होते हैं।','परिश्रम करते रहें, फल की चिंता ईश्वर पर छोड़ दें।','मन की शांति सबसे बड़ी संपत्ति है।','बड़ों का सम्मान और छोटों से स्नेह जीवन को सुंदर बनाते हैं।','हर दिन सीखने और बेहतर बनने का अवसर है।','कृतज्ञ हृदय में शिकायतों के लिए कम जगह बचती है।','सत्य का मार्ग कठिन हो सकता है, पर मन को दृढ़ता देता है।','सेवा का छोटा कार्य भी बड़ा पुण्यभाव जगा सकता है।','अपने शब्दों में मधुरता और व्यवहार में सरलता रखें।','आशा का दीपक कठिन दिनों में भी राह दिखाता है।','दूसरों की सफलता पर प्रसन्न होना भी उदारता है।','नियमित प्रार्थना मन को एकाग्र करने में सहायक होती है।','शांति बाहर नहीं, अपने विचारों में खोजें।','जो मिला है उसके लिए धन्यवाद, जो करना है उसके लिए प्रयास।','अच्छे कर्मों की सुगंध दूर तक जाती है।','ईश्वर पर विश्वास रखें और अपने प्रयास जारी रखें।','क्रोध के स्थान पर संयम चुनना बड़ी जीत है।','प्रेम, दया और सत्य से जीवन का मार्ग उज्ज्वल होता है।'
];
const library={
aarti:[
{id:'ar0',title:'श्री गणेश आरती — जय गणेश देवा',text:'पारंपरिक आरती का पूरा पाठ विश्वसनीय स्रोत से लोड करें।',dataUrl:'https://getnitya.com/data/ganesh/jai-ganesh-deva/dev.json',url:'https://getnitya.com/hi/ganesh/jai-ganesh-deva/'},
{id:'ar7',title:'जय अम्बे गौरी आरती',text:'पारंपरिक आरती का पूरा पाठ विश्वसनीय स्रोत से लोड करें।',dataUrl:'https://getnitya.com/data/durga/jai-ambe-gauri/dev.json',url:'https://getnitya.com/hi/durga/jai-ambe-gauri/'},
{id:'ar8',title:'ॐ जय शिव ओंकारा',text:'पारंपरिक आरती का पूरा पाठ विश्वसनीय स्रोत से लोड करें।',dataUrl:'https://getnitya.com/data/shiva/om-jai-shiv-omkara/dev.json',url:'https://getnitya.com/hi/shiva/om-jai-shiv-omkara/'},
{id:'ar9',title:'ॐ जय लक्ष्मी माता',text:'पारंपरिक आरती का पूरा पाठ विश्वसनीय स्रोत से लोड करें।',dataUrl:'https://getnitya.com/data/lakshmi/om-jai-lakshmi-mata/dev.json',url:'https://getnitya.com/hi/lakshmi/om-jai-lakshmi-mata/'},
{id:'ar1',title:'श्री गणेश वंदना (मौलिक प्रार्थना)',text:'हे विघ्नहर्ता गणपति देवा,\nमंगल बुद्धि के दाता देवा।\nहम सबके शुभ कार्य सँवारो,\nमन में सद्बुद्धि ज्योति उतारो॥\n\nलंबोदर, करुणा के सागर,\nरखना सब पर कृपा की छाया।\nश्रद्धा से जो शीश नवाए,\nउसके मन में शुभता आए॥'},
{id:'ar2',title:'शिव प्रार्थना (मौलिक)',text:'हे नीलकंठ, हे भोलेनाथ,\nसत्य और करुणा देना साथ।\nमन का अंधकार मिटा देना,\nसबके जीवन में शांति भर देना॥\n\nॐ नमः शिवाय का ध्यान रहे,\nहर कर्म में कल्याण रहे।'},
{id:'ar3',title:'श्री राम प्रार्थना (मौलिक)',text:'हे रघुनंदन, मर्यादा के धाम,\nहृदय में बसें आपका नाम।\nसत्य, धैर्य और सेवा सिखाएँ,\nहम सबको सद्मार्ग दिखाएँ॥'},
{id:'ar4',title:'हनुमान जी प्रार्थना (मौलिक)',text:'हे संकटमोचन, बल के धाम,\nसाहस दो और बुद्धि महान।\nसेवा, विनय और भक्ति जगाओ,\nसद्कर्मों की राह दिखाओ॥'},
{id:'ar5',title:'माँ दुर्गा प्रार्थना (मौलिक)',text:'हे जगजननी, शक्ति स्वरूपा,\nकरुणा, साहस की तुम धूपा।\nसबके मन से भय दूर करो,\nसद्बुद्धि और सद्भाव भरो॥'}
],
bhajan:[
{id:'bh1',title:'मन में दीप जलाएँ (मौलिक भजन)',text:'मन में दीप जलाएँ, प्रभु का नाम गुनगुनाएँ,\nसेवा की राह चलें हम, जीवन सफल बनाएँ।\n\nदुखियों के आँसू पोंछें, मीठे वचन सुनाएँ,\nमन में दीप जलाएँ, प्रभु का नाम गुनगुनाएँ॥\n\nसत्य की राह कठिन हो, फिर भी कदम बढ़ाएँ,\nप्रेम और दया के फूल, हर आँगन में खिलाएँ॥'},
{id:'bh2',title:'हे प्रभु राह दिखाना (मौलिक भजन)',text:'हे प्रभु राह दिखाना, मन को निर्मल बनाना,\nहर दिन अच्छे कर्मों से, जीवन को महकाना।\n\nन कोई छोटा-बड़ा हो, सबमें तेरा नूर,\nद्वेष मिटे संसार से, प्रेम रहे भरपूर॥'},
{id:'bh3',title:'तेरे नाम का सहारा (मौलिक भजन)',text:'तेरे नाम का सहारा, मन को शांति देता,\nभटके हुए पथिक को, सच्चा मार्ग देता।\n\nसेवा में सुख मिलता, करुणा में उजियारा,\nतेरे नाम का सहारा, मन को शांति देता॥'}
],
mantra:[
{id:'m1',title:'ॐ (प्रणव मंत्र)',text:'ॐ\n\nभारतीय आध्यात्मिक परंपरा में प्रणव ध्वनि। शांत मन से इसका उच्चारण या मानसिक जप किया जाता है।'},
{id:'m2',title:'गायत्री मंत्र',text:'ॐ भूर्भुवः स्वः।\nतत्सवितुर्वरेण्यं।\nभर्गो देवस्य धीमहि।\nधियो यो नः प्रचोदयात्॥'},
{id:'m3',title:'महामृत्युंजय मंत्र',text:'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात्॥'},
{id:'m4',title:'श्री गणेश मंत्र',text:'ॐ गं गणपतये नमः॥'},
{id:'m5',title:'शिव पंचाक्षर मंत्र',text:'ॐ नमः शिवाय॥'},
{id:'m6',title:'श्री राम मंत्र',text:'श्री राम जय राम जय जय राम॥'},
{id:'m7',title:'हनुमान मंत्र',text:'ॐ हं हनुमते नमः॥'},
{id:'m8',title:'माँ दुर्गा मंत्र',text:'ॐ दुं दुर्गायै नमः॥'},
{id:'m9',title:'श्री कृष्ण मंत्र',text:'ॐ नमो भगवते वासुदेवाय॥'},
{id:'m10',title:'शांति मंत्र',text:'ॐ सर्वे भवन्तु सुखिनः।\nसर्वे सन्तु निरामयाः।\nसर्वे भद्राणि पश्यन्तु।\nमा कश्चिद् दुःखभाग्भवेत्॥\nॐ शान्तिः शान्तिः शान्तिः॥'}
],
chalisa:[
{id:'c1',title:'हनुमान चालीसा',text:'पूरा पारंपरिक पाठ ऐप में पढ़ने के लिए नीचे बटन दबाएँ।',dataUrl:'https://getnitya.com/data/hanuman/chalisa/dev.json',url:'https://getnitya.com/hi/hanuman/chalisa/'},
{id:'c2',title:'शिव चालीसा',text:'पूरा पारंपरिक पाठ ऐप में पढ़ने के लिए नीचे बटन दबाएँ।',dataUrl:'https://getnitya.com/data/shiva/shiv-chalisa/dev.json',url:'https://getnitya.com/hi/shiva/shiv-chalisa/'},
{id:'c3',title:'दुर्गा चालीसा',text:'पूरा पारंपरिक पाठ ऐप में पढ़ने के लिए नीचे बटन दबाएँ।',dataUrl:'https://getnitya.com/data/durga/durga-chalisa/dev.json',url:'https://getnitya.com/hi/durga/durga-chalisa/'},
{id:'c4',title:'लक्ष्मी चालीसा',text:'पूरा पारंपरिक पाठ ऐप में पढ़ने के लिए नीचे बटन दबाएँ।',dataUrl:'https://getnitya.com/data/lakshmi/lakshmi-chalisa/dev.json',url:'https://getnitya.com/hi/lakshmi/lakshmi-chalisa/'},
{id:'c5',title:'शनि चालीसा',text:'पूरा पारंपरिक पाठ ऐप में पढ़ने के लिए नीचे बटन दबाएँ।',dataUrl:'https://getnitya.com/data/shani/shani-chalisa/dev.json',url:'https://getnitya.com/hi/shani/shani-chalisa/'},
{id:'c6',title:'गणेश चालीसा',text:'इस अपडेट में गणेश चालीसा का ऐसा मूल पाठ-स्रोत सत्यापित नहीं मिला जिसकी पुनःउपयोग अनुमति स्पष्ट हो। गलत या अप्रमाणित पाठ देने से बचने के लिए पूरा पाठ शामिल नहीं किया गया है।'}
],
stuti:[
{id:'s1',title:'सर्वमंगल प्रार्थना',text:'सर्वे भवन्तु सुखिनः।\nसर्वे सन्तु निरामयाः।\nसर्वे भद्राणि पश्यन्तु।\nमा कश्चिद् दुःखभाग्भवेत्॥'},
{id:'s2',title:'गणेश स्तुति',text:'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥'},
{id:'s3',title:'गुरु वंदना',text:'गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः।\nगुरुः साक्षात् परब्रह्म तस्मै श्रीगुरवे नमः॥'},
{id:'s4',title:'शांति पाठ',text:'ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः,\nपृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः।\nवनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः,\nसर्वं शान्तिः शान्तिरेव शान्तिः सा मा शान्तिरेधि॥'}
],
thoughts:thoughts.map((text,i)=>({id:'t'+i,title:'सुविचार '+(i+1),text})),
puja:[
{id:'p1',title:'दीपावली पूजा की सामान्य विधि',text:'1. पूजा स्थान और घर को स्वच्छ रखें।\n2. चौकी पर स्वच्छ वस्त्र बिछाकर लक्ष्मी-गणेश की प्रतिमा या चित्र स्थापित करें।\n3. दीपक, पुष्प, अक्षत, रोली, जल और नैवेद्य अपनी परंपरा के अनुसार रखें।\n4. पहले गणेश जी का स्मरण करें, फिर लक्ष्मी जी की पूजा करें।\n5. परिवार के साथ आरती और मंगल प्रार्थना करें।\n6. दीपक सुरक्षित स्थान पर रखें और उन्हें जलता हुआ अकेला न छोड़ें।\n\nस्थानीय परंपराओं में विधि और मुहूर्त अलग हो सकते हैं।'},
{id:'p2',title:'नवरात्रि पूजा की सामान्य विधि',text:'1. पूजा स्थान स्वच्छ करें और माता का चित्र/कलश स्थापित करें।\n2. संकल्प लेकर दीपक जलाएँ।\n3. पुष्प, फल, जल और नैवेद्य अर्पित करें।\n4. दुर्गा स्तुति या अपनी परंपरा का पाठ करें।\n5. कन्या पूजन आदि रीति अपने परिवार की परंपरा और सुविधा से करें।\n6. स्वच्छता, श्रद्धा और संयम बनाए रखें।'},
{id:'p3',title:'गणेश चतुर्थी पूजा',text:'1. स्वच्छ स्थान पर श्री गणेश की प्रतिमा स्थापित करें।\n2. जल, अक्षत, दूर्वा, पुष्प और फल अर्पित करें।\n3. ॐ गं गणपतये नमः मंत्र का जप करें।\n4. गणेश स्तुति और आरती करें।\n5. विसर्जन स्थानीय नियमों और पर्यावरण-अनुकूल परंपरा के अनुसार करें।'},
{id:'p4',title:'महाशिवरात्रि पूजा',text:'1. शिवलिंग या शिव चित्र के सामने स्वच्छता से पूजा करें।\n2. जल अर्पित करें; अन्य सामग्री अपनी परंपरा के अनुसार रखें।\n3. ॐ नमः शिवाय मंत्र का जप करें।\n4. बिल्वपत्र और पुष्प अर्पित कर शिव स्तुति करें।\n5. व्रत या उपवास स्वास्थ्य और परिवार की परंपरा के अनुसार ही रखें।'},
{id:'p5',title:'जन्माष्टमी पूजा',text:'1. पूजा स्थान स्वच्छ कर श्रीकृष्ण का चित्र/विग्रह सजाएँ।\n2. पुष्प, फल, माखन-मिश्री या नैवेद्य परंपरा अनुसार रखें।\n3. श्रीकृष्ण मंत्र और भजन का स्मरण करें।\n4. मध्यरात्रि पूजा का समय स्थानीय पंचांग से जाँचें।\n5. प्रसाद बाँटें और सभी के साथ उत्सव मनाएँ।'},
{id:'p6',title:'राम नवमी पूजा',text:'1. श्रीराम का चित्र या विग्रह स्वच्छ स्थान पर स्थापित करें।\n2. पुष्प, फल, जल और नैवेद्य अर्पित करें।\n3. राम नाम जपें और राम स्तुति का पाठ करें।\n4. परिवार के साथ आरती और प्रसाद करें।\n5. तिथि और पूजा समय अपने शहर के पंचांग से जाँचें।'}
]
};
const titles={aarti:'आरती और प्रार्थना',bhajan:'भजन संग्रह',mantra:'मंत्र और जाप',chalisa:'चालीसा संग्रह',stuti:'स्तुति संग्रह',thoughts:'दैनिक सुविचार',panchang:'दैनिक पंचांग',puja:'पूजा विधि',favorites:'पसंदीदा',search:'खोजें',settings:'सेटिंग'};
const storage={get(k,f){try{const v=localStorage.getItem(k);return v===null?f:JSON.parse(v)}catch{return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{showToast('डिवाइस में सेव नहीं हो पाया।')}}};
let favorites=storage.get('bs-favorites',[]),count=storage.get('bs-jap-count',0),fontScale=storage.get('bs-font-scale',1),deferredInstall=null,lastCardBlob=null;
function showToast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove('show'),2300)}
function updateCounter(){count=Math.max(0,Math.min(108,count));$('#countNumber').innerHTML=`${count} <small>/ 108</small>`;$('#countProgress').style.width=(count/108*100)+'%';$('#countMessage').textContent=count===108?'108 जाप पूरे हुए। साधुवाद! 🙏':'108 जाप पूरे होने पर संदेश दिखेगा।';storage.set('bs-jap-count',count)}
function allItems(){return Object.values(library).flat()}
function toggleFavorite(id,button){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];storage.set('bs-favorites',favorites);if(button)button.textContent=favorites.includes(id)?'♥ सेव':'♡ सेव करें';showToast(favorites.includes(id)?'पसंदीदा में सेव हो गया':'पसंदीदा से हटा दिया')}
async function loadOpenText(item,card,button){
button.disabled=true;button.textContent='पाठ लोड हो रहा है…';
try{
const response=await fetch(item.dataUrl,{cache:'force-cache'});
if(!response.ok)throw Error('स्रोत से पाठ नहीं मिला');
const data=await response.json();
const verses=data?.v&&typeof data.v==='object'?Object.entries(data.v):[];
if(!verses.length)throw Error('पाठ उपलब्ध नहीं है');
const old=card.querySelector('.loaded-text');if(old)old.remove();
const box=document.createElement('div');box.className='loaded-text';box.setAttribute('aria-live','polite');
verses.forEach(([,verse])=>{if(Array.isArray(verse?.l)){verse.l.forEach(line=>{const p=document.createElement('p');p.textContent=String(line);box.append(p)})}});
if(!box.children.length)throw Error('पाठ का प्रारूप सही नहीं है');
const credit=document.createElement('p');credit.className='source-note';credit.textContent='पाठ स्रोत: Nitya (getnitya.com)। पारंपरिक मूल पाठ सार्वजनिक डोमेन में है।';box.append(credit);
if(item.url){const a=document.createElement('a');a.href=item.url;a.target='_blank';a.rel='noopener';a.className='inline-action';a.textContent='Nitya पर मूल पाठ देखें / सुधार बताएँ';box.append(a)}
card.append(box);button.textContent='पाठ खुल गया';
}catch(error){button.textContent='दोबारा प्रयास करें';showToast('पाठ लोड नहीं हुआ। इंटरनेट जाँचें या मूल स्रोत खोलें।')}
finally{button.disabled=false}
}
function itemElement(item){const el=document.createElement('article');el.className='content-item';const b=document.createElement('button');b.className='favorite-button';b.textContent=favorites.includes(item.id)?'♥ सेव':'♡ सेव करें';b.onclick=()=>toggleFavorite(item.id,b);const h=document.createElement('h3');h.textContent=item.title;const p=document.createElement('p');p.textContent=item.text;el.append(b,h,p);if(item.dataUrl){const load=document.createElement('button');load.className='secondary-button';load.textContent='ऐप में पूरा पाठ पढ़ें';load.onclick=()=>loadOpenText(item,el,load);el.append(load)}if(item.url){const a=document.createElement('a');a.href=item.url;a.target='_blank';a.rel='noopener';a.className='inline-action';a.textContent='मूल स्रोत और पाठ खोलें';el.append(a)}return el}
function renderItems(body,items){body.innerHTML='';if(!items.length){body.innerHTML='<div class="empty-state">अभी कोई पसंदीदा सामग्री सेव नहीं है।</div>';return}items.forEach(item=>body.append(itemElement(item)))}
function openSection(key){const dialog=$('#contentDialog'),body=$('#dialogBody');$('#dialogTitle').textContent=titles[key]||'भक्ति सागर';body.innerHTML='';
if(key==='search'){body.innerHTML='<input class="search-input" id="searchBox" placeholder="आरती, मंत्र या सुविचार खोजें…"><div id="searchResults"></div>';$('#searchBox').addEventListener('input',e=>renderSearch(e.target.value));dialog.showModal();return}
if(key==='settings'){body.innerHTML=`<div class="setting-row"><span>पाठ का अक्षर आकार</span><span><button class="secondary-button" id="fontDown">A−</button> <button class="secondary-button" id="fontUp">A+</button></span></div><p class="muted">आपकी पसंद, पसंदीदा सामग्री और जाप काउंटर इसी डिवाइस में सेव होते हैं। ऐप में शामिल मौलिक सामग्री ऑफलाइन उपलब्ध है। स्रोत से लोड होने वाली आरती/चालीसा और पंचांग के लिए इंटरनेट आवश्यक है।</p><p class="muted">भक्ति सागर स्वतंत्र भक्ति-संग्रह है। पंचांग तीसरे पक्ष के डेटा स्रोत से आता है; महत्वपूर्ण व्रत/मुहूर्त स्थानीय पंचांग से भी जाँचें।</p>`;$('#fontDown').onclick=()=>changeFont(-.1);$('#fontUp').onclick=()=>changeFont(.1);dialog.showModal();return}
if(key==='panchang'){renderPanchang(body);dialog.showModal();return}
const items=key==='favorites'?allItems().filter(x=>favorites.includes(x.id)):(library[key]||[]);renderItems(body,items);dialog.showModal()}
function renderSearch(query){const result=$('#searchResults');if(!result)return;result.innerHTML='';const q=query.trim().toLocaleLowerCase('hi');if(!q)return;const matches=allItems().filter(x=>(x.title+' '+x.text).toLocaleLowerCase('hi').includes(q));if(!matches.length){result.innerHTML='<p class="empty-state">कोई सामग्री नहीं मिली।</p>';return}matches.forEach(item=>result.append(itemElement(item)))}
function changeFont(delta){fontScale=Math.max(.9,Math.min(1.3,+(fontScale+delta).toFixed(1)));document.documentElement.style.fontSize=(fontScale*100)+'%';storage.set('bs-font-scale',fontScale);showToast('अक्षर आकार बदल गया')}
function localDate(d){const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`}
function renderPanchang(body){
body.innerHTML=`<p class="muted">अपना शहर और तारीख चुनें। पंचांग डेटा इंटरनेट और तीसरे पक्ष की API उपलब्धता पर निर्भर है।</p><div class="panchang-controls"><label>शहर<select id="pCity" class="field-select"><option value="jaipur">जयपुर</option></select></label><label>तारीख<input id="pDate" class="field-input" type="date" value="${localDate(new Date())}"></label></div><button id="loadPanchang" class="primary-button">पंचांग देखें</button><div id="pResult" aria-live="polite"><p class="loading">शहरों की सूची लोड हो रही है…</p></div><p class="source-note">डेटा स्रोत: <a href="https://astrodeekssha.in/panchang-api" target="_blank" rel="noopener">Astro Deekssha Panchang API</a>। API की उपलब्धता और शहरों की सूची बदल सकती है। महत्वपूर्ण व्रत/मुहूर्त स्थानीय प्रमाणित पंचांग से भी जाँचें।</p>`;
const city=$('#pCity'),date=$('#pDate'),result=$('#pResult'),load=$('#loadPanchang');
const fallbackCities=[['jaipur','जयपुर'],['delhi','नई दिल्ली'],['mumbai','मुंबई'],['ahmedabad','अहमदाबाद'],['jodhpur','जोधपुर']];
const setFallback=()=>{city.innerHTML='';fallbackCities.forEach(([value,label])=>{const opt=document.createElement('option');opt.value=value;opt.textContent=label;city.append(opt)});city.value='jaipur'};
const timeoutFetch=(url,ms=12000)=>{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),ms);return fetch(url,{signal:controller.signal}).finally(()=>clearTimeout(timer))};
const citiesReady=timeoutFetch('https://astrodeekssha.in/api/cities').then(r=>{if(!r.ok)throw Error('शहर सूची नहीं मिली');return r.json()}).then(j=>{const cities=Array.isArray(j)?j:(j.cities||j.data||[]);if(!Array.isArray(cities)||!cities.length)throw Error('शहर सूची खाली है');city.innerHTML='';cities.forEach(c=>{const value=c.slug||c.city||c.name?.toLowerCase().replace(/\s+/g,'-');const label=c.name_hi||c.name||c.city;if(value&&label){const opt=document.createElement('option');opt.value=value;opt.textContent=label;city.append(opt)}});if(!city.options.length)throw Error('शहर सूची का प्रारूप सही नहीं है');const jaipur=[...city.options].find(o=>o.value==='jaipur');if(jaipur)city.value='jaipur'}).catch(setFallback);
load.onclick=async()=>{
await citiesReady;
result.innerHTML='<p class="loading">पंचांग जानकारी लाई जा रही है…</p>';load.disabled=true;
try{
const selectedDate=date.value||localDate(new Date());
const url=`https://astrodeekssha.in/api/panchang?date=${encodeURIComponent(selectedDate)}&city=${encodeURIComponent(city.value)}`;
const r=await timeoutFetch(url);if(!r.ok)throw Error('पंचांग स्रोत ने जानकारी नहीं दी');
const j=await r.json();if(j?.error)throw Error(String(j.error));const d=j?.data||j;
if(!d||typeof d!=='object'||(!d.tithi&&!d.nakshatra&&!d.weekday&&!d.weekday_hi))throw Error('पंचांग डेटा का प्रारूप पहचाना नहीं गया');
const first=x=>Array.isArray(x)?x[0]:x;
const val=x=>x?.name_hi||x?.name||x||'उपलब्ध नहीं';
const endTime=x=>x?.ends_at?` (समाप्ति ${x.ends_at}${x.ends_next_day?' अगले दिन':''})`:'';
const tithi=first(d.tithi);
const paksha=tithi?.paksha||'';
const pakshaText=/shukla|शुक्ल/i.test(String(paksha))?'शुक्ल पक्ष':/krishna|कृष्ण/i.test(String(paksha))?'कृष्ण पक्ष':paksha;
const safeText=x=>String(x??'उपलब्ध नहीं').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tiles=[['वार',d.weekday_hi||d.weekday],['तिथि',`${pakshaText?pakshaText+' ':''}${val(tithi)}${endTime(tithi)}`],['नक्षत्र',val(first(d.nakshatra))],['योग',val(first(d.yoga))],['करण',val(first(d.karana))],['हिन्दू मास',d.hindu_month?.amanta_hi||d.hindu_month?.amanta],['सूर्योदय',d.sunrise],['सूर्यास्त',d.sunset],['राहुकाल',d.rahu_kaal?`${d.rahu_kaal.start||''} – ${d.rahu_kaal.end||''}`:'उपलब्ध नहीं'],['यमगण्ड',d.yamaganda?`${d.yamaganda.start||''} – ${d.yamaganda.end||''}`:'उपलब्ध नहीं'],['गुलिक काल',d.gulika_kaal?`${d.gulika_kaal.start||''} – ${d.gulika_kaal.end||''}`:'उपलब्ध नहीं'],['अभिजित मुहूर्त',d.abhijit_muhurat?`${d.abhijit_muhurat.start||''} – ${d.abhijit_muhurat.end||''}`:'उपलब्ध नहीं']];
const heading=d.location?.name_hi||d.location?.name||city.options[city.selectedIndex]?.textContent||'चुना हुआ शहर';
result.innerHTML=`<h3>${safeText(heading)}</h3><div class="panchang-grid">${tiles.map(([k,v])=>`<div class="panchang-tile"><strong>${k}</strong><span>${safeText(v)}</span></div>`).join('')}</div><p class="source-note">API द्वारा लौटाया गया स्थानीय पंचांग: ${safeText(d.date||selectedDate)}। इसे स्थानीय प्रमाणित पंचांग से मिलाकर देखें।</p>`;
}catch(e){result.innerHTML=`<p class="empty-state">अभी पंचांग जानकारी उपलब्ध नहीं हो पाई। इंटरनेट या स्रोत की उपलब्धता जाँचकर दोबारा प्रयास करें।</p>`}
finally{load.disabled=false}
};
citiesReady.then(()=>load.click());
}
function createGreeting(){const name=$('#nameInput').value.trim();if(!name){showToast('कृपया पहले नाम लिखें।');return}const msg=$('#cardMessage').value;const canvas=$('#greetingCanvas'),ctx=canvas.getContext('2d');const grad=ctx.createLinearGradient(0,0,1080,1080);grad.addColorStop(0,'#741b16');grad.addColorStop(.55,'#b94719');grad.addColorStop(1,'#e5a13c');ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1080);ctx.strokeStyle='#ffe5a7';ctx.lineWidth=12;ctx.strokeRect(45,45,990,990);ctx.lineWidth=3;ctx.strokeRect(68,68,944,944);ctx.textAlign='center';ctx.fillStyle='#ffe5a7';ctx.font='bold 115px sans-serif';ctx.fillText('ॐ',540,250);ctx.font='bold 74px sans-serif';ctx.fillText('शुभकामनाएँ',540,405);ctx.fillStyle='#fff8ed';ctx.font='bold 66px sans-serif';ctx.fillText(name.slice(0,24),540,545);ctx.font='48px sans-serif';wrapCanvasText(ctx,msg,540,665,850,65);ctx.font='bold 58px sans-serif';ctx.fillStyle='#ffe5a7';ctx.fillText('जय श्री राम 🚩',540,855);ctx.font='30px sans-serif';ctx.fillStyle='#fff1dc';ctx.fillText('भक्ति सागर',540,950);canvas.hidden=false;$('#downloadCardBtn').hidden=false;$('#shareCardBtn').hidden=false;canvas.toBlob(b=>lastCardBlob=b,'image/png');showToast('आपकी शुभकामना फोटो तैयार है।')}
function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight){const words=text.split(' ');let line='',lines=[];for(const w of words){const test=line?line+' '+w:w;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=w}else line=test}if(line)lines.push(line);lines.slice(0,2).forEach((l,i)=>ctx.fillText(l,x,y+i*lineHeight))}
async function shareCard(){const canvas=$('#greetingCanvas');canvas.toBlob(async blob=>{if(!blob){showToast('फोटो तैयार नहीं हुई।');return}const file=new File([blob],'Bhakti-Sagar-Shubhkamna.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'भक्ति सागर शुभकामना',text:'भक्ति सागर की ओर से शुभकामनाएँ'})}catch(e){if(e.name!=='AbortError')showToast('शेयर नहीं हो पाया।')}}else{downloadCard();showToast('इस डिवाइस पर सीधे शेयर उपलब्ध नहीं; फोटो डाउनलोड की गई।')}},'image/png')}
function downloadCard(){const a=document.createElement('a');a.download='Bhakti-Sagar-Shubhkamna.png';a.href=$('#greetingCanvas').toDataURL('image/png');a.click()}
$('#countBtn').addEventListener('click',()=>{if(count<108)count++;updateCounter()});$('#minusCount').addEventListener('click',()=>{count--;updateCounter()});$('#resetCount').addEventListener('click',()=>{count=0;updateCounter()});$('#makeCardBtn').addEventListener('click',createGreeting);$('#downloadCardBtn').addEventListener('click',downloadCard);$('#shareCardBtn').addEventListener('click',shareCard);
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openSection(b.dataset.open)));document.querySelectorAll('[data-home]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.bottom-nav button').forEach(x=>x.classList.remove('active'));b.classList.add('active');window.scrollTo({top:0,behavior:'smooth'})}));document.querySelectorAll('.bottom-nav [data-open]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.bottom-nav button').forEach(x=>x.classList.remove('active'));b.classList.add('active')}));$('#closeDialog').addEventListener('click',()=>$('#contentDialog').close());
const now=new Date();$('#todayDate').textContent=new Intl.DateTimeFormat('hi-IN',{dateStyle:'full'}).format(now);$('#dailyThought').textContent=thoughts[Math.floor((now.getFullYear()*366+now.getMonth()*31+now.getDate())%thoughts.length)];document.documentElement.style.fontSize=(fontScale*100)+'%';updateCounter();
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;$('#installBtn').hidden=false});$('#installBtn').addEventListener('click',async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$('#installBtn').hidden=true});
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>showToast('ऑफलाइन सुविधा अभी सक्रिय नहीं हो पाई।')))}