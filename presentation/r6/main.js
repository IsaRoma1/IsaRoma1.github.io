import {S} from './deck.js'
import sources from './sources.json'
import {world} from './scene.js'
import {ChevronLeft,ChevronRight,ArrowUpRight,ArrowRight,Maximize,RotateCcw,LayoutGrid,X,BookOpen,Monitor,FileText,FileSpreadsheet,FileSearch,Files,ScanLine,ShieldCheck,CircleCheck,AlertTriangle,MessageSquare,Clock,Camera,Play,Home,Building2,Sun,Wind,Send,MapPin,Move3d,Minimize,Layers,AlarmClock,Phone,PhoneCall,ListChecks,Clipboard,Search,Calculator,Truck,Eye,Archive,Download,MousePointer2,GitCompareArrows,Hourglass,Check,Plus,Minus,ChartNoAxesCombined,CalendarDays,Bell,MoveHorizontal,Sofa,UploadCloud,Maximize2,Activity,Volume2,CalendarCheck,Wallet,CheckCheck,CornerDownRight,Info,Target,Database,Briefcase,Scan,PanelTop,DoorOpen} from 'lucide'
const icons={ChevronLeft,ChevronRight,ArrowUpRight,ArrowRight,Maximize,RotateCcw,LayoutGrid,X,BookOpen,Monitor,FileText,FileSpreadsheet,FileSearch,Files,ScanLine,ShieldCheck,CircleCheck,AlertTriangle,MessageSquare,Clock,Camera,Play,Home,Building2,Sun,Wind,Send,MapPin,Move3d,Minimize,Layers,AlarmClock,Phone,PhoneCall,ListChecks,Clipboard,Search,Calculator,Truck,Eye,Archive,Download,MousePointer2,GitCompareArrows,Hourglass,Check,Plus,Minus,ChartNoAxesCombined,CalendarDays,Bell,MoveHorizontal,Sofa,UploadCloud,Maximize2,Activity,Volume2,CalendarCheck,Wallet,CheckCheck,CornerDownRight,Info,Target,Database,Briefcase,Scan,PanelTop,DoorOpen}
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s)), el=id=>document.getElementById(id)
const I=k=>'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k].map(([tag,atts])=>'<'+tag+' '+Object.entries(atts).filter(([a])=>a!=='key').map(([a,b])=>a+'="'+b+'"').join(' ')+' />').join('')+'</svg>'
const A=n=>window.inlineAssets?.[n]||(n==='sites'||n==='rooms'||n==='portrait'?'':'r6/')+n+(n==='contact'?'.png':'.webp')
const clamp=(v,l,h)=>Math.min(h,Math.max(l,v)),num=n=>Number(n).toLocaleString('ru-RU',{maximumFractionDigits:2}),rub=n=>num(n)+' ₽',two=n=>String(n).padStart(2,'0'),arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),hide=(x,b)=>x.hidden=b
const iconbtn=(n,ico,act)=>`<button data-do="${act}" aria-label="${n}" title="${n}">${I(ico)}</button>`
const btn=(text,action,ico='ArrowRight',extra='')=>`<button class="action ${extra}" data-do="${action}">${ico?I(ico):''}${text}</button>`
const tabs=(key,labels,index=0)=>`<div class="switch" data-switch="${key}">${labels.map((v,i)=>`<button data-do="${key}:${i}" class="${i===index?'on':''}" aria-pressed="${i===index}">${v}</button>`).join('')}</div>`
function mark(key,n){$$('[data-switch="'+key+'"] button').forEach((el,i)=>{el.classList.toggle('on',i===n);el.setAttribute('aria-pressed',i===n?'true':'false')})}
const bar=(ico,title,tag='')=>`<div class="bar"><span class="row">${I(ico)}${title}</span><small>${tag}</small></div>`
const info=(icon,text,sub='',cl='')=>`<div class="callout ${cl}">${I(icon)}<div><strong>${text}</strong>${sub?'<small>'+sub+'</small>':''}</div></div>`
const dash=(content,cls='')=>`<section class="dash ${cls}">${content}</section>`
const atlas=(a,q,cl='')=>`<div class="atlas ${cl}" style="background-image:url('${A(a)}');background-position:${q%2?'99.8':'0.2'}% ${q>=2?'99.8':'0.2'}%"></div>`
const pin=(x,y,n,doit,cl='')=>`<button data-do="${doit}" class="pin ${cl}" style="left:${x}%;top:${y}%" title="${n}" aria-label="${n||'Посмотреть квартиру'}"><i></i>${n?'<span>'+n+'</span>':''}</button>`
const film=(a,q,body='',cl='')=>`<section class="panel film ${cl}">${atlas(a,q)}${body}</section>`
const tag=(text,ico='Camera',extra='')=>`<div class="tag ${extra}">${I(ico)}${text}</div>`
const item=(l,r,s='',cl='')=>`<div class="item"><div>${l}${s?'<small>'+s+'</small>':''}</div><b class="${cl}">${r}</b></div>`
const fill=(val,cl='')=>`<div class="scale"><i class="${cl}" style="width:${Math.max(0,Math.min(val,100))}%"></i></div>`
const line=(l,r,v,cl='')=>`<div><div class="row spread"><span>${l}</span><b>${r}</b></div>${fill(v,cl)}</div>`
const range=(key,l,h,v,step,label)=>`<input type="range" min="${l}" max="${h}" step="${step}" value="${v}" data-key="${key}" aria-label="${label}">`
const pos=(n,a)=>`<div class="reveal" style="--d:${n}s">${a}</div>`
const lead=(n,s,cl='')=>`<div><div class="big ${cl}">${n}</div><small>${s}</small></div>`
const g3=(name)=>`<div id="world" class="world ${name}" role="img" aria-label="${S[cur].title}"></div>`
const set=(key,txt)=>{if(el(key)&&el(key).innerHTML!==txt)el(key).innerHTML=txt},write=(key,txt)=>{if(el(key)&&el(key).textContent!==String(txt))el(key).textContent=txt}
let cur=0,state={},renderer,raf,lastFrame=0,t0=0,sceneTime=0,jump='',jt=0,portrait=false
const dialog=el('dialog'),root=el('deck'),slide=el('slide')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const chapters=S.map(s=>s.id)
function metric(val,txt){write('val',val);write('caption',txt)}
function fit(){
 portrait=innerWidth<innerHeight*1.03;let w=portrait?970:1600,h=portrait?1660:900
 document.body.classList.toggle('vertical',portrait)
 if(portrait)h=clamp(innerHeight*w/innerWidth,1660,1900)
 root.style.height=h+'px';root.style.setProperty('--plus',Math.max(0,h-1660)+'px')
 root.classList.toggle('tall',portrait&&h>=1810)
 let z=Math.min(innerWidth/w,innerHeight/h)
 root.style.transform='translate(-50%,-50%) scale('+z+')'
}
function enlarge(toggle=false){
 let b=el('enlarge'),active=toggle&&!!$('.stage')
 b.hidden=!$('.stage')
 b.setAttribute('aria-pressed',String(active));b.setAttribute('title',active?'Вернуть текст (Z)':'Увеличить сцену (Z)')
 b.innerHTML=I(active?'Minimize':'Maximize2')+'<span>'+(active?'Свернуть':'Крупно')+'</span>'
 root.classList.toggle('enlarged',active)
}
function hero(end){
 return `<article class="hero ${end?'end':''}"><div class="coverart">${atlas('arch',0)}</div>
 ${end?'':'<img class="roman" src="'+A('portrait')+'" alt="Роман Исаев">'}
 <div class="heroText">${end?`<h1>Какую задачу<br>проверим первой?</h1><p>Выберите одну закупку. Сколько времени заняла проверка и какую сумму удалось сохранить?</p><div class="row contact"><a href="https://ii41.ru/" target="_blank" rel="noopener"><img src="${A('contact')}" alt="Открыть ii41.ru"></a><div>Роман Исаев<br><small>Основатель ИИ-41</small><br><a href="https://ii41.ru/" target="_blank" rel="noopener">ii41.ru ${I('ArrowUpRight')}</a></div></div>`:`<h1>Бетон, деньги<br>и нейросети. <span>Новая экономика девелопмента<br>с использованием нейросетей</span></h1><div class="bio">Роман Исаев<small>Основатель ИИ-41</small></div>`}</div></article>`
}
function overview(){
 let data=[['Рынок','1 день','Столько занимал пересмотр цен вручную. После автоматизации он занял 30 минут.','price'],
 ['Проект','> 8 млн ₽','Возможная стоимость переделок. Аудит одного ЖК выявил 3 273 замечания.','clash'],
 ['Закупки','28 млн ₽','Такую переплату заложили в тестовые данные. ИИ нашёл её среди 2 000 позиций.','scan'],
 ['Стройка','−30%','Снижение числа простоев техники после запуска видеоаналитики.','exc'],
 ['Реклама','в 3,5 раза','Настолько снизилась стоимость целевого обращения по квартирам в рекламном тесте.','ads'],
 ['Продажи','4 000 звонков','Из 5 000 разговоров примерно столько оставалось без ручной проверки каждый месяц.','calls']]
 return `<article class="overview"><h1>Где проект теряет деньги?</h1><div class="led">${data.map(([a,b,c,d],i)=>`<button data-do="to:${d}" style="animation-delay:${i*.09}s"><i>${a} ${I('ArrowUpRight')}</i><b>${b}</b><span>${c}</span></button>`).join('')}</div><small>Шесть отдельных примеров. Выберите строку, чтобы открыть подробности.</small></article>`
}
function content(d){
 if(d.id==='title'||d.id==='end')return hero(d.id==='end')
 if(d.id==='loss')return overview()
 return `<section class="copy"><h1>${d.title}</h1><p>${d.issue}</p><p class="solution">${d.action}</p><div class="money"><b id="val">${d.value}</b><span id="caption">${d.caption}</span></div></section><div class="stage">${scene(d.id)}</div>`
}
async function offline(button){
 if(window.inlineAssets||button.disabled)return
 button.disabled=true
 const load=async path=>{const r=await fetch(path,{cache:'no-cache'});if(!r.ok)throw new Error(path);return r}
 const data=async path=>{const blob=await (await load(path)).blob()
 return new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(blob)})}
 const asText=async path=>(await load(path)).text()
 try{
  button.textContent='Готовлю файл…'
  const photos=['portrait','sites','rooms','arch','apt','blank','flat','office','work','loader','loft','graphite','empty','contact','land00','land01','land10','land11','build0','build1','build2','clash0','clash1','install0','install1']
  const [html,css,js,logo,reg,bold,licenses]=await Promise.all([asText('index.html'),asText('r6/style.css'),data('r6/show.js'),data('r6/logo.png'),data('r6/Manrope_400Regular.woff'),data('r6/Manrope_700Bold.woff'),Promise.all(['THREE','LUCIDE','OFL','QR'].map(key=>asText('r6/'+key+'.txt')))])
  let done=0,idx=0,media={}
  async function next(){while(idx<photos.length){let name=photos[idx++];media[name]=await data(A(name));button.textContent='Иллюстрации '+(++done)+' из '+photos.length}}
  await Promise.all([next(),next(),next(),next()])
  if(!html.includes('r6/show.js')||!html.includes('r6/style.css'))throw new Error('version')
  const style=css.replaceAll('Manrope_400Regular.woff',reg).replaceAll('Manrope_700Bold.woff',bold)
  let result=html.replace(/<link rel="preload"[^>]+>/g,'').replaceAll('r6/logo.png',logo).replace('<link rel="stylesheet" href="r6/style.css">',()=>'<style>'+style+'</style>')
  result=result.replace('<script src="r6/show.js" defer></script>',()=>'<script>window.inlineAssets='+JSON.stringify(media)+'</script><script defer src="'+js+'"></script>')
  result=result.replace('</body>',()=>'<template id="licenses">'+licenses.join('\n\n').replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template></body>')
  const a=document.createElement('a'),url=URL.createObjectURL(new Blob([result],{type:'text/html;charset=utf-8'}))
  a.href=url;a.download='II41_Development_Offline.html';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),90000)
  button.textContent='Скачать ещё раз'
 }catch{button.textContent='Не удалось собрать файл. Повторить'}
 finally{button.disabled=false}
}

function pageMenu(toc=false){
 const d=S[cur]
 dialog.innerHTML=`<div class="dialoghead"><h2>${toc?'Слайды':two(cur+1)+' / '+d.title}</h2>${iconbtn('Закрыть','X','close')}</div>`+
 (toc?`<p><small>Стрелки и кликер листают слайды. F открывает полный экран, Z увеличивает сцену, R повторяет анимацию, I показывает источники. Для перехода наберите номер и нажмите Enter.</small></p><div class="toc">${S.map((a,i)=>`<button class="${i===cur?'on':''}" data-do="to:${a.id}"><i>${two(i+1)}</i> ${i?a.title:'Роман Исаев'}</button>`).join('')}</div>`:`<h3>${d.type}</h3><p>${d.more}</p><h3>Для выступления</h3><p>${d.cue}</p>${d.refs.length?'<h3>Источники</h3>'+d.refs.map(key=>`<a href="${sources[key][1]}" target="_blank" rel="noopener noreferrer">${I('ArrowUpRight')}${sources[key][0]}</a>`).join(''):''}<p><small>Материалы на 14 декабря 2026 года. Интерфейсы и рендеры иллюстрируют сценарий. Управление не меняет данные реальных компаний.</small></p>`)
 if(!toc&&cur===0){const box=document.createElement('div')
 box.className='offline';box.innerHTML=window.inlineAssets?'<b>Автономная копия</b><small>Показ работает без сети. Ссылки на источники требуют интернета.</small>':btn('Скачать для показа без интернета','offline','Download')+'<small>Откройте скачанный HTML на ноутбуке в браузере. Для перехода к внешним источникам понадобится интернет.</small>'
 $('.dialoghead',dialog).after(box)}
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
function goto(id){let num=chapters.indexOf(id);if(num>=0)show(num)}
function show(n){
 if(dialog.open)dialog.close();clearTimeout(jt);jump='';write('jump','')
 cancelAnimationFrame(raf);renderer?.dispose();renderer=null
 cur=clamp(n,0,S.length-1)
 const d=S[cur];state={style:1,wind:false,near:false,tariff:120,regular:4,fast:2,rate:8,term:15,extra:20,visits:70,save:1,volume:120,point:0}
 root.dataset.id=d.id
 el('sky').style.setProperty('--sky','url("'+new URL(A(['exc','wall','clash','levels','delay','scan'].includes(d.id)?'work':['buyer','socket','tour','style','cabinet','flat','install'].includes(d.id)?'apt':'arch'),document.baseURI).href+'")')
 write('chapter',d.chapter);write('mode',['title','end','loss'].includes(d.id)?'':d.type)
 slide.innerHTML=content(d);enlarge()
 el('progress').style.width=((cur+1)/S.length*100)+'%'
 el('nav').innerHTML=iconbtn('Слайды (М)','LayoutGrid','toc')+iconbtn('Повторить (R)','RotateCcw','replay')+iconbtn('Полный экран (F)','Maximize','full')+iconbtn('Назад','ChevronLeft','prev')+'<button class="count" title="Оглавление" data-do="toc">'+two(cur+1)+' <i>/ '+S.length+'</i></button>'+iconbtn('Далее','ChevronRight','next')
 $('nav [data-do=prev]').className='prev'
 el('context').innerHTML=I('BookOpen')+(d.id==='title'?'О презентации':d.refs.length?'Источники и пояснения':'Пояснения')
 document.title=two(cur+1)+' · '+d.title+' · ИИ41'
 try{history.replaceState(null,'','#s-'+(cur+1));sessionStorage.setItem('II41-dev-r6',cur+1)}catch{}
 const cp=$('.copy')
 if(cp){
  const limit=portrait?Math.max(660,cp.offsetHeight):662
  let size=58
  for(;size>=45;size-=1){let kids=[...cp.children],space=kids.reduce((t,e)=>t+e.offsetHeight,0)+105;if(space<=limit)break;$('.copy h1').style.fontSize=size+'px'}
  if(size<45)cp.classList.add('compact')
 }
 init(d.id)
 lastFrame=0;t0=performance.now();animate(t0)
}
function animate(now){
 raf=requestAnimationFrame(animate)
 if(document.hidden||dialog.open)return
 if(lastFrame&&now-lastFrame<(renderer?31:38))return
 lastFrame=now;sceneTime=(now-t0)/1000
 const t=reduced?14:sceneTime;frame(S[cur].id,t)
}
function fullscreen(){if(document.fullscreenElement){document.exitFullscreen();return}if(root.requestFullscreen)root.requestFullscreen().catch(()=>{document.body.classList.toggle('cinema')});else if(root.webkitRequestFullscreen)root.webkitRequestFullscreen();else document.body.classList.toggle('cinema')}
function goURL(first=false){let match=location.hash.match(/^#s-(\d+)$/);let fallback=1
 if(first)try{fallback=Number(sessionStorage.getItem('II41-dev-r6'))||1}catch{}
 show((match?Number(match[1]):fallback)-1)}
window.onresize=fit;window.onhashchange=()=>goURL()
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return
 if(dialog.open){if(e.key==='Escape')dialog.close();return}
 if(e.target.matches('input,select')&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return
 let k=e.key.toLowerCase(),op
 if(/^\d$/.test(k)){jump=(jump+k).slice(-2);write('jump',jump);clearTimeout(jt);jt=setTimeout(()=>{jump='';write('jump','')},3000);e.preventDefault();return}
 if(k==='enter'&&jump)op=()=>show(+jump-1)
 else if(['arrowright','arrowdown','pagedown','enter',' ','spacebar','mediatracknext','next','n','т'].includes(k))op=()=>show(cur+1)
 else if(['arrowleft','arrowup','pageup','backspace','mediatrackprevious','prior','p','з'].includes(k))op=()=>show(cur-1)
 else if(k==='home')op=()=>show(0);else if(k==='end')op=()=>show(S.length-1)
 else if(['z','я'].includes(k))op=()=>enlarge(!root.classList.contains('enlarged'))
 else if(k==='escape'&&root.classList.contains('enlarged'))op=()=>enlarge()
 else if(['f','а'].includes(k))op=fullscreen
 else if(['r','к'].includes(k))op=()=>show(cur)
 else if(['m','ь'].includes(k))op=()=>pageMenu(true)
 else if(['i','ш'].includes(k))op=()=>pageMenu()
 if(op){e.preventDefault();if(!e.repeat)op()}
},true)
let pointer
root.addEventListener('pointerdown',e=>{pointer=[e.clientX,e.clientY,!!e.target.closest('button,input,select,a,.world,.interactive,footer,header')]},true)
root.addEventListener('pointerup',e=>{if(!pointer||pointer[2]||e.pointerType==='mouse')return
 const dx=e.clientX-pointer[0],dy=e.clientY-pointer[1];if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5){pointer[2]=true;show(cur+(dx<0?1:-1))}})
root.addEventListener('contextmenu',e=>{if(!e.target.closest('a')){e.preventDefault();show(cur-1)}})
el('brand').dataset.do='toc';el('context').dataset.do='info'
document.addEventListener('click',e=>{
 let target=e.target.closest('[data-do]')
 if(target){const [op,arg]=target.dataset.do.split(':');e.preventDefault()
  if(op==='offline')offline(target);else if(op==='enlarge')enlarge(!root.classList.contains('enlarged'));else if(op==='prev')show(cur-1);else if(op==='next')show(cur+1);else if(op==='full')fullscreen();else if(op==='toc')pageMenu(true);else if(op==='info')pageMenu();else if(op==='replay')show(cur);else if(op==='to')goto(arg);else if(op==='close')dialog.close();else action(op,Number(arg),target);return}
 if(dialog.open||e.target.closest('button,input,a,select,label,footer,header,.world,.interactive'))return
 if(pointer&&!pointer[2]&&Math.hypot(e.clientX-pointer[0],e.clientY-pointer[1])<8)show(cur+1)
})
document.addEventListener('input',e=>{let key=e.target.dataset.key;if(!key)return;state[key]=Number(e.target.value);update(S[cur].id)})
document.addEventListener('change',e=>{if(e.target.tagName==='INPUT')e.target.blur()})

const doc=(fmt,name,descr,cl='')=>`<div class="paper ${cl}"><span class="file ${fmt}">${fmt}</span><div><b>${name}</b><small>${descr}</small></div></div>`
const filing=(n)=>`<div class="filing">${arr(n,i=>`<i style="--d:${i*.043}s;--i:${i%6}">W<small>${two(i+1)}</small></i>`)}</div>`
const grid=(key,labels,vals)=>`<div class="gridline">${labels.map((v,i)=>`<div><small>${v}</small><b id="${key+i}">${vals[i]}</b></div>`).join('')}</div>`
const sceneChoice=(caption,choices,code)=>`<div class="scenefoot"><div id="short">${caption}</div>${tabs(code,choices)}</div>`
const cabin=(realtor)=>`<div class="msgphone"><div class="msghead">${I('ChevronLeft')}<i>${I('Home')}</i><div>ИИ41.bot<small>${realtor?'Помощник риелтора':'Помощник покупателя'}</small></div>${I('Search')}</div><div class="bubbles" id="bubbles"></div><div id="responses" class="reply"></div></div>`
function scene(id){
 switch(id){
 case 'agent':return dash(bar('Files','Сверка предложения','Лот 17')+`<div class="papers">${doc('XLS','Заявка на окна','50 блоков, с доставкой')}${doc('PDF','Предложение № 10','50 блоков, самовывоз')}</div><div class="dock" id="dock">${I('UploadCloud')}<span>Два документа загружены</span>${btn('Сравнить','run','GitCompareArrows')}</div><div class="row spread"><b>Занятость специалиста</b><small>минуты</small></div>
 <div class="times"><span>Вручную</span><div><i style="width:100%">120</i></div><span>С агентом</span><div><i class="idle" style="width:16.667%">20</i><i class="active" style="width:16.667%">20</i><small>Решение за 40 минут</small></div></div><div class="key"><i></i>Агент сравнивает<i></i>Специалист проверяет</div><div id="result"></div>`)
 case 'land':case 'build':return `<section class="panel model">${g3(id)}${id==='build'?atlas('arch',0,'detailshot'):''}<div class="topglass">${tag(id==='land'?'Тени во дворе':'Расположение корпусов',id==='land'?'Sun':'Layers')}<span id="clock"></span></div>${id==='land'?`<div class="lower">${tabs('sun',['Солнце','Ветер'])}${tabs('rotate',['Посадка А','Разворот Б'])}</div>`:`<div class="lower">${tabs('cam',['План','Фасад','Объём','Рендер'])}${btn('Вращение','loop','RotateCcw','secondary')}</div>`}</section>`
 case 'price':return film('arch',1,`<div class="statusline" id="plist"></div><div class="topglass">${tag('Студии за месяц','Activity')}<div class="tag">План на месяц · 4</div></div><div class="hud"><div class="row spread"><b id="pstatus"></b><span id="plog" class="a"></span></div><div class="row spread"><span class="sub" id="pprice"></span>${btn('Проверить цену','reprice','ChartNoAxesCombined')}</div></div>`,'facade')
 case 'yard':return film('arch',2,`<div class="route"><svg viewBox="0 0 912 608"><path class="trail" d="M470 272Q394 326 358 355 Q267 377 209 358 M467 273Q570 281 623 378T557 589"/></svg></div>${pin(19,43,'Игры','yard:0')}${pin(61,49,'Кафе','yard:1')}${pin(84,69,'Отдых','yard:2','leftpin')}${pin(52,79,'Дорожка','yard:3','leftpin')}<div class="topglass">${tag('Двор без машин','MapPin')}</div><div class="hud" id="yardinfo"></div>`)
 case 'flat':case 'cabinet':return `<section class="panel flatpanel"><div class="cutaway"><img id="cut" alt="Кухня-гостиная, спальня, санузел и прихожая" src="${A(id==='flat'?'blank':'flat')}">${pin(30,36,'','room:0')}${pin(71,32,'','room:3')}${pin(79,66,'','room:1')}${pin(30,79,'','room:2')}</div><div class="rightstrip">${id==='cabinet'?`<div class="row">${I('Home')}<b>Мои эскизы</b></div><div id="details"></div>${tabs('version',['Семья','Кабинет'])}${btn('Скачать эскиз','download','Download')}`:`<b>Квартира № 74</b><div id="details"></div>${tabs('layout',['Без мебели','Для семьи','С кабинетом'])}`}</div></section>`
 case 'clash':return `<section class="panel model node">${g3(id)}<div class="clipphoto">${atlas('work',0)}</div><div class="casehead"><div class="row">${I('FileText')}ОВ-07.ifc &nbsp; + &nbsp; ЭОМ-07.ifc</div><small>Этаж 7, квартира № 74, узел 04</small></div><div id="clashstate" class="hud"></div></section>`
 case 'scan':return `<section class="panel sheet"><div class="sheettitle">${I('FileSpreadsheet')}Ведомость закупок.xlsx <small id="scanCount"></small></div><div class="scale"><i id="scanprogress"></i></div><div class="xlhead"><span>№</span><span>Позиция</span><span>Сумма, ₽</span><span>Сигнал</span></div><div class="xlsx" id="excel"></div><div id="scanbox"></div></section>`
 case 'bids':return dash(bar('Files','Поставка 50 окон','Одна спецификация')+`<div class="docrow">${filing(30)}${btn('Проанализировать','run','FileSearch')}</div><div id="bidsout"></div>`)
 case 'tender':return dash(bar('Clipboard','Кабинет подрядчика','Заявка № 17')+tabs('docs',['Доставка','Разгрузка','Перенос срока'])+`<div id="faq"></div>`)
 case 'exc':return `<section class="panel machine"><div class="machinepic">${atlas('sites',1)}<div class="vehicle"><img src="${A('loader')}" alt="Фронтальный погрузчик"><span>В движении</span></div><div class="targetbox"><span>Стоит</span></div><div class="topglass">${tag('Камера 04','Camera')}<div id="timer" class="tag"></div></div></div><div class="machinefoot"><div><b>Ожидание 10 800 ₽</b><small>Подача самосвала раньше за 6 000 ₽</small></div>${btn('Уточнить у прораба','foreman','Bell')}</div></section>`
 case 'wall':return film('work',1,`<svg class="walls" viewBox="0 0 768 512" preserveAspectRatio="none"><polygon points="103,114 278,199 278,335 104,462"/><polygon class="bad" points="593,180 674,95 669,435 593,393"/></svg><div class="sweep"></div>${tag('Съёмка этажа','Camera')}<div class="verify good">${I('CircleCheck')} По плану</div><div class="verify wrong">${I('AlertTriangle')} +120 мм</div><div class="hud" id="alertwall"></div>`,'wall')
 case 'levels':return film('work',2,`<div class="topglass">${tag('Отделка','Camera')}${tag('23 квартиры из 30','Home')}</div>${[6,5,4].map((n,i)=>`<button data-do="level:${i}" style="top:${36+i*11.6}%" class="level ${i===2?'warn':''}"><b>${n} этаж</b><span>${[10,8,5][i]} из ${[10,8,8][i]} по плану</span>${I(i===2?'AlertTriangle':'CircleCheck')}</button>`).join('')}<div class="hud" id="levelinfo"></div>`)
 case 'delay':return dash(`<div class="shipment">${atlas('work',3)}<div><div class="row">${I('Truck')} Поставка окон</div><b>48 000 ₽ за смену</b><small>Кран 28 000 ₽ и бригада 20 000 ₽</small></div><div class="tag" id="latecost"></div></div><div class="row spread"><b>Опоздание срочной машины</b>${tabs('speed',['1 день','2 дня','3 дня'],1)}</div><div id="timecalc"></div>`,'delivery')
 case 'ads':return dash(bar('ChartNoAxesCombined','Рекламный кабинет','Один месяц')+`<div class="row spread"><small>Сравнить затраты на</small>${tabs('ad',['Заявку','Показ'])}</div><div id="adbox"></div>`)
 case 'choose':return film('arch',1,`<div class="fly">${atlas('arch',1)}${pin(29,35,'','window:0')}${pin(52,53,'№ 74','window:1')}${pin(71,60,'','window:2')}</div><div id="approach"></div><div class="topglass">${tag('Свободные квартиры','MapPin')}</div><div id="doortext" class="hud"></div>`,'choose')
 case 'tour':return `<section class="panel model panorama">${g3(id)}<div id="panoTag" class="topglass">${tag('Поверните камеру','MoveHorizontal')}${btn('Спальня','room:3','DoorOpen','secondary')}</div><div class="lower">${tabs('material',['Без отделки','Светлый дуб','Графит'],1)}${btn('Вид из окна','to:view','Eye','secondary')}</div></section>`
 case 'style':return `<section class="panel staged"><div class="twoview">${atlas('rooms',1,'after')}<div id="before">${atlas('rooms',0)}</div><div id="divider">${I('MoveHorizontal')}</div><div class="topglass">${tag('До ремонта','Home')}${tag('Вариант отделки','Sofa')}</div>${range('compare',0,100,42,1,'До и после')}</div><div class="row spread"><small>Сдвиньте границу на фото</small>${tabs('stage',['Светлый','Классика','Лофт'])}</div></section>`
 case 'socket':case 'view':return `<section class="panel film inspect"><div id="checkpt"></div><div class="lower">${id==='socket'?tabs('zone',['Телевизор','Диван','Кухня','Ванная']):tabs('outside',['Площадка','Терраса'])}</div></section>`
 case 'install':return `<section class="panel model">${g3(id)}<div class="clipphoto">${atlas('apt',2)}</div><div class="casehead">${tabs('near',['Перенос труб','Сдвиг мойки'])}<div class="moneyline" id="pricework"></div></div><div class="hud" id="workdesc"></div></section>`
 case 'realtor':case 'buyer':return cabin(id==='realtor')
 case 'calls':return dash(bar('PhoneCall','Проверка разговоров','Месяц')+`<div class="row spread">${lead('5 000','звонков в отдел продаж')}${tabs('calls',['Вручную','С аналитикой'])}</div><div class="callgrid" id="callsgrid">${arr(100,i=>`<i style="--d:${i*.015}s">${I('Phone')}</i>`)}</div><div class="row spread"><small>Один значок соответствует 50 звонкам</small><b id="checked" class="a"></b></div>`)
 case 'review':case 'coach':return dash(bar('Volume2',id==='review'?'Расшифровка звонка':'Разбор с руководителем','Квартира № 74')+`<div class="wave">${arr(118,i=>`<i style="height:${12+Math.abs(Math.sin(i*.89)*Math.cos(i*.156))*86}%"></i>`)}<div class="playhead"></div></div><div class="row spread"><small>01:14</small><small>Фрагмент разговора</small><small>01:34</small></div><div id="quotes"></div>`)
 case 'funnel':case 'roi':return dash(bar('Calculator',id==='funnel'?'От обращения до сделки':'Экономика первого года','Модель')+`<div class="control"><label>${id==='funnel'?'Новые записи на показ':'Закупки за год'}<b id="ctl1"></b></label>${id==='funnel'?range('extra',0,50,20,1,'Дополнительные записи'):range('volume',30,250,120,5,'Закупки, млн рублей')}</div><div class="control"><label>${id==='funnel'?'Явка на показ':'Подтверждённая экономия'}<b id="ctl2"></b></label>${id==='funnel'?range('visits',40,100,70,5,'Явка, %'):range('save',0,2,1,.05,'Экономия, %')}</div><div id="calc"></div>`)
 case 'report':return dash(bar('Database','Сводка руководителю','Корпус 1')+`<div class="folderline">${doc('XLS','Брони','24 записи')}${doc('XLS','Договоры','12 записей')}${doc('XLS','Оплаты','9 платежей')}</div><div id="report"></div>`)
 case 'morning':return dash(bar('CalendarDays','Сегодня в 09:00','Штаб проекта')+`<div class="tasks">${[['Закупки','Подтвердить срок доставки окон','10:00','26 000 ₽'],['Прораб','Проверить отделку на 4-м этаже','11:00','3 квартиры'],['Отдел продаж','Назначить звонок по квартире № 74','12:00','После 18:00']].map(([n,t,d,a],i)=>`<button data-do="task:${i}"><strong>${d}</strong><div><small>${n}</small>${t}</div><b>${a}</b></button>`).join('')}</div><div id="task"></div>`)
 case 'code':return `<section class="panel port"><div class="portpic">${atlas('sites',0)}${arr(28,i=>`<i style="left:${12+(i*29)%80}%;top:${13+(i*19)%72}%;--d:${i*.11}s"></i>`)}<div class="topglass">${tag('Портфель недвижимости','MapPin')}</div></div><div class="portbody">${lead('20 112','объектов проверили','a')}${lead('> 6 млн','строк данных собрали')}<div id="progtool"></div></div></section>`
 case 'pilot':return dash(bar('ListChecks','Пилот по закупке окон','30 дней')+`<div class="planline">${arr(4,i=>`<button data-do="pilot:${i}"><span>${['1–5','6–12','13–25','26–30'][i]} дни</span><strong>${['База сравнения','Прототип','Проверка','Решение'][i]}</strong></button>`)}</div><div id="pilotbody"></div>`)
 }
}

function init(id){
 if($('#world')){
  try{renderer=world(el('world'),id,state,A)}catch(err){console.warn('Резервный режим',err.message)}
  if(!renderer){el('world').classList.add('still');state.still=true
  if(id==='tour'){let h=el('world'),start;h.onpointerdown=e=>{h.setPointerCapture(e.pointerId);start=[portrait&&root.classList.contains('enlarged')?e.clientY:e.clientX,state.yaw??Math.sin(sceneTime*.3)]}
  h.onpointermove=e=>{if(start){let turn=portrait&&root.classList.contains('enlarged');state.yaw=clamp(start[1]-((turn?e.clientY:e.clientX)-start[0])*3/h.getBoundingClientRect()[turn?'height':'width'],-1.9,1.9)}}
  h.onpointerup=h.onpointercancel=()=>{start=null}}}
 }
 if(id==='agent'||id==='bids'){
 state.started=-1
 if(id==='agent')set('result',info('ScanLine','Сверка по заявке № 17','Количество, комплектация, доставка'))
 else set('bidsout',info('FileSearch','30 документов Word','Сопоставим комплектацию, налоги и доставку'))
 }
 if(id==='flat'||id==='cabinet'){state.layout=id==='flat'?0:1;state.version=0}
 if(id==='delay')state.speed=1
 if(id==='style')state.compare=42
 if(id==='choose'){state.window=1;state.at=2}
 if(id==='clash')state.clear=false
 if(id==='scan')state.start=0
 if(id==='realtor'||id==='buyer')state.chat=0
 if(id==='report')state.tab=0
 if(id==='price')state.price=false
 update(id)
}
function update(id){
 const s=state
 switch(id){
 case 'yard':{let i=s.yard||0
 set('yardinfo',`<b>${['Площадка в поле зрения со скамьи','Летняя терраса рядом с домом','Место для чтения в тени деревьев','Прогулочный маршрут без машин'][i]}</b>`);break}
 case 'flat':case 'cabinet':{
 const n=id==='flat'?s.layout:s.version+1;el('cut').src=A(['blank','flat','office'][n])
 mark(id==='flat'?'layout':'version',id==='flat'?n:n-1)
 set('details',`<strong>${['До расстановки','Для семьи','С кабинетом'][n]}</strong><p>${['Отдельная спальня и санузел у входа.','Стол на четверых и большой диван у окна.','Стол на двоих и рабочее место у стены.'][n]}</p><small>${id==='flat'?'Нажмите на точку, чтобы войти в комнату.':'К эскизу прилагаются вопросы по розеткам, воде и проходам.'}</small>`)
 break}
 case 'tender':{
 const n=s.docs||0;set('faq',`<div class="qask">${I('MessageSquare')}${['Кто оплачивает доставку до корпуса?','Кто выгружает окна из машины?','Можем привезти на два дня позже?'][n]}</div><div class="excerpt"><small>Пункт ${['4.1','4.2','5.1'][n]} заявки № 17</small><p>${['Включите доставку до корпуса 1 в итоговую цену. Выделите её стоимость отдельной строкой.','Заказчик предоставляет автокран. Поставщик заранее сообщает время прибытия машины.','Стороны согласуют новую дату поставки письменно до подписания договора.'][n]}</p></div>`+pos(.35,info(n===2?'Bell':'CircleCheck',['Поставщик включает доставку в цену','Выгрузку организует заказчик','Нужен ответ закупщика'][n],n===2?'Вопрос и пункт договора в очереди на согласование.':'Ответ подготовлен по актуальной версии заявки.',n===2?'':'ok')));break}
 case 'levels':{let n=s.level??2;$$('.level').forEach((q,i)=>q.classList.toggle('picked',i===n))
 set('levelinfo',['6-й этаж готов. Инженер проверяет приёмку.','5-й этаж идёт по плану. Остались две квартиры.','4-й этаж отстаёт на три квартиры. Прораб проверит причину.'][n]);break}
 case 'delay':{let n=(s.speed??1)+1,charge=(n-1)*48000+70000,delta=144000-charge
 $('.solution').textContent=['Срочная машина опоздает на один день. Запас покроет задержку. Избежим трёх смен простоя за доплату 70 000 ₽.','Срочная машина опоздает на два дня. Останется одна смена простоя плюс доплата 70 000 ₽.','Срочная машина опоздает на три дня. Доплата 70 000 ₽ сохранит одну смену стоимостью 48 000 ₽. Выгоднее ждать.'][n-1]
 $('.money b').style.color=delta<0?'#ff998e':''
 set('timecalc',`<div class="days">${['Резерв','Простой','Простой','Простой'].map((l,i)=>`<div class="${i>=n?'regain':''}" style="--d:${i*.33}s"><small>День ${i+1}</small><b>${i>=n?'Монтаж':l}</b></div>`).join('')}</div>`+
 item('Ждать четыре дня','144 000 ₽','3 смены по 48 000 ₽')+
 item('Ускорить поставку',rub(charge),rub(70000)+' за ускорение и '+rub((n-1)*48000)+' за простой')+
 info(delta>=0?'Check':'AlertTriangle',delta>=0?'Ускорение сохраняет '+rub(delta):'Ожидание дешевле на '+rub(-delta),'Сначала подтвердите срок и возможность сократить простой.',delta>=0?'ok':'alert'))
 metric(rub(Math.abs(delta)),delta>=0?'экономия при выбранном сроке ускоренной доставки':'переплата, если срочная машина опоздает на три дня')
 break}
 case 'ads':{let n=s.ad||0;set('adbox',`<div class="adcols"><div><span>Канал</span><span>Расход</span><span>Заявки</span><span>Показы</span></div><div><b>Поиск</b><b>240 000 ₽</b><b>60</b><b>24</b></div><div><b>Сеть</b><b>180 000 ₽</b><b>90</b><b>9</b></div></div><div class="adbars">${line('Поиск',n?'10 000 ₽':'4 000 ₽',n?50:100,n?'':'muted')}${line('Сеть',n?'20 000 ₽':'2 000 ₽',n?100:50,n?'muted':'')}</div>`+info(n?'Target':'Eye',n?'Проверить перенос 10% бюджета сети в поиск':'Заявка из сети вдвое дешевле',n?'Тестовый бюджет 18 000 ₽. Сверить стоимость договора.':'Переключите на показы. Сравнение изменится.',n?'ok':''));break}
 case 'style':{if(s.compare!==undefined){el('before').style.clipPath='inset(0 '+(100-s.compare)+'% 0 0)';el('divider').style.left=s.compare+'%'}
 if(s.stage!=null){let i=s.stage+1;$('.after').style.backgroundPosition=(i%2?'99.8':'0.2')+'% '+(i>=2?'99.8':'0.2')+'%'}break}
 case 'socket':case 'view':{let n=id==='socket'?s.zone||0:(s.outside||0)+4
 const [asset,index,x,y,txt,desc]=[['apt',0,56.5,57.4,'Питание под телевизором','Две розетки над тумбой'],['loft',0,80,61,'Розетки у дивана','Проверить доступ за подлокотником'],['apt',2,65,66,'Вода и слив','Мойка у подготовленных выводов'],['apt',1,78,50,'Ванная зона','Точки подключения у ванны'],['arch',3,29,53,'Игровая площадка','Вид из гостиной'],['arch',3,62,32,'Кафе у соседнего корпуса','Уточнить режим работы террасы']][n]
 set('checkpt',(asset==='loft'?`<img src="${A('loft')}" class="socketpano" alt="">`:atlas(asset,index))+`<div class="beacon" style="left:${x}%;top:${y}%"></div><div class="notch glass"><b>${txt}</b><small>${desc}</small></div>`);break}
 case 'install':{let n=+s.near;set('pricework',n?'3 000 ₽':'18 000 ₽');set('workdesc',n?'Меняем две секции. Вода и слив остаются на месте.':'Перенос труб 12 000 ₽ и восстановление отделки 6 000 ₽.');break}
 case 'buyer':case 'realtor':chat(id==='realtor');break
 case 'review':case 'coach':{
 let coach=id==='coach',confirm=s.confirm
 set('quotes',`<div class="transcript"><div><small>Покупатель</small><b>Можете набрать меня после шести?</b></div><div><small>${coach&&s.good?'Вариант ответа':'Менеджер'}</small><b class="${s.good?'a':'warm'}">${s.good?'Вам удобно сегодня в 18:30? Я уточню наличие и предложу время показа.':'Хорошо, до свидания.'}</b></div></div>`+
 (coach?tabs('good',['Как прозвучало','Как уточнить время'],+!!s.good):`<div class="row spread">${info(confirm?'CalendarCheck':'AlarmClock',confirm?'Звонок принят в работу':'Нет задачи в календаре',confirm?'Сегодня в 18:30. Демонстрация.':'Предложено перезвонить в 18:30.',confirm?'ok':'')}${btn(confirm?'Отменить':'Добавить в CRM','confirm',confirm?'RotateCcw':'Plus')}</div>`));break}
 case 'funnel':{let extra=s.extra,vis=s.visits/100,expect=extra*vis*.1
 $('.copy h1').textContent=extra===20?S[cur].title:'Что даст рост числа записей?'
 $('.copy p').textContent='Из 1 000 обратившихся 200 записались на показ. После разбора звонков прогнозируем '+num(200+extra)+'.'
 $('.solution').textContent='При явке '+s.visits+'% отдел проведёт ещё '+num(extra*vis)+' показов. Если купит каждый десятый, средний прирост сделок составит '+num(expect)+'.'
 write('ctl1','+'+extra);write('ctl2',s.visits+'%')
 set('calc',item('Запись на показ',num(200+extra),'Раньше 200 из 1 000 обращений')+item('Пройдут показ',num((200+extra)*vis),'Дополнительно '+num(extra*vis))+item('Средний прирост сделок','+'+num(expect),'Покупает каждый десятый посетитель','a')+info('Wallet','Ожидаемый вклад '+rub(Math.round(expect*1000000)),'До затрат на систему и дополнительных расходов.','ok'))
 metric(num(expect)+' млн ₽','ожидаемый вклад при выбранной явке и марже 1 млн ₽ со сделки');break}
 case 'roi':{let eff=Math.round(s.volume*s.save*10000),net=eff-600000
 $('.solution').textContent='Закупки за год составят '+s.volume+' млн ₽. Учитываем только подтверждённое снижение цены при тех же объёме, качестве и сроке.'
 write('ctl1',s.volume+' млн ₽');write('ctl2',num(s.save)+'%')
 set('calc',item('Подтверждённая экономия',rub(eff))+item('Затраты первого года','600 000 ₽','300 000 ₽ + 12 × 25 000 ₽')+item('Результат за год',(net>0?'+':'')+rub(net),'До налогов и финансирования',net<0?'red':'a')+info(net>=0?'CircleCheck':'AlertTriangle',net===0?'Затраты покрыты':net>0?'Внедрение окупается за год':'За год затраты не вернутся','Порог экономии '+num(60/s.volume)+'% от закупок.',net>=0?'ok':'alert'))
 metric(num(60/s.volume)+'%','от суммы проверенных закупок нужно сохранить для окупаемости в первый год');break}
 case 'report':set('report',line('Вручную','6–8 дней',100,'muted')+line('С помощником','2 дня',25)+`<div class="row spread">${info('AlertTriangle','Три договора без оплаты',s.tab?'Договоры № 35, 38 и 42. Проверить сроки платежей.':'Сверить выписку с CRM.')}${btn(s.tab?'Свернуть':'Проверить','report','Search')}</div>`);break
 case 'morning':{let n=s.task||0
 $$('.tasks button').forEach((b,i)=>b.classList.toggle('on',i===n));set('task',`<div class="row spread"><span>${['Доплачивать только за две выигранные смены.','Нужны свежие кадры и осмотр прораба.','Время показа с покупателем не согласовано.'][n]}</span>${btn('Основание','to:'+['delay','levels','review'][n],'ArrowUpRight')}</div>`);break}
 case 'pilot':{let n=s.pilot||0
 $$('.planline button').forEach((b,i)=>b.classList.toggle('on',i===n))
 set('pilotbody',`<div class="planfocus"><small>${['Руководитель закупок','Аналитик и закупщик','Инженер и контролёр','Финансовый директор'][n]}</small><h2>${['Зафиксировать ручную проверку','Настроить сравнение документов','Проверить на новых заявках','Решить, стоит ли расширять пилот'][n]}</h2><p>${['Соберите прошлые заказы с известными ошибками. Запишите минуты сотрудника и согласованную цену.','Дайте системе две версии спецификации. Проверьте, находит ли она пропущенную доставку и замену профиля.','Сравните результаты вслепую. Разберите каждый пропуск и ложный сигнал. Подтвердите изменения в договорах.','Продолжать можно, если проверка не пропустила критичные ошибки, а подтверждённая экономия покрывает расходы.'][n]}</p></div>`+info('ListChecks',['Зафиксировать критерий остановки','Контрольные заказы отложить до испытаний','Выделить подтверждённую экономию','При малой выборке продлить проверку'][n]));break}
 }
}
function chat(pro){
 const c=state.chat;let rows,choices
 if(pro){
 rows=[['Когда сдача корпуса 1? Срок изменился?',1],['По карточке проекта срок прежний, IV квартал 2027 года.'],['Какие квартиры свободны?',1],['Есть № 74 и № 82. Напомню об окончании закрепления клиента за три дня.']]
 if(c===1)rows.push(['Продлите бронь № 74 на два дня.',1],['Я не могу менять срок брони. Передаю вопрос менеджеру вместе с перепиской.'])
 if(c===2)rows.push(['Сколько стоит № 74?',1],['В текущем прайсе 8 млн ₽. Цену и наличие сверим перед сделкой.'])
 choices=[['Наличие',0],['Продлить бронь',1],['Цена',2]]
 }else{
 const rate=c===1?18:8,mo=rate/1200,amt=c===2?250000:Math.round(6000000*mo/(1-Math.pow(1+mo,-180)))
 rows=[['Что есть за 8 млн ₽? Взнос 2 млн ₽.',1],['Свободна № 74. Остаток 6 млн ₽. Сравним варианты?'],[c===2?'Рассрочка на 2 года':c===1?'Обычная ипотека на 15 лет':'Семейная ипотека на 15 лет',1],
 [c===2?'При равных взносах без процентов по 250 000 ₽ в месяц.':`При ставке ${rate}% платёж составит около ${rub(amt)} в месяц без страховки.`],
 ['Менеджер проверит, можно ли снизить платёж за счёт срока или взноса. Назначить звонок?']]
 if(state.consult)rows.push(['Да, после 18:00.',1],['Заявка на звонок готова. У менеджера будут цена, взнос и выбранный вариант.'])
 choices=[['Семейная',0],['Обычная',1],['Рассрочка',2]]
 }
 set('bubbles',rows.map(([t,m],i)=>`<div class="bubble ${m?'mine':''}" style="--d:${state.changed?Math.max(0,i-2)*.08:i*.45}s">${t}<span>10:${two(i+10)} ${m?I('CheckCheck'):''}</span></div>`).join(''))
 set('responses',tabs('chat',choices.map(x=>x[0]),c)+(pro?'':`<button class="talk" data-do="consult">${I('Send')}${state.consult?'Вернуться к расчёту':'Запросить звонок после 18:00'}</button>`))
 if(!pro||state.changed){el('bubbles').scrollTop=el('bubbles').scrollHeight}
}

function action(k,n,target){
 let s=state,id=S[cur].id
 switch(k){
 case 'room':{
 const t=['Гостиная','Ванная','Кухня','Спальня'][n]
 dialog.innerHTML=`<div class="dialoghead"><h2>${t}</h2>${iconbtn('Закрыть','X','close')}</div><div class="details">${atlas('apt',n)}</div>`
 dialog.showModal();return}
 case 'download':{
 let file=s.version?'office':'flat',a=document.createElement('a'),img=el('cut')
 const html=`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Квартира № 74</title><style>body{font:18px/1.5 system-ui;max-width:760px;margin:5% auto;padding:0 20px}img{width:min(100%,520px);border-radius:15px}p{max-width:630px}@media print{img{width:42vh}}</style><h1>Квартира № 74</h1><h2>${s.version?'Рабочее место у стены':'Гостиная для семьи'}</h2><img src="IMAGE"><p>Эскиз для обсуждения. Перед заказом мебели нужны фактические обмеры.</p><h3>Что проверить с мастером</h3><ul><li>${s.version?'Поместится ли стол и хватит ли розеток для монитора и компьютера?':'Достаточно ли места для четырёх стульев у обеденного стола?'}</li><li>Остаётся ли свободный проход к кровати и окну?</li><li>Доступны ли розетки у дивана и телевизора?</li><li>Совпадают ли выводы воды и слива с положением мойки?</li></ul><p>ИИ41 &nbsp; ii41.ru</p>`
 const save=data=>{const url=URL.createObjectURL(new Blob([html.replace('IMAGE',data)],{type:'text/html;charset=utf-8'}));a.href=url;a.download='II41_74_'+file+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),20000)}
 if(img.src.startsWith('data:'))save(img.src);else fetch(img.src).then(r=>r.blob()).then(b=>{let reader=new FileReader();reader.onload=()=>save(reader.result);reader.readAsDataURL(b)}).catch(()=>{a.href=img.src;a.download=file+'.webp';a.click()});return}
 case 'run':s.started=reduced?-1:sceneTime;s.finished=false;target.innerHTML=I('ScanLine')+' Сверяю…';if(id==='bids'){set('bidsout',info('Files','Сопоставляю 30 документов…','Сравнение одного профиля и стеклопакета'));$('.filing').innerHTML=filing(30).replace(/^<div class="filing">|<\/div>$/g,'')}else set('result',info('Clock','Агент проверяет условия','В это время специалист работает с другой заявкой.'));return
 case 'foreman':target.innerHTML=I('CircleCheck')+' Задача в демо';$('.machinefoot small').textContent='Проверить самосвал и оплату часов простоя.';return
 case 'confirm':s.confirm=!s.confirm;break
 case 'material':s.style=n;mark(k,n);break
 case 'sun':s.wind=!!n;s.manual=true;mark(k,n);break
 case 'rotate':s.alt=!!n;mark(k,n);break
 case 'cam':s.angle=n;s.yaw=0;mark(k,n);break
 case 'loop':s.angle=null;s.yaw=0;t0=performance.now();break
 case 'detect':s.ready=true;break
 case 'clear':s.clear=!s.clear;s.issued=false;break
 case 'issue':s.issued=true;break
 case 'alarm':s.alarm=true;break
 case 'near':s.near=!!n;s.manual=true;mark(k,n);break
 case 'report':s.tab=1-s.tab;break
 case 'reprice':s.price=!s.price;s.set=true;break
 case 'window':s.window=n;s.at=sceneTime;s.chosen=true;break
 case 'goBack':s.at=Infinity;s.chosen=false;break
 case 'chat':s.changed=true;s.consult=false;s.chat=n;break
 case 'consult':s.changed=true;s.consult=!s.consult;break
 case 'reviewbid':s.bidtask=true;break
 case 'rescan':s.start=sceneTime;return
 case 'flag':s.inspect=!s.inspect;break
 default:s[k]=n;s.manual=true;mark(k,n)
 }
 update(id)
 if(id==='bids')bidResult(true)
 frame(id,sceneTime)
}
const offers=Array.from({length:30},(_,i)=>({id:i+1,base:i===9?1000000:i===14?1090000:1160000+(i*37113)%250000}))
function bidResult(force=false){
 const s=state
 if(!el('tariff')||force)set('bidsout',`<div class="control"><label>Доставка № 10 <b id="tariff"></b></label>${range('tariff',40,160,s.tariff,5,'Стоимость доставки в тысячах рублей')}</div><div id="ranking"></div><div class="row spread"><strong id="winner"></strong>${btn(s.bidtask?'Задача в демо':'Уточнить условия','reviewbid',s.bidtask?'Check':'Phone')}</div><small>${s.bidtask?'Менеджеру нужно подтвердить цену, наличие 50 блоков и дату доставки.':'У остальных 28 поставщиков итог выше 1,16 млн ₽.'}</small>`)
 let rank=offers.map(e=>({...e,all:e.base+(e.id===10?1000*s.tariff:0)})).sort((a,b)=>a.all-b.all),diff=rank[1].all-rank[0].all
 write('tariff',rub(s.tariff*1000));set('ranking',rank.slice(0,2).map((v,i)=>item('Поставщик № '+v.id,rub(v.all),rub(v.base)+(v.id===10?' + '+rub(1000*s.tariff)+' доставка':', доставка включена'),i?'':'a')).join(''))
 write('winner',diff?'№ '+rank[0].id+' выгоднее на '+rub(diff):'Цены совпадают')
 metric(rub(diff),diff?'разница в пользу № '+rank[0].id+' после учёта доставки':'разницы по цене с доставкой. Сравните сроки и гарантию.')
}
function sheet(t){
 const s=state,tt=t-s.start
 const flags=[15,35,48],vals=[7500000,8500000,12000000],n=tt<4.2?Math.min(50,Math.round(tt*12)):Math.min(2000,Math.floor(50+(tt-4.2)*623))
 const next=Math.max(1,Math.min(1994,n-4)),check=flags.filter(x=>x<=n).length
 const rows=arr(7,i=>{let m=i+next,f=flags.indexOf(m);return `<div class="${f>=0&&m<=n?'hot':''}"><span>${m}</span><span>${['Профиль','Керамогранит','Оконный блок','Утеплитель','Арматура','Кабель','Стеклопакет'][m%7]}</span><span>${num((f>=0?vals[f]:0)+(m*71599)%691200+45190)}</span><span>${m>n?'':f>=0?'Сверить':'✓'}</span></div>`})
 set('excel',rows);write('scanCount',num(n)+' из 2 000');el('scanprogress').style.width=n/20+'%'
 const saved=s.inspect?'Менеджеру назначена сверка цены и объёма в демонстрации.':'Нужна проверка закупщика по документам.'
 const current=[...flags].slice(0,check).map((x,i)=>'№ '+x+'  +'+num(vals[i]/1e6)+' млн').join('   /   ')
 set('scanbox',`<div><b>${n===2000?'Тестовая переплата 28 млн ₽':check+' из 3 сигналов'}</b><small>${current||'Сверка с контрольными значениями…'}</small><small>${n===2000?saved:'Данные для демонстрации'}</small></div>${n===2000?btn(s.inspect?'Повторить':'На сверку',s.inspect?'replay':'flag',s.inspect?'RotateCcw':'FileSearch'):''}`)
}
function frame(id,t){
 let s=state,n,show,seq,key
 if(renderer){
 if(id==='tour')s.auto=.96*Math.sin(t*.32+.63)
 n=renderer.draw(t)
 }
 if(s.still){
 let key=id
 if(id==='build')key='build'+Math.min(2,s.angle??(t%23<2.8?0:t%23<7.7?1:2))
 if(id==='land')key='land'+Number(!!s.wind)+Number(!!s.alt)
 if(id==='clash')key=id+Number(!!s.clear)
 if(id==='install')key=id+Number(!!s.near)
 if(id==='tour'){key=['empty','loft','graphite'][s.style];el('world').style.backgroundPosition=(50+(s.yaw??Math.sin(t*.3)) *24)+'% center'}
 if(s.lastpic!==key){s.lastpic=key;el('world').style.backgroundImage='url("'+A(key)+'")'}
 }
 switch(id){
 case 'agent':case 'bids':{
 if(s.finished){if(id==='bids'&&el('tariff')&&s.tariff!==s.old){s.old=s.tariff;bidResult()}break}
 const passed=t-(s.started<0?1.7:s.started)
 if(passed>0&&passed<1.6){$('.stage [data-do=run]').innerHTML=I('ScanLine')+' Сверяю…';$('.stage').classList.add('running')}
 if(passed>=1.6){s.finished=true;$('.stage').classList.remove('running')
 $('.stage [data-do=run]').innerHTML=I('RotateCcw')+(id==='bids'?'Проанализировать':'Сравнить')
 if(id==='agent')set('result',pos(0,info('AlertTriangle','Поставщик № 10 не включил доставку','Запросить тариф до согласования цены.','alert')))
 else bidResult(true)
 }
 break}
 case 'land':if(!s.manual){s.wind=t%14>7;mark('sun',+s.wind)}
 set('clock',s.wind?(s.alt?'Сравнить ветер у нового входа':'Проверить ветер у площадки'):s.still?'Утренние тени · 09:00':two(8+Math.floor(t%14*12/14))+':00 · Следите за тенью во дворе')
 setTop(s.wind?s.alt?'Ветер после разворота':'Ветер между домами':s.alt?'Тени после разворота':'Тени во дворе',s.wind?'Wind':'Sun');break
 case 'build':n=n??s.angle??(t%23<2.8?0:t%23<7.7?1:2);if(s.angle==null&&t%23>16.5&&t%23<21.8)n=3;$('.detailshot').classList.toggle('shown',n===3);mark('cam',n);setTop(['План участка','Вид с проспекта','Модель квартала','Эскиз фасада вечером'][n],'Layers');write('clock','8 Марта  /  проспект Ленина');break
 case 'price':{
 const ev=[[19,22,'Бронь'],[29.4,29,'Договор'],[49.8,29,'Оплата'],[80.5,35,'Бронь'],[60.4,47,'Оплата'],[29.4,53,'Оплата'],[70.5,23,'Договор'],[39.1,59,'Оплата']]
 const cnt=Math.min(8,Math.floor(t/1.05)+1)
 if(cnt!==s.oldp){s.oldp=cnt;set('plist',ev.slice(0,cnt).map(([x,y,a])=>`<div style="left:${x}%;top:${y}%" class="aptwin ${a==='Оплата'?'paid':a==='Бронь'?'pending':''}">${a}</div>`).join(''))
 let deals=ev.slice(0,cnt).filter(x=>x[2]!=='Бронь').length,book=cnt-deals
 write('pstatus','Договоров '+deals+' при плане 4');write('plog','Брони '+book+'   ·   С оплатой '+ev.slice(0,cnt).filter(x=>x[2]==='Оплата').length)}
 if(t>=7.4&&!s.set)s.price=true
 if(s.tested!==(s.price&&cnt===8)){s.tested=s.price&&cnt===8
 $('.solution').textContent=s.tested?'Уже 6 договоров при плане 4. Если следующую студию продадут на 2% дороже без скидки, выручка вырастет на 160 000 ₽.':S[cur].action
 const b=$('[data-do="reprice"]');b.innerHTML=I('ChartNoAxesCombined')+(s.tested?'К плану продаж':'Проверить цену')}
 write('pprice',s.price?'Тест +2%. 8,16 млн ₽ вместо 8 млн ₽':'Брони считаем отдельно от продаж.')
 if(s.price&&cnt<8){write('pprice','Сначала проверим темп продаж за месяц.')}
 break}
 case 'flat':if(!s.manual){let i=t<1.4?0:t<6?1:2;if(i!==s.layout){s.layout=i;update(id)}}break
 case 'clash':{
 let stage=s.clear?3:s.issued?2:t<2.1&&!s.ready?0:1
 if(s.laststage!==stage){s.laststage=stage;set('clashstate',`<div class="row spread"><div><b class="${stage===3?'a':stage?'red':''}">${['Загружены две модели','Пересечение 50 мм','Замечание у инженера','Вариант без пересечения'][stage]}</b><small>${['Сравниваем высотные отметки','Верх воздуховода 2,70 м, низ лотка 2,65 м','Согласовать высоту и зазор до монтажа','Зазор 320 мм. Инженер проверит допустимость.'][stage]}</small></div>${btn(['Проверить','Инженеру','Сравнить','Вернуть'][stage],stage===0?'detect':stage===1?'issue':'clear',stage===0?'ScanLine':stage===1?'Send':'Layers')}</div>`)}break}
 case 'scan':if(s.scanned!==2000||s.inspect!==s.was||t-s.start<8){sheet(t);s.scanned=t-s.start>7.34?2000:0;s.was=s.inspect}break
 case 'exc':write('timer','Стоит '+two(9+Math.floor(t/60))+':'+two(Math.floor(t)%60));break
 case 'wall':if(t>3.1&&!s.alert||s.alarm&&!s.done){
 s.alert=true;s.done=s.alarm;el('alertwall').classList.add('active')
 set('alertwall',`<div class="row spread"><div><b>${s.alarm?'В проверке у инженера':'Сигнал руководителю участка'}</b><small>Этаж 7. Проверить каркас до обшивки.</small></div>${s.alarm?I('CircleCheck'):btn('Принять','alarm','Bell')}</div>`)}break
 case 'levels':if(!s.manual){let i=t<2?0:t<3.8?1:2;if(i!==s.level){s.level=i;update(id)}}break
 case 'delay':{let step=Math.min(3,Math.floor(t/.98));if(s.dd!==step){s.dd=step
 set('latecost','Без ускорения · день '+(step+1)+'<br>'+(step===0?'резерв':'простой '+rub(48000*step)))}break}
 case 'ads':if(!s.manual&&t>3.8&&!s.ad){s.ad=1;mark('ad',1);update(id)}break
 case 'choose':{
 const delta=t-s.at,mature=delta>1.5,idx=s.window,details=[['№ 82','8-й этаж','спальню',3],['№ 74','7-й этаж','вид во двор',3],['№ 63','6-й этаж','гостиную',0]][idx]
 const step=delta<0?0:mature?2:1,key=idx+' '+step
 if(s.ck===key)break;s.ck=key
 $('.fly').style.transformOrigin=['29% 35%','52% 53%','71% 60%'][idx]
 $('.fly').classList.toggle('zoom',step>0)
 set('approach',mature?atlas(idx===1?'arch':'apt',details[3],'arrive'):'')
 set('doortext',`<div class="row spread"><div><b>${step?details[0]+'   /   '+details[1]:'Выберите квартиру на фасаде'}</b><small>${step?idx===1?'Вид на площадку и кафе':'Демонстрационный ракурс':'Три свободных варианта'}</small></div>${step?btn('К фасаду','goBack','RotateCcw','secondary'):''}${idx===1&&step?btn('Войти','to:tour','DoorOpen'):btn('Квартира № 74','window:1','ArrowRight')}</div>`)
 break}
 case 'style':if(!s.manual&&t<5&&!s.dragging){s.compare=41+32*Math.sin(t*1.25);$('input').value=s.compare;update(id)}break
 case 'socket':case 'view':if(!s.manual){let i=id==='socket'?Math.floor(t/3.3)%4:Math.floor(t/4)%2,key=id==='socket'?'zone':'outside';if(s[key]!==i){s[key]=i;mark(key,i);update(id)}}break
 case 'install':if(!s.manual){let v=t%11>5;if(v!==s.near){s.near=v;mark('near',+v);update(id)}}break
 case 'realtor':if(!s.changed&&t>5.6){s.changed=true;s.chat=1;chat(true)}break
 case 'calls':{let v=s.manual?s.calls||0:t>2.6?1:0;if(s.active!==v){s.active=v;mark('calls',v);el('callsgrid').classList.toggle('all',v===1);write('checked',v?'5 000 из 5 000':'1 000 из 5 000')}}break
 case 'code':{let cnt=Math.min(20112,Math.floor(t*4200));if(s.cent!==cnt){s.cent=cnt;set('progtool',line('Проверено адресов',num(cnt),cnt/201.12))}}break
 case 'pilot':if(!s.manual){let i=Math.min(3,Math.floor(t/4));if(s.pilot!==i){s.pilot=i;update(id)}}break
 }
}
function setTop(txt,icon){if(state.top!==txt){state.top=txt;$('.topglass .tag').innerHTML=I(icon)+txt}}
document.addEventListener('input',e=>{if(e.target.dataset.key==='compare')state.dragging=true})
fit();goURL(true)

