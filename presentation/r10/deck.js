'use strict';
window.Visuals={};
if(window.inlineAssets)for(const [key,src] of Object.entries(window.inlineAssets)){
 let bytes=atob(src.split(',')[1]), chunk=new Uint8Array(bytes.length);
 for(let i=0;i<bytes.length;i++) chunk[i]=bytes.charCodeAt(i);
 window.inlineAssets[key]=URL.createObjectURL(new Blob([chunk],{type:src.slice(5,src.indexOf(';'))}))
}
window.asset=key=>(window.inlineAssets && window.inlineAssets[key])||(['sites','rooms','portrait'].includes(key)?'':['village','district'].includes(key)?'r8/':'r6/')+key+(['logo','contact'].includes(key)?'.png':'.webp');

;
window.scriptData=[null,
['','Бетон, деньги и нейросети'],
['Портфель проектов','Где проект теряет деньги?','Сначала проверьте отклонения, на которые ещё можно повлиять до оплаты или выхода бригады.','','С чего начать','Выберите один процесс с повторяющимися потерями и документами для проверки.','Модель портфеля'],
['Финансы проекта','Сколько денег уже должно быть на эскроу?','Агент сопоставляет график рассрочки по каждому договору с поступлениями на счета эскроу.','','6 млн ₽ к проверке','Финансовый директор сверит выписки и переносы дат. У оставшихся 30 млн ₽ срок оплаты ещё не наступил.','Пример расчёта'],
['Как работает ИИ-агент','Что поставщик пропустил в цене?',
 'Застройщик запросил 50 окон с доставкой. В предложении поставщика нет стоимости доставки.',
 'Агент сопоставляет заявку с предложением и готовит запрос тарифа. Закупщик проверяет его до отправки.',
 '60 → 20 минут','Работа специалиста в примере. Проверяем и время, и число пропущенных условий.','Пример расчёта'],
['Земельный банк','Какие участки требуют проверки?',
 'В списке из тысяч адресов две похожие записи могут указывать на разные участки.',
 'ИИ помогает собрать данные о климатических рисках. Если адрес совпал дважды, эксперт сверяет границы до покупки.',
 '20 112 объектов','Столько объектов оценила команда. Программу для оценки рисков аналитик создала с помощью ИИ.','Кейс  /  Карта условная'],
['Выбор участка','Куда перенести площадку?',
 'В 9 утра четыре окна из шестнадцати в тени. В проходе между домами ветер идёт прямо на игровую зону.',
 'На модели сравниваем два места. До утверждения генплана инженер проверит ветер по сезонам и освещённость в течение дня.',
 '25 → 1–2 дня','Срок предварительной оценки участка в одном бюро. По утренней схеме нельзя судить о соответствии нормам.','Кейс  /  Схема условная'],
['Коттеджный посёлок','Строить сети сразу на 60 домов?',
 'На дороги и сети для всего посёлка нужно 72 млн ₽. Первые 30 домов можно подключить за 42 млн ₽.',
 'Агент разделяет смету по очередям. Вторая очередь через год стоит ещё 34 млн ₽. Вместе это 76 млн ₽.',
 'Цена отсрочки — 4 млн ₽','Разбивка на очереди оправдана, если за год свободные 30 млн ₽ принесут больше 4 млн ₽ с учётом риска.','Пример расчёта'],
['Цены и остатки','Каким студиям поднять цену?',
 'За месяц продали шесть студий при плане четыре. Причиной могла стать скидка на конкретный этаж.',
 'Из выгрузки CRM агент выбирает похожие квартиры. На части из них проверяем новую цену, остальные оставляем для сравнения.',
 '+160 тыс. ₽ к цене','Тестируем 8,16 млн ₽ вместо 8 млн ₽. Сравниваем цену после скидок и темп заключения договоров.','Пример расчёта'],
['Рабочая документация','Монтаж можно начинать?',
 'На плане воздуховод и кабельный лоток пересекаются. Конфликт подтверждается, только если они занимают один объём.',
 'Модель выявляет пересечение. Агент находит лист и передаёт узел инженеру. Монтаж ждёт согласованную версию.',
 '50 мм пересечения','Проверить отметки до выхода бригады и найти такие же узлы на других этажах.','Демонстрация'],
['Контроль сметы','Удалось сэкономить 28 млн ₽?',
 'В пилоте ИИ нашёл ошибки, которые специально внесли для проверки. Три строки на экране показывают принцип теста.',
 'Закупщик сверяет единицы, объём, доставку и состав работ. Финансист проверяет изменение цены по документам.',
 '28 млн ₽ в тесте','Реальную экономию можно признать после проверки сопоставимой закупки и фактической оплаты.','Кейс  /  Тестовые данные'],
['Полная стоимость закупки','Кто дешевле поставит 50 окон?',
 'В предложении № 10 окна стоят 1,2 млн ₽. С доставкой получается 1,32 млн ₽. У № 25 всё вместе стоит 1,29 млн ₽.',
 'Агент приводит 30 предложений к одной спецификации. Закупщик подтверждает наличие, материал и срок.',
 'Разница 30 тыс. ₽','При одинаковом комплекте и сроке выбираем № 25. Если срок сдвинется, учтём стоимость ожидания.','Пример расчёта'],
['Работа с подрядчиками','Какие ответы можно доверить боту?',
 'Поставщики по-разному учитывают доставку. Если ответить по старой версии заявки, предложения снова придётся пересчитывать.',
 'Бот проверяет редакцию и отвечает по пункту 4.2. Вопрос о продлении торгов вместе с письмом уходит менеджеру.',
 'Проверка по журналу','Отслеживаем время ответа и число исправлений. Если версия спорная, письмо проверяет закупщик.','Демонстрация'],
['График поставок','Стоит ли ускорять поставку?',
 'Монтаж с 13 мая. В письме поставщик подтвердил 16-е. Другой перевозчик готов привезти окна 14-го за доплату 70 тыс. ₽.',
 'Агент сверяет даты с графиком и ставкой бригады. Две оплачиваемые смены по 48 тыс. ₽ обойдутся в 96 тыс. ₽.',
 'При двух сменах +26 тыс. ₽','Если ускорение сбережёт только одну платную смену, ждать дешевле на 22 тыс. ₽.','Пример расчёта'],
['Работа техники','Кто платит за паузу экскаватора?',
 'Камера видит 15 минут без движения. Прораб выясняет, идёт ли перерыв по графику или техника ждёт самосвал.',
 'Если ожидание оплачивается, диспетчер меняет график подачи. На следующих сменах сверяем оплаченные часы.',
 'На 30% меньше пауз','В одном проекте за полгода сократилось число простоев. Экономию на аренде проверяют отдельно.','Кейс  /  Схема работы'],
['Контроль монтажа','Где остановить отделку?',
 'В примере каркас смещён на 30 см. Система совмещает съёмку с проектом и показывает спорный участок.',
 'Инженер проверяет размер до обшивки. Если ошиблись в типовом чертеже, проверяет соседние секции.',
 'Около 7 000 €','Так подрядчик в Берлине оценил переделку одной перегородки, которой удалось избежать.','Кейс  /  Учебный замер'],
['Сроки строительства','На каком этаже встанет бригада?',
 'На четвёртом этаже готовы пять квартир вместо восьми. Завтра в 8 утра туда выходят отделочники.',
 'Съёмка и график дают список трёх квартир для обхода. Прораб проверяет, можно ли перевести людей на готовый участок.',
 'Отстаём на 3 квартиры','В отдельном кейсе объём ручной отчётности сократился на 70%. Срок сдачи отслеживаем по графику.','Пример  /  Данные кейса'],
['Передача домов','Какие дома готовы к приёмке?',
 'В первой очереди 30 домов. По строительным работам готовы 23, но у пяти ещё нет подтверждения проверки подключения воды.',
 'Агент сопоставляет акты по каждому дому. Руководитель направляет инженера к пяти адресам и обновляет план передачи.',
 '18 из 30 домов','Столько прошли обе проверки в примере. Перед передачей служба приёмки сверяет весь комплект документов.','Посёлок  /  Пример'],
['Рекламный бюджет','У кого дешевле заявка, а у кого визит?',
 'Агент связывает каждую заявку с рекламной кампанией и проверяет в CRM, состоялся ли показ.','','10 тыс. ₽ за визит','У кампании А показ вдвое дешевле. До переноса бюджета сравните стоимость договора и маржу.','Пример расчёта'],
['Продажи до старта стройки','Как согласовать фасад до рекламы?',
 'Если фасад меняется после выпуска рекламы, отделу продаж приходится переделывать все ракурсы.',
 'Сначала архитектор сверяет план, высоты и окна. Из принятой версии модели команда получает виды с улицы и из двора.',
 'Одна версия проекта','До запуска кампании сверить изображения с чертежом. Считать стоимость переделок на корпус.','Демонстрация'],
['Выбор квартиры','Видна ли площадка из окна?',
 'Семье важно видеть ребёнка и жить подальше от террасы кафе. Менеджер показывает двор из конкретного окна.',
 'Вид проектный. До показа его сверяют с генпланом следующих очередей, чтобы будущий корпус не закрыл обзор.',
 'Записи на просмотр','Сравните, как часто семьи записываются на просмотр после тура по двору и после обычной презентации.','Квартира № 74  /  Проектный вид'],
['Дистанционная продажа','Как довести тур до встречи?',
 'Покупатель из другого города видит свободные квартиры на фасаде. У квартиры на седьмом этаже два окна выходят во двор.',
 'Из тура он может записаться на просмотр. Менеджер получает номер квартиры и выбранный вариант.',
 '+35% обращений','Результат одного застройщика. Для своего проекта считайте реальные визиты на 100 посетителей сайта.','Кейс  /  Демонстрация записи'],
['Планировка и интерьер','Нужна ли семье ещё одна комната?',
 'На пустом плане трудно решить, поместится ли рабочий стол. Показываем два варианта мебели и поворачиваем камеру внутри.',
 'Менеджер проверяет, подходит ли квартира для работы из дома, и предлагает второй вариант только при необходимости.',
 'Начать с одного типа','Сравнить конверсию в визит для одинаковых планировок с туром и без него.','Демонстрация'],
['Рекламные материалы','Во что обходится кадр для рекламы?',
 'ИИ может обставить пустую квартиру, но при этом изменить размер окна. Редактор сверяет результат с исходным фото.',
 'В каталог попадают только проверенные изображения с пометкой о виртуальной отделке.',
 'Менее 0,10 € за кадр','Цена генерации в одном проекте. Раньше кадр стоил около 50 €. К новой цене добавьте проверку и брак.','Кейс  /  Иллюстрация'],
['Типовые решения','Что проверить до заказа 80 кухонь?',
 'На схеме видно, где находятся розетки, вентиляция и вода. Перенести трубы стоит 18 тыс. ₽, а поменять две секции местами — 3 тыс. ₽.',
 'Согласуйте узел на одной кухне. Для серии важны одинаковые выводы и то, кто по договору оплачивает перенос.',
 'До 1,2 млн ₽ на серию','80 × 15 тыс. ₽ только при одинаковой ошибке во всех кухнях и оплате работ застройщиком.','Пример расчёта'],
['Работа с риелторами','Когда подключать менеджера?',
 'Бот проверяет наличие, объясняет правила и напоминает о сроке закрепления клиента.',
 'Продление или спор об оплате решает Анастасия. Вместе с запросом она получает историю диалога.',
 '90% вопросов','Столько обработал бот в одном проекте. Считайте повторные обращения и минуты менеджера на закрытый вопрос.','Кейс  /  Диалог условный'],
['Расчёт в чате','Зачем отвечать сразу?',
 'Клиент хочет понять, посилен ли платёж за квартиру с двумя спальнями. Помощник узнаёт взнос и срок и сразу показывает расчёт.',
 'Для квартиры за 8 млн ₽ взнос 20% оставляет 6,4 млн ₽ кредита. Параметры на экране условны.',
 'На 61% меньше времени','От обращения до расчёта в бразильском проекте. В своём чате проверьте, сколько клиентов дошли до суммы.','Кейс  /  Учебный расчёт'],
['Контроль разговоров','Как проверить все 5 000 звонков?',
 'Руководители прослушивали до тысячи звонков в месяц. Теперь система ищет спорные реплики во всех разговорах.',
 'Прослушайте случайную выборку звонков с отметками и без них. Посчитайте ложные тревоги и пропущенные ошибки.',
 'Охват от 20% до 100%','В одном отделе анализ распространили на все звонки. Точность оценивают по ручной проверке.','Кейс  /  Охват проверки'],
['Работа с клиентами','Что обещали покупателю?',
 'Один клиент просит перезвонить после шести. Другой спрашивает о показе вечером, но менеджер не предлагает время.',
 'Агент предлагает задачу и отмечает фразу для разбора. Руководитель проверяет запись и сравнивает долю визитов после обучения.',
 'Звонок ≠ показ','Для встречи нужно согласовать время. В CRM отдельно отмечают, пришёл ли клиент.','Два примера диалогов'],
['Экономика продаж','Чего стоят ещё 20 записей?',
 'На тысячу заявок приходилось 200 записей. Предположим, стало 220. При явке 70% это ещё 14 встреч.',
 'Если 10% встреч заканчиваются сделкой, в среднем добавятся 1,4 продажи. Примем маржинальный доход за 1 млн ₽ на сделку.',
 'Ожидание 1,4 млн ₽','При конверсии из визита в сделку 5% останется 700 тыс. ₽. В обоих сценариях ещё нужно вычесть затраты на систему.','Пример расчёта'],
['Управленческий учёт','Почему не сходятся остатки?',
 'В южном корпусе по отчёту свободна 61 квартира, в CRM их 63. После выгрузки сняли две брони.',
 'Агент показывает время обновления и спорные строки. Экономист сверяет документы на одну дату до возврата квартир в продажу.',
 'С 6–8 до 2 дней','Так сократился срок подготовки отчёта у одного застройщика. У себя измеряйте ещё и число ошибок в остатках.','Кейс  /  Пример сверки'],
['Управление портфелем','Что должен решить собственник?',
 'Собственнику нужны вопросы, где превышен лимит директора проекта или затронуты несколько площадок.','','Один ответственный','На каждый вопрос назначить руководителя и срок. Диспетчерские задачи остаются на объектах.','Модель портфеля'],
['Выбор первого проекта','Где сначала проверить пользу ИИ?',
 'Сравним три идеи по доступности исходных данных, возможности проверить результат и цене ошибки.','','Начать со смет','Есть исходные предложения, договоры и платежи. На время проверки агент только читает копии документов.','Пример выбора'],
['Экономика закупок','Сколько сэкономили благодаря ИИ?',
 'Сравниваем работу отдела с помощником и без него на одних документах. Каждую корректировку сверяем с оплатой.','','Экономия 180 тыс. ₽','Это дополнительное снижение закупочной цены в примере. До расчёта прибыли вычтите расходы на проверку.','Пример одной закупки'],
['Окупаемость','Когда ИИ окупится за год?',
 '120 млн ₽ проверенных закупок. Разработка стоит 300 тыс. ₽. Сопровождение и проверка стоят 25 тыс. ₽ в месяц.','','Порог 0,5%','Чтобы покрыть расходы, за год нужно сберечь 600 тыс. ₽ при том же объёме, комплектации и сроках.','Пример расчёта'],
['Проверка гипотезы','Что решить через 30 дней?',
 'Закупщик ведёт пилот, финансист проверяет эффект. Заказы и платежи подтверждают только сотрудники.','','Решение на 30-й день','Если оплаты ещё не прошли, продлите наблюдение. При критическом пропуске остановите запуск и разберите причину.','План пилота'],
['','Какую закупку проверим первой?']
];

;
(()=>{
'use strict';
const V=window.Visuals, A=window.asset;
const q=(r,k)=>r.querySelector('.es'+k),clamp=x=>Math.max(0,Math.min(1,x)),smooth=(v,b,e)=>{const t=clamp((v-b)/(e-b));return t*t*(3-2*t)}, lerp=(a,b,t)=>a+(b-a)*t;
const same=(el,s)=>{if(el.dataset.x!==s){el.innerHTML=s;el.dataset.x=s}};
const photo=(k,x,y,extra='')=>'<div class="esPhoto es'+k+'" style="background-image:url(&quot;'+A('arch')+'&quot;);background-position:'+x+'% '+y+'%">'+extra+'</div>';
const tag=(txt)=>'<div class="esTag">'+txt+'</div>';
const cap=()=>'<div class="esCap"></div>';
const glass=(r,a,b,t=1)=>{const el=q(r,'Cap');same(el,'<div>'+a+'</div><span>'+b+'</span>');el.style.opacity=t;el.style.transform='translateY('+((1-t)*14)+'px)'};
const REP=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const pin=(x,y,txt,side='right')=>'<div class="esPin '+(side==='left'?'esLeft':'')+'" style="left:'+x+'%;top:'+y+'%"><i></i><span>'+txt+'</span></div>';
const icon=(d,size=27)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
const sun=icon('<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>');
const wind=icon('<path d="M2 12H18a3 3 0 1 0-3-3M3 8H9a2.5 2.5 0 1 0-2.5-2.5M5 16h10a2.5 2.5 0 1 1-2.5 2.5"/>');
const fileIcon=icon('<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h8M12 12v7"/>');
const arr=icon('<path d="M4 12h16M14 6l6 6-6 6"/>');
const blocks=[[-24,-26,48,12,32],[-30,-9,12,25,24],[18,-9,12,25,20]];
let tex,trees;
function resources(){
 if(tex)return;
 const img=new Image();img.src=A('arch');tex=img;
 // Rendered tree canopies shared by both views, with deterministic sunlight.
 let seed=3218;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 trees=Array.from({length:6},(_,j)=>{
   let c=document.createElement('canvas');c.width=116;c.height=144;let u=c.getContext('2d');
   u.strokeStyle='#645346';u.lineWidth=5;u.beginPath();u.moveTo(58,139);u.lineTo(59,65);u.stroke();
   for(let n=0;n<520;n++){
     const a=rand()*Math.PI*2,r=Math.sqrt(rand()),dx=r*Math.cos(a),dy=r*Math.sin(a),x=57+dx*(40+j%2*6),y=59+dy*(45+j%3*3),tint=31+14*dx-18*dy+rand()*16-r*8;
     u.fillStyle='hsl('+(70+j*4+rand()*12)+' 33% '+tint+'%)';u.beginPath();u.arc(x,y,rand()*6+2,0,Math.PI*2);u.fill();
   }
   return c;
 });
}
const treesAt=[[-28,-17,5],[-30,-21,4],[-26,-15,6],[29,-13,4],[28,-19,6],[31,16,6],[26,19,5],[23,20,6],[19,22,5],[27,25,7],[-30,20,6],[-27,23,5],[-24,20,6],[-19,20,4],[-21,24,5],[-16,24,7],[-13,-10,4],[-10,-8,6],[-15,1,5],[14,-9,5],[8,-10,5],[11,-8,4],[14,12,5],[12,15,4],[14,17,4],[-14,14,4],[-11,15,4],[-13,20,5],[-7,25,4],[3,25,5]];
function model(root,t,land){
 resources();const el=q(root,'Frame'),ctx=el.getContext('2d');
 if(el.last!=null&&t>el.last&&t-el.last<.033)return;el.last=t;
 const rise=land?1:smooth(t,4.8,8),sw=smooth(t,7,8.7),shift=smooth(t,11.2,13.5),sunny=land?1-sw:0;
 const yaw=land?lerp(-.09,.50,sw)+Math.sin(t*.31)*.06:lerp(0,-.47,smooth(t,3.75,6.8))+1.04*smooth(t,6.8,13.1);
 const tilt=land?lerp(.32,.72,sw):lerp(Math.PI/2,.45,smooth(t,3.8,7.9))+.08*Math.sin(t);
 const b=Math.sin(yaw),a=Math.cos(yaw),c=Math.cos(tilt),d=Math.sin(tilt);
 const z=land?lerp(17,8.3,sw):lerp(8,9.5,smooth(t,4,8))*(1+.2*smooth(t,11.4,13.6));
 const origin=land?lerp(670,440,sw):lerp(350,430,smooth(t,4,8));
 const p=(x,f,h=0)=>[470+(a*x-b*f)*z,origin+((b*x+a*f)*d-h*c)*z];
 const ar=(pts,fill,stroke,w=1,closed=true)=>{ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));if(closed)ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}};
 const sq=(x,f,w,l,h=0)=>[p(x,f,h),p(x+w,f,h),p(x+w,f+l,h),p(x,f+l,h)];
 const drawTex=(xy,X,Y,w,l,img,sx,sy,sw,sh)=>{ctx.save();ctx.transform((X[0]-xy[0])/w,(X[1]-xy[1])/w,(Y[0]-xy[0])/l,(Y[1]-xy[1])/l,...xy);ctx.drawImage(img,sx,sy,sw,sh,0,0,w,l);ctx.restore()};
 const circle=(x,f,rad,color)=>{ctx.beginPath();ctx.ellipse(...p(x,f),rad*z,rad*z*d,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()};
 const dot=(xy,rad,color)=>{ctx.beginPath();ctx.arc(...xy,rad,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()};
 const line=(pts,col,w=1)=>ar(pts,null,col,w,false);
 ctx.setTransform(1.5,0,0,1.5,0,0);ctx.clearRect(0,0,940,720);ctx.lineJoin='round';
 const box=(x,f,w,l,h,H,top,front,side,border=null)=>{
    const tt=sq(x,f,w,l,H),bt=sq(x,f,w,l,h),si=b>=0?1:0;
    ar([tt[3],tt[2],bt[2],bt[3]],front,border);ar([tt[si],tt[si+2-si*2+1],bt[si+2-si*2+1],bt[si]],side,border);ar(tt,top,border);
 };
 // Single model in world space, from the roof plan through to the final orbit.
 ctx.save();ctx.globalAlpha=.11;
 for (let j=-100;j<=100;j+=5){line([p(-110,j,-2),p(110,j,-2)],'#b9d2de');line([p(j,-110,-2),p(j,110,-2)],'#b9d2de')}
 ctx.restore();
 const fade=land?1:smooth(t,4.4,6.4);
 ctx.save();ctx.shadowColor='rgba(0,0,0,.61)';ctx.shadowBlur=36;ctx.shadowOffsetY=30;
 ar(sq(-34,-30,68,60,-1.8),'#0c161e');ctx.restore();
 box(-34,-30,68,60,-1.8,0,'#c4c2ad','#65696b','#545e67','#b0bdc3');
 const lawn=ctx.createLinearGradient(...p(-33,-25),...p(27,21));lawn.addColorStop(0,'#677d58');lawn.addColorStop(.42,'#a2aa73');lawn.addColorStop(1,'#86a664');
 ar(sq(-33,-29,66,58),lawn);
 ctx.save();ctx.globalAlpha=.22;
 for(let i=-29;i<29;i+=2)ar(sq(-33,i,66,1),'#708457');
 ctx.restore();
 const paths=[[[-33,-11],[33,-11]],[[-33,18],[33,18]],[[-16,-11],[-16,25]],[[16,-11],[16,25]],[[0,-14],[0,28]]];
 paths.forEach(pts=>{line(pts.map(x=>p(...x)),'#78695173',z*2.22);line(pts.map(x=>p(...x)),'#dfd7c5',z*2.03)});
 ctx.save();ctx.setLineDash([1,z*1.14]);paths.forEach(pts=>line(pts.map(x=>p(...x)),'#9389784a',z*1.96));ctx.restore();
 const loop=Array.from({length:65},(_,i)=>p(13*Math.cos(i*Math.PI/32),4+8*Math.sin(i*Math.PI/32)));
 line(loop,'#796f51',z*1.84);line(loop,'#e3d6c4',z*1.67);
 const playX=land?lerp(-5,9,shift):-7,playF=land?lerp(3,1,shift):4;
 circle(playX,playF,4.25,'#c39561');circle(playX,playF,3.6,'#edc78e');
 ctx.save();ar(sq(-34,-30,68,60));ctx.clip();blocks.forEach(([x,f,w,l,H])=>{
    const v=H*rise;ar([p(x,f),p(x+w,f),p(x+w,f+l),p(x+w-v*.35,f+l+v*.23),p(x-v*.35,f+l+v*.23),p(x-v*.35,f+v*.23)],'rgba(15,24,33,.22)');
    ctx.save();ctx.shadowColor='rgba(23,18,12,.7)';ctx.shadowBlur=z*2.2*rise;
    ar(sq(x-.6,f-.3,w+1.2,l+1.2),'#dacfc3');ctx.restore();
 });
 ctx.restore();const stack=[];
 // Benches, ground planting and scaled play equipment occupy the moving courtyard.
 [[7,12.4],[6,16.1],[-9,16.1],[22,19.5],[-24,19.6],[-8,-2.8]].forEach(([x,f])=>stack.push([b*x+a*f,()=>{
   ctx.save();ctx.globalAlpha=fade;
   ar(sq(x-.35,f+.15,2.63,1.02),'#1b271d5f');
   box(x,f,2.5,.66,.08,.45,'#d5a573','#654631','#a16f40');
   box(x,f,2.5,.10,.45,.86,'#f8ce90','#b88151','#8c6755');ctx.restore();
 }]));
 [[-7.2,18],[3.1,18],[8.2,-11],[-11.6,-11],[0,14],[15.7,7.5]].forEach(([x,f],j)=>stack.push([b*x+a*f,()=>{
   ctx.save();ctx.globalAlpha=fade;const h=1.53;
   line([p(x,f),p(x-.38,f+.25)],'#2633238c',z*.35);
   line([p(x-.11,f),p(x,f,.74),p(x+.19,f)],'#273644',z*.16);
   line([p(x,f,.68),p(x,f,h-.35)],['#943e26','#ece4cd','#55616e'][j%3],z*.39);
   dot(p(x,f,h-.08),z*.17,'#573f35');ctx.restore();
 }]));
 stack.push([b*playX+a*playF,()=>{
   ctx.save();ctx.globalAlpha=fade;const x=playX-.95,f=playF-.77;
   ar(sq(x-.53,f+.37,1.95,2),'#4b3a3242');
   for(let dx=0;dx<2;dx++)for(let dz=0;dz<2;dz++)line([p(x+dx*1.45,f+dz*1.45),p(x+dx*1.45,f+dz*1.45,2.68)],'#7d5032',z*.14);
   box(x,f,1.45,1.45,1.17,1.31,'#b9865f','#89512c','#be7849');
   const roof=sq(x-.12,f-.12,1.69,1.69,2.7);
   const peak=p(x+.73,f+.73,3.47);
   ar([peak,roof[2],roof[3]],'#cc7845');ar([peak,roof[0],roof[1]],'#dfa96d');
   ar([peak,roof[0],roof[3]],'#e1b485');ar([peak,roof[1],roof[2]],'#97512c');
   ar([p(x+.46,f+1.45,1.32),p(x+1.16,f+1.45,1.32),p(x+1.16,f+3.15,.21),p(x+.46,f+3.15,.21)],'#c7d1d1','#edf5f4',.5);ctx.restore();
 }]);
 treesAt.forEach(([x,f,H],i)=>{
    ctx.save();ctx.globalAlpha=fade;circle(x-1.1,f+.2,H*.56,'#25352450');ctx.restore();
    stack.push([b*x+a*f,()=>{ctx.save();ctx.globalAlpha=fade;const [X,Y]=p(x,f),ww=H*z*.95;ctx.drawImage(trees[i%6],X-ww*.5,Y-ww*1.1,ww,ww*1.16);ctx.restore()}]);
 });
 blocks.forEach(([x,f,w,l,H],i)=>{
   stack.push([(x+w/2)*b+(f+l/2)*a,()=>{
     const h=H*(land?1:smooth(t,4.7+.38*i,7.75+.38*i)),top=sq(x,f,w,l,h),bottom=sq(x,f,w,l);
     const face=(u,v,W,dark)=>{
       const pts=[top[u],top[v],bottom[v],bottom[u]];ar(pts,'#b8b8ad');
       if(h>.02&&tex.naturalWidth){
          const width=W===48?699:W===25?365:220, height=H===32?380:H===24?295:237;
          const rr=Math.max(.3,h/H*height);
          drawTex(top[u],top[v],bottom[u],width,rr,tex,801,433-rr,width,rr);
       }
       if(h>2){
         const tint=ctx.createLinearGradient(...top[u],...bottom[u]);
         tint.addColorStop(0,'#101a2430');tint.addColorStop(.19,'#dfe5f406');tint.addColorStop(.64,'#44321e02');tint.addColorStop(1,'#1724356f');ar(pts,tint);
       }
       ar(pts,dark?'rgba(32,45,63,.32)':'rgba(251,222,162,.06)','#d5c8b793',.7);
       if(land&&i===0&&u===3&&sunny>0){
         ctx.save();ctx.globalAlpha=.93*sunny;
         const fx=x+13.7,fy=h-5.35;
         ar([p(fx,f+l,fy),p(fx+20.6,f+l,fy),p(fx+20.6,f+l,fy-12.75),p(fx,f+l,fy-12.75)],'#15273659','#ffffffe8',1.4);
         for(let j=0;j<16;j++){
           const X=x+14.78+(j%4)*4.71,Y=h-6.47-Math.floor(j/4)*2.68;
           const pts2=[p(X,f+l,Y),p(X+3.84,f+l,Y),p(X+3.84,f+l,Y-2.21),p(X,f+l,Y-2.21)];
           const shade=j>=12;
           ar(pts2,shade?'#4976b8ec':'#ffb12ad9',shade?'#b1d6ff':'#ffe79c',1.8);
         }
         ctx.restore();
       }
     };
     face(3,2,w,false);
     if(Math.abs(b)>.0008)b>0?face(2,1,l,true):face(0,3,l,true);
     ar(top,'#d6cfbd','#efe8d6',1.6);
     const roofGrad=ctx.createLinearGradient(...top[0],...top[2]);
     roofGrad.addColorStop(0,'#80878b');roofGrad.addColorStop(.68,'#a2acae');roofGrad.addColorStop(1,'#7d898b');
     ar(sq(x+.65,f+.65,w-1.3,l-1.3,h),roofGrad,'#7d7d7d');
     for(let j=1.5;j<w-1;j+=2)line([p(x+j,f+.85,h),p(x+j,f+l-.85,h)],'#e5e5df70',.52);
     for(let j=1.5;j<l-1;j+=2)line([p(x+.85,f+j,h),p(x+w-.85,f+j,h)],'#797d7e',.65);
     const ex=x+w/2,ef=f+l/2;
     ar(sq(ex-w*.16-.78,ef-l*.16+.35,w*.32,l*.32,h),'#20263188');
     box(ex-w*.16,ef-l*.16,w*.32,l*.32,h,h+rise*1.64,'#c8cbbe','#c4b599','#696c69');
     for(let m=0;m<4;m++){
        let X=ex-w*.3+(w>l?m*2.2:0),F=ef-l*.30+(w>l?0:m*2.4);
        box(X,F,1.32,1.32,h,h+rise*.78,'#ece3ce','#acaa9a','#5f686e');dot(p(X+.66,F+.66,h+rise*.78),z*.35,'#575e61');
     }
     if(!land&&t<9.5){ctx.save();ctx.globalAlpha=(1-smooth(t,7.2,9.5))*.8;ar(top,null,'#fff5d0',1.6);top.forEach((q,j)=>line([q,bottom[j]],'#ffffed',1.3));ctx.restore()}
   }]);
 });
 stack.sort((a,b)=>a[0]-b[0]).forEach(x=>x[1]());
 if(land&&sunny>.01){
    ctx.save();ctx.globalAlpha=sunny;
    let X=833+22*Math.sin(t*.51),Y=161-30*Math.sin(.43*t);
    const glow=ctx.createRadialGradient(X,Y,0,X,Y,135);glow.addColorStop(0,'#ffeb9c');glow.addColorStop(.19,'#ffbd5460');glow.addColorStop(1,'#ffbd5400');
    dot([X,Y],135,glow);dot([X,Y],17,'#fff4cb');
    ctx.setLineDash([7,8]);ctx.lineDashOffset=-t*32;
    for(let j=0;j<3;j++)line([[X-16,Y+14],p(10.64,-14,24.26-j*2.7)],'#fff0aaeb',1.6);
    ctx.restore();
 }
 if(land&&sw>.001){
   ctx.save();ctx.globalAlpha=sw;
   for(let j=0;j<6;j++){
     const n=j*1.6-5;
     const stream=Array.from({length:61},(_,i)=>{let f=-12+i*.7,x=-5+n*(1+.2*Math.sin(f*.28))+Math.sin(f/8)*2;return p(x,f,1.2)});
     line(stream,'#c2f6ff47',2);
     ctx.setLineDash([22,34]);ctx.lineDashOffset=t*68+j*4;line(stream,'#cdffff',2.2);ctx.setLineDash([]);
     if(j%2===1){const j0=Math.floor(3+(t*12)%51);const [X,Y]=stream[j0],[xx,yy]=stream[j0+2];ctx.save();ctx.translate(X,Y);ctx.rotate(Math.atan2(Y-yy,X-xx));ar([[9,0],[-5,-5],[-1,0],[-5,5]],'#deffff');ctx.restore()}
   }
   if(shift>.08){
    const from=p(-5,3),to=p(playX,playF);ctx.save();ctx.globalAlpha=shift;
    ctx.setLineDash([6,5]);ctx.strokeStyle='#ffe0b0';ctx.lineWidth=2.8;
    ctx.beginPath();ctx.arc(from[0],from[1],24,0,6.283);ctx.stroke();line([from,to],'#fff4c8',2.4);ctx.setLineDash([]);
    ctx.fillStyle='#182638eb';ctx.beginPath();ctx.roundRect(from[0]-63,from[1]+24,99,36,16);ctx.fill();
    ctx.fillStyle='white';ctx.font='bold 19px Arial';ctx.fillText('Было',from[0]-41,from[1]+48);ctx.restore()}
   const pt=p(playX,playF),co=shift>.7?'#a6ffbe':'#ffe29b';
   for(let j=0;j<2;j++){const f=(t*.6+j*.5)%1;ctx.globalAlpha=sw*(1-f);dot(pt,12+f*36,co)}
   ctx.globalAlpha=sw;dot(pt,9,'white');dot(pt,6,shift>.7?'#2f995e':'#ea863a');
   const X=pt[0]+37,Y=pt[1]-92;line([pt,[pt[0],Y],[X,Y]],'#fff',2);
   ctx.beginPath();ctx.roundRect(X-2,Y-22,151,44,22);ctx.fillStyle='rgba(14,26,37,.91)';ctx.fill();ctx.font='600 20px Arial';ctx.fillStyle='#fff';ctx.fillText(shift>.85?'Новый план':'Площадка',X+16,Y+7);ctx.restore();
 }
}
const canvas='<canvas width="1410" height="1080" class="esFrame"></canvas>';
V[4]={duration:18,html:()=>'<div class="esPane es4">'+canvas+tag('')+'<div class="esStats"></div>'+cap()+'</div>',tick:(r,t)=>{
 model(r,t,true);
 const s=t<7.9?0:t<12.2?1:2;
 same(q(r,'Tag'),s===0?sun+' Освещение · 09:00':wind+' Ветер во дворе');
 same(q(r,'Stats'),s===0?'<span><i></i>12 окон на солнце</span><span><i></i>4 в тени</span>':'');
 q(r,'Stats').style.opacity=s?0:1-smooth(t,7,7.8);
 const d=[['Утреннее солнце в 12 из 16 окон','На схеме видно, какие окна соседний корпус оставляет в тени.'],['Ветер проходит через игровую зону','Линии показывают поток воздуха между корпусами.'],['За корпусом ветер слабее','Сдвигаем площадку туда, где детям будет комфортнее играть.']][s];
 glass(r,...d,1-Math.max(1-smooth(Math.abs(7.9-t),0,.45),1-smooth(Math.abs(12.2-t),0,.45)));
}};
const units=[0,1,0,0,0,0,2,1,2,0,0,0,1,0,1,0,0,2,0,1,1,0,2,0];
const costs=t=>t<3.4?['Сверяем статусы 24 студий','В одном файле видны продажи, брони и свободные квартиры.']:t<8.4?['6 договоров при плане 4','Продажи на 50% выше плана. Ещё 4 брони считаем отдельно.']:['8 млн ₽ '+arr+' 8,16 млн ₽ <b>+2%</b>','Из 14 свободных студий выбрали четыре для проверки цены.'];
V[5]={duration:15,html:()=>'<div class="esPane es5">'+
  photo('Tower',100,0)+
  '<div class="esSheet"><div class="esImport">'+fileIcon+' Студии за месяц.xlsx</div>'+arr+'<div class="esHead">24 студии</div></div>'+
  '<div class="esMatrix">'+units.map((x,i)=>'<div class="esUnit esState'+x+'"><span>'+({0:'',1:'✓',2:'◷'})[x]+'</span></div>').join('')+'<div class="esScan"></div></div>'+
  '<div class="esCounts"><span><i></i>Продано <strong>6</strong></span><span><i></i>Бронь <strong>4</strong></span><span><i></i>Свободно <strong>14</strong></span></div>'+cap()+'</div>',tick:(r,t)=>{
  const P=smooth(t,.15,3.4);
  const row=q(r,'Scan');row.style.top=P*100+'%';row.style.opacity=1-smooth(t,3,3.5);
  r.querySelectorAll('.esUnit').forEach((node,i)=>{
    const a=smooth(P,(i/24)*.88,(i/24)*.88+.1);
    node.style.opacity=a;node.style.transform='scale('+(.82+.18*a)+')';
    const test=t>8.35&&[5,11,15,21].includes(i)&&units[i]===0;
    node.classList.toggle('esTest',test);
    if(units[i]===0)node.firstElementChild.textContent=test?'Тест':'';
    if(units[i]===0)node.style.outlineColor='rgba(255,255,255,'+smooth(t,8.4,9.3)*(.9+.1*Math.sin(t*2.5))+')';
  });
  q(r,'Counts').style.opacity=.5+.5*P;
  q(r,'Sheet').style.transform='translateY('+(-8+8*smooth(t,0,.56))+'px)';
  same(q(r,'Head'),t<3.4?'24 студии':t<8.4?'150% плана':'Проверка цены');
  glass(r,...costs(t),smooth(Math.min(Math.abs(t-3.4),Math.abs(t-8.4)),0,.37));
}};
// The elevation and plan use the same building dimensions as the 3D camera.
const blueprint=()=>{
 const garden=treesAt.map(([x,y,h])=>'<circle cx="'+(x*6)+'" cy="'+(y*6)+'" r="'+(h*2.3)+'"/>').join('');
 const roofs=blocks.map(([x,y,w,h])=>'<g transform="translate('+x*6+' '+y*6+')"><rect width="'+w*6+'" height="'+h*6+'" fill="#fbfaf8" stroke-width="2"/><rect x="5" y="5" width="'+(w*6-10)+'" height="'+(h*6-10)+'"/><rect x="'+w*2+'" y="'+h*2+'" width="'+w*2+'" height="'+h*2+'"/>'+REP(4,j=>'<rect x="'+(w>h?24+j*14:11)+'" y="'+(w>h?13:24+j*14)+'" width="7" height="7"/>')+'</g>').join('');
 const elevation=REP(12,i=>'<g transform="translate(0 '+i*18+')"><path d="M-169 0h338v17h-338Z" fill="#fff"/>'+REP(8,j=>'<g transform="translate('+(-164+j*42)+' 2)"><rect width="29" height="13" fill="#e0e6e7"/><path d="M9 0v13m10 0V0M0 10h29"/></g>')+'</g>');
 return '<div class="esPlan"><svg viewBox="0 0 940 720" width="940" height="720" fill="none" stroke="#42505c" stroke-width="1">'+
 '<g class="esTop" transform="translate(250 320)"><path d="M-209-201h418M-204-211v25M204-211v25M-209-196l10-10M199-196l10-10"/><rect x="-204" y="-180" width="408" height="360" stroke-width="2"/><rect x="-198" y="-174" width="396" height="348" stroke-dasharray="4 3"/><g stroke="#84978b">'+garden+'</g><g stroke="#90968b" stroke-width="7"><path d="M-198-66h396M-198 108h396M-96-66v216M96-66v216M0-84v252"/><ellipse cx="0" cy="24" rx="78" ry="48"/></g><circle cx="-42" cy="24" r="24"/>'+roofs+'</g>'+
 '<g class="esElev" transform="translate(690 224)"><path d="M-190 216h390M-170-5h340v5h-340Z M-53-5v-12h106v12M169 0h39M200-5v226M195 5l10-10M195 221l10-10 M-176 236h353M-170 227v19m340 0v-19"/>'+elevation+'<path fill="#bbc9d1" d="M-19 195h38v21h-38ZM0 195v21M-25 195v-3h50v3Z"/></g></svg>'+
 '<div class="esLabels"><span>План участка</span><span>Фасад корпуса</span></div></div>';
};
V[6]={duration:18.5,html:()=>'<div class="esPane es6">'+canvas+blueprint()+photo('Street',0,0)+tag('')+cap()+'</div>',tick:(r,t)=>{
 const p=smooth(t,3.4,4.9),end=smooth(t,12.3,13.9),st=t<4.2?0:t<8?1:t<13?2:3;
 if(t<14.2)model(r,t,false);
 const tagEl=q(r,'Tag');same(tagEl,['01　Чертежи','02　Сборка модели','03　Облёт квартала','04　Вид с улицы'][st]);
 const ep=q(r,'Plan'),ev=q(r,'Elev');
 ep.style.opacity=1-p;
 const tilt=smooth(t,2.7,4.6);
 q(r,'Top').setAttribute('transform','translate('+(250+220*tilt)+' '+(320+30*tilt)+') scale('+(1+tilt/3)+')');
 ev.style.opacity=1-smooth(t,2.8,3.6);q(r,'Labels').style.opacity=ev.style.opacity;
 ev.style.clipPath='inset(0 '+(1-smooth(t,.3,2))*100+'% 0 0)';
 q(r,'Street').style.opacity=end;q(r,'Street').style.transform='scale('+(1.01+.15*smooth(t,12,18.5))+')';
 const data=[['Два чертежа одного объекта','На плане видно, где стоят корпуса. На фасаде видны окна и этажи.'],['Из плана вырастают три корпуса','Высоты и этажность задаёт архитектор по проекту.'],['Как выглядит двор с разных сторон','Поворачиваем модель, чтобы увидеть, какие окна выходят во двор.'],['Так фасад увидит прохожий','Для сайта и буклета оставляем крупный план отделки и подсветки.']][st];
 glass(r,...data,smooth(Math.min(Math.abs(t-4.2),Math.abs(t-8),Math.abs(t-13)),0,.46));
}};
V[7]={duration:19.5,html:()=>'<div class="esPane es7">'+
 photo('StreetWide',100,100,'<svg class="esPath" viewBox="0 0 940 720" preserveAspectRatio="none" fill="none" stroke="#ffdf9d" stroke-width="6" stroke-linecap="round"><path pathLength="100" stroke-dasharray="100 100" d="M 428 262 C 534 337 741 312 655 398 C 612 438 566 429 566 494 S 585 546 566 594"/></svg>'+pin(63.7,58,'Дорожка во дворе','left'))+
 photo('Children',0,100,pin(22,44,'Детский городок')+pin(87,66,'Место для чтения','left'))+tag('')+cap()+'</div>',tick:(r,t)=>{
 const wide=q(r,'StreetWide'),kids=q(r,'Children'),path=q(r,'Path').firstElementChild;
 const s=t<6.1?0:t<12.6?1:2,p=smooth(t,5.2,6.9),move=smooth(t,10,14.8);
 wide.style.transform='scale('+(1.013+.2*smooth(t,0,7))+')';wide.style.transformOrigin='60% 48%';
 path.setAttribute('stroke-dashoffset',100-100*smooth(t,.64,4.3));
 wide.querySelector('.esPin').style.opacity=smooth(t,.7,1.4)*(1-p);
 kids.style.opacity=p;kids.style.transform='translate('+(107-move*305)+'px,'+(-60*move)+'px) scale('+(1.30+.028*Math.sin(t*.4))+')';
 const pins=kids.querySelectorAll('.esPin');
 pins[0].style.opacity=smooth(t,6.1,7.2)*(1-smooth(t,11.3,12.3));pins[1].style.opacity=smooth(t,12.7,13.8);
 same(q(r,'Tag'),['01　Прогулка','02　Игры','03　Отдых'][s]);
 const copy=[['Вид на двор из квартиры','Вдоль зелёных клумб удобно пройти с коляской.'],['Детская площадка рядом с домом','Родители видят горку и сетку со скамьи у площадки.'],['Место для чтения в тени деревьев','Зелень отделяет место отдыха от игровой зоны.']][s];
 glass(r,...copy,smooth(Math.min(Math.abs(t-6.1),Math.abs(t-12.6)),0,.45));
}};
})();

;
;(()=>{
  const V=window.Visuals;
  const paths={
    doc:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z M14 2v6h6 M8 12h8 M8 16h6',
    check:'M4 12l5 5L20 6',star:'M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z',alert:'M12 7v6m0 4v.1M12 2a10 10 0 1 0 .001 0',
    find:'M10 3a7 7 0 1 0 .1 0 M15 15l6 6',send:'M20.5 3.5L3 10.5l7 3 3 7 7.5-17Zm-10.5 10 6-6',
    mail:'M4 5H20q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2Zm-1 2 9 6 9-6',
    chart:'M3 3v18h18M8 17v-6m5 6V6m5 11V9',clock:'M12 2a10 10 0 1 0 .01 0 M12 7v5l4 2',
    calendar:'M4 4h16q1 0 1 1v15q0 1-1 1H4q-1 0-1-1V5q0-1 1-1ZM8 2v5m8-5v5M3 10h18',
    back:'M4 11l5-5M4 11l5 5M4 11h10a6 6 0 0 1 6 6',
    grid:'M3 3h18v18H3zM3 9h18M3 15h18M10 3v18',
    fit:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5M8 12h8',
    more:'M5 12h.1M12 12h.1M19 12h.1',
    arrow:'M3 12h18m-6-6 6 6-6 6',down:'M6 9l6 6 6-6',
    tray:'M2 14h6l2 3h4l2-3h6M2 14l4-9h12l4 9v5H2z'
  };
  function i(key,w=24){return '<svg class="fqi" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(key==='more'?4:1.8)+'"><path d="'+paths[key]+'"/></svg>'}
  const n=v=>(''+v).replace(/\B(?=(\d{3})+(?!\d))/g,' '), clamp=v=>Math.max(0,Math.min(1,v)),
    p=(t,start,len=.6)=>clamp((t-start)/len),
    ease=k=>k*k*(3-2*k), pop=k=>1-(1-k)**4,
    dots='<div class="fqdots"><b></b><b></b><b></b></div>',
    mark=(k='star')=>'<span class="fqmark">'+i(k,32)+'</span>',
    xls='<span class="fqxls">X</span>',
    chip=(name,str)=>'<div class="fqchip">'+i(name,20)+str+'</div>';
  function paint(elem,alpha,tr=''){elem.style.opacity=alpha;elem.style.transform=tr}
  function rise(elem,k,h=30){paint(elem,Math.min(1,k*2),'translate3d(0,'+h*(1-pop(k))+'px,0)')}
  function change(elem,v){if(elem.textContent!==''+v)elem.textContent=v}
  function swap(elem,idx){if(elem.dataset.sel!==''+idx){elem.dataset.sel=idx; Array.from(elem.children).forEach((e,j)=>{e.hidden=j!==idx})}}
  function make(num,seconds,html,draw){
    let last,nodes,ids;
    V[num]={duration:seconds,html:()=>'<div class="fq fq'+num+'">'+html()+'</div>',tick(root,t){
      const box=root.firstElementChild;
      if(box!==last){last=box;nodes={};ids={}}
      draw(t,sel=>nodes[sel]||(nodes[sel]=box.querySelector('.fq'+sel)),sel=>ids[sel]||(ids[sel]=[...box.querySelectorAll('.fq'+sel)]));
    }};
  }
  make(3,15,()=>`
    <div class="fq3half"></div>
    <div class="fqtop">${mark('fit')}Сверка документов <span class="fqsp"></span>${chip('doc','2 файла')}</div>
    ${[0,1].map(j=>`<div class="fqpaper fqfile${j}">
      <div class="fqfilehead">${j?xls:'<b class="fqpdf">PDF</b>'}<span>${j?'Предложение.xlsx':'Заявка № 17.pdf'}</span></div>
      <div class="fqfiletitle">${j?'Поставщик № 10':'Требования'}</div>
      <div class="fq3desc">Корпус 2　·　Секция А</div>
      ${['Оконные блоки','Стеклопакет','Доставка'].map((a,k)=>`<div class="fqitem"><span>${a}</span><strong>${['50 шт.','2 камеры',j?'Отдельно':'В цене'][k]}</strong></div>`).join('')}
      <div class="fqscan"></div>
    </div>`).join('')}
    <div class="fq3status">
      <div>${mark('find')}<div><strong>Сверяем состав заказа</strong><small>Количество, комплектация, доставка</small></div></div>
      <div>${mark('alert')}<div><strong>В цене нет доставки</strong><small>Закупщик проверит запрос цены до стройплощадки</small></div></div>
    </div>`,(t,$,$$)=>{
      $$('paper').forEach((q,j)=>{const k=pop(p(t,.1+j*.27,1.15));paint(q,Math.min(1,k*1.8),`translate3d(${(j?1:-1)*(1-k)*70}px,${(1-k)*65}px,0) rotate(${(j?1:-1)*(1-k)*9}deg)`)});
      $$('item').forEach((q,j)=>q.classList.toggle('fqon', t>3.7+(j%3)*1.12));
      $$('scan').forEach(q=>paint(q,p(t,1.15,.45)*(1-p(t,6.15,.65)),`translateY(${p(t,1.15,5.5)*378}px)`));
      swap($('3status'),+(t>=6.1));rise($('3status'),p(t,t>=6.1?6.1:1.1,.85));
    });
  const goods=['Профиль стоечный','Анкер 10 × 120','Труба ПНД','Кабель ВВГ','Сетка кладочная','Плиты утеплителя','Штукатурка','Уголок стальной','Дюбель фасадный','Клей плиточный','Грунтовка','Фанера 18 мм','Стеклопакет','Пена монтажная','Гипсокартон','Профиль угловой','Кронштейн','Блок стеновой','Кирпич рядовой','Шпаклёвка','Гидроизоляция','Песок мытый','Щебень 5–20','Дверной блок','Швеллер','Лоток кабельный','Лист оцинкованный','Стальная полоса','Профнастил','Лента уплотнительная','Воздуховод','Смесь кладочная','Светильник'];
  const checks={20:['Арматура, т',800,63000,78000],30:['Бетон, м³',6000,6800,8300],45:['Панели фасада, м²',10000,3100,3800]};
  make(11,19,()=>`
    <div class="fqsheet">
      <div class="fqbar">${dots}${xls}Смета · Тест.xlsx${i('down',18)}<span>•••</span></div>
      <div class="fqribbon"><b>Главная</b> Вставка <span>Формулы</span> Данные <span>Рецензирование</span> Вид</div>
      <div class="fqformula"><span class="fqaddress">E20</span> ${i('down',15)} <em>ƒ<sub>x</sub></em><span class="fqexpr"></span></div>
      <div class="fqrow fqletters"><span></span>${'ABCDE'.split('').map(x=>'<span>'+x+'</span>').join('')}</div>
      <div class="fqrow fqh">${['1','Материал','Объём','Эталон, ₽','Цена КП, ₽','Разница, ₽'].map(x=>'<span>'+x+'</span>').join('')}</div>
      <div class="fqview"><div class="fqrows">${Array.from({length:34},(_,j)=>{
        const m=j+15,cost=125+(m*823)%5240,[title,q,base,price]=checks[m]||[goods[j%goods.length],20+(j+18)*50,cost,cost];
        return '<div class="fqrow '+(checks[m]?'fqerror':'')+'">'+[m,title,n(q),n(base),n(price),price>base?'+'+n((price-base)*q):0].map(x=>'<span>'+x+'</span>').join('')+'</div>'
      }).join('')}</div></div>
      <div class="fqtab">‹　› <b>Сравнение цен</b> Спецификация　＋<span class="fqsp"></span>Фрагмент сметы</div>
    </div>
    <div class="fq11summary"><div><span>Тестовые расхождения</span><strong class="fq11total"></strong></div>
    <div class="fqchips">${[20,30,45].map((x,j)=>`<div class="fq11tag">Строка ${x}<b>+${[12,9,7][j]} млн ₽</b></div>`).join('')}</div></div>`,
    (t,$,$$)=>{
      const y=17+3*ease(p(t,.5,1.2))+10*ease(p(t,4.15,1.85))+15*ease(p(t,9,2));
      $('rows').style.transform='translate3d(0,'+(-(y-17)*44)+'px,0)';
      const current=Math.round(y);
      change($('address'),'E'+current);
      change($('expr'),`=(D${current}-C${current})*B${current}`);
      const steps=[1.85,6.15,11.15],tags=$$('11tag');
      $$('error').forEach((a,j)=>{
        a.classList.toggle('fqon',t>=steps[j]);
        tags[j].classList.toggle('fqon',t>=steps[j]);
      });
      change($('11total'),['Идёт сверка…','12 млн ₽','21 млн ₽','28 млн ₽'][steps.filter(k=>t>=k).length]);
    });
  const bids=[[10,1200,120],[8,1260,85],[25,1290,0],[19,1320,50],[4,1390,0]];
  make(12,17,()=>`
    <div class="fqtop">${mark('doc')}Сравнение 50 окон<span class="fqsp"></span>${chip('grid','50 окон')}</div>
    <div class="fq12stack">
      ${Array.from({length:30},(_,j)=>`<div class="fq12sheet">
        <div class="fqfilehead">${j%3?xls:'<b class="fqpdf">PDF</b>'}Поставщик № ${j+1}</div>
        <strong>Предложение</strong>
        <div class="fq12dummy">
        <div><span>Окна</span><b>50 шт.</b></div>
        <div><span>Стеклопакет</span><b>2 камеры</b></div>
        <div><span>Доставка</span><b>${j===9?'Отдельно':j===24||j===3?'Включена':'По тарифу'}</b></div>
        </div>
      </div>`).join('')}
      <div class="fq12status"><div><b class="fq12count"></b> / 30</div>
        <span class="fq12stage">Загрузка предложений</span><div class="fq12track"><b></b></div>
        <small>Сверяем материалы, объём<br>и стоимость доставки</small>
      </div>
    </div>
    <div class="fq12result">
      <div class="fq12intro">5 из 30 предложений по полной стоимости</div>
      <div class="fq12grid"><div class="fq12row fq12name"><span>Поставщик</span><span>Окна, ₽</span><span>Доставка, ₽</span><span>Итого, ₽</span></div>
      ${bids.map(([idx,net,ship])=>`<div class="fq12row fq12offer"><span>№ ${idx}</span><span>${n(net*1000)}</span><span>${ship?n(ship*1000):'Включена'}</span><span>${n((net+ship)*1000)}</span></div>`).join('')}</div>
      <div class="fq12foot">${mark('check')}<div><strong>№ 25 дешевле на 30 000 ₽</strong><small>Менеджер проверяет материалы, наличие и дату доставки</small></div></div>
    </div>`,(t,$,$$)=>{
      const count=1+Math.floor(p(t,.215,4)*29);
      const finish=ease(p(t,5,.65));
      const stack=$('12stack');
      paint(stack,1-finish,`scale(${1-finish*.1})`);
      if(t<5.7){
        $$('12sheet').forEach((x,j)=>{
          const k=pop(p(t,.1+j*(4/29),.56)),age=Math.min(6,Math.max(0,count-j-1));
          paint(x,Math.min(1,k*3)*(age<6?1:0),`translate3d(${(1-k)*-300-age*6}px,${(1-k)*-90+age*8}px,0) rotate(${-5+age*3-(1-k)*16}deg)`);
        });
        change($('12count'),count);
        $('12track').firstElementChild.style.transform='scaleX('+count/30+')';
        change($('12stage'),t>4.2?'Считаем итог':'Загрузка предложений');
      }
      rise($('12result'),p(t,5.3,.8),60);
      const s=ease(p(t,8.2,.8));
      $$('12offer').forEach((x,j)=>{
        const k=pop(p(t,5.4+j*.14,.72));
        paint(x,k,`translate3d(0,${(1-k)*34+([1,1,-2,0,0][j])*s*59}px,0)`);
        x.classList.toggle('fqon',j===2&&t>=8.2);
        x.children[2].style.opacity=p(t,6.45+j*.08,.62);
        x.children[3].style.opacity=p(t,7.17+j*.08,.6);
      });
      rise($('12foot'),p(t,9,.85));
    });
  const senders=[['10','Нужна ли доставка до объекта?','09:10'],['25','Доставку включать в цену?','09:12'],['08','Можно продлить срок подачи?','09:16']];
  make(13,21,()=>`
    <div class="fqtop">${mark('mail')}Почта отдела закупок<span class="fqsp"></span>${chip('doc','Заявка № 17')}</div>
    <div class="fq13mail">
      <div class="fq13inbox">
        <div class="fq13head">${i('tray')}Входящие</div>
        ${senders.map(([id,theme,time])=>`<div class="fq13letter"><div>Поставщик № ${id}<span>${time}</span></div><small>${theme}</small></div>`).join('')}
      </div>
      <div class="fq13body">
        ${senders.map(([id,theme,time],j)=>`<div class="fq13thread">
          <div class="fq13sender"><span>Письмо № ${301+j}　·　Поставщик № ${id}</span>${i('more')}</div><strong>${theme}</strong>
          <div class="fq13source">${j===2?'Срок меняет только закупщик':'Редакция 3　·　п. 4.2'}</div>
          <div class="fq13reply">${j===2?'Нужно решение ответственного за закупку.':'Да, включите доставку до стройплощадки в цену окон.'}</div>
          <div class="fq13sent">${i(j===2?'send':'check',20)}${j===2?'Передано менеджеру':'Ответ отправлен автоматически'}</div>
        </div>`).join('')}
      </div>
    </div>
    <div class="fq13log"><div class="fq13fn">${xls}Журнал обращений.xlsx<span class="fqsp"></span>${i('grid',20)}</div>
      <div class="fq13entry fq13labels"><span>Письмо</span><span>Запрос</span><span>Ответ / статус</span></div>
      ${senders.map(([id],j)=>`<div class="fq13entry fq13line"><span>№ ${301+j}</span><span>${j===2?'Продление срока':'Доставка до объекта'}</span><span>${j===2?'Ждём решения':'Включить в цену, п. 4.2'}</span></div>`).join('')}
    </div>
    <div class="fq13push">${mark('send')}<div><b>Telegram　·　Менеджеру закупок</b><small>Письмо № 303. Можно продлить приём заявок?</small></div></div>
    `,(t,$,$$)=>{
      const starts=[.2,6.1,10.8], selected=t>=10.8?2:t>=6.1?1:0;
      $$('13letter').forEach((e,j)=>{rise(e,p(t,starts[j],.65));e.classList.toggle('fqon',selected===j)});
      $$('13thread').forEach((e,j)=>{
        const a=t-starts[j];
        e.hidden=selected!==j;
        if(e.hidden)return;
        rise(e,p(a,.25,.8));
        rise(e.children[2],p(a,1.15,.55),15);
        rise(e.children[3],p(a,1.75,.7),15);
        rise(e.children[4],p(a,2.85,.65),15)
      });
      $$('13line').forEach((e,j)=>rise(e,p(t,starts[j]+3.1,.6),12));
      const push=pop(p(t,14.1,.85))*(1-ease(p(t,18.4,.7)));
      $('top').style.opacity=1-push;paint($('13push'),push,'translate3d(0,'+(-125*(1-push))+'px,0)');
    });
  make(17,22,()=>`
    <div class="fqtop">${mark('calendar')}Поставка окон<span class="fqsp"></span>${chip('clock','Монтаж с 13 мая')}</div>
    <div class="fq17data">
      <div class="fq17event"><div>${i('calendar')}График · API</div><strong>12 мая</strong><small>Доставка на объект</small></div>
      <div class="fq17event"><div>${i('mail')}Письмо завода</div><strong>16 мая</strong><small>Задержка на 4 дня</small></div>
      <div class="fq17event"><div>${i('send')}Перевозчик</div><strong>14 мая</strong><small>Доплата 70 000 ₽</small></div>
    </div>
    <div class="fq17timeline">
       <div class="fq17row fq17dates"><span>Май</span><span>12</span><span>13</span><span>14</span><span>15</span><span>16</span></div>
       ${['По плану','Обычная','Срочная'].map((k,j)=>`<div class="fq17row fq17route"><span>${k}</span>${[0,1,2,3,4].map(d=>d===[0,4,2][j]?'<b>Привоз</b>':d>0&&d<[0,4,2][j]?'<em>Простой</em>':'<span>·</span>').join('')}</div>`).join('')}
    </div>
    <div class="fq17footer">
      <div class="fq17step">${mark('send')}<div><strong>Запрос поставщику</strong><small>Подтвердите дату и стоимость доставки на объект</small></div></div>
      <div class="fq17step">${mark('mail')}<div><strong>Запрос перевозчикам</strong><small>Кто сможет доставить раньше и за какую доплату?</small></div></div>
      <div class="fq17step">${mark('clock')}<div><strong>От одного перевозчика есть ответ</strong><small>По другим ждём подтверждения даты и тарифа</small></div></div>
      <div class="fq17calc"><div><small>Ожидание поставки</small><b>3 × 48 000 ₽</b><strong>144 000 ₽</strong></div><div><small>Доплата и простой</small><b>48 000 + 70 000 ₽</b><strong>118 000 ₽</strong></div><div><small>Разница</small><b>За две смены</b><strong>26 000 ₽</strong></div></div>
    </div>`,(t,$,$$)=>{
      const k=t<4.75?0:t<9?1:t<12?2:3;
      const times=[.15,4.75,9,12];
      $$('17event').forEach((e,j)=>rise(e,p(t,times[j],.8)));
      $$('17route').forEach((e,j)=>rise(e,p(t,times[j]+.5,.65),16));
      swap($('17footer'),k);rise($('17footer'),p(t,times[k]+.55,.75));
    });

})();

;
(() => {
'use strict';
const v = window.Visuals, asset = window.asset;
const clamp=x=>Math.max(0,Math.min(1,x)), sm=x=>x*x*(3-2*x), step=(t,a,b)=>sm(clamp((t-a)/(b-a))), show=(t,a,b,c=99,d=100)=>step(t,a,b)*(1-step(t,c,d));
const range=n=>Array.from({length:n},(_,i)=>i);
const qs=(node,sel)=>node.querySelector('.ix'+sel);
const css=(node,sel,values)=>Object.assign(qs(node,sel).style,values);
const op=(node,sel,val)=>{const x=qs(node,sel);if(x)x.style.opacity=val};
const icon=(name,size=25)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+({
plug:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="6"/><path d="M10 12v.3M14 12v.3" stroke-width="2.5"/>',
wind:'<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 0-3-3M4 16h9a2.7 2.7 0 1 1-2.7 2.7"/>',
water:'<path d="M12 2C9 7 5 10.5 5 15a7 7 0 1 0 14 0c0-4.5-4-8-7-13Z"/><path d="M8.5 15a3 3 0 0 0 3 3"/>',
home:'<path d="M4 21V9l8-6 8 6v12H4ZM10 21v-7h4v7"/>',
plane:'<path d="M6 2h9l5 5v15H4V2zM14 2v6h6M8 12h8m-8 4h5"/>',
cube:'<path d="M12 2 3 7v10l9 5 9-5V7L12 2Zm0 10L3 7m9 5 9-5m-9 5v10"/>',
spark:'<path d="M10 4Q10 12 2 13Q10 14 10 22Q10 14 18 13Q10 12 10 4M18 1Q18 5 14 6Q18 6 18 10Q18 6 22 6Q18 5 18 1"/>',
check:'<path d="m4 12 5 5L20 6" stroke-width="2.5"/>',
lock:'<rect x="3" y="5" width="18" height="16" rx="4"/><path d="M7 3v5m10-5v5M3 11h18m-13 5 2 2 5-4"/>',
alert:'<path d="M10 4a2.3 2.3 0 0 1 4 0l8 14a2.2 2.2 0 0 1-2 3H4a2.2 2.2 0 0 1-2-3L10 4ZM12 9v4M12 17v.1"/>',
pano:'<path d="M3 5Q12 10 21 5V19Q12 14 3 19Z"/><circle cx="12" cy="12" r="2"/>',
reset:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>'
}[name]||'')+'</svg>';
const crop=(name,w=0,h=0)=>'<div class="ixCrop" style="background-image:url('+asset(name)+');background-position:'+w+'% '+h+'%"></div>';
const drawing=(furn=true)=>`<svg class="ixDraw" width="640" height="640" viewBox="0 0 640 640">
<g fill="none" stroke-linecap="square" stroke="#37404a">
<path stroke-width="11" pathLength="1" d="M280 536H54V60H120M270 60H390M526 60H602V536H357M325 60V326H344M397 326H602M421 326V360M421 420V536M280 536V493"/>
<path stroke-width="2" d="M114 58H270 M114 63H270 M192 58v5 M390 58H526 M390 63H526 M458 58v5M281 536l47 -57 M356 536q0 -55 -75 -76 M343 326v-55 M397 326q0 -55 -54 -55 M421 360h59 M421 420q59 0 59 -60"/>
<path stroke-width="1" opacity=".52" d="M54 27V46 M601 27V46 M54 36H601 M30 60h14 M30 536h14 M37 60V536 M48 42l12-12M595 42l12-12M31 66l12-12 M31 542l12-12"/>
<g stroke-width="2.5"><rect x="539" y="336" width="56" height="177" rx="7"/><rect x="546" y="343" width="42" height="146" rx="13"/><path d="M460 334v35a11 11 0 0 0 23 0v-35 M460 343h23"/><rect x="430" y="481" width="95" height="48"/><rect x="448" y="490" width="58" height="29" rx="8"/></g>
${furn?`
<g class="ixFurn" stroke="#9a744e" stroke-width="2.5">
<path d="M64 521H263V483H100V413H64ZM128 489h53v27h-53zM77 428h10m-10 17h10"/>
<path d="M590 139H415V263H590Z M589 150h-40v46h40zm-40 57h40v46h-40z M539 139v124 M560 128v-31h31v31z M560 274v31h31v-31z"/>
<path d="M269 136H223 Q203 136 203 156V263Q203 282 224 282H269Q280 282 280 272V146Q280 136 269 136Z M258 140v140M203 207h54 M83 132H66V272H83Z"/>
<rect x="126" y="159" rx="19" width="44" height="92"/><rect x="130" y="357" width="114" height="59" rx="17"/>
<path d="M147 353q0-25 27-25v25zM197 353v-25q27 0 27 25z M147 421q0 25 27 25v-25zM197 421v25q27 0 27-25z"/>
</g><g class="ixWay"><path class="ixRoute" d="M318 561V452 Q318 395 297 320 T297 130 Q297 102 265 102 H180" stroke="#2369d4" stroke-width="5" stroke-linecap="round" pathLength="1" fill="none"/><circle class="ixNow" r="10" fill="#2369d4" stroke="white" stroke-width="4"/></g>`:''}
</g></svg>`;
const model=(layers,overlay='')=>`<div class="ixModel">${layers.map(name=>`<img class="ixSkin ix${name}" alt="" src="${asset(name)}">`).join('')}${overlay}</div>`;
const detail=(klass,media,top,title,desc)=>`<div class="ixDetail ix${klass}"><div class="ixDetailPic">${media}</div><div class="ixDetailCopy"><div class="ixKicker">${top}</div><div class="ixDetailH">${title}</div><div class="ixDesc">${desc}</div></div></div>`;
const header=(k,h)=>`<div class="ixHead ix${k} ixGlass">${h}</div>`;
const label=(key,x,y,txt)=>`<div class="ixLabel ix${key}" style="left:${x}px;top:${y}px">${txt}</div>`;
// A three-dimensional cutaway with a shared triangulated floor, window and
// wall shell. Heights of the two sets of furnishings are independent.
let roomRig;
function prepareRig(images){
const vertices=[18,88,56,56,56,95,79,56,56,56,98,85,56,56,56,242,69,56,56,56,242,64,56,56,56,309,56,56,56,56,310,59,56,56,56,372,52,56,56,56,374,60,56,56,56,508,42,56,56,56,509,38,56,56,56,559,32,56,56,56,633,494,56,56,56,618,529,0,0,0,360,564,0,0,0,354,581,0,0,0,328,572,0,0,0,70,600,0,0,0,72,569,56,56,56,192,585,0,0,0,445,552,0,0,0,510,543,0,0,0,72,568,56,56,56,172,556,56,56,56,284,544,56,56,56,310,540,56,56,56,311,530,56,56,56,294,532,56,56,56,286,477,56,56,56,275,478,56,56,56,280,528,56,56,56,96,547,56,56,56,95,537,56,56,56,64,297,56,56,56,36,101,56,56,56,95,95,56,56,56,98,97,56,56,56,242,81,56,56,56,293,76,56,56,56,327,347,56,56,56,339,346,56,56,56,339,338,56,56,56,347,337,56,56,56,340,328,56,56,56,303,75,56,56,56,372,68,56,56,56,375,66,56,56,56,508,55,56,56,56,538,53,56,56,56,581,311,56,56,56,379,333,56,56,56,379,341,56,56,56,410,338,56,56,56,415,365,56,56,56,423,366,56,56,56,419,338,56,56,56,575,322,56,56,56,602,471,56,56,56,444,497,56,56,56,429,401,56,56,56,417,403,56,56,56,432,508,56,56,56,399,511,56,56,56,388,520,56,56,56,362,523,56,56,56,359,533,56,56,56,455,519,56,56,56,556,505,56,56,56,68,167,0,0,0,94,161,0,0,0,146,155,0,0,0,202,148,0,0,0,241,144,0,0,0,281,139,0,0,0,102,396,0,0,0,83,282,0,0,0,96,360,0,0,0,115,499,0,0,0,120,539,0,0,0,263,519,0,0,0,278,480,0,0,0,277,539,0,0,0,308,565,0,0,0,324,386,0,0,0,341,385,0,0,0,323,132,0,0,0,372,124,0,0,0,436,116,0,0,0,513,111,0,0,0,553,310,0,0,0,390,330,0,0,0,363,345,0,0,0,404,411,0,0,0,420,437,0,0,0,428,492,0,0,0,440,492,0,0,0,570,463,0,0,0,516,473,0,0,0,574,380,0,0,0,431,367,0,0,0,470,356,0,0,0,296,304,0,0,0,359,443,0,0,0,352,510,0,0,0,326,523,0,0,0,368,500,0,0,0,379,460,0,0,0,303,445,0,0,0,87,133,25,25,25,145,125,25,25,25,200,120,25,25,25,248,118,25,25,25,370,92,25,25,25,436,86,25,25,25,505,79,25,25,25,545,179,25,25,25,76,388,25,25,25,56,245,25,25,25,305,253,25,25,25,558,264,25,25,25,302,148,56,56,56,381,367,25,25,25,314,504,54,54,54,354,538,54,54,54,347,334,54,54,54,373,305,54,54,54,422,366,54,54,54,444,391,54,54,54,309,574,0,0,0,355,577,0,0,0,371,355,0,0,0,446,429,0,0,0,521,355,17,17,17,567,349,17,17,17,586,472,17,17,17,540,480,17,17,17,545,409,17,17,17,470,380,0,16,16,465,354,0,16,16,486,356,0,16,16,462,463,0,16,16,519,457,0,16,16,489,477,0,16,16,377,159,0,15,15,518,140,0,15,15,540,271,0,15,15,400,293,0,15,15,440,213,0,15,15,525,207,0,15,15,487,163,0,25,25,511,153,0,25,25,508,245,0,25,25,527,235,0,25,25,520,146,0,25,25,539,249,0,25,25,376,288,0,25,25,412,146,0,0,0,353,186,0,0,0,365,263,0,0,0,385,310,0,0,0,450,306,0,0,0,490,278,0,48,48,574,271,0,48,48,565,310,0,48,48,500,316,0,48,48,330,103,0,36,36,267,134,0,36,36,83,169,0,36,36,155,216,0,18,18,187,224,0,18,18,194,277,0,18,18,172,287,0,18,18,151,261,0,18,18,126,193,0,0,0,139,253,0,0,0,153,296,0,0,0,203,294,0,0,0,237,324,0,0,0,104,345,0,0,0,263,343,0,0,0,177,325,0,0,0,202,150,0,0,0,142,165,0,0,0,116,306,0,0,0,148,471,0,0,0,245,465,0,0,0,271,406,0,0,0,164,322,0,19,19,209,185,0,19,19,225,286,0,19,19,242,243,0,19,19,198,229,0,19,19,231,158,0,25,23,263,160,0,25,23,278,279,0,25,23,248,302,0,25,23,214,208,0,25,23,196,180,0,25,23,153,387,0,22,21,186,371,0,22,21,217,374,0,22,21,246,402,0,22,21,233,419,0,22,21,189,420,0,22,21,182,409,0,22,21,161,360,0,22,21,224,357,0,22,21,214,432,0,22,21,177,433,0,22,21,103,353,0,0,23,124,347,0,0,23,136,433,0,0,23,110,443,0,0,23,149,399,0,0,23,116,504,0,21,21,202,495,0,21,21,267,487,0,21,21,269,518,0,21,21,132,527,0,21,21,107,425,0,21,21,119,424,0,21,21,125,485,0,21,21,380,425,0,37,37,417,419,0,37,37,420,506,0,37,37,396,512,56,56,56,73,568,56,56,56,79,567,56,56,56,85,567,56,56,56,91,566,56,56,56,97,565,56,56,56,103,565,56,56,56,109,564,56,56,56,115,563,56,56,56,121,562,56,56,56,127,562,56,56,56,133,561,56,56,56,139,560,56,56,56,145,560,56,56,56,151,559,56,56,56,157,558,56,56,56,163,558,56,56,56,169,557,56,56,56,175,556,56,56,56,181,556,56,56,56,187,555,56,56,56,194,554,56,56,56,200,553,56,56,56,206,553,56,56,56,212,552,56,56,56,218,551,56,56,56,224,551,56,56,56,230,550,56,56,56,236,549,56,56,56,242,549,56,56,56,248,548,56,56,56,254,547,56,56,56,260,547,56,56,56,266,546,56,56,56,272,545,56,56,56,278,544,56,56,56,290,543,56,56,56,296,542,56,56,56,302,542,56,56,56,308,541,56,56,56,96,548,56,56,56,102,547,56,56,56,108,547,56,56,56,114,546,56,56,56,120,545,56,56,56,126,544,56,56,56,133,544,56,56,56,139,543,56,56,56,145,542,56,56,56,151,542,56,56,56,157,541,56,56,56,163,540,56,56,56,169,540,56,56,56,175,539,56,56,56,181,538,56,56,56,188,538,56,56,56,194,537,56,56,56,200,536,56,56,56,206,535,56,56,56,212,535,56,56,56,218,534,56,56,56,224,533,56,56,56,230,533,56,56,56,236,532,56,56,56,242,531,56,56,56,248,530,56,56,56,255,530,56,56,56,261,529,56,56,56,267,528,56,56,56,273,528,56,56,56,279,527,56,56,56,362,531,56,56,56,368,530,56,56,56,374,529,56,56,56,380,529,56,56,56,386,528,56,56,56,392,527,56,56,56,398,526,56,56,56,404,525,56,56,56,410,524,56,56,56,416,524,56,56,56,422,523,56,56,56,428,522,56,56,56,434,521,56,56,56,440,520,56,56,56,446,519,56,56,56,452,519,56,56,56,458,518,56,56,56,464,517,56,56,56,470,516,56,56,56,476,515,56,56,56,482,515,56,56,56,488,514,56,56,56,494,513,56,56,56,500,512,56,56,56,506,511,56,56,56,512,510,56,56,56,518,510,56,56,56,524,509,56,56,56,530,508,56,56,56,536,507,56,56,56,542,506,56,56,56,548,506,56,56,56,554,505,56,56,56,560,504,56,56,56,566,503,56,56,56,572,502,56,56,56,578,501,56,56,56,584,501,56,56,56,590,500,56,56,56,596,499,56,56,56,602,498,56,56,56,608,497,56,56,56,614,496,56,56,56,620,496,56,56,56,626,495,56,56,56,632,494,56,56,56,402,511,56,56,56,408,510,56,56,56,414,508,56,56,56,420,507,56,56,56,426,506,56,56,56,432,505,56,56,56,438,504,56,56,56,444,502,56,56,56,450,501,56,56,56,456,500,56,56,56,462,499,56,56,56,468,498,56,56,56,474,496,56,56,56,480,495,56,56,56,486,494,56,56,56,492,493,56,56,56,498,492,56,56,56,505,490,56,56,56,511,489,56,56,56,517,488,56,56,56,523,487,56,56,56,529,485,56,56,56,535,484,56,56,56,541,483,56,56,56,547,482,56,56,56,553,481,56,56,56,559,479,56,56,56,565,478,56,56,56,571,477,56,56,56,577,476,56,56,56,583,475,56,56,56,589,473,56,56,56,595,472,56,56,56,601,471,56,56,56,275,477,56,56,56,276,483,56,56,56,276,490,56,56,56,277,496,56,56,56,278,502,56,56,56,279,508,56,56,56,280,514,56,56,56,280,521,56,56,56,281,527,56,56,56,287,483,56,56,56,287,489,56,56,56,288,495,56,56,56,289,501,56,56,56,289,508,56,56,56,290,514,56,56,56,291,520,56,56,56,291,526,56,56,56,292,532,56,56,56,36,102,56,56,56,37,108,56,56,56,38,114,56,56,56,38,120,56,56,56,39,126,56,56,56,40,132,56,56,56,41,138,56,56,56,42,144,56,56,56,42,150,56,56,56,43,156,56,56,56,44,161,56,56,56,45,167,56,56,56,46,173,56,56,56,46,179,56,56,56,47,185,56,56,56,48,191,56,56,56,49,197,56,56,56,50,203,56,56,56,50,209,56,56,56,51,215,56,56,56,52,221,56,56,56,53,227,56,56,56,54,233,56,56,56,54,239,56,56,56,55,245,56,56,56,56,251,56,56,56,57,257,56,56,56,58,263,56,56,56,58,269,56,56,56,59,274,56,56,56,60,280,56,56,56,61,286,56,56,56,62,292,56,56,56,62,298,56,56,56,63,304,56,56,56,64,310,56,56,56,65,316,56,56,56,66,322,56,56,56,66,328,56,56,56,67,334,56,56,56,68,340,56,56,56,69,346,56,56,56,70,352,56,56,56,70,358,56,56,56,71,364,56,56,56,72,370,56,56,56,73,376,56,56,56,74,381,56,56,56,74,387,56,56,56,75,393,56,56,56,76,399,56,56,56,77,405,56,56,56,78,411,56,56,56,78,417,56,56,56,79,423,56,56,56,80,429,56,56,56,81,435,56,56,56,82,441,56,56,56,82,447,56,56,56,83,453,56,56,56,84,459,56,56,56,85,465,56,56,56,86,471,56,56,56,86,477,56,56,56,87,483,56,56,56,88,489,56,56,56,89,494,56,56,56,90,500,56,56,56,90,506,56,56,56,91,512,56,56,56,92,518,56,56,56,93,524,56,56,56,94,530,56,56,56,94,536,56,56,56,95,542,56,56,56,294,82,56,56,56,295,88,56,56,56,295,94,56,56,56,296,100,56,56,56,297,106,56,56,56,298,112,56,56,56,298,118,56,56,56,299,124,56,56,56,300,130,56,56,56,301,136,56,56,56,301,142,56,56,56,303,154,56,56,56,304,160,56,56,56,304,166,56,56,56,305,172,56,56,56,306,178,56,56,56,307,184,56,56,56,307,190,56,56,56,308,196,56,56,56,309,202,56,56,56,310,208,56,56,56,310,215,56,56,56,311,221,56,56,56,312,227,56,56,56,313,233,56,56,56,313,239,56,56,56,314,245,56,56,56,315,251,56,56,56,316,257,56,56,56,316,263,56,56,56,317,269,56,56,56,318,275,56,56,56,319,281,56,56,56,319,287,56,56,56,320,293,56,56,56,321,299,56,56,56,322,305,56,56,56,322,311,56,56,56,323,317,56,56,56,324,323,56,56,56,325,329,56,56,56,325,335,56,56,56,326,341,56,56,56,304,81,56,56,56,305,87,56,56,56,305,93,56,56,56,306,99,56,56,56,307,105,56,56,56,308,111,56,56,56,309,117,56,56,56,310,123,56,56,56,310,129,56,56,56,311,135,56,56,56,312,140,56,56,56,313,146,56,56,56,314,152,56,56,56,314,158,56,56,56,315,164,56,56,56,316,170,56,56,56,317,176,56,56,56,318,182,56,56,56,319,188,56,56,56,319,194,56,56,56,320,200,56,56,56,321,206,56,56,56,322,212,56,56,56,323,218,56,56,56,323,224,56,56,56,324,230,56,56,56,325,236,56,56,56,326,242,56,56,56,327,248,56,56,56,328,254,56,56,56,328,260,56,56,56,329,266,56,56,56,330,272,56,56,56,331,277,56,56,56,332,283,56,56,56,332,289,56,56,56,333,295,56,56,56,334,301,56,56,56,335,307,56,56,56,336,313,56,56,56,337,319,56,56,56,337,325,56,56,56,338,331,56,56,56,339,337,56,56,56,539,59,56,56,56,540,65,56,56,56,541,71,56,56,56,542,77,56,56,56,543,83,56,56,56,544,89,56,56,56,545,95,56,56,56,546,101,56,56,56,547,107,56,56,56,548,113,56,56,56,549,119,56,56,56,550,125,56,56,56,551,131,56,56,56,552,137,56,56,56,553,143,56,56,56,554,149,56,56,56,555,155,56,56,56,556,161,56,56,56,557,167,56,56,56,558,173,56,56,56,559,179,56,56,56,560,185,56,56,56,561,191,56,56,56,562,197,56,56,56,563,203,56,56,56,564,209,56,56,56,565,215,56,56,56,566,221,56,56,56,567,227,56,56,56,568,233,56,56,56,569,239,56,56,56,570,245,56,56,56,571,251,56,56,56,572,257,56,56,56,573,263,56,56,56,574,269,56,56,56,575,275,56,56,56,576,281,56,56,56,577,287,56,56,56,578,293,56,56,56,579,299,56,56,56,580,305,56,56,56,385,332,56,56,56,391,332,56,56,56,397,331,56,56,56,403,330,56,56,56,410,330,56,56,56,416,329,56,56,56,422,328,56,56,56,428,328,56,56,56,434,327,56,56,56,440,326,56,56,56,446,326,56,56,56,452,325,56,56,56,459,324,56,56,56,465,324,56,56,56,471,323,56,56,56,477,322,56,56,56,483,322,56,56,56,489,321,56,56,56,495,320,56,56,56,501,320,56,56,56,508,319,56,56,56,514,318,56,56,56,520,318,56,56,56,526,317,56,56,56,532,316,56,56,56,538,316,56,56,56,544,315,56,56,56,550,314,56,56,56,557,314,56,56,56,563,313,56,56,56,569,312,56,56,56,575,312,56,56,56,379,342,56,56,56,385,341,56,56,56,391,341,56,56,56,397,340,56,56,56,403,340,56,56,56,409,339,56,56,56,415,338,56,56,56,421,338,56,56,56,427,337,56,56,56,433,337,56,56,56,439,336,56,56,56,445,335,56,56,56,451,335,56,56,56,457,334,56,56,56,463,334,56,56,56,469,333,56,56,56,475,332,56,56,56,480,332,56,56,56,486,331,56,56,56,492,330,56,56,56,498,330,56,56,56,504,329,56,56,56,510,329,56,56,56,516,328,56,56,56,522,327,56,56,56,528,327,56,56,56,534,326,56,56,56,540,326,56,56,56,546,325,56,56,56,552,324,56,56,56,558,324,56,56,56,564,323,56,56,56,570,323,56,56,56,576,322,56,56,56,410,339,56,56,56,411,346,56,56,56,412,352,56,56,56,414,358,56,56,56,418,338,56,56,56,419,345,56,56,56,420,352,56,56,56,422,359,56,56,56,418,409,56,56,56,419,415,56,56,56,420,422,56,56,56,420,428,56,56,56,421,434,56,56,56,422,440,56,56,56,423,446,56,56,56,424,452,56,56,56,425,459,56,56,56,426,465,56,56,56,427,471,56,56,56,428,477,56,56,56,428,483,56,56,56,429,490,56,56,56,430,496,56,56,56,431,502,56,56,56,428,403,56,56,56,429,409,56,56,56,430,416,56,56,56,431,422,56,56,56,432,428,56,56,56,433,434,56,56,56,434,441,56,56,56,435,447,56,56,56,436,453,56,56,56,437,459,56,56,56,438,466,56,56,56,439,472,56,56,56,440,478,56,56,56,441,484,56,56,56,442,491,56,56,56,443,497,56,56,56,576,328,56,56,56,577,334,56,56,56,578,340,56,56,56,579,346,56,56,56,580,352,56,56,56,581,358,56,56,56,582,364,56,56,56,583,370,56,56,56,584,376,56,56,56,585,382,56,56,56,586,388,56,56,56,587,394,56,56,56,589,399,56,56,56,590,405,56,56,56,591,411,56,56,56,592,417,56,56,56,593,423,56,56,56,594,429,56,56,56,595,435,56,56,56,596,441,56,56,56,597,447,56,56,56,598,453,56,56,56,599,459,56,56,56,600,465,56,56,56,560,38,56,56,56,561,44,56,56,56,562,50,56,56,56,563,56,56,56,56,564,62,56,56,56,565,68,56,56,56,566,74,56,56,56,567,80,56,56,56,568,86,56,56,56,568,92,56,56,56,569,98,56,56,56,570,104,56,56,56,571,110,56,56,56,572,116,56,56,56,573,122,56,56,56,574,128,56,56,56,575,134,56,56,56,576,140,56,56,56,577,146,56,56,56,578,152,56,56,56,579,158,56,56,56,580,164,56,56,56,581,170,56,56,56,582,176,56,56,56,583,182,56,56,56,584,188,56,56,56,585,194,56,56,56,586,200,56,56,56,586,206,56,56,56,587,212,56,56,56,588,218,56,56,56,589,224,56,56,56,590,230,56,56,56,591,236,56,56,56,592,242,56,56,56,593,248,56,56,56,594,254,56,56,56,595,260,56,56,56,596,266,56,56,56,597,272,56,56,56,598,278,56,56,56,599,284,56,56,56,600,290,56,56,56,601,296,56,56,56,602,302,56,56,56,603,308,56,56,56,604,314,56,56,56,605,320,56,56,56,605,326,56,56,56,606,332,56,56,56,607,338,56,56,56,608,344,56,56,56,609,350,56,56,56,610,356,56,56,56,611,362,56,56,56,612,368,56,56,56,613,374,56,56,56,614,380,56,56,56,615,386,56,56,56,616,392,56,56,56,617,398,56,56,56,618,404,56,56,56,619,410,56,56,56,620,416,56,56,56,621,422,56,56,56,622,428,56,56,56,623,434,56,56,56,623,440,56,56,56,624,446,56,56,56,625,452,56,56,56,626,458,56,56,56,627,464,56,56,56,628,470,56,56,56,629,476,56,56,56,630,482,56,56,56,631,488,56,56,56,19,88,56,56,56,20,94,56,56,56,20,100,56,56,56,21,106,56,56,56,22,112,56,56,56,22,118,56,56,56,23,124,56,56,56,24,130,56,56,56,24,136,56,56,56,25,142,56,56,56,26,148,56,56,56,26,154,56,56,56,27,160,56,56,56,27,166,56,56,56,28,172,56,56,56,29,178,56,56,56,29,184,56,56,56,30,190,56,56,56,31,196,56,56,56,31,202,56,56,56,32,208,56,56,56,33,214,56,56,56,33,220,56,56,56,34,226,56,56,56,35,232,56,56,56,35,238,56,56,56,36,244,56,56,56,37,250,56,56,56,37,256,56,56,56,38,262,56,56,56,38,268,56,56,56,39,274,56,56,56,40,280,56,56,56,40,286,56,56,56,41,292,56,56,56,42,298,56,56,56,42,304,56,56,56,43,310,56,56,56,44,316,56,56,56,44,322,56,56,56,45,328,56,56,56,46,334,56,56,56,46,340,56,56,56,47,346,56,56,56,48,352,56,56,56,48,358,56,56,56,49,364,56,56,56,50,370,56,56,56,50,376,56,56,56,51,382,56,56,56,52,388,56,56,56,52,394,56,56,56,53,400,56,56,56,53,406,56,56,56,54,412,56,56,56,55,418,56,56,56,55,424,56,56,56,56,430,56,56,56,57,436,56,56,56,57,442,56,56,56,58,448,56,56,56,59,454,56,56,56,59,460,56,56,56,60,466,56,56,56,61,472,56,56,56,61,478,56,56,56,62,484,56,56,56,63,490,56,56,56,63,496,56,56,56,64,502,56,56,56,64,508,56,56,56,65,514,56,56,56,66,520,56,56,56,66,526,56,56,56,67,532,56,56,56,68,538,56,56,56,68,544,56,56,56,69,550,56,56,56,70,556,56,56,56,70,562,56,56,56,71,568,56,56,56,43,101,56,56,56,49,100,56,56,56,56,100,56,56,56,62,99,56,56,56,69,98,56,56,56,75,97,56,56,56,82,97,56,56,56,88,96,56,56,56,241,80,56,56,56,247,79,56,56,56,253,79,56,56,56,259,78,56,56,56,266,78,56,56,56,272,77,56,56,56,278,76,56,56,56,284,76,56,56,56,290,75,56,56,56,296,74,56,56,56,302,74,56,56,56,309,73,56,56,56,315,73,56,56,56,321,72,56,56,56,327,71,56,56,56,333,71,56,56,56,339,70,56,56,56,345,69,56,56,56,352,69,56,56,56,358,68,56,56,56,364,68,56,56,56,370,67,56,56,56,509,55,56,56,56,516,54,56,56,56,524,54,56,56,56,531,54,56,56,56,109,486,0,0,0,113,502,0,0,0,117,519,0,0,0,69,179,0,0,0,71,192,0,0,0,72,204,0,0,0,74,216,0,0,0,75,229,0,0,0,77,241,0,0,0,78,253,0,0,0,79,266,0,0,0,81,278,0,0,0,82,290,0,0,0,84,302,0,0,0,85,315,0,0,0,86,327,0,0,0,88,339,0,0,0,89,352,0,0,0,91,364,0,0,0,92,376,0,0,0,94,389,0,0,0,95,401,0,0,0,315,141,0,0,0,317,153,0,0,0,318,165,0,0,0,320,177,0,0,0,322,189,0,0,0,324,201,0,0,0,326,213,0,0,0,327,225,0,0,0,329,238,0,0,0,331,250,0,0,0,332,262,0,0,0,334,274,0,0,0,336,286,0,0,0,338,298,0,0,0,340,310,0,0,0,341,322,0,0,0,343,334,0,0,0,283,151,0,0,0,284,163,0,0,0,286,175,0,0,0,287,188,0,0,0,289,200,0,0,0,290,212,0,0,0,292,224,0,0,0,294,236,0,0,0,295,248,0,0,0,297,260,0,0,0,298,272,0,0,0,300,284,0,0,0,301,297,0,0,0,303,309,0,0,0,304,321,0,0,0,306,333,0,0,0,512,112,0,0,0,514,124,0,0,0,517,137,0,0,0,519,149,0,0,0,521,162,0,0,0,524,174,0,0,0,526,186,0,0,0,528,199,0,0,0,531,211,0,0,0,533,224,0,0,0,535,236,0,0,0,538,249,0,0,0,540,261,0,0,0,348,360,0,0,0,363,356,0,0,0,378,352,0,0,0,445,387,0,0,0,458,386,0,0,0,471,384,0,0,0,484,383,0,0,0,496,382,0,0,0,509,381,0,0,0,522,379,0,0,0,535,378,0,0,0,562,371,0,0,0,564,383,0,0,0,566,395,0,0,0,569,407,0,0,0,571,418,0,0,0,573,430,0,0,0,576,442,0,0,0,578,454,0,0,0,580,466,0,0,0,75,599,0,0,0,87,598,0,0,0,100,596,0,0,0,112,595,0,0,0,124,593,0,0,0,137,592,0,0,0,149,590,0,0,0,162,589,0,0,0,174,588,0,0,0,186,586,0,0,0,199,585,0,0,0,211,583,0,0,0,223,582,0,0,0,236,581,0,0,0,248,579,0,0,0,261,578,0,0,0,273,576,0,0,0,285,575,0,0,0,298,573,0,0,0,310,572,0,0,0,361,563,0,0,0,373,561,0,0,0,385,560,0,0,0,398,558,0,0,0,410,557,0,0,0,422,555,0,0,0,434,553,0,0,0,446,552,0,0,0,459,550,0,0,0,471,548,0,0,0,483,547,0,0,0,495,545,0,0,0,507,544,0,0,0,519,542,0,0,0,532,540,0,0,0,544,539,0,0,0,556,537,0,0,0,568,535,0,0,0,580,534,0,0,0,593,532,0,0,0,605,531,0,0,0,617,529,0,0,0],indices=[820,834,0,185,107,376,148,147,149,973,179,972,189,177,176,206,179,201,206,177,179,179,186,201,185,186,107,204,208,213,208,207,215,207,185,215,845,433,846,899,4,5,1,804,0,7,10,113,10,9,113,147,146,158,151,147,148,982,580,581,161,151,145,151,161,147,156,147,143,147,156,149,156,87,149,803,802,12,339,338,802,1048,1047,337,338,1048,337,1048,339,13,1048,338,339,857,444,445,184,208,215,184,221,212,1013,1014,1012,237,1013,1012,187,210,183,210,74,209,179,101,972,180,206,199,180,171,176,171,180,187,177,180,176,206,180,177,186,83,107,102,83,84,83,102,107,973,83,179,83,186,179,186,202,201,202,186,185,207,202,185,107,28,376,123,104,103,431,844,843,844,845,846,430,431,843,846,434,847,433,434,846,933,932,183,934,933,183,933,429,932,933,430,429,933,934,431,430,933,431,110,3,893,3,110,4,110,37,111,37,110,893,72,110,111,760,586,585,152,151,148,975,974,88,975,150,149,87,975,149,974,975,87,739,736,740,768,769,594,770,771,596,762,763,588,580,756,581,756,755,757,762,755,763,755,580,754,755,756,580,765,755,766,768,755,769,755,770,769,770,755,771,755,772,771,772,755,773,755,774,773,774,755,775,775,755,12,580,579,754,753,579,578,754,579,753,579,580,982,115,980,979,980,148,149,979,980,149,115,577,578,594,89,145,160,146,147,161,160,147,222,102,84,121,222,84,222,121,92,86,156,143,156,86,87,339,340,13,57,338,337,799,57,727,799,794,12,794,775,12,1045,1046,1047,455,456,868,74,938,209,467,468,880,284,283,215,283,282,215,281,280,215,282,281,215,1016,243,244,211,184,212,184,211,208,208,211,213,280,279,215,184,218,221,175,187,183,175,171,187,175,172,171,174,175,183,172,175,174,178,934,183,210,178,183,178,210,209,205,210,187,205,180,199,180,205,187,194,968,969,970,194,969,194,970,101,190,194,189,968,194,967,953,952,158,502,970,969,542,951,543,952,951,158,951,952,543,498,542,543,498,968,967,121,60,92,988,121,84,508,973,972,203,202,207,204,203,208,203,207,208,200,204,199,202,200,201,200,203,204,203,200,202,200,206,201,206,200,199,25,16,82,25,104,123,16,25,123,104,122,103,122,102,103,102,122,107,122,28,107,28,122,385,122,386,385,1029,1028,299,1028,1027,123,1038,1039,1037,1039,1040,1042,222,106,102,1019,1020,1017,1018,1019,1017,425,838,837,838,839,840,424,425,837,422,835,834,835,422,423,432,433,845,844,432,845,432,844,431,934,432,431,432,934,433,841,842,843,842,430,843,842,841,429,430,842,429,426,838,425,838,426,839,839,427,840,426,427,839,427,426,33,6,902,5,513,906,165,896,3,4,3,894,893,894,37,893,407,820,819,591,765,766,765,591,590,590,591,119,763,589,588,588,589,119,589,590,119,974,114,88,114,87,113,114,974,87,728,48,11,48,10,11,48,728,729,561,735,736,114,561,88,146,155,158,155,953,158,159,155,146,155,159,125,582,982,581,583,582,757,756,582,581,582,756,757,982,983,148,983,152,148,582,983,982,983,582,583,584,983,583,152,985,151,736,741,740,976,975,567,975,976,150,593,768,594,593,119,592,119,593,145,593,594,145,769,595,594,770,595,769,595,770,596,587,762,588,587,588,119,755,758,757,758,583,757,758,584,583,755,761,760,761,755,762,761,586,760,761,587,586,587,761,762,755,764,763,764,755,765,764,589,763,764,765,590,589,764,590,755,767,766,767,755,768,767,592,766,767,593,592,593,767,768,981,982,148,980,981,148,981,980,115,981,579,982,981,115,578,579,981,578,752,577,751,752,753,578,577,752,578,978,115,979,977,978,150,978,977,153,978,979,149,150,978,149,160,610,609,675,222,92,87,112,113,86,112,87,112,86,165,341,340,803,341,803,12,13,341,12,340,341,13,333,1046,1045,375,374,727,57,375,727,802,801,12,338,801,802,57,801,338,1043,1045,1042,1043,1044,1045,856,444,857,858,857,445,867,455,868,446,858,445,858,446,859,940,446,445,444,940,445,451,219,212,219,451,450,219,940,74,448,861,860,934,935,433,935,434,433,178,935,934,435,436,848,435,848,847,434,435,847,935,435,434,31,266,265,31,468,266,1010,1008,1009,1015,1016,1017,1014,1015,1012,243,1015,242,1016,1015,243,1016,19,1017,466,32,467,266,32,267,32,468,467,468,32,266,466,878,465,1013,239,1014,239,240,1014,240,241,1014,1015,241,242,241,1015,1014,23,243,242,276,218,184,241,276,242,236,237,1012,235,236,1012,1010,1011,1012,1011,235,1012,1011,1010,233,16,1026,82,1026,16,128,1024,1025,128,1026,1025,82,1025,1026,128,205,198,210,74,198,213,210,198,74,198,205,199,198,204,213,204,198,199,970,971,101,101,971,972,195,177,189,194,195,189,195,194,101,177,195,179,195,101,179,502,503,970,546,952,953,952,544,543,968,500,969,157,942,143,157,147,158,147,157,143,53,60,121,60,672,92,987,988,84,83,987,84,25,26,104,26,122,104,16,129,15,14,16,123,1027,14,123,14,129,16,1028,14,1027,141,140,131,21,1040,1039,352,140,353,350,351,312,355,356,317,1036,1035,312,1035,1036,1037,350,310,349,306,1032,305,1033,308,20,306,1033,1032,105,64,103,102,105,103,106,105,102,302,1031,1030,1032,1031,305,701,352,351,352,701,140,247,281,282,247,1018,1017,1019,251,1020,250,251,1019,1021,1022,1020,1024,1022,1023,1022,1021,255,256,1022,255,260,1024,1023,259,260,1023,289,288,215,835,836,837,836,424,837,836,835,423,424,836,423,75,174,183,926,927,417,926,173,174,927,926,174,428,841,840,427,428,840,841,428,429,428,427,33,429,428,932,428,33,932,908,909,165,909,908,5,120,524,480,86,85,165,942,85,143,85,86,143,899,898,4,37,895,111,894,895,37,895,896,111,896,895,3,895,894,3,171,170,176,170,189,176,172,170,171,169,170,172,170,190,189,828,829,827,888,804,1,109,69,108,829,826,827,826,829,834,398,397,887,888,398,887,398,108,399,398,888,108,886,885,804,886,888,887,888,886,804,808,807,395,813,815,812,815,813,814,592,162,766,162,591,766,119,162,592,591,162,119,733,558,732,730,48,729,556,730,731,730,556,48,737,561,736,560,734,735,561,560,735,560,561,114,565,739,740,565,975,88,955,954,125,155,954,953,954,155,125,151,986,145,985,986,151,986,119,145,983,984,152,984,985,152,984,584,585,984,983,584,743,742,736,742,741,736,741,742,567,976,144,150,977,144,153,144,977,150,163,89,594,595,163,594,89,163,626,163,595,596,628,163,596,759,755,760,759,758,755,758,759,584,759,760,585,584,759,585,978,573,115,573,978,572,573,574,115,573,572,747,570,571,153,571,978,153,978,571,572,745,571,570,574,575,115,575,749,750,749,575,574,626,660,659,661,660,626,993,141,131,993,994,141,994,993,139,136,1001,1002,619,164,161,620,161,145,620,619,161,597,628,596,771,597,596,772,597,771,611,160,612,611,610,160,690,127,131,127,690,689,694,693,131,693,692,131,93,106,222,675,93,222,611,644,610,607,606,160,59,127,689,127,59,990,112,46,113,112,911,912,912,911,7,1046,335,1047,800,799,12,801,800,12,799,800,57,800,801,57,790,789,775,791,790,775,792,791,775,723,722,794,440,853,852,450,863,862,451,863,450,221,919,212,919,455,212,919,456,455,940,447,446,446,447,859,447,219,448,219,447,940,447,860,859,447,448,860,939,940,444,939,938,74,940,939,74,449,219,450,219,449,448,449,861,448,449,450,862,861,449,862,220,211,212,219,220,212,211,220,213,220,74,213,220,219,74,452,453,865,452,451,212,453,452,212,453,866,865,938,76,209,937,76,938,435,936,436,936,435,935,936,437,436,936,76,937,76,936,209,936,178,209,936,935,178,1007,1008,17,230,229,265,1008,229,1009,229,230,1009,266,231,265,231,230,265,231,1010,1009,230,231,1009,878,877,465,879,466,467,879,878,466,879,467,880,272,238,237,238,1013,237,238,239,1013,278,184,215,278,276,184,279,278,215,23,278,243,243,278,244,278,279,244,239,274,240,234,1011,233,1011,234,235,234,269,235,32,78,267,78,32,466,268,233,267,78,268,267,268,78,269,268,234,233,234,268,269,270,236,235,269,270,235,78,270,269,270,78,218,65,123,103,64,65,103,65,1028,123,65,297,1028,1028,298,299,297,298,1028,298,297,64,105,298,64,503,504,970,971,504,505,504,971,970,505,504,549,547,546,953,547,503,502,546,547,502,501,502,969,500,501,969,501,546,502,544,499,543,500,499,544,499,498,543,498,499,968,499,500,968,951,950,158,950,949,158,606,640,639,607,640,606,988,130,121,130,989,121,989,632,121,632,666,121,666,632,633,632,989,631,510,511,973,39,83,973,511,39,973,39,511,40,987,39,40,39,987,83,185,216,215,216,289,215,216,185,376,29,216,376,140,697,696,142,140,141,355,142,356,315,314,353,314,352,353,1036,314,1037,314,315,1037,316,355,317,355,316,315,315,316,1037,316,1038,1037,1038,316,317,354,315,353,354,355,315,140,354,353,142,354,140,354,142,355,311,310,350,1033,307,308,307,1033,306,303,1031,302,225,303,302,682,106,681,682,683,106,683,682,699,700,683,699,140,700,699,701,700,140,700,684,683,684,700,701,683,684,106,308,309,20,343,344,305,344,306,305,684,344,343,344,684,94,245,279,280,279,245,244,283,248,282,248,247,282,247,248,1018,254,1021,1020,253,254,1020,1021,254,255,254,289,255,254,288,289,288,254,253,252,253,1020,251,252,1020,24,1025,1024,260,24,1024,285,250,284,285,251,250,285,284,215,26,391,122,391,390,122,391,26,392,258,259,1023,257,1022,256,1022,257,1023,257,258,1023,81,260,259,81,24,260,422,929,423,75,929,174,931,426,425,426,931,33,33,931,932,932,931,183,931,75,183,927,117,417,900,470,899,900,899,5,900,469,470,906,907,165,907,908,165,907,906,6,907,6,5,908,907,5,512,469,902,470,512,513,469,512,470,905,906,513,512,905,513,905,512,904,906,905,6,905,904,6,6,903,902,904,903,6,516,515,165,941,85,942,85,518,165,897,896,4,898,897,4,896,897,111,191,196,190,196,191,169,170,191,190,191,170,169,193,196,192,196,193,961,72,193,192,196,188,192,958,120,480,959,958,480,193,958,959,157,943,942,194,966,967,966,194,190,963,964,190,820,818,819,406,407,819,818,406,819,406,818,405,407,406,922,815,403,816,69,182,173,407,408,820,408,407,922,826,414,827,885,396,395,886,396,885,396,808,395,397,396,887,396,886,887,804,805,0,805,806,0,805,34,806,885,34,804,34,805,804,398,810,397,114,917,558,560,559,734,559,733,734,733,559,558,559,114,558,559,560,114,741,566,740,566,565,740,566,741,567,975,566,567,565,566,975,507,508,972,550,505,549,551,550,955,954,550,549,550,954,955,956,955,125,124,956,125,984,154,985,587,154,586,586,154,585,154,984,585,154,587,119,986,154,119,154,986,985,568,976,567,568,144,976,742,568,567,568,742,743,627,661,626,163,627,626,627,628,661,627,163,628,744,745,570,744,743,736,745,744,736,745,746,571,572,746,747,571,746,572,747,746,736,746,745,736,576,577,115,575,576,115,577,576,751,751,576,750,576,575,750,573,748,574,748,749,574,748,573,747,748,747,736,789,788,775,136,1000,1001,717,788,789,992,993,131,994,995,141,995,136,141,132,995,139,995,994,139,1003,136,1002,136,1003,141,620,653,619,597,629,628,629,56,628,690,691,674,691,675,674,675,691,692,692,691,131,691,690,131,223,675,92,675,223,674,673,672,689,690,673,689,672,673,92,673,223,92,673,690,674,223,673,674,106,680,681,679,680,106,680,697,681,680,679,696,697,680,696,679,695,696,695,694,131,140,695,131,695,140,696,678,679,106,93,678,106,695,678,694,678,695,679,676,93,675,676,675,692,693,676,692,644,645,138,645,644,611,646,645,612,645,611,612,50,124,125,159,50,125,598,50,159,50,598,631,601,159,146,602,601,146,160,604,146,59,99,990,640,99,639,126,59,60,53,126,60,688,672,60,672,688,689,59,688,60,688,59,689,8,7,113,46,8,113,913,112,912,913,912,7,8,913,7,911,910,7,7,910,5,910,909,5,909,910,165,910,112,165,910,911,112,336,335,374,375,336,374,1047,336,337,335,336,1047,336,57,337,336,375,57,1044,331,1045,371,372,333,797,796,794,796,725,724,725,1005,724,1005,725,726,725,797,726,797,725,796,793,722,721,792,793,721,722,793,794,794,793,775,793,792,775,796,795,794,795,723,794,795,796,724,723,795,724,849,437,850,848,849,847,439,440,852,439,937,938,440,439,938,870,458,871,875,463,876,939,116,938,866,454,867,454,866,453,867,454,455,455,454,212,454,453,212,864,452,865,864,863,451,452,864,451,883,882,227,882,881,265,881,31,265,468,881,880,31,881,468,1008,18,227,1007,18,1008,18,1007,17,229,228,265,228,882,265,882,228,227,228,1008,227,228,229,1008,232,266,267,232,231,266,233,232,267,1010,232,233,231,232,1010,277,278,23,278,277,276,277,23,242,276,277,242,218,273,272,274,273,218,273,238,272,238,273,239,273,274,239,276,275,218,275,274,218,274,275,240,275,241,240,275,276,241,270,271,236,271,272,237,236,271,237,271,218,272,271,270,218,297,296,64,296,65,64,65,296,297,548,504,503,547,548,503,504,548,549,548,954,549,954,548,953,548,547,953,545,500,544,545,501,500,501,545,546,546,545,952,545,544,952,541,951,542,541,950,951,157,948,947,948,157,158,949,948,158,667,53,121,666,667,121,216,79,289,377,216,29,386,377,385,697,698,681,698,682,681,682,698,699,698,140,699,698,697,140,97,142,141,356,318,317,318,1038,317,1038,318,1039,97,359,142,314,313,352,351,313,312,352,313,351,313,1036,312,313,314,1036,66,350,312,66,311,350,1035,66,312,311,66,1035,311,1034,310,309,1034,20,1034,309,310,1034,311,1035,1033,1034,1032,1034,1033,20,63,225,302,225,63,105,298,63,299,63,298,105,1031,304,305,303,304,1031,304,343,305,304,342,343,342,304,303,342,684,343,702,701,351,702,95,701,684,685,94,95,685,701,685,684,701,687,348,347,310,348,349,309,348,310,685,686,94,686,685,95,686,348,687,346,687,347,346,686,687,246,245,280,281,246,280,247,246,281,246,247,1017,245,246,19,19,246,1017,249,283,284,249,248,283,250,249,284,248,249,1018,249,1019,1018,249,250,1019,1025,261,82,24,261,1025,287,288,253,252,287,253,288,287,215,421,929,422,420,421,833,421,422,834,833,421,834,928,117,927,928,927,174,929,928,174,928,421,420,421,928,929,930,424,423,929,930,423,930,929,75,424,930,425,930,931,425,931,930,75,830,829,417,832,420,833,832,833,834,832,830,831,829,832,834,830,832,829,830,418,831,117,418,417,418,830,417,901,469,900,902,901,5,901,900,5,512,44,904,44,903,904,44,512,902,903,44,902,514,513,165,515,514,165,514,470,513,473,515,516,524,523,942,523,941,942,120,523,524,517,516,165,518,517,165,193,960,961,960,193,959,960,484,961,482,960,959,197,196,169,197,188,196,166,958,193,166,72,111,166,193,72,473,166,111,481,959,480,481,482,959,960,483,484,483,960,482,525,524,942,943,525,942,524,525,480,525,481,480,964,965,190,965,966,190,118,498,967,966,118,967,196,962,190,962,963,190,962,196,961,486,962,961,962,486,487,818,817,405,817,815,816,817,818,820,815,817,812,817,820,0,812,817,0,406,68,922,68,406,405,69,68,108,403,404,816,404,817,816,817,404,405,404,68,405,68,404,403,402,815,814,402,403,815,402,68,403,2,892,1,109,2,110,110,2,4,36,109,108,892,36,108,36,2,109,109,70,69,70,182,69,70,197,182,826,824,825,410,923,411,416,926,417,829,416,417,828,416,829,923,924,411,924,923,173,413,826,825,413,414,826,806,394,807,34,394,806,807,394,395,394,885,395,394,34,885,810,809,397,809,396,397,396,809,808,808,809,807,809,806,807,809,810,812,809,812,0,806,809,0,810,811,812,811,810,398,812,811,399,811,398,399,917,557,558,558,557,732,557,731,732,557,556,731,9,47,113,47,114,113,737,562,561,563,562,737,561,562,88,562,563,88,738,563,737,739,738,736,738,737,736,565,564,739,564,738,739,738,564,563,564,565,88,563,564,88,507,506,551,506,550,551,550,506,505,506,971,505,971,506,972,506,507,972,552,551,955,956,552,955,507,552,508,552,507,551,43,956,124,569,744,570,569,570,153,569,568,743,744,569,743,144,569,153,568,569,144,132,998,997,133,660,661,660,133,659,133,658,659,133,998,132,704,662,56,628,662,661,56,662,628,663,704,56,629,663,56,776,663,775,663,776,704,719,790,791,1001,718,1002,717,718,1001,718,719,1002,718,717,789,790,718,789,719,718,790,99,991,990,991,99,138,991,127,990,127,991,131,991,992,131,645,100,138,100,645,646,136,996,997,995,996,136,996,132,997,996,995,132,722,1004,721,1004,1003,721,723,1004,722,1004,723,724,1005,1004,724,1004,1005,96,1004,96,141,1003,1004,141,614,613,161,613,160,161,160,613,612,613,646,612,164,615,161,615,614,161,618,164,619,623,622,145,621,620,145,622,621,145,678,677,694,677,678,93,677,693,694,677,676,693,676,677,93,50,91,124,91,130,988,987,91,988,130,91,989,90,598,159,603,602,146,604,603,146,603,636,602,606,605,160,605,604,160,604,605,638,605,639,638,605,606,639,54,99,59,126,54,59,45,46,112,913,45,112,332,371,333,332,333,1045,331,332,1045,330,1044,329,330,331,1044,330,369,331,372,334,333,333,334,1046,334,335,1046,726,798,727,797,798,726,798,799,727,798,794,799,798,797,794,437,438,850,439,438,937,438,936,937,936,438,437,919,457,456,458,457,919,457,869,868,456,457,868,457,870,869,457,458,870,460,919,461,460,873,872,873,460,461,463,464,876,464,877,876,877,464,465,919,920,461,920,464,463,443,939,444,443,116,939,856,443,444,443,856,855,441,440,938,116,441,938,853,441,854,440,441,853,226,883,227,18,226,227,537,948,949,948,535,947,535,534,947,671,126,53,667,671,53,671,54,126,54,671,99,99,671,639,637,604,638,634,666,633,643,644,138,642,643,138,644,643,610,610,643,609,643,642,609,641,642,138,99,641,138,641,99,640,641,640,607,291,257,256,80,377,29,28,80,376,80,29,376,80,28,385,377,80,385,387,386,122,388,387,122,391,383,390,383,295,294,383,391,392,380,79,216,380,387,388,135,97,141,96,135,141,361,97,362,358,359,320,359,358,142,1040,1041,1042,322,1041,1040,327,1043,1042,301,63,302,301,302,1030,62,303,225,62,342,303,62,105,106,62,225,105,684,62,106,342,62,684,348,703,349,702,703,95,703,686,95,686,703,348,61,346,347,61,309,308,307,61,308,346,61,307,348,61,347,61,348,309,345,307,306,345,346,307,344,345,306,26,27,392,286,252,251,286,287,252,285,286,251,286,285,215,287,286,215,832,419,420,419,832,831,418,419,831,419,418,117,419,928,420,928,419,117,469,38,902,38,901,902,901,38,469,472,514,515,473,472,515,897,472,111,472,473,111,958,479,120,479,523,120,518,476,475,941,521,85,474,473,516,517,474,516,166,474,475,474,166,473,474,518,475,474,517,518,168,197,169,173,168,174,182,168,173,197,168,182,168,172,174,168,169,172,166,73,958,73,479,958,479,73,478,73,166,475,476,73,475,526,525,943,481,526,482,525,526,481,965,492,493,492,537,493,491,492,964,492,965,964,68,167,922,167,68,69,167,923,922,167,69,173,923,167,173,68,401,108,402,401,68,813,401,814,401,402,814,888,889,108,889,890,108,889,888,1,890,889,1,891,892,108,890,891,108,892,891,1,891,890,1,2,35,892,35,36,892,36,35,2,71,109,110,71,70,109,71,72,192,71,110,72,408,821,820,409,410,822,409,821,408,821,409,822,410,409,923,923,409,922,409,408,922,410,823,822,823,821,822,824,823,411,823,410,411,821,823,820,823,824,826,820,823,834,823,826,834,416,415,926,415,416,828,415,828,827,414,415,827,415,925,926,925,415,414,926,925,173,925,924,173,413,925,414,925,413,924,412,413,825,824,412,825,412,824,411,924,412,411,413,412,924,557,918,556,918,557,917,556,918,48,48,918,10,918,917,10,916,917,114,10,916,9,917,916,10,510,555,511,553,552,956,43,553,956,552,553,508,998,999,997,999,136,997,999,1000,136,705,133,661,662,705,661,705,662,704,776,705,704,49,629,597,49,663,629,774,49,773,49,774,775,663,49,775,49,772,773,49,597,772,784,785,713,785,784,775,786,785,775,785,714,713,714,785,786,717,716,788,716,717,1001,720,1003,1002,719,720,1002,1003,720,721,720,719,791,720,792,721,792,720,791,991,137,992,992,137,993,137,991,138,100,137,138,993,137,139,137,100,139,615,648,614,618,617,164,89,624,145,624,623,145,654,653,620,621,654,620,653,654,132,91,42,124,42,987,40,42,91,987,91,630,989,989,630,631,601,600,159,600,90,159,600,634,633,634,600,601,914,913,8,914,45,913,914,8,46,45,914,46,371,370,96,370,369,96,332,370,371,370,332,331,369,370,331,369,368,96,368,330,329,330,368,369,134,373,372,335,373,374,334,373,335,373,334,372,1005,1006,96,1006,371,96,134,1006,726,1006,1005,726,1006,372,371,1006,134,372,438,851,850,851,438,439,850,851,852,851,439,852,459,458,919,460,459,919,458,459,871,871,459,872,459,460,872,920,462,461,462,920,463,873,462,874,462,873,461,462,875,874,462,463,875,77,919,221,77,920,919,464,921,465,920,921,464,921,466,465,921,78,466,78,921,218,443,442,116,441,442,854,442,441,116,442,855,854,442,443,855,226,22,883,22,226,18,538,537,949,537,538,493,541,540,950,498,497,542,497,541,542,118,497,498,489,490,963,963,490,964,490,491,964,490,489,534,490,535,491,490,534,535,962,488,963,488,489,963,488,962,487,670,667,666,670,671,667,639,670,638,671,670,639,634,665,666,636,52,602,52,601,602,608,641,607,608,160,609,608,607,160,642,608,609,641,608,642,79,290,289,291,290,79,289,290,255,290,256,255,290,291,256,292,291,79,257,292,258,291,292,257,217,383,294,380,217,79,377,378,216,378,377,386,390,389,122,389,388,122,319,358,320,318,319,1039,319,21,1039,319,320,21,357,318,356,142,357,356,358,357,142,357,319,318,319,357,358,321,322,1040,21,321,1040,320,321,21,359,321,320,1041,323,324,322,323,1041,324,323,362,323,361,362,323,322,361,1041,325,1042,325,1041,324,327,328,1043,328,327,366,300,1030,1029,300,301,1030,300,1029,299,63,300,299,301,300,63,58,350,349,703,58,349,58,703,702,350,58,351,58,702,351,346,224,686,345,224,346,686,224,94,224,344,94,224,345,344,263,27,26,30,81,294,295,30,294,393,261,24,81,393,24,30,393,81,27,393,392,514,471,470,472,471,514,470,471,899,471,898,899,471,897,898,471,472,897,73,477,478,477,73,476,522,479,478,521,522,478,479,522,523,523,522,941,522,521,941,529,485,484,484,485,961,485,486,961,483,528,484,528,529,484,486,531,487,492,536,537,537,536,948,536,535,948,535,536,491,536,492,491,108,400,399,401,400,108,400,401,813,400,812,399,400,813,812,70,181,197,71,181,70,197,181,188,188,181,192,181,71,192,47,915,114,915,916,114,915,47,9,916,915,9,957,43,124,42,957,124,553,509,508,508,509,973,509,510,973,98,999,998,714,98,713,999,98,1000,98,714,1000,705,706,133,784,783,775,716,787,788,787,716,786,788,787,775,787,786,775,715,714,786,716,715,786,714,715,1000,1000,715,1001,715,716,1001,648,647,614,613,647,646,647,613,614,647,648,139,100,647,139,647,100,646,650,132,139,658,625,659,624,625,658,625,626,659,625,89,626,625,624,89,657,624,658,624,657,623,657,133,132,133,657,658,655,621,622,655,654,621,654,655,132,41,42,40,511,41,40,555,41,511,957,41,555,41,957,42,51,91,50,51,630,91,51,50,631,630,51,631,600,599,90,90,599,598,632,599,633,599,600,633,367,135,96,368,367,96,135,367,366,367,368,329,367,328,366,77,214,920,214,921,920,921,214,218,218,214,221,214,77,221,538,494,493,494,965,493,965,494,966,494,118,966,494,495,118,539,540,495,494,539,495,539,494,538,539,538,949,950,539,949,540,539,950,540,496,495,495,496,118,496,497,118,496,540,541,497,496,541,669,670,666,665,669,666,669,637,638,670,669,638,669,665,636,635,665,634,635,634,601,52,635,601,293,292,79,293,217,294,217,293,79,81,293,294,293,81,259,258,293,259,292,293,258,217,382,383,383,382,390,382,389,390,379,380,216,378,379,216,380,379,387,387,379,386,379,378,386,322,360,361,321,360,322,360,321,359,360,359,97,361,360,97,326,327,1042,325,326,1042,363,324,362,363,325,324,97,363,362,135,363,97,1044,67,329,67,367,329,367,67,328,1043,67,1044,328,67,1043,263,262,27,393,262,261,262,393,27,261,262,82,262,263,82,264,26,25,264,263,26,264,25,82,263,264,82,393,384,392,384,393,30,384,383,392,383,384,295,384,30,295,519,518,85,519,476,518,520,521,478,477,520,478,521,520,85,520,519,85,520,477,476,519,520,476,527,528,483,527,483,482,526,527,482,527,526,943,528,944,529,944,943,157,944,527,943,527,944,528,530,531,486,485,530,486,530,485,529,532,488,487,531,532,487,554,509,553,554,553,43,554,555,510,509,554,510,957,554,43,554,957,555,98,712,713,712,784,713,712,783,784,710,711,998,711,98,998,711,712,98,712,711,783,649,648,615,648,649,139,649,650,139,650,616,617,616,615,164,617,616,164,616,649,615,649,616,650,651,617,618,651,650,617,650,651,132,656,655,622,623,656,622,657,656,623,656,657,132,655,656,132,668,669,636,603,668,636,665,664,636,635,664,665,664,52,636,664,635,52,381,217,380,381,382,217,382,381,389,381,380,388,389,381,388,327,365,366,326,365,327,365,135,366,530,945,531,945,944,157,944,945,529,945,530,529,534,533,947,489,533,534,488,533,489,532,533,488,782,711,710,711,782,783,783,782,775,652,651,618,653,652,619,652,618,619,652,653,132,651,652,132,669,55,637,668,55,669,55,668,603,55,603,604,637,55,604,364,326,325,364,365,326,363,364,325,364,363,135,365,364,135,946,532,531,945,946,531,946,945,157,946,157,947,533,946,947,946,533,532,709,708,780,708,709,133,133,709,998,709,710,998,777,705,776,777,776,775,778,777,775,777,706,705,777,778,706,780,779,775,779,778,775,708,779,780,781,709,780,781,780,775,782,781,775,781,782,710,709,781,710,707,779,708,706,707,133,707,708,133,778,707,706,779,707,778,803,340,802,340,339,802,245,19,1016,245,1016,244,437,849,436,436,849,848,373,726,727,374,373,727,373,134,726,599,632,631,598,599,631];

 const canvas=document.createElement('canvas');canvas.className='ixRelief';canvas.width=canvas.height=1000;
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true,depth:true});
 if(!gl)return null;
 const program=gl.createProgram();
 function compile(kind,src){
  const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s);
 }
 compile(gl.VERTEX_SHADER,`attribute vec2 xy;
 attribute vec3 levels;
 uniform vec2 angle;
 uniform vec2 mixAB;
 varying vec2 uv;
 void main(){
   uv=xy/640.;
   vec3 weights=vec3(1.-mixAB.x-mixAB.y,mixAB.x,mixAB.y);
   float z=dot(levels,weights)-24.;
   vec3 p=vec3(xy.x-320.,320.-xy.y,z);
   vec2 c=cos(angle),s=sin(angle);
   p.xz=mat2(c.y,-s.y,s.y,c.y)*p.xz;
   p.yz=mat2(c.x,s.x,-s.x,c.x)*p.yz;
   gl_Position=vec4(p.xy/350.,-p.z/512.,1.);
 }`);
 compile(gl.FRAGMENT_SHADER,`precision highp float;
 varying vec2 uv;
 uniform vec2 mixAB;
 uniform sampler2D roomA,roomB,roomC;
 void main(){
   vec3 base=texture2D(roomA,uv).rgb;
   vec3 first=texture2D(roomB,uv).rgb;
   vec3 second=texture2D(roomC,uv).rgb;
   gl_FragColor=vec4((1.-mixAB.x-mixAB.y)*base+mixAB.x*first+mixAB.y*second,1.);
 }`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 gl.useProgram(program);
 const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
 const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
 for(const [name,n,offset] of [['xy',2,0],['levels',3,8]]){
  const attr=gl.getAttribLocation(program,name);
  gl.vertexAttribPointer(attr,n,gl.FLOAT,false,20,offset);
  gl.enableVertexAttribArray(attr);
 }
 images.forEach((img,i)=>{
   gl.activeTexture(gl.TEXTURE0+i);
   const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
   gl.uniform1i(gl.getUniformLocation(program,['roomA','roomB','roomC'][i]),i);
 });
 const angle=gl.getUniformLocation(program,'angle'),mix=gl.getUniformLocation(program,'mixAB');
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 return{canvas,gl,render(a,b,turn,spin){
   gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
   gl.uniform2f(angle,turn*(-.015-.086*spin),turn*(.076-.152*spin));
   gl.uniform2f(mix,a,b);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
 }};
}
function drawRoom(r,a,b,turn,spin){
 if(!turn){if(roomRig?.canvas)roomRig.canvas.style.opacity=0;return false}
 const m=qs(r,'Model');
 if(!roomRig){
   const imgs=Array.from(m.querySelectorAll('img'));
   if(imgs.some(el=>!el.complete||!el.naturalWidth))return false;
   try{roomRig=prepareRig(imgs)||{fallback:true}}catch(e){roomRig={fallback:true}}
 }
 if(!roomRig.gl||roomRig.gl.isContextLost())return false;
 const c=roomRig.canvas;
 if(!m.contains(c))m.insertBefore(c,qs(r,'Draw'));
 roomRig.render(a,b,turn,spin);c.style.opacity=turn;
 return true;
}

window.rModel=model;window.rPlan=drawing;window.rRoom=drawRoom;
v[8]={duration:20,html:()=>`
<div class="ix ix8">
<div class="ixPaper"></div>
${model(['blank','flat','office'],drawing())}
${header('Plan',icon('plane')+'План квартиры')}
${header('Space',icon('cube')+'Без мебели')}
${header('Layout1',icon('cube')+'Семейный вариант')}
${header('Reset',icon('reset')+'Смена обстановки')}
${header('Layout2',icon('cube')+'Вариант с кабинетом')}
<div class="ixPlanInfo"><span>01</span>Контуры стен<div></div><span>02</span>Расстановка<br>мебели<div></div><span>03</span>Путь к окну</div>
${detail('F1',`<div class="ixLounge" style="background-image:url(${asset('flat')})"></div>`,'Вариант 1','Стол<br>на четверых','Большой диван и обеденная зона для всей семьи.')}
${detail('F2',`<div class="ixDesk" style="background-image:url(${asset('office')})"></div>`,'Вариант 2','Рабочее<br>место','Вместо большого обеденного стола здесь рабочая зона.')}
</div>`,tick:(r,t)=>{
const wp=step(t,2.3,4.25),way=qs(r,'Route');
way.style.strokeDasharray='1';way.style.strokeDashoffset=1-wp;
const point=way.getPointAtLength(wp*way.getTotalLength());
qs(r,'Now').setAttribute('transform','translate('+point.x+' '+point.y+')');
op(r,'Way',show(t,2,2.3,4.75,5.6));
t=t<2.5?t:Math.max(2.5,t-2);
const paper=1-step(t,2.9,4.1),a=show(t,4.8,6.35,9.5,10.35),b=show(t,11.1,12.55,16.75,17.6),end=step(t,16.5,18);
op(r,'Paper',Math.max(paper,end));op(r,'Plan',Math.max(1-step(t,2.85,3.3),end));op(r,'PlanInfo',Math.max(1-step(t,2.95,3.35),step(t,17.3,18)));
op(r,'Space',show(t,3.35,3.65,4.9,5.24));op(r,'Reset',show(t,9.75,10,11.15,11.45));
op(r,'Layout1',show(t,5.25,5.6,9.3,9.65));op(r,'Layout2',show(t,11.55,11.9,16.5,16.9));
const turn=step(t,2.4,5.2)*(1-end), spin=step(t,5,10.6)-step(t,11,17.4);
const use3D=drawRoom(r,a,b,turn,spin);
const shift=(1-paper)*(1-end)*(1-Math.min(1,a+b));
css(r,'Model',{transform:`translate(${122*shift-7*turn}px, ${paper*-8-11*turn}px) perspective(1950px) rotateX(${turn*(use3D?3:8+7*spin)}deg) rotateZ(${turn*(17-21*spin)}deg) scale(${.99-.094*turn+.087*(a+b)+.04*shift})`});
op(r,'Draw',Math.max(1-step(t,2.85,3.8),step(t,17.1,18)));op(r,'blank',use3D?0:turn);op(r,'flat',use3D?0:a);op(r,'office',use3D?0:b);
const line=qs(r,'Draw').querySelector('path');line.style.strokeDasharray='1';line.style.strokeDashoffset=(1-step(t,0,1.35)+step(t,17.1,18))*.85;
qs(r,'Furn').style.clipPath='inset(0 0 '+(100-100*show(t,1.15,2.55,17.1,17.85))+'% 0)';
['F1','F2'].forEach((k,i)=>{let p=i?show(t,11.6,12.5,16.4,16.95):show(t,5.33,6.15,9.3,9.95);css(r,k,{opacity:p,transform:'translateY(-50%) translateX('+(1-p)*55+'px) scale('+(0.95+0.05*p)+')'})});
css(r,'Lounge',{transform:'scale('+(1+.09*step(t,5.5,9.4))+')'});
css(r,'Desk',{transform:'scale('+(1+.09*step(t,11.6,16.6))+')'});
}};
const utilities=[
{sym:'plug',color:'#ffd279',name:'Электрика',title:'Розетки<br>у техники',desc:'Телевизор, ноутбук и светильники можно подключить рядом.',photo:[0,0],points:[[71,240],[100,382],[526,123],[546,245],[93,464]]},
{sym:'wind',color:'#95f2dc',name:'Вентиляция',title:'Вытяжка<br>в двух зонах',desc:'Для кухни и санузла предусмотрены отдельные вытяжные решётки.',photo:null,points:[[106,448],[476,340]]},
{sym:'water',color:'#8bd7ff',name:'Вода',title:'Вода на кухне и в ванной',desc:'На плане видны точки подключения мойки, раковины и ванны.',photo:[0,100],points:[[198,510],[498,476],[564,438]]}];
const vent=`<div class="ixVent"><svg width="260" height="226" viewBox="0 0 260 226"><defs><linearGradient id="ixsteel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fdfaf2"/><stop offset=".47" stop-color="#dcd7cd"/><stop offset="1" stop-color="#baaea1"/></linearGradient></defs><rect x="37" y="38" width="190" height="147" rx="9" fill="#776e64"/><rect x="35" y="34" width="190" height="147" rx="9" fill="url(#ixsteel)" stroke="#fff"/><rect x="50" y="48" width="160" height="119" rx="4" fill="#665d52"/>${range(10).map(i=>'<rect x="50" y="'+(47+12*i)+'" width="160" height="9" rx="2" fill="url(#ixsteel)"/>').join('')}${range(4).map(i=>'<circle cx="'+(i%2?217:43)+'" cy="'+(i<2?42:173)+'" r="2.4" fill="#665d52"/>').join('')}<g stroke="#216e65" stroke-width="3" stroke-linecap="round" fill="none" class="ixAir">${range(3).map(i=>`<path d="M${74+i*37} 226q-22-32 0-58t12 -47"/>`).join('')}</g></svg></div>`;
v[9]={duration:16.5,html:()=>`<div class="ix ix9">
${model(['blank','office'],utilities.map((e,i)=>`<div class="ixLayer ixLayer${i}" style="--tint:${e.color}">${e.points.map(([x,y],j)=>`<div style="left:${x}px;top:${y}px" class="ixMark ixM${i}${j}">${icon(e.sym,25)}</div>`).join('')}</div>`).join(''))}
<div class="ixSwitch ixGlass"><div class="ixOn"></div>${utilities.map((e,i)=>`<div class="ixTab ixTab${i}">${icon(e.sym,24)}${e.name}<div class="ixTab ixDarkTab ixDarkTab${i}">${icon(e.sym,24)}${e.name}</div></div>`).join('')}</div>
${utilities.map((e,i)=>detail('Det'+i,e.photo?crop('apt',...e.photo):vent,e.name,e.title,e.desc)).join('')}
</div>`,tick:(r,t)=>{
const sel=step(t,5.1,5.65)+step(t,10.6,11.15)-2*step(t,16.15,16.5);
css(r,'On',{transform:'translateX('+(sel*188)+'px)',background:utilities[Math.round(sel)].color});
css(r,'Model',{transform:`perspective(1800px) rotateX(7deg) rotateZ(${6+Math.sin(t*2*Math.PI/16.5)*5}deg) scale(.918)`});
utilities.forEach((e,i)=>{
 const dt=t-5.5*i,p=show(dt,-.1,.19,5.05,5.38);
 css(r,'DarkTab'+i,{clipPath:'inset(0 '+Math.max(0,100*(i-sel))+'% 0 '+Math.max(0,100*(sel-i))+'% round 100px)'});
 op(r,'Layer'+i,p);css(r,'Det'+i,{opacity:p,transform:`translateY(-50%) translateY(${(1-p)*14}px)`});
 e.points.forEach((pt,j)=>{
  let k=step(dt,.05+.20*j,.45+.20*j),pulse=(Math.sin(dt*3-j*.5)+1)/2;
  css(r,'M'+i+j,{opacity:k,transform:`translate(-50%,-50%) scale(${k*(.96+.07*pulse)})`,boxShadow:`0 0 0 ${4+6*pulse}px #ffffff32,0 0 24px ${e.color},0 7px 22px #0005`});
 });
});
css(r,'Air',{strokeDashoffset:(t*45)%25});
}};
const dashlines=`<svg class="ixPaths" viewBox="0 0 640 640">
 <path fill="none" stroke="#268cb7" stroke-width="38" opacity=".20" d="M189 88V425H518"/>
 <path fill="none" stroke="#277aa1" stroke-width="3" d="M170 88V444H518M208 88V406H518"/>
 <path stroke="#b36723" opacity=".26" stroke-width="24" fill="none" d="M87 289H494V120"/>
 <path stroke="#ac6422" stroke-width="3" fill="none" d="M87 277H482V120M87 301H506V120"/>
 <path stroke="#ac6422" stroke-width="20" stroke-dasharray="2 10" opacity=".6" fill="none" d="M87 289H494V120"/>
 <path stroke="#277aa1" stroke-width="33" stroke-dasharray="2 50" opacity=".65" fill="none" d="M189 88V425H518"/>
 <g class="ixLocate" fill="none" stroke="#ef6047" stroke-width="4"><circle cx="189" cy="289" r="48"/><circle cx="189" cy="289" r="40" opacity=".38"/></g>
</svg>`;
v[10]={duration:14,html:()=>`<div class="ix ix10">
<div class="ixPaper"></div>
${model([],drawing(false)+dashlines)}
<div class="ixKey"><div class="ixCode"></div>Воздуховод<div class="ixCode"></div>Кабельный лоток</div>
<div class="ixScan"></div>
<div class="ixVolume">
<img class="ixNode" alt="" src="${asset('clash0')}">
<svg viewBox="0 0 768 467" fill="none" stroke="white" stroke-width="1.25" class="ixGuides">
<path d="M275 241 210 120H53"/><path d="M506 331 575 394H707"/><circle fill="#ffbd70" cx="275" cy="241" r="5"/><circle fill="#6dcaff" cx="506" cy="331" r="5"/>
<ellipse class="ixFlash" cx="380" cy="227" rx="83" ry="37" transform="rotate(-14 380 227)" stroke="#ff826b" fill="#fb584322" stroke-width="3"/>
</svg>
${label('Tray',48,90,'Кабельный лоток')}${label('Duct',574,402,'Воздуховод')}
</div>
${header('Plan',icon('plane')+'План инженерных сетей')}
${header('Review',icon('cube')+'Проверка высот')}
${header('Error',icon('alert')+'2 850 − 2 800 = 50 мм')}
<div class="ixAlt ixGlass"><div>Низ лотка<span>2 800 мм</span></div><i></i><div>Верх воздуховода<span>2 850 мм</span></div></div>
<div class="ixRequest ixGlass"><div class="ixAlert">${icon('alert',31)}</div><div>Проверка инженером<span>Вернуть узел проектировщику до монтажа</span></div></div>
</div>`,tick:(r,t)=>{
const change=step(t,3.7,5.8), end=step(t,13.4,14),p=change*(1-end),load=step(t,0.3,1.65);
op(r,'Paper',1-p);op(r,'Plan',Math.max(1-step(t,3.91,4.55),end));op(r,'Key',Math.max(1-step(t,3.71,4.23),end));
css(r,'Model',{opacity:1-p,transform:`perspective(1800px) translate(${p*180}px) rotateX(${p*58}deg) rotateZ(${-21*p}deg) scale(${1+.13*p})`});
css(r,'Paths',{clipPath:'inset(0 0 0 '+(100-100*load)+'%)'});
css(r,'Scan',{transform:'translateX('+(596-load*553)+'px)',opacity:show(t,.1,.3,1.65,2)});
op(r,'Locate',step(t,1.65,2.4));op(r,'Review',show(t,4.6,5.5,7.8,8.4));op(r,'Error',show(t,8.4,8.9,13.3,13.85));
css(r,'Volume',{opacity:p,transform:`translate(-50%,-50%) perspective(1800px) rotateX(${-28*(1-p)}deg) rotateZ(${-11*(1-p)}deg) scale(${.76+.33*p+.06*step(t,6,13)})`});
['Tray','Duct','Guides'].forEach(k=>op(r,k,step(t,5,5.75)));
op(r,'Flash',(.72+.28*Math.sin(t*5))*step(t,7.6,8.5));
op(r,'Alt',show(t,5.4,5.95,9.7,10.2));const z=show(t,10.22,10.72,13.38,13.9);
css(r,'Request',{opacity:z,transform:'translate(-50%,'+((1-z)*40)+'px)'});
}};
// Project the actual panoramic render onto a rotating, perspective-correct camera.
let camera=null;
function makeCamera(img) {
 const canvas=document.createElement('canvas');canvas.width=1128;canvas.height=864;
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});
 if(!gl)return null;
 const program=gl.createProgram();
 function attach(type,src){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);
 }
 attach(gl.VERTEX_SHADER,'attribute vec2 pos; varying vec2 uv; void main(){uv=pos; gl_Position=vec4(pos,0.,1.);}');
 attach(gl.FRAGMENT_SHADER,`precision highp float;
 varying vec2 uv;
 uniform sampler2D panoramic;
 uniform float yaw, lens;
 void main(){
 vec3 ray=normalize(vec3(uv.x*1.30556*lens,uv.y*lens-.028,1.));
 vec2 pt=vec2(.5+(atan(ray.x,ray.z)+yaw)/6.2831853,.5-asin(ray.y)/3.14159265);
 gl_FragColor=texture2D(panoramic,pt);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const pos=gl.getAttribLocation(program,'pos');gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(pos);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
 const yaw=gl.getUniformLocation(program,'yaw'),lens=gl.getUniformLocation(program,'lens');
 return {canvas,gl,draw(angle,zoom){gl.uniform1f(yaw,angle);gl.uniform1f(lens,zoom);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}};
}
const status=['Продано','Бронь','Свободно'];
const floors=[[149,111,2],[227,242,1],[302,144,0],[462,144,2],[542,209,0],[621,272,2],[302,337,2],[463,337,1],[543,402,0],[385,242,2]];
v[19]={duration:21,html:()=>`<div class="ix ix19">
<div class="ixFacade">${crop('arch',100,0)}
${floors.map(([x,y,s],i)=>`<div class="ixPin ixPin${i} ixS${s}" style="left:${x}px;top:${y}px"></div>`).join('')}
<div class="ixSelected"><div></div><div></div></div>
</div>
<div class="ixFront">${crop('arch',0,0)}</div>
<div class="ixTour"><img alt="" class="ixPanorama" src="${asset('loft')}"></div>
<div class="ixOut">${crop('arch',100,100)}</div>
<div class="ixShade"></div>
<div class="ixStock ixGlass">${status.map((txt,i)=>`<div><span class="ixS${i}"></span>${txt}</div>`).join('')}</div>
${header('Explore',icon('home')+'Выбор квартиры')}
${header('Touring',icon('pano')+'Тур по квартире')}
${header('Outdoors',icon('home')+'Вид из окна')}
<div class="ixProperty ixGlass"><div><div class="ixFree"><i></i>Свободно</div>Квартира № 74</div><div class="ixSplit"></div><div>1 комната · 7-й этаж<span>Два окна во двор</span></div></div>
<div class="ixBook ixGlass"><div>Очный просмотр<span>Квартира № 74</span></div><div class="ixCTA">${icon('lock',26)}Запись на просмотр</div></div>
<div class="ixBooked ixGlass"><div class="ixAccept">${icon('check',35)}</div><div>Заявка на просмотр<span>Квартира № 74 · пример записи</span></div></div>
</div>`,tick:(r,t)=>{
 const ext=step(t,1.6,2.65), focus=step(t,4.2,6.1), zoom=step(t,7.4,8.95), indoors=show(t,8.05,8.95,14.52,15.6), toCourt=step(t,14.52,15.6),end=step(t,20.35,21);
 css(r,'Front',{opacity:Math.max(1-ext,end),transform:`scale(${1+.22*step(t,0,2.55)*(1-end)}) translateX(${-2*ext*(1-end)}%)`});
 css(r,'Facade',{opacity:1-step(t,8.05,8.95),transform:`translate(-50%,-50%) perspective(1400px) rotateY(${-11*(1-step(t,1.8,4))}deg) scale(${1.47+.18*step(t,1.8,4)+.9*focus+3*zoom})`});
 floors.forEach(([x,y,s],i)=>{
  const q=step(t,2.38+i*.1,2.98+i*.1)*(1-step(t,4.45+i*.035,5.47+i*.02));
  css(r,'Pin'+i,{opacity:q,transform:`translate(-50%,-50%) scale(${q*(i==9?1.3:1)})`});
 });
 const locate=show(t,4.55,5.17,7.85,8.55);
 css(r,'Selected',{opacity:locate,transform:'scale('+(1.18-.18*locate)+')'});
 css(r,'Stock',{opacity:show(t,2.3,2.8,4.65,5.2)});
 op(r,'Explore',Math.max(1-step(t,1.7,2.2),end));op(r,'Touring',show(t,8.85,9.4,14.2,14.73));
 op(r,'Outdoors',show(t,15.5,16,20.25,20.7));
 const unit=show(t,5,5.6,7.92,8.35);
 css(r,'Property',{opacity:unit,transform:'translate(-50%,'+((1-unit)*45)+'px)'});
 const tour=qs(r,'Tour'), img=qs(r,'Panorama');
 css(r,'Tour',{opacity:indoors});
 if(t>7.5&&t<15.65&&img.complete&&img.naturalWidth){
  if(!camera){try{camera=makeCamera(img)||{fallback:true}}catch{camera={fallback:true}}}
  const progress=step(t,8.23,14.7),yaw=-1.28+1.79*progress-.50*step(t,13.2,15.5);
  if(camera.gl&&!camera.gl.isContextLost()){
    if(!tour.contains(camera.canvas))tour.appendChild(camera.canvas);
    camera.draw(yaw,.79-.23*step(t,13.72,15.55));
  }else{img.style.transform='translateX('+(-50-13*yaw)+'%) scale(1.12)'}
 }
 css(r,'Out',{opacity:toCourt*(1-end),transform:'scale('+(1.02+.12*step(t,14.5,20.65))+')'});
 const book=show(t,15.56,16.2,18.34,18.78),confirm=show(t,18.77,19.15,20.4,20.9);
 css(r,'Book',{opacity:book,transform:`translate(-50%,${(1-book)*55}px)`});
 css(r,'CTA',{transform:'scale('+(1-.06*show(t,17.8,18.03,18.1,18.35))+')'});
 css(r,'Booked',{opacity:confirm,transform:`translate(-50%,${(1-confirm)*27}px)`});
}};
})();

;
(()=>{
const V=window.Visuals,A=window.asset;
const e=(t,a,b)=>{let x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)};
const show=(el,f,d=18)=>{el.style.opacity=f;el.style.transform='translate3d(0,'+(1-f)*d+'px,0)'};
const icon=k=>'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85">'+({cam:'<rect x="2" y="6" width="13" height="12" rx="3"/><path d="M15 10L22 6v12l-7-4"/>',time:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',chat:'<path d="M5 17Q2 16 2 11C2 0 22 0 22 11Q22 21 9 19L4 22Z"/><path d="M7 9h10m-10 4h7"/>',measure:'<path d="M2 16L16 2l6 6L8 22ZM6 12l3 3m0-6 2 2m1-5 3 3"/>',map:'<path d="M2 4v16h20V4ZM12 4v9h3m4 0h3M7 13H2"/>',report:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h3"/>'})[k]+'</svg>';
const scene=(im,pos,sz='1880px auto')=>'background:url("'+A(im)+'") '+pos+' / '+sz+' no-repeat';
const foot=(rows)=>'<div class="bsfoot">'+rows.map(([type,label,heading,sub])=>'<div class="bsnote"><span>'+icon(type)+label+'</span><strong>'+heading+'</strong><small>'+sub+'</small></div>').join('')+'</div>';
const notes=(r,t,times)=>r.querySelectorAll('.bsnote').forEach((el,i)=>show(el,(i?e(t,times[i]-0.08,times[i]+.39):1)*(i+1<times.length?1-e(t,times[i+1]-.43,times[i+1]-.02):1),12));
const cam=(text)=>'<div class="bscam">'+icon('cam')+text+'</div>';
const clock=t=>String(t|0).padStart(2,'0');
V[14]={duration:17,html:()=>`<div class="bs bs14"><div class="bsphoto"><div class="bsview" style='${scene('sites','right top')}'>
<div class="bsbot"><div class="bsshadow"></div><img src="${A('loader')}">${[26.8,61.3].map(x=>`<div class="bswheel" style="left:${x}%;background-image:url('${A('loader')}');background-position:${x<30?-28:-86}px -45px"></div>`).join('')}<div class="bslock"><i>В движении</i></div></div>
<div class="bslock bsdigger"><i>Без движения <b></b></i></div>
</div><div class="bsfade"></div>${cam('Камера 02')}<div class="bstime"></div></div>
${foot([['time','Анализ движения','Экскаватор стоит, погрузчик работает','Камера фиксирует длительность каждой паузы.'],['chat','Уведомление прорабу','Экскаватор стоит 15 минут','Перерыва в графике нет. Почему остановили работы?'],['chat','Ответ прораба','Бригада ждёт самосвал','Диспетчер уточняет время подачи следующей машины.']])}</div>`,
tick:(r,t)=>{
const q=s=>r.querySelector('.'+s), f=e(t,0,9)-e(t,9,17),d=Math.max(0,Math.min(1,(t-.25)/7.5)),sec=Math.round(900*d)+Math.max(0,Math.floor(t-7.75));
q('bsview').style.transform='scale('+(1.003+.032*e(t,0,7.75)-.032*e(t,10,17))+')';
q('bsbot').style.transform='translate3d('+(61+f*75)+'px,'+(325+f*31)+'px,0) scale('+(0.76+f*.24)+')';
r.querySelectorAll('.bswheel').forEach(w=>w.style.transform='translate(-50%,-50%) rotate('+(f*535)+'deg)');
q('bsbot').querySelector('i').style.transform='translateX(-50%) scale('+(1.24-.24*f)+')';
let hm=(t<7.75?'<em>×120</em>':'')+'09:'+clock(15+sec/60)+':'+clock(sec%60); if(q('bstime').bsTime!==hm){q('bstime').innerHTML=hm;q('bstime').bsTime=hm}
q('bsdigger').querySelector('b').textContent=clock(sec/60)+':'+clock(sec%60);
q('bsdigger').style.setProperty('--bs-ink',t<7.7?'#ffcd77':'#ffad54');
r.querySelectorAll('.bslock').forEach((el,i)=>el.style.opacity=e(t,i*.3,i*.3+.7)*(1-e(t,16.25,17)));
notes(r,t,[0,7.8,12.2]);
}};
const mkPlan=()=>{
const polys=[],add=(fill,arr,stroke='none',w=1)=>polys.push({fill,arr,stroke,w});
const plane=(x,z,X,Z,h,c,st,w)=>add(c,[[x,h,z],[X,h,z],[X,h,Z],[x,h,Z]],st,w);
const box=(x,z,X,Z,h,c,s,top,y=0)=>{
  const face=(x,z,X,Z,c)=>add(c,[[x,y,z],[x,h,z],[X,h,Z],[X,y,Z]],'#34445245',.6);
  face(x,z,X,z,c);let a=x>0?x:X;face(a,z,a,Z,s);plane(x,z,X,Z,h,top,'#33414f77',.6)
};
const stud=(x,z,X,Z,h,y)=>box(x,z,X,Z,h,'#6d7c87','#9ba9ad','#ced8dc',y);
plane(-4,.3,5.4,10.4,0,'url(#bsfloor)');
for(let i=1;i<=10;i++) plane(-4,i,5.4,i+.012,.001,'#36465530');
for(let i=-3;i<=5;i++) plane(i,.3,i+.012,10.4,.001,'#36465530');
const wall=(x,z,X,Z,h=2.42)=>box(x,z,X,Z,h,'#c8c4ba','#a6a9a6','#304053');
wall(-4,10.2,5.4,10.4);wall(-4,.3,-3.8,10.4);wall(5.2,.3,5.4,10.4);
wall(-4,.3,-.55,.5);wall(.55,.3,5.4,.5);
for(let z=1;z<10;z+=1.5) {
  add('#c1d8e2',[[-3.78,.05,z],[-3.78,2.3,z],[-3.78,2.3,z+1.3],[-3.78,.05,z+1.3]],'#586e78');
  add('#fff4cb50',[[-3.78,.01,z],[-.4,.01,z-.95],[-.4,.01,z+.12],[-3.78,.01,z+1.3]]);
}
wall(2.6,8.4,5.4,8.56);wall(1.06,3.12,5.4,3.28,.04);
for(let z of [8.5,5.7]){plane(-1.65,z-.46,-.16,z+.25,.01,'#75634733');wall(-1.8,z,-1.4,z+.32)}
for(let i=0;i<10;i++) {let z=8.3-i*.56;plane(1.05,z-.17,1.90,z,.01,'#61462c26');stud(1.05,z,1.12,z+.05,2.36,0)}
stud(1.05,3.26,1.12,8.4,2.36,2.31);
plane(1.04,3.26,1.12,8.4,.03,'#687681');
plane(.69,3.26,.81,8.4,.03,'#10a876');
return polys
};
const pg=mkPlan();
function project(t){
const ang=(1-e(t,2.9,7))*Math.PI/2,si=Math.sin(ang),co=Math.cos(ang),D=5.5+9.4*si, cz=5.5-co*D, ch=1+si*D;
const p=([x,y,z])=>{const s=697/Math.max(.16,(z-cz)*co-(y-ch)*si);return [(455+15*si+s*x).toFixed(1),(288-26*si-s*((z-cz)*si+(y-ch)*co)).toFixed(1)].join(',')};
return pg.map(({arr,fill,stroke,w})=>'<polygon points="'+arr.map(p).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>').join('')
}
V[15]={duration:17,html:()=>`<div class="bs bs15"><div class="bsphoto"><div class="bsview" style='${scene('sites','left bottom')}'></div>
<div class="bsplan"><svg width="940" height="528" viewBox="0 0 940 528"><defs><linearGradient id="bsfloor" x2="70%" y2="100%"><stop stop-color="#f5ecdf"/><stop offset="1" stop-color="#b1afa8"/></linearGradient><linearGradient id="bscone" x2="0" y2="1"><stop stop-color="#007aff" stop-opacity=".07"/><stop offset="1" stop-color="#007aff" stop-opacity=".6"/></linearGradient></defs>
<g class="bspolys"></g><g class="bsfield"><path d="M470 439L318 125Q470 60 622 125Z" stroke="#1166db" fill="url(#bscone)" stroke-width="2" stroke-dasharray="8 7"/><path d="M470 439L470 120" stroke="#106aff" stroke-width="2" class="bsbeam"/></g></svg>
<div class="bsorigin">${icon('cam')}</div></div>
<div class="bsfade"></div>
<svg class="bsmeasure" width="940" height="529" viewBox="0 0 836 470" fill="none">
<g class="bsright"><path d="M460 331V157L548 0V445Z" fill="#03f99e" fill-opacity=".19" stroke="#1bffab" stroke-width="3"/><path d="M461 331L548 445" stroke="#35ffad" stroke-width="6"/><path d="M461 233H331" stroke="#40ffad" stroke-width="2"/><circle cx="461" cy="233" r="5" fill="#42ffae"/></g>
<g class="bswrong"><path d="M484 330V156L604 0V445Z" fill="#ff4c48" fill-opacity=".24" stroke="#ff5454" stroke-width="3"/><path d="M485 330L604 445" stroke="#ff564c" stroke-width="6"/><path d="M604 217H650" stroke="#ff6a6a" stroke-width="2"/><circle cx="604" cy="217" r="5" fill="#ff504b"/></g>
<g class="bsdim" stroke="white" stroke-width="2"><path d="M508 394h43m-36-6-7 6 7 6m29-12 7 6-7 6M530 391V370"/></g>
</svg>
<div class="bslab bsgreen">Проект</div><div class="bslab bsred">Каркас</div><div class="bslab bssize">30 см</div>
${cam('Камера 04')}<div class="bssweep"></div></div>
${foot([['map','План этажа','Где должна стоять перегородка?','Зелёная линия показывает положение стены по проекту.'],['cam','Съёмка с объекта','Совмещаем модель и кадр','Сравниваем проект с положением металлических стоек.'],['measure','Проверка до обшивки','Каркас смещён на 30 см','Инженер проверит размер на месте до начала отделки.']])}</div>`,
tick:(r,t)=>{
const q=s=>r.querySelector('.'+s), pitch=e(t,6.6,7.5)*(1-e(t,16.3,17));
const fp=q('bspolys'),key=t>16?0:Math.max(0,Math.floor((t-2.9)*30));
if(key<=123 && fp.bsKey!==key){fp.bsKey=key;fp.innerHTML=project(key/30+2.9)}
q('bsplan').style.opacity=1-pitch;
q('bsbeam').setAttribute('transform','rotate('+(-24+48*e(t,.25,2.9))+' 470 439)');
for(let s of ['bsorigin','bsfield']) q(s).style.opacity=1-e(t,2.8,3.3);
for(let [k,s] of [['bsright bsgreen',6.95],['bswrong bsred',8.6],['bsdim bssize',10.4]]) for(let cl of k.split(' '))q(cl).style.opacity=e(t,s,s+.75)*pitch;
q('bssweep').style.transform='translateX('+(-310+1240*e(t,7,10.4))+'px)';
notes(r,t,[0,3.6,10.8])
}};
const levels=[[6,10,10],[5,8,8],[4,5,8]];
V[16]={duration:17,html:()=>`<div class="bs bs16">
<div class="bsfull" style='${scene('work','left bottom','2160px auto')}'></div><div class="bsfog"></div>
<div class="bssite" style='${scene('work','-70px bottom','2160px auto')}'>
${levels.map(([n,f,p],i)=>`<div class="bsrow" style="top:${262+i*74}px; --bs-clr:${i<2?'#68f6bd':'#ffba61'}"><div class="bszone"><div></div></div><div class="bsflt">${icon('cam')}${n}-й этаж</div></div>`).join('')}
<div class="bswindow"></div></div>
<div class="bsfheader">${icon('cam')}Камеры на этажах</div>
<div class="bsopen"><b>Контроль отделки</b>Сравниваем съёмку с графиком работ</div>
<div class="bsfeed" style='${scene('sites','left bottom','765px auto')}'><div>${icon('cam')}4-й этаж · 16:58</div></div>
<div class="bsrep">
<div class="bsrptitle">${icon('report')}Сводка на 17:00</div>
<div class="bsresult">Готово <strong>23</strong> из 26 по плану</div>
<div class="bslabels"><span>Этаж</span><span>Готово</span><span>План</span></div>
${levels.map(([n,f,p],i)=>`<div class="bstrow" style="--bs-clr:${i<2?'#68f6bd':'#ffba61'}">
<div><b>${n}-й</b><b>${f}</b><b>${p}</b></div>
<div class="bscells">${Array.from({length:10},(_,j)=>`<i class="${j<p?'bstarget':''}">${j<f?'<u></u>':''}</i>`).join('')}</div></div>`).join('')}
<div class="bsdecision"><b>4-й этаж</b><strong>Отставание на 3 квартиры</strong><span>Проверить готовность стен и направить отделочников.</span></div>
</div></div>`,
tick:(r,t)=>{
const q=s=>r.querySelector('.'+s),end=1-e(t,16.15,17),open=e(t,3.45,5)*end;
q('bssite').style.transform='perspective(1250px) translate3d('+(-53*open)+'px,0,0) rotateY('+(-12*open)+'deg) scale('+(1+.15*open)+')';
q('bsopen').style.opacity=1-open;
q('bswindow').style.opacity=1-open*.9;
q('bsrep').style.opacity=open;
q('bsrep').style.transform='translate3d('+(1-open)*514+'px,0,0)';
q('bsfheader').style.transform='translate3d(0,'+28*open+'px,0)';
r.querySelectorAll('.bsrow').forEach((el,i)=>{
const start=4.5+i*2.05;
el.style.opacity=e(t,.25+i*.72,1+i*.72)*end;
const f=e(t,start,start+1.45);
el.querySelector('.bszone div').style.transform='scaleX('+f+')';
el.style.setProperty('--bs-ended',f);
const list=r.querySelectorAll('.bstrow')[i];
show(list,e(t,start,start+.55));
list.querySelectorAll('u').forEach((u,j)=>u.style.opacity=e(t,start+.18+j*.105,start+.41+j*.105))
});
show(q('bsresult'),e(t,10.1,10.75));show(q('bsdecision'),e(t,10.75,11.4));show(q('bsfeed'),e(t,9.7,10.7)*end,32);
}};
})();

;
;(()=>{
'use strict';
const V=window.Visuals, A=window.asset, sel=(r,k)=>r.querySelector('.ft'+k), sat=x=>Math.max(0,Math.min(1,x));
const smooth=(x,a,b)=>{let f=sat((x-a)/(b-a));return f*f*(3-2*f)};
const scene=(n,body)=>'<div class="ftRoot ft'+n+'">'+body+'</div>';
const tag=(txt,icon='')=>'<div class="ftTag ftGlass">'+(icon?'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icon+'"/></svg>':'')+txt+'</div>';
const subt='<div class="ftSub"><div class="ftName"></div><div class="ftLine"></div></div>';
const update=(r,k,s)=>{const el=sel(r,k); if(el.textContent!==s)el.textContent=s};
const pair=(r,a,b='')=>{update(r,'Name',a);update(r,'Line',b)};
const mark=(key,x,y,title,side='')=>'<div class="ftMarker ft'+key+' '+side+'" style="left:'+x+'px;top:'+y+'px"><span></span><div class="ftGlass">'+title+'</div></div>';
const reveal=(r,k,alpha,t)=>{const m=sel(r,k);m.style.opacity=alpha;m.style.transform='translateY('+(1-alpha)*6+'px)';m.style.setProperty('--pulse',.74+.22*Math.sin(t*3.3))};
const quad=(s,k,i,more='')=>'<div class="ftPhoto ft'+k+'" style="background-image:url(&quot;'+A(s)+'&quot;);background-position:'+(i%2?'right':'left')+' '+(i>1?'bottom':'top')+'">'+more+'</div>';
// The panoramas share a single virtual camera. Reproject from longitude and
// latitude for every frame, including during the changes of finish.
let tour;
function getTour(){
 if(tour)return tour;
 const imgs=['empty','loft','graphite'].map(n=>{let x=new Image();x.src=A(n);return x});
 const surface=document.createElement('canvas');surface.width=1128;surface.height=864;
 function gpu(){
 const g=surface.getContext('webgl',{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:true});
 if(!g)throw Error();surface.addEventListener('webglcontextlost',()=>{tour.draw=cpu()},{once:true});
 const p=g.createProgram();
 function shader(type,source){const s=g.createShader(type);g.shaderSource(s,source);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error();g.attachShader(p,s)}
 shader(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 q;void main(){gl_Position=vec4(a,0.,1.);q=a;}');
 shader(g.FRAGMENT_SHADER,'precision highp float; varying vec2 q; uniform sampler2D e; uniform sampler2D l; uniform sampler2D d; uniform vec3 cam; uniform vec3 w; uniform float dusk; void main(){ vec3 ray=vec3(q.x*cam.z*.54,q.y*cam.z*.38,1.);float c=cos(cam.y*.54),s=sin(cam.y*.54);ray.yz=mat2(c,-s,s,c)*ray.yz;float angle=atan(ray.x,ray.z)/.54;float elev=atan(ray.y,length(ray.xz))/.54;vec2 uv=vec2(.5+(angle+cam.x)*.15915494,.5-elev*.318309886);vec3 a=texture2D(l,uv).rgb;vec2 p=(uv-vec2(.5,.501))*vec2(4.5,2.4);float win=1.-smoothstep(.20,.36,max(abs(p.x),abs(p.y)));vec3 tone=mix(vec3(.79,.65,.53),vec3(.31,.41,.58),win);float lamp=pow(max(0.,1.-length(p-vec2(.57,-.19))),4.)+pow(max(0.,1.-length(p-vec2(-.68,-.15))),4.);a=mix(a,a*tone+lamp*a*vec3(.49,.35,.17),dusk);gl_FragColor=vec4(texture2D(e,uv).rgb*w.x+a*w.y+texture2D(d,uv).rgb*w.z,1.);}');
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error();g.useProgram(p);
 const buf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);
 const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
 imgs.forEach((img,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);g.uniform1i(g.getUniformLocation(p,'eld'[i]),i)});
 const cam=g.getUniformLocation(p,'cam'),w=g.getUniformLocation(p,'w');
 const dk=g.getUniformLocation(p,"dusk");return (yaw,pitch,fov,mix,hour=0)=>{g.uniform1f(dk,hour);g.uniform3f(cam,yaw,pitch,fov);g.uniform3fv(w,mix);g.drawArrays(g.TRIANGLE_STRIP,0,4)};
 }
 function cpu(){
 const cv=document.createElement('canvas');cv.width=940;cv.height=720;const cx=cv.getContext('2d',{alpha:false});tour.surface=cv;
 return (yaw,pitch,fov,mix,hour=0)=>{cv.style.filter='brightness('+(1-.39*hour)+') sepia('+(hour*.28)+')';
 let weight=0;
 imgs.forEach((im,i)=>{if(mix[i]<=0)return;weight+=mix[i];cx.globalAlpha=mix[i]/weight;
 const unit=im.width/(2*Math.PI);
 for(let x=0;x<940;x+=4){let u=(x-470)*fov*.54/470;let phi=Math.atan(u)/.54,h=Math.atan(.38*fov/Math.sqrt(1+u*u))*unit/.54;
 const sw=unit*(Math.atan(u+4*fov*.54/470)/.54-phi);
 cx.drawImage(im,im.width/2+unit*(phi+yaw),im.height/2-h-unit*pitch,sw,2*h,x,0,4,720)}
 })};
 }
 tour={surface,render(host,...args){if(!this.draw){if(!imgs.every(i=>i.complete&&i.naturalWidth))return;try{this.draw=gpu()}catch(e){this.draw=cpu()}}if(this.surface.parentNode!==host)host.replaceChildren(this.surface);this.draw(...args)}};
 return tour;
}
window.rTour=getTour;
V[20]={duration:22,html:()=>scene(20,'<div class="ftLens" style="background-image:url(&quot;'+A('empty')+'&quot;)"></div><div class="ftShade"></div>'+tag('Панорама гостиной','M9 15c-4-.4-7-1.7-7-3.7S6 7 12 7s10 2 10 4.3c0 1.7-1.8 2.8-5 3.4 M6.5 12.6 9.5 15l-3 2.4')+'<div class="ftBearing ftGlass" style="border-radius:23px"><svg viewBox="0 0 180 161" width="182" height="162"><defs><radialGradient id="beam"><stop offset="5%" stop-color="#ffecc3"/><stop offset="95%" stop-color="#ffda83" stop-opacity=".22"/></radialGradient></defs><path d="M76 146H15V14H33m37 0h33m40 0h22v132h-68M89 14v75h5m18 0h53m-51 0v13m0 15v29" stroke="#eff7fc" stroke-width="3.7" fill="none"/><path d="M33 14h37m33 0h40" stroke="#92cefd" stroke-width="2"/><path d="M18 120h11v12h38v11H18ZM70 36H58v36h12ZM159 36h-42v35h42ZM35 102h27v13H35Z" fill="#ffffff42" stroke="#dadfea"/><g transform="translate(49 78)"><g class="ftCone" style="transform-origin:0px 0px"><path d="M0 0L-29 -41A50 50 0 0 1 29 -41Z" fill="url(#beam)" stroke="#ffeab2" stroke-width="1.6"/></g><circle r="5.5" fill="white" stroke="#ac7328" stroke-width="2"/></g></svg></div>'+subt),tick(r,t){
 const k=smooth(t,3,4.35),d=smooth(t,12,13.6),end=smooth(t,20,22);
 const yaw=-.56+.56*smooth(t,0,3.55)-1.94*smooth(t,4.15,8.7)+1.94*smooth(t,8.7,13.2)+1.09*smooth(t,13.2,16.8)-1.65*smooth(t,16.8,22);
 const pitch=-.078-.113*smooth(t,4.2,8.5)+.13*smooth(t,10,13)-.09*smooth(t,13,16.9)+.073*smooth(t,17,22);
 const fov=1.27-.17*smooth(t,4.2,8.5)+.22*smooth(t,9,13)-.25*smooth(t,13,17)+.20*smooth(t,17,22);
 getTour().render(sel(r,'Lens'),yaw,pitch,fov,[1-k+end,k-d,d-end]);
 sel(r,'Cone').style.transform='rotate('+(yaw*57.3)+'deg)';
 if(k<.5||end>.5)pair(r,'Без отделки','Окно во двор и розетки для техники');
 else if(d<.5)pair(r,'Светлый дуб',yaw<-.93?'Обеденный стол рядом с кухней':'Зона отдыха у окна');
 else pair(r,'Графит','Мягкий свет для вечернего отдыха');
}};
V[21]={duration:19,html:()=>scene(21,[0,1,2,3].map(i=>quad('rooms','Style'+i,i)).join('')+'<div class="ftBlade"></div><div class="ftOutline"></div><div class="ftShade"></div>'+tag('Виртуальная отделка','M3 6h4l2-2h6l2 2h4v14H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0')+subt+'<div class="ftColors ftGlass"><i></i><i></i><i></i></div>'),tick(r,t){
 const frames=[smooth(t,1.2,4.1),smooth(t,6,8.6),smooth(t,10.1,12.9)],reset=smooth(t,17,19);
 let edge=0,id=0;
 frames.forEach((v,i)=>{v*=1-reset;const el=sel(r,'Style'+(i+1));el.style.clipPath='inset(0 '+(178+940*(1-v))+'px 0 0)';if(v>.5)id=i+1;if(v>0&&v<1)edge=v});
 const divider=sel(r,'Blade');divider.style.opacity=edge?1:0;divider.style.transform='translateX('+(940*edge)+'px)';
 const check=smooth(t,13.6,14.5)-smooth(t,16.6,17.3);sel(r,'Outline').style.opacity=check;
 pair(r,['Исходное фото','Тёплый минимализм','Неоклассика','Лофт'][id],check>.34?'Сверяем размер и положение окна':id?'Вариант '+id+' из 3':'Квартира до ремонта');
 sel(r,'Colors').style.opacity=smooth(t,2.1,3.4)-smooth(t,17.2,18.5);
 const tones=[['#cac2b9','#968f8b','#413e3c'],['#f2e5d7','#cd995e','#766148'],['#f2eedd','#d2ad61','#243f75'],['#b35f42','#8e5839','#252729']][id];
 const palette=sel(r,'Colors'); if(palette.dataset.sample!==String(id)){palette.dataset.sample=String(id);palette.querySelectorAll('i').forEach((e,i)=>e.style.backgroundColor=tones[i])}
}};
const zones=[
 [0,'Гостиная','Две розетки над тумбой под телевизором','Розетки ТВ',.565,.575,''],
 [3,'Спальня','Проверяем розетку у прикроватной тумбы','Лампа',.083,.573,''],
 [2,'Кухня','Подключение мойки внутри шкафа','Вода и слив',.691,.646,'ftLeft'],
 [1,'Ванная','Где подключить смеситель','Смеситель',.38,.488,'']
];
V[22]={duration:18,html:()=>scene(22,zones.map(([i,a,b,c,x,y,s],j)=>quad('apt','Zone'+j,i,mark('Point'+j,1086*x,724*y,c,s))).join('')+'<div class="ftShade"></div>'+tag('Точки подключения','M8 3v5m8-5v5M6 8h12v3a6 6 0 0 1-12 0z M12 17v4')+'<div class="ftCount ftGlass"></div>'+subt),tick(r,t){
 const id=Math.floor(t/4.5)%4;
 zones.forEach((z,i)=>{const dt=(t-i*4.5+18+.5)%18-.5,el=sel(r,'Zone'+i);
 const intro=smooth(dt,-.5,.5),out=smooth(dt,4,5);
 el.style.opacity=i===0?1:intro-(i===3?out:0);el.style.visibility=dt>5&&i>0?"hidden":"visible";el.style.transform='scale('+(1+.095*smooth(dt,-.5,4.5))+')';
 reveal(r,'Point'+i,smooth(dt,.43,1.13)-smooth(dt,3.6,4.14),t);
 });
 update(r,'Count','0'+(id+1)+' / 04');pair(r,zones[id][1],zones[id][2]);
}};
const quote=(label,cost)=>'<div class="ftItem"><div>'+label+'</div><strong>'+cost+' ₽</strong></div>';
V[23]={duration:16,html:()=>scene(23,'<div class="ftGrid"></div>'+tag('<span class="ftOpt"></span>','M3 4h18v16H3zM3 11h18 M9 11v9M15 11v9')+'<div class="ftCabinet"><img alt="" class="ftLong" src="'+A('install0')+'"><img alt="" class="ftShort" src="'+A('install1')+'"><img alt="" class="ftBase" src="'+A('install1')+'"><img alt="" class="ftMoving" src="'+A('install0')+'"><svg viewBox="0 0 900 508" class="ftPipe"><path pathLength="1" class="ftCold" d="M295 330L543 339Q610 341 611 316V288" stroke="#6cdcff"/><path pathLength="1" class="ftHot" d="M295 347L558 360Q611 363 615 351" stroke="#ff7858"/><path pathLength="1" class="ftDrain" d="M312 363L585 380Q655 383 640 293" stroke="#fff"/></svg>'+mark('Out',325,364,'Выводы','ftLeft')+mark('Sink',625,238,'Мойка')+'</div><div class="ftBill"><div class="ftCosts ftOriginal">'+quote('Вода и слив','12 000')+quote('Отделка','6 000')+quote('Итого','18 000')+'</div><div class="ftCosts ftNew">'+quote('Перестановка секций','3 000')+quote('Перенос труб','0')+quote('Итого','3 000')+'</div><div class="ftCosts ftDiff">'+quote('Перенести трубы','18 000')+quote('Сдвинуть мойку','3 000')+quote('Разница','15 000')+'</div></div>'),tick(r,t){
 const wipe=smooth(t,6,7.75)-smooth(t,15,16), total=smooth(t,10.5,11.35)-smooth(t,15,16);
 const shift=smooth(t,6.52,7.15)-smooth(t,15.3,15.7);
 const paths=sel(r,'Pipe').querySelectorAll('path');
 paths.forEach((p,i)=>p.style.strokeDashoffset=1-smooth(t,1+i*.35,3.6+i*.35));
 sel(r,'Pipe').style.opacity=1-smooth(t,5.65,6.34);
 sel(r,'Short').style.clipPath='inset(265px 0 0 '+100*(1-wipe)+'%)';
 sel(r,'Base').style.clipPath='inset(0 0 243px '+(wipe>.98?0:450)+'px)';
 sel(r,'Moving').style.transform='translate('+(-344*wipe)+'px, '+(-4*wipe-8*Math.sin(wipe*Math.PI))+'px)';
 sel(r,'Moving').style.opacity=1-smooth(wipe,.965,1);
 
 const show=smooth(t,.15,1)-smooth(t,5.7,6.37)+smooth(t,7.5,8.2)-smooth(t,14.5,15.12);
 reveal(r,'Out',show,t);
 reveal(r,'Sink',show,t);
 sel(r,'Sink').style.left=625-343*shift+'px';
 update(r,'Opt',shift>.5?'02  ·  Мойка у готовых выводов':'01  ·  Мойка вдали от выводов');
 sel(r,'Original').style.opacity=sat(1-shift*2);
 sel(r,'New').style.opacity=sat(2*(shift-total)-1);
 sel(r,'Diff').style.opacity=sat(total*2-1);
}};
V[24]={duration:16,html:()=>scene(24,quad('arch','Block',1,'<div class="ftWindow"></div>')+quad('arch','Yard',3,mark('Park',272,342,'Детская площадка')+mark('Cafe',639,224,'Терраса кафе','ftLeft'))+'<div class="ftShade"></div>'+tag('7-й этаж  ·  Проектный вид','M4 3h16v18H4z M12 3v18 M4 14h16')+subt),tick(r,t){
 const focus=smooth(t,.4,4.4)-smooth(t,14.5,16),view=smooth(t,3.28,4.45)-smooth(t,14,15.88);
 const slide=smooth(t,7,10)-smooth(t,12,14.8),wide=smooth(t,11.7,14.45);
 const b=sel(r,'Block'),y=sel(r,'Yard');
 b.style.transform='scale('+(1+focus*1.82)+')';
 sel(r,'Window').style.boxShadow='0 0 0 3px #fff,0 0 '+(30+15*Math.sin(t*3.8))+'px #5ef3a0';
 y.style.opacity=view;
 y.style.transform='translateX('+((1-wide)*(64-138*slide))+'px) scale('+(1.25-.23*wide)+')';
 reveal(r,'Park',smooth(t,4.3,5.25)-smooth(t,7.36,8.4)+smooth(t,12.15,12.91)-smooth(t,13.92,14.6),t);
 reveal(r,'Cafe',smooth(t,8.32,9.25)-smooth(t,13.92,14.6),t);
 if(view<.5)pair(r,'Два окна во двор','Предварительная модель вида');
 else if(t<8.15)pair(r,'Игровая зона','Проверить обзор с учётом будущих корпусов');
 else if(t<12.48)pair(r,'Летняя терраса','Кафе у соседнего корпуса');
 else pair(r,'Общий вид','Сравниваем расположение зон');
}};
})();

;
(()=>{
const reg=window.Visuals;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-clamp(x))**3;
const fmt=x=>x.toLocaleString("ru-RU"),sel=(el,k)=>el.querySelector(k),all=(el,k)=>el.querySelectorAll(k);
const txt=(el,s)=>{if(el.textContent!==s)el.textContent=s};
function fade(el,p,dy=20){el.style.opacity=p;el.style.transform='translateY('+((1-p)*dy)+'px) scale('+(1-(1-p)*.025)+')'}
const ic=(k,s=28)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{
ring:'<path d="M20 17H4c2-2.3 2-4.7 2-8a6 6 0 0112 0c0 3.3 0 5.7 2 8ZM9.5 20Q12 23 14.5 20M12 3V1"/>',
telegram:'<path fill="currentColor" stroke="none" d="M2 11.8q-2-1 .6-2L20.8 2.7q1.7-.5 1.3 1.6l-3 15q-.4 1.9-2.2.7l-6.3-4.7q-.9-.7.2-1.9l6.3-6.2q.8-.9-.4-.3l-9.1 6q-.6.3-1.4.2Z"/>',
people:'<circle cx="10" cy="7.5" r="4"/><path d="M2 20q.5-6 8-6t8 6M16 4a3.8 3.8 0 010 7m2 3q4 1 4 6"/>',
case:'<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V3h8v4M2 11q10 5 20 0M11 14h2"/>',
home:'<path d="M2 11L12 3l10 8m-17-2v12h14V9M10 21v-7h4v7"/>',
sheet:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 9v12m-6-6h18"/>',
mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h2m3 0h2m-7 3h2"/>',
check:'<path d="M4 13l5 5L20 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
call:'<path d="M5 3Q1 4 4 11t10 10q6 2 7-2l-.2-2.8-5-2.5-2 2q-4-3-6-6l2-2-2-4.4Z"/>',
bubble:'<path d="M21 12a9 9 0 1 0-16.7 4.5L3 21l4.7-1.1A9 9 0 0021 12"/><path d="M8 8q-2 3 5 8q3 .8 3-1l-2-1-1 1q-4-2-4-5l1-.7-1-2Z"/>',
sound:'<path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-8v6"/>',chart:'<path d="M4 20v-5h3v5zm7 0V9h3v11zm7 0V4h3v16z"/>',
chat:'<path d="M4 17a8.9 8.9 0 011-11c8-7 20 2 15 10a9 9 0 01-12 4l-5 1 1-4Z"/><path d="M8 10h8m-8 4h6"/>',
alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v.2"/>',
tick:'<path d="M1 13l4 4 10-10M8 13l4 4L23 6"/>',
arrow:'<path d="M3 12h18m-6-6 6 6-6 6"/>',
}[k]}</svg>`;
const face=`<svg viewBox="0 0 80 80" width="60" height="60" aria-hidden="true"><defs>
<linearGradient id="cmMgrBg" x2="1" y2="1"><stop stop-color="#ffd9be"/><stop offset="1" stop-color="#bb7996"/></linearGradient>
<linearGradient id="cmMgrHair" x2=".7" y2=".5"><stop stop-color="#723e27"/><stop offset="1" stop-color="#371b17"/></linearGradient></defs>
<circle cx="40" cy="40" r="40" fill="url(#cmMgrBg)"/><path d="M15 69Q14 8 38 8T65 67" fill="url(#cmMgrHair)"/>
<path d="M11 80Q9 60 33 58L47 58Q69 58 70 80" fill="#c9ddec"/><path d="M33 45v18l7 8 7-8V45" fill="#e69062"/>
<path d="M24 24Q25 56 40 56T56 24Q38 12 24 24" fill="#f8bd8d"/><path d="M21 40Q16 3 43 9Q62 9 60 44L45 20Q33 33 21 34" fill="url(#cmMgrHair)"/>
<path d="M51 34q-4-3-8 0m-14 0q4-3 8 0" stroke="#673628" fill="none" stroke-width="1.5"/>
<circle cx="33" cy="37" r="1.7" fill="#291617"/><circle cx="47" cy="37" r="1.7" fill="#291617"/><path d="M35 46Q40 52 45 46" fill="#fff" stroke="#c6645c" stroke-width="1.4"/>
<path d="M30 56l-7 5 7 10 9-1zm20 0l7 5-7 10h-9Z" fill="#fff"/></svg>`;
const questions=[
 [0.2,'Есть однокомнатные в первом корпусе?'],
 [1.85,'Есть свободные. Какой нужен вид?'],
 [3.8,'Хочу окна во двор.'],
 [5.3,'Подойдёт № 74 на седьмом этаже.'],
 [7.45,'До какого числа клиент за мной?'],
 [9.2,'До 18 мая. Напомню за три дня.'],
 [11.55,'Можно продлить до 22 мая?'],
 [13.45,'Продление согласует менеджер.\nПередаю запрос Анастасии.']
];
const loan=[
 [0.1,'Квартира с двумя спальнями за 8 млн ₽.\nКакой будет платёж?'],
 [2.6,'Какую часть внесёте сразу?'],
 [4.65,'20% стоимости.'],
 [6.45,'Это 1 600 000 ₽.\nНа какой срок нужен кредит?'],
 [8.85,'На 15 лет.'],
 [10.7,'Для примера возьмём 8% годовых.'],
 [13.4,'Получится 61 162 ₽ в месяц.']
];
function wallpaper(){
let parts='';
for(let i=0;i<8;i++){let x=i*77-20,y=490-(i*139%280);parts+=`<path d="M${x} 690V${y}l45-19 24 14v445m-24-459v464"/>`;for(let j=0;j<8;j++)parts+=`<path d="M${x+5} ${y+10+j*26}l35-14v15l-35 14Zm46-14 13 8v15l-13-8Z"/>`}
return `<svg class="cmSky" viewBox="0 0 550 640" preserveAspectRatio="xMidYMax slice" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${parts}<circle cx="329" cy="172" r="94"/><circle cx="329" cy="172" r="115"/></svg>`;
}
const sentByHuman=(wa,i)=>i%2===0&&(!wa||i!==6);
const chat=(wa=false)=>`<div class="cmChat ${wa?'cm26':'cm25'}"><div class="cmMain">${wallpaper()}
<div class="cmHead"><div class="cmAvatar">${ic(wa?'bubble':'telegram',33)}</div><div><b>${wa?'Покупка квартиры':'Связь с застройщиком'}</b><div class="cmStatus">${wa?'Расчёт в WhatsApp':'Telegram · Бот для риелторов'}</div></div></div>
<div class="cmConversation">${(wa?loan:questions).map(([time,q],i)=>`<div class="cmLine ${sentByHuman(wa,i)?'cmOut':''}" style="opacity:0"><div>${q.replace('\n','<br>')}<span>11:0${2+Math.floor(time/7)}${sentByHuman(wa,i)?ic('tick',16):''}</span></div></div>`).join('')}</div>
${wa?'':`<div class="cmConnect"><div class="cmFace">${face}</div><div><small>К диалогу подключилась</small><b>Анастасия, менеджер</b></div></div>`}
</div>${wa?calc():features()}</div>`;
function features(){
return `<div class="cmSide"><div class="cmSHead">Что берёт<br>на себя бот</div>${[
 ['sheet','Остатки','Проверяет, какие квартиры свободны.'],
 ['home','Подбор','Находит вариант по&nbsp;запросу риелтора.'],
 ['ring','Напоминание','Предупреждает, когда истекает закрепление.'],
 ['people','Передача чата','Отдаёт решение о продлении менеджеру.']].map(([icon,h,d])=>`<div class="cmFeature"><span>${ic(icon,25)}</span><div><b>${h}</b><div>${d}</div></div></div>`).join('')}</div>`;
}
function calc(){return `<div class="cmSide"><div class="cmSHead">Расчёт платежа</div>
<div class="cmLoanBody"><svg viewBox="0 0 200 200" width="177" height="177" aria-hidden="true"><circle cx="100" cy="100" r="85" stroke="#354854" fill="none" stroke-width="10"/><circle class="cmCircle" cx="100" cy="100" r="85" stroke="#4fe6be" fill="none" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 100 100)"/></svg><div><small>Цена</small><b>8 млн ₽</b></div></div>
${[['Взнос 20%','1,6 млн ₽'],['Кредит 80%','6,4 млн ₽'],['Срок','15 лет'],['Ставка','8% годовых']].map(([k,v])=>`<div class="cmCalcRow"><span>${k}</span><b>${v}</b></div>`).join('')}
<div class="cmResult"><span>Пример платежа в месяц</span><b>61 162 ₽</b></div>
<div class="cmDisclaimer">Ставка условная. Без страховки и комиссий.</div></div>`}
function chatTick(el,t,wa){
 const q=wa?loan:questions;
 all(el,'.cmLine').forEach((line,i)=>fade(line,ease((t-q[i][0])/.55),17));
 const status=sel(el,'.cmStatus');
 const typing=q.some(([sec],i)=>!sentByHuman(wa,i)&&t>=sec-.88&&t<sec);
 txt(status,typing?'Печатает'+'.'.repeat(1+Math.floor(t*5)%3):wa?'Расчёт в WhatsApp':t>15.5?'Анастасия в чате':'Telegram · Бот для риелторов');
 if(wa){
  all(el,'.cmCalcRow b').forEach((row,i)=>fade(row,ease((t-[5.1,5.65,9.3,11.1][i])/.52),8));
  sel(el,'.cmCircle').setAttribute('stroke-dasharray',(ease((t-.5)/1.5)*99-ease((t-4.87)/1.2)*19)+' 100');
  fade(sel(el,'.cmResult'),ease((t-12.2)/.75));
 }else{
  all(el,'.cmFeature').forEach((card,i)=>{card.style.setProperty('--cmon',ease((t-[.9,4.4,8.3,12.5][i])/.65))});
  fade(sel(el,'.cmConnect'),ease((t-15.5)/.7));
 }
}
reg[25]={duration:21,html:()=>chat(),tick:(el,t)=>chatTick(el,t,false)};
reg[26]={duration:19,html:()=>chat(true),tick:(el,t)=>chatTick(el,t,true)};
const head=(icon,name,badge)=>`<div class="cmBar"><i>${ic(icon,29)}</i><b>${name}</b><span>${badge}</span></div>`;
const wave=(count=125)=>`<svg class="cmWave" viewBox="0 0 ${count*6} 92" preserveAspectRatio="none" aria-hidden="true">${Array.from({length:count},(_,i)=>{let r=3+28*Math.abs(Math.sin(i*1.04)*Math.cos(.16*i)*(.92+.43*Math.sin(i*.041)))+7*Math.sin(i*.7)**4;return `<rect x="${i*6+1}" y="${46-r}" width="3.8" height="${2*r}" rx="1.9"/>`}).join('')}</svg>`;
const player=()=>`<div class="cmRec"><div class="cmPlay">${ic('sound',29)}</div><div class="cmWavWrap">${wave(96)}<div class="cmWaveProgress">${wave(96)}</div></div><span>00:00</span></div>`;
function play(el,t,sec=0){
 sel(el,'.cmWaveProgress').style.clipPath=`inset(0 ${100-clamp(t)*100}% 0 0)`;
 const a=Math.floor(sec+clamp(t)*10);txt(sel(el,'.cmRec span'),'0'+Math.floor(a/60)+':'+String(a%60).padStart(2,'0'));
}
reg[27]={duration:15,html:()=>`<div class="cmDash cm27">${head('mic','Охват анализа звонков','За месяц')}
<div class="cmCapture"><div><b>1 000</b> <span>из 5 000</span></div><strong>20%</strong></div>
<div class="cmBlocks">${Array.from({length:100},(_,i)=>`<i class="${i<20?'cmManual':''}"></i>`).join('')}</div>
<div class="cmLegend"><span><i></i>Вручную</span><span><i></i>Дополнительно с ИИ</span><span>1 блок = 50 звонков</span></div>
<div class="cmBreak"></div>
<div class="cmFlow"><span>${ic('mic')}Запись</span>${ic('arrow')}<span>${ic('chat')}Текст</span>${ic('arrow')}<span>${ic('alert')}На проверку</span></div>
<div class="cmFinding"><div><small>Звонок № 1 842</small><b>«Перезвоните после шести»</b></div><div>${ic('clock',23)} Нет задачи в CRM</div></div>
</div>`,tick:(el,t)=>{
 const n=20+Math.round(80*clamp((t-2.5)/5));
 txt(sel(el,'.cmCapture b'),fmt(50*n));txt(sel(el,'.cmCapture strong'),n+'%');
 all(el,'.cmBlocks i').forEach((block,i)=>{if(i<20)return;
  const progress=(t-2.5-(i-19)/16);
  block.classList.toggle('cmOn',i<n); if(progress>-.72&&progress<.72||block.style.getPropertyValue('--glow')!=='0')block.style.setProperty('--glow',Math.max(0,1-Math.abs(progress)*1.7))});
 all(el,'.cmFlow span').forEach((a,i)=>{a.style.opacity=.56+.44*ease((t-4.2-i*1.47)/.6)});
 fade(sel(el,'.cmFinding'),ease((t-8.6)/.65));
}};
const quote=(who,str)=>`<div class="cmQuote"><div>${who}</div><div>${str}</div></div>`;
reg[28]={duration:16,html:()=>`<div class="cmDash cm28">${head('call','Звонок № 1 842','Расшифровка')}${player()}
<div class="cmQuotes">
${quote('Менеджер','Удобно обсудить просмотр сейчас?')}
${quote('Покупатель','Я на работе. <em>Перезвоните после шести.</em>')}
${quote('Менеджер','Хорошо, до связи!')}
</div>
<div class="cmCrm"><div class="cmCrmTitle">${ic('cal')}Задача в CRM<span>Черновик</span></div><div class="cmTask"><b>18:30</b><div><b>Перезвонить покупателю</b><span>Время предложила система</span></div></div><div class="cmTaskNote">${ic('check',22)} Менеджер проверил запись и взял задачу в работу</div></div>
</div>`,tick:(el,t)=>{
 play(el,(t-.4)/7.2,123);
 all(el,'.cmQuote').forEach((line,i)=>fade(line,ease((t-[.4,3,6][i])/.58),12));
 sel(el,'.cmQuote em').style.setProperty('--hit',ease((t-4.4)/1.3));
 fade(sel(el,'.cmCrm'),ease((t-7.55)/.7));
 const approved=t>10.7;
 sel(el,'.cmCrm').classList.toggle('cmDone',approved);
 txt(sel(el,'.cmCrmTitle span'),approved?'В работе':'Черновик');
 fade(sel(el,'.cmTaskNote'),ease((t-10.7)/.5));
}};
reg[29]={duration:17,html:()=>`<div class="cmDash cm29">${head('sound','Звонок № 1 915','Разбор на планёрке')}${player()}
<div class="cmCustomer"><span>Покупатель</span><div>«Вечером можно посмотреть квартиру?»</div></div>
<div class="cmCompare">
<div><div class="cmEvalHead">${ic('mic',25)}Ответ менеджера</div><div class="cmSay">«Давайте позже созвонимся»</div>
<div class="cmWarn">${ic('alert',25)}<div>Менеджер не предложил дату и время показа.</div></div></div>
<div><div class="cmEvalHead">${ic('people',25)}Вариант для тренировки</div><div class="cmSay">«Завтра есть окно в&nbsp;19:00. Записать вас на&nbsp;просмотр?»</div>
<div class="cmWarn">${ic('check',25)}<div>Есть конкретное время и вопрос клиенту.</div></div></div>
</div>
</div>`,tick:(el,t)=>{
 play(el,(t-.25)/7.65,134);
 fade(sel(el,'.cmCustomer'),ease((t-.4)/.6));
 all(el,'.cmCompare>div').forEach((line,i)=>{
 fade(line,ease((t-[3.35,8.15][i])/.6));
 fade(sel(line,'.cmWarn'),ease((t-[5.8,10.7][i])/.5),9);
 });
}};
reg[30]={duration:17,html:()=>`<div class="cmDash cm30">${head('chart','Воронка продаж','Модель на месяц')}
<div class="cmFunnelHead"><span>Этап</span><span>Сейчас</span><span>Сценарий</span><span>Разница</span></div>
<div class="cmFunnelRows">${[['Обращения',1000,1000,0,100],['Записи на показ',200,220,20,20],['Показы',140,154,14,14],['Сделки в среднем',14,15.4,1.4,1.4]].map(([a,b,c,d,w],i)=>`<div class="cmStage"><div>${a}<div class="cmTrack"><div class="cmScale" style="width:${w}%"></div><i style="width:${w/10}%"></i></div></div><span>${fmt(b)}</span><b>${fmt(c)}</b><span>${d?'+'+fmt(d):'—'}</span></div>`).join('')}</div>
<div class="cmMath"><span>Явка <b>70%</b></span><span>Покупка после показа <b>10%</b></span><span>Маржа <b>1 млн ₽</b></span></div>
<div class="cmGain"><div><small>Прогноз до затрат на ИИ</small><div>20 × 70% × 10% × 1 млн ₽</div></div><b>+1,4 млн ₽</b></div>
</div>`,tick:(el,t)=>{
 all(el,'.cmStage').forEach((line,i)=>{
  const s=ease((t-.4-i*2.13)/.8);
  line.style.setProperty('--stage',s);
  line.style.setProperty('--grow',ease((t-.6)/1.4));
  line.style.setProperty('--delta',i ? 0.1 : 0);
 });
 fade(sel(el,'.cmGain'),ease((t-8.55)/.7));
}};
})();

;
(()=>{
const V=window.Visuals, A=window.asset, c=x=>Math.max(0,Math.min(1,x)), s=(x,a,b)=>{const y=c((x-a)/(b-a));return y*y*(3-2*y)}, fmt=x=>Math.round(x).toLocaleString('ru-RU');
const icon=(d)=>'<svg width="34" height="34" viewBox="0 0 28 28" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+d+'"/></svg>';
const icons=['M4 4h20v20H4ZM4 11h20M12 11v13M4 17h20','M3 6h22v16H3ZM3 6l11 9L25 6','M3 9h14v12H3zM17 12h4l4 5v4h-8M7 21a2.5 2.5 0 1 0 5 0M19 21a2.5 2.5 0 1 0 5 0','M4 25V7l11-4v22M15 10h9v15M2 25h24M8 10h3m-3 5h3m-3 5h3m8-4h2','M6 3Q2 4 5 13t12 12q7 2 8-3l-1-3-6-2-2 2q-5-2-7-7l2-2-2-6ZM16 6q6 0 6 6M16 2q10 0 10 10','M6 14l5 5L23 7'];
const top=(title,k)=>'<div class="uxHead">'+icon(icons[k])+'<b>'+title+'</b><span></span></div>';
const bott=(main,sub)=>'<div class="uxBottom"><strong>'+main+'</strong><span>'+sub+'</span></div>';
const show=(e,v)=>{e.style.opacity=.21+v*.79;e.style.transform='translateY('+(1-v)*9+'px)'};
const Q=(r,k)=>r.querySelector('.ux'+k);
V[31]={duration:15,html:()=>'<div class="uxRoot">'+top('Остатки квартир',0)+'<div class="uxSrc">'+['Остатки','Договоры','Брони'].map((v,i)=>'<div>'+icon(icons[[3,0,0][i]])+v+'</div>').join('')+'</div><div class="uxReport">'+[['Корпус','По базе','По отчёту','Разница'],['Северный','84','84','0'],['Южный','63','61','+2'],['Западный','48','48','0']].map(a=>'<div>'+a.map(v=>'<span>'+v+'</span>').join('')+'</div>').join('')+'</div>'+bott('','')+'</div>',tick:(r,t)=>{
 r.querySelectorAll('.uxSrc div').forEach((e,i)=>e.classList.toggle('done',t>1+i*1.15));
 r.querySelectorAll('.uxReport>div').forEach((e,i)=>{show(e,s(t,1.1+i,2+i));e.classList.toggle('flag',i===2&&t>6.5)});
 Q(r,'Bottom').firstChild.textContent=t<4?'Собираем данные':t<7?'Сверяем остатки по корпусам':t<10?'Две квартиры не совпали':'Экономист проверит две брони';
 Q(r,'Bottom').lastChild.textContent=t<7?'Выгрузка на 09:00. Проверяем статусы в CRM на 10:00.':'Две брони сняли после 09:00. Сверяем статусы на 10:00.';
}};

})();
;
(()=>{
 const O={...window.Visuals},V=window.Visuals,cl=x=>Math.max(0,Math.min(1,x)),sm=x=>cl(x)*cl(x)*(3-2*cl(x));
 const sequence=(steps,dissolve=.8)=>{
  const frames=[];let total=0;
  steps.forEach(([n,a,b,seconds,x=0],j)=>{
   if(j)total-=dissolve;frames.push({n,a,b,len:seconds,t:total,x});total+=seconds
  });
  return {duration:total,html:()=>frames.map((o,j)=>'<div class="storyLayer sl'+o.n+'" style="opacity:'+(j?0:1)+'">'+O[o.n].html()+'</div>').join(''),
   tick:(r,t)=>frames.forEach(({n,a,b,len,t:start,x},j)=>{
    let local=t-start,f=cl(local/len),blend=j===0?1:sm(local/dissolve),
    out=j===frames.length-1?0:sm((local-len+dissolve)/dissolve);
    const el=r.children[j];el.style.opacity=blend;
    if(local>len||local<0){el.style.opacity=0;el.style.visibility='hidden';return}
    el.style.visibility='visible';
    const z=1+out*x+(1-blend)*.035;
    el.style.transform='scale('+z+')';el.style.filter=out>0?'blur('+(out*4)+'px)':'none';
    O[n].tick(el,a+(b-a)*f);
   })};
 };
 const mapping={4:3,6:4,8:5,9:10,10:11,11:12,12:13,13:17,14:14,15:15,16:16,19:6,21:19,23:21,25:25,26:26,27:27,29:30,30:31};
 for(const [k,v] of Object.entries(mapping))V[k]=O[v];
 V[20]=sequence([[24,0,13.7,11,.2],[7,1,19.1,14,0]],1.3);
 V[22]=sequence([[8,0,16.3,17,.75],[20,0,20,17,0]],1.2);
 V[24]=sequence([[9,0,15.95,12,.14],[22,9.3,12.85,3.8,.17],[23,0,15.8,11,0]],.6);
 V[28]=sequence([[28,0,15.3,12.8,.02],[29,0,16,13.2,0]],.7);
})();

;
(()=>{
const V=window.Visuals,clamp=x=>Math.min(1,Math.max(x,0)),sm=(x,b,e)=>{let v=clamp((x-b)/(e-b));return v*v*(3-2*v)},nx=(r,x)=>r.querySelector('.tx'+x),all=(r,x)=>r.querySelectorAll('.tx'+x),number=x=>Math.round(x).toLocaleString('ru-RU');
const set=(q,s)=>{if(q.innerHTML!==s)q.innerHTML=s};
const group=(x,cls='')=>x.map((v,i)=>'<div class="txItem '+cls+'"><span>'+v.join('</span><span>')+'</span></div>').join('');
const header=a=>'<div class="txLabels"><span>'+a.join('</span><span>')+'</span></div>';
const line=(items)=>'<div class="txFootnote">'+items+'</div>';
const note=(s)=>'<small>'+s+'</small>';
const shimmer=(r,n,delay=3)=>all(r,'Item').forEach((el,i)=>el.classList.toggle('hot',i===Math.floor(n/delay)));
const vis=(n,duration,html,tick)=>V[n]={duration,html:()=>'<div class="tx tx'+n+'">'+html()+'</div>',tick};
vis(2,25,()=>header(['Участок работы','Что заметила команда','Какое решение принять'])+group([
 ['Продажи','План поступлений выше факта на 6 млн ₽','Сверить даты и суммы платежей'],
 ['Цены','6 студий продали при плане 4','Проверить цену на части остатка'],
 ['Проект','Лоток заходит в воздуховод на 50 мм','Вернуть узел инженеру до монтажа'],
 ['Закупки','Доставка добавила к цене окон 120 тыс. ₽','Пересчитать предложения с доставкой'],
 ['Стройка','Две смены ожидания стоят 96 тыс. ₽','Запросить цену ускоренной поставки'],
 ['Реклама','Стоимость визита различается вдвое','Проследить путь от заявки до договора']
]),(r,t)=>shimmer(r,t,4.2));
vis(3,18,()=>'<div class="txCashTop"><div><small>Сумма договоров</small>120 млн ₽</div><div><small>По графику на сегодня</small>90 млн ₽</div><div><small>Уже на эскроу</small>84 млн ₽</div></div><div class="txMeter"><div></div><div></div><div></div></div><div class="txLegend"><span>84 млн ₽ поступило</span><span>6 млн ₽ нужно сверить</span><span>30 млн ₽ к оплате позже</span></div>'+line(''),(r,t)=>{
 const a=sm(t,.1,3),b=sm(t,3,6),c=sm(t,6,8.4);
 const bars=nx(r,'Meter').children;[a,c,b].forEach((p,i)=>{bars[i].style.transform='scaleX('+p+')';nx(r,'Legend').children[i].style.opacity=.5+.5*p});
 set(nx(r,'Footnote'),t<5?'Разница между суммой договоров и поступлениями — 36 млн ₽.':t<9?'Ещё 30 млн ₽ покупатели внесут позже по графику.':t<14?'90 млн ₽ по графику − 84 млн ₽ на счетах = 6 млн ₽ разницы.':'Проверить переносы дат и банковские выписки до звонка покупателю.');
});
vis(18,18,()=>header(['Кампания','Расходы','Клики','Заявки','За заявку','Визиты','За визит'])+group([
 ['А','1 млн ₽','10 000','300'+note('3% кликов'),'3 333 ₽','100','10 000 ₽'],
 ['Б','100 тыс. ₽','1 000','70'+note('7% кликов'),'1 429 ₽','5','20 000 ₽']])+'<div class="txCompare"><div></div><div></div></div>'+line(''),(r,t)=>{
 const v=sm(t,6,8),p=sm(t,1,3.8);all(r,'Item').forEach((e,i)=>{
  [...e.children].forEach((cell,j)=>{if(j>4)cell.style.opacity=.06+v*.94;cell.classList.toggle('txFocus',(i===1&&j===4&&v<.5)||(i===0&&j===6&&v>.5))})
 });
 const h=nx(r,'Compare');h.children[0].style.setProperty('--extent',p*(100-50*v)+'%');h.children[1].style.setProperty('--extent',p*(42.86+57.14*v)+'%');
 set(h.children[0],'А  ·  '+(v<.5?'3 333 ₽ за заявку':'10 000 ₽ за визит'));set(h.children[1],'Б  ·  '+(v<.5?'1 429 ₽ за заявку':'20 000 ₽ за визит'));
 set(nx(r,'Footnote'),v<.5?'По цене заявки выигрывает Б. Проверим, кто дошёл до офиса продаж.':'Из 70 заявок кампании Б дошли 5 человек. По цене визита выигрывает А.');
});
vis(31,18,()=>header(['Проект','Что требует внимания','Кто готовит решение'])+group([
 ['ЖК • Корпус № 2','6 млн ₽ разницы по платежам'+note('Проверить влияние на план поступлений.'),'Финансовый директор'+note('Сегодня до 12:00')],
 ['Посёлок • Сети','72 млн ₽ сразу или 42 + 34 млн ₽'+note('Утвердить график финансирования очередей.'),'Директор по инвестициям'+note('К комитету в четверг')],
 ['Две площадки','Одна бригада нужна на двух объектах'+note('Сравнить риск срыва ближайших передач.'),'Директор по строительству'+note('Сегодня до 14:00')]
 ])+line(''),(r,t)=>{shimmer(r,t,6);set(nx(r,'Footnote'),['Если разрыв выходит за лимит проекта, обновить план финансирования.','На комитете выбрать очередность и зафиксировать лимит первого этапа.','Приоритет получит площадка, где задержка сдвигает дату передачи домов.'][Math.min(2,Math.floor(t/6))])});
vis(32,18,()=>header(['Гипотеза','Что есть сейчас','Как проверить','Решение'])+group([
 ['Проверка смет','Сметы, счета и акты','Сверим прошлые закупки','Взять в пилот'],
 ['Анализ звонков','Есть расшифровки','Пока нет связи с визитами','Связать данные'],
 ['Смена прайса','Мало похожих квартир','Скидка искажает результат','Отложить']
 ])+line(''),(r,t)=>{
 let id=t<5?2:t<10?1:0;all(r,'Item').forEach((e,i)=>e.classList.toggle('hot',i===id));
 set(nx(r,'Footnote'),['В закупках итог сверяется с первичными документами. Риск ошибки ограничен ручным согласованием.','Без данных о встрече можно проверить реплику, но нельзя посчитать влияние на продажи.','Цена меняет выручку сразу. Для проверки нужны сопоставимые квартиры.'][id]);
});
vis(33,18,()=>'<div class="txFlow">'+[
 ['500','Нашла система','Все ценовые расхождения в одной закупке.'],
 ['−140','Разные условия','Исключаем доставку и отличия в комплектации.'],
 ['−180','Нашёл сам закупщик','Убираем совпадения с обычной проверкой.'],
 ['180','Сверено с оплатой','Остаётся дополнительное снижение закупочной цены.']].map(([n,b,a],i)=>'<div class="txStation"><div class="txVal">'+n+'<small> тыс. ₽</small></div><b>'+b+'</b><p>'+a+'</p></div>').join('')+'</div>'+line(''),(r,t)=>{
 all(r,'Station').forEach((e,i)=>{let p=sm(t,i*3,i*3+1);e.style.opacity=.2+.8*p;e.style.transform='translateY('+((1-p)*11)+'px)'});
 set(nx(r,'Footnote'),t<4?'Сначала сверяем материалы, объёмы и сроки поставки.':t<8?'360 тыс. ₽ подтверждены по составу работ. Часть видна и без помощника.':'500 − 140 − 180 = 180 тыс. ₽. В годовой итог включаем один раз.');
});
vis(34,17,()=>header(['Снижение цены','Экономия','Затраты','Итог за первый год'])+group([
 ['0,25%','300 тыс. ₽','600 тыс. ₽','−300 тыс. ₽'],
 ['0,50%','600 тыс. ₽','600 тыс. ₽','0 ₽'],
 ['0,75%','900 тыс. ₽','600 тыс. ₽','+300 тыс. ₽']
])+line(''),(r,t)=>{
 let phase=t<4.8?0:t<9.5?1:t<14.5?2:1;
 all(r,'Item').forEach((e,i)=>e.classList.toggle('hot',i===phase));
 set(nx(r,'Footnote'),['Снижение цены на четверть процента покроет только половину расходов.','300 тыс. ₽ на запуск + 12 × 25 тыс. ₽ на работу = 600 тыс. ₽ в первый год.','При подтверждённых 0,75% у проекта остаётся 300 тыс. ₽ после затрат на систему.'][phase]);
});
vis(35,21,()=>'<div class="txRoad">'+[
 ['1–5','Зафиксировать базу','30 предложений на одну спецификацию. Замерить время и пропуски отдела.'],
 ['6–15','Проверить старые сметы','Две группы проверяют одинаковые файлы независимо. Сверяем каждое отличие.'],
 ['16–25','Проверить на новых заявках','Сотрудник перепроверяет результат и ведёт журнал исправлений.'],
 ['26–30','Подвести итог','Финансист сверяет оплаты. Руководитель закупок проверяет качество.']].map(([d,b,s])=>'<div class="txLeg"><span>Дни '+d+'</span><div></div><b>'+b+'</b><p>'+s+'</p></div>').join('')+'</div>'+line(''),(r,t)=>{
 let id=Math.min(3,Math.floor(t/4.7));all(r,'Leg').forEach((e,i)=>{e.classList.toggle('hot',i===id);e.classList.toggle('done',i<=id)});
 set(nx(r,'Footnote'),['До начала определить, какие пропущенные условия считаются критическими.','Отдельно отметить то, что закупщики сами находят без ИИ.','Проверить, сохранился ли эффект на новых поставках после ручной сверки.','Расширять только при повторяемой экономии выше затрат и без критических пропусков.'][id])
});
})();

;
(()=>{
const V=window.Visuals,A=window.asset,cl=x=>Math.min(1,Math.max(x,0)),s=(x,a,b)=>{let p=cl((x-a)/(b-a));return p*p*(3-2*p)};
const atlas={"village": {"homes": [[373.63, 505.67], [311.73, 497.04], [251.31, 484.9], [188.99, 474.58], [127.69, 467.13], [395.56, 431.51], [332.51, 419.37], [272.7, 414.26], [207.97, 402.56], [150.4, 390.59], [410.9, 371.95], [348.71, 363.55], [285.3, 356.96], [225.47, 348.53], [161.64, 336.47], [430.1, 297.2], [370.67, 290.28], [307.94, 280.74], [247.24, 267.57], [185.71, 257.91], [446.13, 244.6], [385.95, 233.01], [324.13, 226.85], [260.23, 211.65], [200.54, 205.71], [466.81, 167.55], [404.72, 156.13], [341.71, 145.74], [280.28, 139.0], [220.81, 126.81], [474.28, 523.12], [537.11, 533.1], [594.3, 543.55], [656.7, 554.91], [720.98, 561.96], [494.51, 445.57], [554.64, 455.91], [617.38, 469.06], [680.24, 477.3], [738.46, 487.11], [510.97, 392.5], [571.17, 399.45], [629.23, 411.59], [694.37, 418.5], [753.0, 427.12], [529.41, 312.22], [592.38, 327.85], [653.0, 333.86], [713.89, 341.31], [779.05, 352.63], [542.9, 259.31], [609.81, 268.21], [670.38, 281.5], [732.82, 285.68], [792.95, 295.85], [565.66, 182.86], [630.31, 188.3], [688.39, 202.2], [753.62, 211.97], [811.44, 223.13]], "halves": [[[402.27, 564.51], [73.27, 512.01], [186.43, 99.44], [515.43, 151.93]], [[424.57, 568.07], [753.57, 620.56], [866.73, 207.99], [537.73, 155.49]]], "access": [[413.42, 565.92], [433.84, 491.48], [470.0, 359.63], [506.16, 227.78], [526.58, 153.35]]}, "district": {"homes": [[536.86, 623.51], [461.71, 605.88], [389.29, 581.86], [313.95, 561.41], [239.62, 544.55], [574.76, 519.0], [498.77, 495.98], [425.85, 482.95], [347.79, 460.11], [278.57, 437.71], [601.96, 436.55], [526.63, 418.42], [449.58, 402.58], [377.33, 383.98], [300.55, 360.31], [636.56, 331.03], [564.24, 315.9], [488.52, 295.7], [415.95, 270.01], [341.34, 251.13], [663.86, 257.59], [591.31, 235.65], [516.35, 219.88], [439.68, 192.65], [367.29, 177.43], [700.66, 148.76], [625.55, 127.57], [549.75, 105.59], [475.22, 89.48], [403.45, 67.45], [658.03, 659.07], [734.09, 678.91], [802.78, 700.17], [878.24, 721.43], [956.25, 738.24], [694.47, 549.04], [766.98, 569.79], [842.37, 594.5], [918.28, 613.48], [988.45, 633.51], [722.27, 475.32], [795.53, 490.58], [864.88, 515.0], [944.45, 529.81], [1014.98, 549.33], [756.56, 362.49], [831.91, 390.63], [905.49, 405.85], [979.59, 421.63], [1058.17, 444.17], [780.73, 288.55], [861.98, 307.19], [934.77, 331.54], [1010.86, 344.28], [1083.43, 364.62], [819.91, 181.12], [898.58, 195.74], [968.19, 220.8], [1047.27, 240.47], [1116.57, 263.05]], "halves": [[[565.77, 702.26], [168.38, 594.93], [367.49, 15.92], [764.88, 123.25]], [[592.71, 709.53], [990.1, 816.86], [1189.21, 237.86], [791.82, 130.53]]], "access": [[579.24, 705.57], [615.16, 601.11], [678.8, 416.07], [742.43, 231.03], [778.35, 126.57]]}};
const get=(r,n)=>r.querySelector('.pl'+n),write=(r,k,str)=>{let e=get(r,k);if(e.innerHTML!==str)e.innerHTML=str};
const marker=(k,d,c)=>'<polygon class="pl'+k+'" points="'+d.map(p=>p.join(',')).join(' ')+'" fill="'+c+'" fill-opacity=".08" stroke="'+c+'" stroke-width="3"/>';
const positions=(g,n)=>g.homes.slice(0,n).map(([x,y],i)=>'<g class="plDot" transform="translate('+x+' '+y+')"><circle r="13" stroke="white" fill="#192c33" stroke-width="1"/><circle class="plMid" r="8" fill="#86f2c9"/></g>').join('');
const image=(g,n)=>'<div class="plAerial"><div class="plOrbit"><img src="'+A(n)+'" alt=""><svg width="940" height="720" viewBox="0 0 940 720">'+marker('Area',g.halves[0],'#abffe2')+(n==='village'?marker('Other',g.halves[1],'#ffda9d'):'<polygon points="'+g.halves[1].join(' ')+'" fill="#0716247d"/>')+'<polyline class="plRoad" stroke="#ffe0a6" stroke-dasharray="1" pathLength="1" stroke-width="6" fill="none" points="'+g.access.join(' ')+'"/>'+positions(g,n==='village'?60:30)+'</svg></div></div>';
const bar=(msg,a,b)=>'<div class="plTitle">'+msg+'</div><div class="plNote"><b>'+a+'</b><span>'+b+'</span></div>';
V[7]={duration:20,html:()=>image(atlas.village,'village')+bar('60 участков','Одна очередь','Строим дороги и сети для всего посёлка.'),tick:(r,t)=>{
 let phase=t<6.2?0:t<12.5?1:2,a=s(t,5.55,7.3)-s(t,11,13.2),b=s(t,11,13),z=s(t,1,6.6);
 get(r,'Orbit').style.transform='translate('+(a*58)+'px,'+(-12+Math.sin(t*.3)*6)+'px) scale('+(1.035+a*.12+.022*z)+')';
 get(r,'Other').style.opacity=1-.91*a;
 get(r,'Road').style.strokeDashoffset=1-s(t,.3,2.4);
 r.querySelectorAll('.plDot').forEach((el,j)=>{
 el.style.opacity=s(t,.5+j*.042,1+j*.042)*(j>=30?1-.89*a:1);
 el.lastElementChild.style.fill=j>=30?'#ffcd79':'#98f8ce';
 });
 write(r,'Title',['60 домов  ·  один этап','Первая очередь  ·  30 домов','Две очереди  ·  30 + 30 домов'][phase]);
 write(r,'Note',['<b>72 млн ₽ сразу</b><span>Вся инфраструктура строится до старта продаж.</span>','<b>42 млн ₽ сейчас</b><span>Первая очередь подключена. На старте остаются 30 млн ₽.</span>','<b>42 + 34 = 76 млн ₽</b><span>Поэтапная стройка дороже на 4 млн ₽ за весь проект.</span>'][phase]);
}};
V[17]={duration:18,html:()=>image(atlas.village,'village')+'<div class="plLedger"><strong>Первая очередь</strong><small>7 ещё строятся</small>'+['Всего домов','Построено','Нужны акты','Обе проверки'].map((m,i)=>'<div class="plStat"><b>'+[30,23,5,18][i]+'</b>'+m+'</div>').join('')+'</div><div class="plNext"></div>',tick:(r,t)=>{
 const a=s(t,2,6),b=s(t,6.3,9.3),p=t<3?0:t<7?1:t<11?2:3;
 get(r,'Orbit').style.transform='translate('+(94+8*Math.cos(t*.32))+'px,0) scale(1.015)';
 get(r,'Road').style.opacity=0;
 r.querySelectorAll('.plDot').forEach((el,j)=>{
 const pending=j>=10&&j<15,unbuilt=j>22;
 el.style.opacity=unbuilt?.94-.43*a:1;
 const done=s(t,1.4+j*.135,2.2+j*.135);
 el.lastElementChild.style.fill=unbuilt||done<.45?'#a7b6c8':pending&&b>.3?'#ffae46':'#68f3bc';
 el.firstElementChild.setAttribute('r',pending&&b>.3?16+2*Math.sin(t*5):13)
 });
 r.querySelectorAll('.plStat').forEach((e,i)=>{e.classList.toggle('now',p===i);e.style.opacity=i>p?.16:1});
 write(r,'Next',['Сопоставляем адреса','7 домов ещё строятся','5 домов без акта на воду','18 домов на приёмку'][p]);
}};
V[5]={duration:17,html:()=>`<div class="plGeo"><div class="plMap"><svg viewBox="0 0 940 720"><defs>
<pattern id="gridPlot" width="157" height="92" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)"><rect x="3" y="3" width="150" height="85" fill="#1021305c" stroke="#aaddff79" stroke-width="1.5"/><path d="M56 3V87 M108 3V87" stroke="#e1fffca8" stroke-width="1.4"/></pattern>
</defs>
<path d="M-50 600Q160 590 319 319T1000 122" fill="none" stroke="#2d7badb5" stroke-width="153"/>
<path d="M-50 600Q160 590 319 319T1000 122" fill="none" stroke="#164f72" stroke-width="80"/>
<path d="M-50 600Q160 590 319 319T1000 122" fill="none" stroke="#79c9e6" stroke-width="2.5" stroke-dasharray="10 14"/>
<rect width="940" height="720" fill="url(#gridPlot)"/>
<g transform="rotate(-16 470 360)">
<rect class="plParcelA" x="128" y="158" width="164" height="109" fill="#92d7b24d" stroke="#a8f3da" stroke-width="4"/>
<rect class="plParcelB" x="466" y="329" width="167" height="122" fill="#fdc7895c" stroke="#ffd394" stroke-width="4"/>
<path d="M292 216H395V386H464" fill="none" stroke="white" stroke-width="3" stroke-dasharray="8 8"/>
</g></svg>
<div class="plTag plTagA">Участок А</div><div class="plTag plTagB">Участок Б</div></div></div>`+bar('Два совпадения в базе','',''),tick:(r,t)=>{
 const k=s(t,3,7),c=s(t,9,13);
 get(r,'Map').style.transform='scale('+(1.02+.14*k-.09*c)+') translate('+(-35*k)+'px,0)';
 get(r,'ParcelA').style.opacity=1-k*.68+c*.55;
 get(r,'ParcelB').style.opacity=.3+.7*k;
 get(r,'TagB').style.opacity=.3+k*.7;
 write(r,'Title',t<5?'Обработка адресов':t<11?'Два варианта привязки':'Проверка специалистом');
 write(r,'Note',t<5?'<b>Одинаковый адрес в двух записях</b><span>Программа нашла два участка для одного объекта.</span>':t<11?'<b>Один из контуров ближе к воде</b><span>От выбора границ зависит, какие риски попадут в отчёт.</span>':'<b>Сверить координаты до сделки</b><span>Отложить оценку, пока эксперт не уточнит границы.</span>');
}};
})();

;

;

// World coordinates in metres. Balcony fronts, the towers, paths, trees and markers
// share the camera projection. Surface coordinates refer to the project's facade atlas.
;(()=>{
const towers=window.towers10=[[-24,-26,48,12,12,1],[-30,-9,12,25,9,2],[18,-9,12,25,7,3]];const A=window.asset, arch=new Image(); arch.src=A('arch');
const clip=x=>Math.min(1,Math.max(0,x)),tau=2*Math.PI;
function camera(yaw,pitch,d,x=0,y=14,z=0,lens=785,W=940,H=720){
 const a=Math.sin(yaw),b=Math.cos(yaw),c=Math.cos(pitch),s=Math.sin(pitch),
 U=[b,0,-a], V=[-a*s,c,-b*s], N=[a*c,s,b*c],C=[x+N[0]*d,y+N[1]*d,z+N[2]*d];
 const project=(x,y,z)=>{let i=x-C[0],j=y-C[1],k=z-C[2],f=lens/(-i*N[0]-j*N[1]-k*N[2]);return [W/2+(i*U[0]+k*U[2])*f,H/2-(i*V[0]+j*V[1]+k*V[2])*f,f]};
 return {U,V,N,C,project,lens,W,H,yaw,pitch}
}
function scene(){
 const canvas=document.createElement('canvas'), gl=canvas.getContext('webgl',{antialias:true,alpha:false,depth:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 if(!gl)return false;
 const p=gl.createProgram();
 function shader(k,src){const s=gl.createShader(k);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
 shader(gl.VERTEX_SHADER,`
 attribute vec3 pos,col;
 attribute vec2 map;
 attribute vec4 info;
 uniform vec3 eye,rt,up,back;
 uniform vec2 lens;
 uniform float rise,t,move;
 varying vec3 tint,world;
 varying vec2 uv;
 varying vec3 mode;
 varying float dist;
 void main(){
  vec3 v=pos;
  tint=col;uv=map;mode=info.xyz;
  if(info.w<0.){v.x+=move*9.;v.z-=move*1.;}if(info.w>0.){float r=clamp(rise*1.3-(info.w-1.)*.15,0.,1.);if(v.y>r*38.+.02){if(info.y<0.)v.y=-1.;else v.y=r*38.+.02;}}
  if(info.x==7.){v.x+=mod(t*info.y+info.z,138.)-69.;}
  world=v;
  vec3 w=v-eye;
  float d=-dot(w,back);dist=d;
  gl_Position=vec4(dot(w,rt)*lens.x,dot(w,up)*lens.y,d*1.001-.22,d);
  if(info.x==9.){gl_Position=vec4(v.xy,.99999,1.);world=normalize(rt*v.x/lens.x+up*v.y/lens.y-back);}
 }`);
 shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec3 tint,world;
 varying vec2 uv;
 varying vec3 mode;
 varying float dist;
 uniform sampler2D atlas,leaves,garden;
 uniform vec3 eye;
 uniform float night,t,rise,select,move;
 float hash(vec2 p){return fract(sin(dot(p,vec2(23.37,47.73)))*23658.18);}
 void main(){
  float k=mode.x, n=night;
  vec3 c=tint;
  vec3 horizon=mix(vec3(.99,.88,.76),vec3(.41,.37,.48),n);
  if(k>8.5){
   vec3 dir=normalize(world);
   float h=pow(max(0.,dir.y*1.7),.67);
   c=mix(horizon,mix(vec3(.36,.58,.80),vec3(.035,.075,.19),n),min(h,1.));
   float sun=pow(max(0.,dot(dir,normalize(vec3(-.72,.24-n*.34,-.67)))),18.);
   c+=sun*vec3(.38,.25,.105)*(1.-n*.64);
   gl_FragColor=vec4(c,1.);return;
  }
  float grain=hash(floor(world.xz*17.+world.y*16.));
  float ao=.74+.26*smoothstep(-1.,8.,world.y);
  vec3 dusk=vec3(.34,.44,.61);
  if(k<.5){
   c*=mix(vec3(1.),dusk,n)*ao;
   c+=(grain-.5)*.021;
  }else if(k<1.5){
   vec3 tex=texture2D(atlas,uv).rgb;
   vec3 viewDir=normalize(eye-world);
   float fres=pow(1.-abs(viewDir.z),3.);
   float lit=mode.y;
   float reflection=.48+.31*sin(viewDir.x*4.+.37)+.19*viewDir.y;
   vec3 daylight=mix(tex*vec3(1.05,1.10,1.12),vec3(.39,.55,.69),reflection*.17);
   daylight+=vec3(.31,.22,.11)*pow(max(0.,dot(viewDir,normalize(vec3(.43,.11,1.)))),67.)*.61;
   vec3 interior=tex*vec3(.43,.61,.90);
   float light=smoothstep(.06+.7*lit,.30+.7*lit,n);
   interior+=light*step(.29,lit)*vec3(1.,.60,.27)*pow(max(tex.r-.10,0.),1.24)*1.62;
   c=mix(daylight*ao,interior,n)*tint;
   if(mode.z>.5)c=mix(c,vec3(1.,.71,.31),select*.42);
  }else if(k<2.5){
   c*=mix(vec3(1.),dusk,n)*ao*(.95+.045*grain+.03*cos(uv.x*93.));
   float h=fract((world.y-.12)/9.);
   c+=vec3(1.,.68,.37)*(pow(h,7.)+.64*pow(1.-h,5.))*(.12+n*.74)*(.35+.65*sin(uv.x*3.14159));
  }else if(k<3.5){
   c*=mix(vec3(.90,.86,.81),vec3(1.55,1.12,.64),n);
  }else if(k<4.5){
   vec4 leaf=texture2D(leaves,uv);
   if(leaf.a<.42)discard;
   c=leaf.rgb*tint*mix(vec3(1.),dusk,n);
  }else if(k<5.5){
   c=texture2D(garden,uv).rgb*mix(vec3(1.),dusk,n);float ring=length(world.xz-vec2(-4.+9.*move,4.-move));if(ring<4.52)c=vec3(.83,.64,.41)*mix(vec3(1.),dusk,n)*(.96+.09*grain);
  }else if(k<6.5){
   c=texture2D(atlas,uv).rgb*mix(vec3(.9,.91,.94),dusk,n)*tint;
  }else{
   c*=mix(vec3(1.),dusk,n);
  }
  float fog=smoothstep(55.,163.,dist)*.75;
  c=mix(c,horizon,fog);
  gl_FragColor=vec4(c,1.);
 }`.replace(/select/g,'highlight'));
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);
 let seed=873,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const surface=(sz)=>{const a=document.createElement('canvas');a.width=a.height=sz;return a.getContext('2d')};
 const trees=surface(512),yard=surface(1024);
 function patch(ctx,x,y,r,s,col){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,r,s,0,0,tau);ctx.fill()}
 trees.strokeStyle='#483925';trees.lineCap='round';
 for(let i=0;i<130;i++){
  const a=rand()*tau,rad=Math.sqrt(rand()),x=256+180*rad*Math.cos(a),y=192+129*rad*Math.sin(a);
  trees.lineWidth=1+rand()*2.2;trees.beginPath();trees.moveTo(256,508);trees.quadraticCurveTo(256,280,x,y);trees.stroke()
 }
 for(let i=0;i<390;i++){
  const a=rand()*tau,rad=Math.sqrt(rand()),x=256+194*rad*Math.cos(a),y=194+145*rad*Math.sin(a),z=rand()*43+10;
  let l=rand()*22+12-x*.021-y*.028;
  for(let j=0;j<93;j++){
   let x1=x+(rand()-.5)*z*1.9,y1=y+(rand()-.5)*z*1.68;
   patch(trees,x1,y1,rand()*5+2,rand()*4+2,'hsl('+(64+26*rand())+' 39% '+(l+rand()*17-(y1-y)*.34)+'%)');
  }
 }
 const list=[];
 for(let i=0;i<16;i++)list.push([-30+i*4,.0,22+rand()*1.7,4.4+rand()*3.7],[-30+i*4,0,-28.3,4+rand()*3.9]);
 for(let i=0;i<13;i++)list.push([i%2?-15+rand()*3:14+rand()*2,0,-9+i*2.35,4+rand()*3.8]);
 for(let i=0;i<8;i++)list.push([-10+rand()*20,0,i%2?16+rand()*2:-8+rand(),4+rand()*3.9]);
 for(let i=0;i<16;i++)list.push([-31.4,0,-29+i*3.8,4+rand()*5],[32,0,-29+i*3.8,5+rand()*3]);
 for(let i=0;i<60;i++)list.push([-30+rand()*60,0,33+rand()*4,7+rand()*3]);
 yard.setTransform(1024/72,0,0,1024/72,512,512);
 const fill=(x,z,w,d,c)=>{yard.fillStyle=c;yard.fillRect(x,z,w,d)};
 fill(-36,-36,72,72,'#849158');
 for(let i=0;i<34000;i++)fill(-36+rand()*72,-36+rand()*72,.08+rand()*.41,.05+rand()*.28,rand()>.5?'#73744755':'#b0a8654d');
 fill(-32,-12,64,2.4,'#d7c3a9');fill(-32,18,64,2.5,'#c7b9a3');
 for(let j of [-17,0,17])fill(j-1,-12,2,34,'#d7c7af');
 patch(yard,0,4,12,8.4,'#d6c6ab');patch(yard,0,4,10.3,6.65,'#92a365');
 fill(-36,25,72,6.9,'#464844');fill(-36,-35,72,5.8,'#434749');
 for(let i=-35;i<36;i+=4){fill(i,28.4,2,.10,'#b3b0a0');fill(i,-32,2,.10,'#c1bba4')}
 for(let a of towers){
  const [x,z,w,d]=a;fill(x-.7,z-.7,w+1.4,d+1.4,'#b9afa2');
  for(let j=0;j<25;j++)fill(x+j*.18,z+j*.11,w+1,d+1,'#0e203309')
 }
 for(let [x,y,z,h] of list)for(let j=0;j<6;j++)patch(yard,x+h*.32,z+.83,h*(.42-j*.022),h*(.29-j*.016),'#0a1a1f22');
 function tex(src,idx,key){
  gl.activeTexture(gl.TEXTURE0+idx);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,idx?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
  if(idx)gl.generateMipmap(gl.TEXTURE_2D);
  gl.uniform1i(gl.getUniformLocation(p,key),idx)
 }
 tex(arch,0,'atlas');tex(trees.canvas,1,'leaves');tex(yard.canvas,2,'garden');
 const buf=[], indices=[],white=[1,1,1],gray=[.19,.18,.18],stone=[.86,.78,.70],lead=[.26,.27,.27];
 const mult=(c,f)=>c.map(x=>x*f);let id=0;
 function quad(a,b,c,d,col,kind=0,uv=[0,0,1,1],l=0,x=0){
  let j=buf.length/12;const [u,v,U,V]=uv;
  for(const [w,r,m] of [[a,u,v],[b,U,v],[c,U,V],[d,u,V]])buf.push(...w,...col,r,m,kind,l,x,id);
  indices.push(j,j+1,j+2,j,j+2,j+3)
 }
 function wall(x,z,X,Z,y,Y,col,kind=0,uv,l,m){quad([x,Y,z],[X,Y,Z],[X,y,Z],[x,y,z],col,kind,uv,l,m)}
 function slab(x,z,X,Z,y,col,k=0,u,l,m){quad([x,y,z],[X,y,z],[X,y,Z],[x,y,Z],col,k,u,l,m)}
 function box(x,z,w,d,y,H,c,k=0,l,m){
  const X=x+w,Z=z+d,Y=y+H;
  slab(x,z,X,Z,Y,mult(c,1.12),k,undefined,l,m);
  wall(x,z,X,z,y,Y,mult(c,.78),k,undefined,l,m);wall(x,Z,X,Z,y,Y,c,k,undefined,l,m);
  wall(x,z,x,Z,y,Y,mult(c,.82),k,undefined,l,m);wall(X,z,X,Z,y,Y,mult(c,.67),k,undefined,l,m);
 }
 const uv=(a,b,c,d)=>[a/1536,b/1024,c/1536,d/1024];
 quad([-1,1,0],[1,1,0],[1,-1,0],[-1,-1,0],white,9);
 slab(-280,-280,280,280,-.6,[.43,.46,.36]);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(i||j)slab(i*72-36,j*72-36,i*72+36,j*72+36,-.18,white,5);
 for(let i=0;i<118;i++){
  const x=rand()*116-58,z=(rand()>.5?1:-1)*(37+rand()*18),h=5+rand()*8;
  wall(x-h*.4,z,x+h*.4,z,-.2,h,mult(white,.72+rand()*.28),4)
 }
 slab(-36,-36,36,36,0,white,5);
 for(let [x,y,z,h] of list){
  for(let k=0;k<2;k++){
   let l=h*(.24-k*.1),a=h*(.54+k*.21);
   slab(x-l,z-l,x+l,z+l,a,mult(white,.84),4)
  }
  let rad=h*.42;
  for(let j=0;j<3;j++){
   const a=j*1.047+rand()*.52,s=rad*Math.sin(a),c=rad*Math.cos(a);
   wall(x-c,z-s,x+c,z+s,0,h,mult(white,.88+rand()*.3),4)
  }
 }
 for(let j=0;j<42;j++){
  const a=j*tau/42,r=76+rand()*47,x=r*Math.sin(a),z=r*Math.cos(a),w=14+rand()*14,h=6+rand()*19;
  box(x-w/2,z-w/2,w,w,0,h,[.64,.62,.60]);
  wall(x-w/2,z+w/2+.1,x+w/2,z+w/2+.1,0,h,white,6,uv(818,54,1490,391));
  wall(x-w/2-.04,z-w/2,x-w/2-.04,z+w/2,0,h,mult(white,.69),6,uv(818,54,1490,391));wall(x+w/2+.04,z-w/2,x+w/2+.04,z+w/2,0,h,mult(white,.69),6,uv(818,54,1490,391));wall(x-w/2,z-w/2-.1,x+w/2,z-w/2-.1,0,h,white,6,uv(818,54,1490,391));
 }
 // Each bay is recessed. The two rendered panes of 74 share the same highlight.
 function tower(x,z,w,d,floors,i){
  id=i;
  let X=x+w,Z=z+d,H=3*floors;
  function face(ax,az,dx,dz,bays,bright,main=false){
   const b=Math.hypot(dx,dz)/bays,ex=dx/bays/b,ez=dz/bays/b;
   const sheet=(l,r,s,h,m,k,v,mat,extra,flag)=>{
    let a=ax+l*ex-ez*s,j=az+l*ez+ex*s;
    wall(a,j,ax+r*ex-ez*s,az+r*ez+ex*s,h,m,mult(v,bright),k,mat,extra,flag);
   };
   const end=(l,s,g,h,m,c)=>wall(ax+l*ex-ez*s,az+l*ez+ex*s,ax+l*ex-ez*g,az+l*ez+ex*g,h,m,mult(c,bright*.65));
   for(let j=0;j<bays;j++){
    let left=b*j,right=left+b;
    for(let k=0;k<floors;k++){
     const xuv=[836,889,969,1045,1119,1207,1282,1360][(j+3*i)%8],yuv=63.3+32.36*((floors-k-1)%10);
     const y=k*3;
     sheet(left,right,0,y,y+3,1,white,uv(xuv,yuv,xuv+51.5,yuv+28.6),rand(),main&&j===3&&k===6?1:0);
     sheet(left,right,.32,y,y+.24,0,gray);
     sheet(left,right,.33,y+.16,y+.23,0,[.45,.42,.39]);
     sheet(left,right,.26,y+.915,y+.96,0,lead);
     if(main||bays>=4){
      sheet(left+b*.50,left+b*.50+.058,.13,y,y+3,0,gray);
      for(let f of [.25,.75])sheet(left+b*f,left+b*f+.038,.10,y,y+3,0,lead)
     }
    }
   }
   for(let j=0;j<=bays;j++){
    let l=b*j-(j===0?.025:.50),r=b*j+(j===bays?.025:.50);
    sheet(l,r,.43,0,H,2,stone);
    end(l,0,.43,0,H,stone);end(r,0,.43,0,H,stone);
    sheet(r-.057,r,.44,0,H,0,mult(stone,.71));
    for(let y=0;y<H;y+=9){sheet(l,r,.44,y+.08,y+.15,0,lead);sheet(l,r,.45,y+.15,y+.21,3,[.87,.69,.43])}
   }
   sheet(0,b*bays,.51,H-.04,H+.28,0,gray);sheet(0,b*bays,.52,H+.12,H+.19,3,[.74,.65,.49]);
  }
  face(x,Z,w,0,w/6,1,i===1);face(X,z,-w,0,w/6,.93);face(x,z,0,d,Math.round(d/6),.83);face(X,Z,0,-d,Math.round(d/6),.76);
  box(x-.52,z-.52,w+1.04,d+1.04,H+.23,.21,[.4,.4,.39]);
  slab(x+.17,z+.17,X-.17,Z-.17,H+.45,[.63,.63,.61]);
  for(let j=0;j<Math.ceil(w/14);j++){
   let a=x+2.2+j*11.3;
   box(a,z+1.8,6,4.4,H+.47,.94,[.68,.67,.59]);box(a-.08,z+1.72,6.16,4.56,H+1.4,.135,[.82,.81,.76]);
   for(let k=0;k<4;k++)box(a+.25+k*1.37,z+3.1,1.1,1.31,H+1.535,.12,lead)
  }
  id=0;
 }
 for(let b of towers)tower(...b);
 for(let j=0;j<12;j++){
  const z=j<6?26.5:30,l=j<6?5:-6,m=j%6*23+rand()*9;
  box(-2,z,4.4,1.73,.26,.61,[white,lead,[.45,.20,.14],gray][j%4],7,l,m);
  box(-1.25,z+.12,2.55,1.49,.87,.54,[.18,.22,.25],7,l,m);
  box(-1.13,z+.16,2.23,1.41,1.41,.10,[white,lead,[.45,.20,.14],gray][j%4],7,l,m);
  for(let a of [-1.6,1.32])box(a,z-.02,.6,1.77,.05,.56,[.07,.08,.08],7,l,m)
 }
 for(let j=0;j<16;j++){
  let x=j%2?10:-10,z=-10+Math.floor(j/2)*4.6;
  box(x,z,.09,.09,0,2.84,lead);box(x-.12,z-.12,.33,.33,2.84,.46,[1,.91,.75],3);box(x-.2,z-.2,.48,.48,3.3,.13,lead);
 }
 for(let j=0;j<8;j++){
  const z=j<4?-6:15,x=(j%4-1.5)*5.5;
  box(x,z,2.4,.62,.44,.12,[.73,.49,.30]);box(x,z+.55,2.4,.085,.52,.46,[.58,.36,.19]);
  for(let a of [.13,2.10])box(a+x,z+.05,.14,.53,0,.51,gray)
 }
 id=-1;for(let j=0;j<4;j++){
  let x=[-5,-3,-5,-3][j],z=[3,3,5,5][j];
  box(x,z,.18,.18,0,2.6,[.64,.42,.18])
 }
 box(-5,3,2.22,2.21,1.2,.17,stone);box(-5.3,2.72,2.78,2.82,2.6,.24,[.72,.4,.22]);
 box(-5.09,2.9,2.32,.16,1.34,.66,[.95,.68,.39]);box(-5.09,5.08,2.32,.16,1.34,.66,[.95,.68,.39]);
 for(let j=0;j<7;j++)box(-5.17-.26*j,3.54,.254,.88,1.07-.165*j,.194,[.88,.65,.38]);
 box(-2.01,2.65,.18,.18,0,2.16,lead);box(-.99,2.65,.18,.18,0,2.16,lead);box(-2.01,2.65,1.20,.18,2.12,.15,stone);
 id=0;const indexType=buf.length/12>65535&&gl.getExtension('OES_element_index_uint')?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT;
 if(buf.length/12>65535&&indexType===gl.UNSIGNED_SHORT)return false;
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(buf),gl.STATIC_DRAW);
 for(let [name,n,offset] of [['pos',3,0],['col',3,3],['map',2,6],['info',4,8]]){
  let a=gl.getAttribLocation(p,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,n,gl.FLOAT,false,48,offset*4)
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new (indexType===gl.UNSIGNED_INT?Uint32Array:Uint16Array)(indices),gl.STATIC_DRAW);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(.46,.51,.58,1);
 const uniforms={};const u=k=>uniforms[k]||(uniforms[k]=gl.getUniformLocation(p,k));
 const hw=gl.getExtension('WEBGL_debug_renderer_info'),soft=hw&&/swiftshader|llvmpipe/i.test(gl.getParameter(hw.UNMASKED_RENDERER_WEBGL));
 return {canvas,gl,render(m,time,n,h=1,o=0){
  const ratio=window.filmQuality||(soft?.87:Math.min(1.45,Math.max(1,(innerWidth*devicePixelRatio)/1600)));
  const scale=m.W>1000?Math.min(ratio,.94):ratio;
  if(canvas.width!==Math.round(m.W*scale)){canvas.width=Math.round(m.W*scale);canvas.height=Math.round(m.H*scale);gl.viewport(0,0,canvas.width,canvas.height)}
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  for(let [k,v] of [['eye',m.C],['rt',m.U],['up',m.V],['back',m.N]])gl.uniform3fv(u(k),v);
  for(let [k,v] of [['t',time],['night',n],['rise',h],['highlight',o],['move',m.move??1]])gl.uniform1f(u(k),v);
  gl.uniform2f(u('lens'),2*m.lens/m.W,2*m.lens/m.H);gl.drawElements(gl.TRIANGLES,indices.length,indexType,0);
 }}
}
let stage;
function draw(host,m,t,night=0,rise=1,selected=0){
 if(!arch.complete||!arch.naturalWidth)return window.project10(host,m,t,night,rise,selected);
 if(stage===undefined){try{stage=scene()}catch(err){console.error(err);stage=false}}
 if(!stage||stage.gl.isContextLost())return window.project10(host,m,t,night,rise,selected);
 if(!host.contains(stage.canvas))host.replaceChildren(stage.canvas);
 stage.render(m,t,night,rise,selected);
 return true
}
window.World={camera,draw}
})();

 
;(()=>{
const V=window.Visuals,O={...V}, A=window.asset, {camera,draw}=window.World;
const clamp=x=>Math.max(0,Math.min(1,x)),s=(t,a,b)=>{let u=clamp((t-a)/(b-a));return u*u*(3-2*u)},pulse=(t,a,b,c=1e3,d=1e4)=>s(t,a,b)*(1-s(t,c,d)), q=(r,c)=>r.querySelector('.'+c),e=(r,c)=>r.querySelectorAll('.'+c),set=(r,c,v)=>{let a=q(r,c);if(a.innerHTML!==v)a.innerHTML=v},style=(r,c,a)=>Object.assign(q(r,c).style,a);
const span=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''), px=x=>x+'px',alpha=(r,k,v)=>q(r,k).style.opacity=clamp(v);
const path=(a,t)=>{
 let i=1;while(i<a.length-1&&t>a[i][0])i++;
 let b=a[i],c=a[i-1],v=s(t,c[0],b[0]);return c.slice(1).map((w,j)=>w+(b[j+1]-w)*v);
};
const pointer='<div class="rPoint"><i></i><svg width="29" height="36" viewBox="0 0 29 36"><path fill="white" stroke="#1c1c25" stroke-width="1.6" stroke-linejoin="round" d="M2 1L26 19L15.5 20.5L21.5 32L15.5 35L10 23.5L2 31Z"/></svg></div>';
function click(r,t,spots){
 const p=q(r,'rPoint');if(!p)return;
 let v=spots.find(([a])=>t>=a-1.08&&t<a+.8);
 if(!v){p.style.opacity=0;return}
 let [a,x,y,dx=75,dy=53]=v,b=t-a,k=1-s(b,-1,-.04),l=s(b,.07,.8);
 p.style.opacity=pulse(b,-1.08,-.85,.35,.73);
 p.style.transform='translate3d('+px(x+dx*k+l*22)+','+px(y+dy*k+l*9)+',0)';
 p.lastChild.style.transform='scale('+(1-.19*pulse(b,-.14,-.01,.01,.23))+')';
 p.firstChild.style.cssText='opacity:'+pulse(b,-.02,.04,.12,.56)+';transform:scale('+(s(b,-.02,.56)*1.3+.32)+')';
}
const skyline='<div class="rWorld" style="background-image:url('+A('arch')+')"></div>';
function showworld(r,m,t,n,h=1,o=0){
 let host=q(r,'rWorld');let ok=draw(host,m,t,n,h,o);
 if(!ok){
  let scale=1+1.12*clamp((61-m.C[2])/74);
  host.style.backgroundPosition='right top';host.style.backgroundSize=(Math.max(221,220*scale))+'% auto';host.style.filter='brightness('+(1-.46*n)+')';
  if(host.closest('.rTour:not(.rDraft)')&&!q(r,'rApt')){
   host.style.backgroundSize=(Math.max(219,219*scale))+'% auto';
   host.style.backgroundPosition='calc(100% + '+(Math.round((810*scale-940)/2)+65)+'px) '+px(-Math.max(0,scale*360-346));
  }
 }else{host.style.filter='none'}
 return ok
}
const tabs=a=>'<div class="rTabs rg"><i></i>'+a.map(x=>'<span>'+x+'</span>').join('')+'</div>';
function tab(r,a){let b=q(r,'rTabs'),v=[...b.querySelectorAll('span')];if(!b.sizes)b.sizes=v.map(h=>[h.offsetLeft,h.offsetWidth]);let j=Math.floor(a+.00001),f=Math.min(v.length-1,j+1);let x=b.sizes[j],y=b.sizes[f],k=a-j;let c=b.firstChild;
 c.style.width=px(x[1]*(1-k)+y[1]*k);c.style.transform='translateX('+px(x[0]*(1-k)+y[0]*k)+')';
 v.forEach((g,i)=>g.classList.toggle('act',i===Math.round(a)))
}
const compass='<div class="rBearing rg"><svg width="38" height="38" viewBox="0 0 40 40"><path fill="#fff5df" d="m20 1 7 19H13z"/><path fill="#e2e0dc66" d="m20 39-7-19h14z"/></svg></div>';
function orient(r,yaw){q(r,'rBearing').firstChild.style.transform='rotate('+(28+57.296*yaw)+'deg)'}
const sundial='<div class="rClock rg"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93 6.4 6.4m11.2 11.2 1.47 1.47M4.93 19.07 6.4 17.6M17.6 6.4l1.47-1.47"/></svg><div><b></b><i></i></div><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/></svg><span></span></div>';
function light(r,n,o){let el=q(r,'rClock'),a=Math.round(960+360*n);el.style.opacity=o;el.style.setProperty('--hour',n*100+'%');el.lastChild.textContent=Math.floor(a/60)+':'+('0'+a%60).slice(-2)}
const lower='<div class="rShade"></div><div class="rName"><span></span><b></b></div>';
function caption(r,t,array){
 let j=0;while(j<array.length-1&&t>=array[j+1][0])j++;
 let [a,u,v]=array[j],b=array[j+1]?.[0]||999,opening=j?s(t,a,a+.41):1,close=s(t,b-.22,b),el=q(r,'rName');
 if(el.dataset.j!=j){el.firstChild.textContent=u;el.lastChild.textContent=v;el.dataset.j=j}
 el.style.opacity=opening-close;el.style.transform='translateY('+px((1-opening)*17-close*9)+')'
}
const locate='<div class="rLocate rg"><i></i><div>Квартира № 74<span>7-й этаж · 2 окна во двор</span></div></div>';
const data=[[1,10,1],[2,9,0],[4,9,1],[5,8,2],[6,9,0],[1,7,0],[2,6,1],[3,6,2],[4,7,2],[5,5,0],[1,4,0],[6,5,2],[4,4,1],[3,3,2]];
const dots='<div class="rSpots">'+data.map(([j,k,i])=>'<i class="rs'+i+'"></i>').join('')+'</div><div class="rStock rg"><span><i class="rs0"></i>Продано</span><span><i class="rs1"></i>Бронь</span><span><i class="rs2"></i>Свободно</span></div>';
const cutaway=()=>'<div class="rSuite">'+window.rModel(['blank','flat','office'],window.rPlan())+'<div class="rKey rg">Кухня-гостиная</div><div class="rKey rBed rg">Спальня</div></div>';
function home(r,t,start,type=0){
 const u=t-start,turn=s(u,1.3,2.7),part=s(u,2.1,3.55),dive=s(u,4.7,6.1),f=s(u,1,5),m=q(r,'rSuite');
 const webgl=window.rRoom(m,part,0,turn,1-f),rot=turn*(-10+18*f),l=.88+.065*part+1.55*dive;
 style(m,'ixModel',{transform:'translate('+px(150+dive*148)+','+px(-44+dive*248)+') perspective(1680px) rotateX('+turn*10+'deg) rotateZ('+rot+'deg) scale('+l+')'});
 alpha(m,'ixDraw',1-s(u,1.3,2.5));alpha(m,'ixWay',0);
 q(m,'ixFurn').style.opacity=s(u,.05,1);
 let a=q(m,'ixDraw').querySelector('path');a.style.strokeDasharray=1;a.style.strokeDashoffset=.48*(1-s(u,-.28,.6));
 alpha(m,'ixblank',webgl?0:turn);alpha(m,'ixflat',webgl?0:part);alpha(m,'ixoffice',0);
 e(m,'rKey').forEach((el,i)=>{el.style.opacity=pulse(u,3.05+i*.13,3.6+i*.13,4.71-i*.4,5.08-i*.4);el.style.transform='translateY('+px(12*(1-s(u,3,3.5)))+')'})
}
const packageUI='<div class="rCall"><span>Записаться на просмотр&nbsp; ↗</span><b>✓ &nbsp; Заявка в отделе продаж</b></div>';
const view='<div class="rView" style="background-image:url('+A('arch')+')"></div>';
const room='<div class="rInside"><div class="ftLens" style="background-image:url('+A('loft')+')"></div></div>';
V[21]={duration:30,html:()=>'<div class="rTour">'+skyline+dots+locate+cutaway()+room+view+lower+tabs(['Обзор','План','Мебель','Внутри','Двор'])+compass+sundial+packageUI+pointer+'</div>',tick:(r,t)=>{
 const start=4.35, first=s(t,0,4.62),focus=pulse(t,2.05,2.7,4.12,4.67),choose=pulse(t,1.07,1.66,2.54,3.00);
 const hour=s(t,11,14.4),sun=pulse(t,21.8,25.9,27.7,30);
 let m=camera(...path([[0,-.335,.29,72,0,16,-7],[2.25,-.052,.043,42,-1,20,-13],[3.85,.015,.02,23,-3,19.65,-14],[4.89,.01,.01,4.9,-3,19.5,-14],[18.88,.05,1.47,90,0,5,-2],[21.5,-.35,.48,78,0,14,-4],[24,-.15,.22,67,0,15,-9],[27,.04,.09,61,0,17,-11],[30,-.335,.29,72,0,16,-7]],t));
 let inside=pulse(t,9.43,10.48,15.95,16.9),out=pulse(t,15.95,16.9,18.86,19.87),suite=pulse(t,4.04,4.71,9.43,10.48);
 alpha(r,'rWorld',1-Math.min(1,inside+out+suite));alpha(r,'rInside',inside);alpha(r,'rSuite',suite);alpha(r,'rView',out);
 let gpu=true;if(t<4.8||t>=18.65)gpu=showworld(r,m,t,.17+.83*sun,1,focus);
 if(!gpu&&t<4.8){
   let zoom=1+s(t,.01,2.4)*.36+s(t,2.4,4.2)*.79+3.45*s(t,3.85,4.9);
   const v=1.38*zoom;
   style(r,'rWorld',{backgroundSize:px(1536*v)+' auto',backgroundPosition:px(470-(355+768)*v)+' '+px(360-242*v)});
   m.project=(x,y,z)=>[470+(x+3)*v*12.67,360-(y-19.5)*v*10.8];
 }
 let [x,y]=m.project(-3,19.5,-13.6);
 style(r,'rLocate',{opacity:focus,transform:'translate('+px(x)+','+px(y-72)+') translate(-50%,-100%)'});
 alpha(r,'rStock',choose);
 if(t<5)e(r,'rSpots i').forEach((dot,j)=>{
  let [i,k]=data[j],pos=m.project(i*6-21,k*3+1.5,-13.5);
  let u=pulse(t,.93+j*.045,1.4+j*.045,2.35+j*.024,2.81+j*.024);
  dot.style.cssText='opacity:'+u+';transform:translate('+px(pos[0])+','+px(pos[1])+') translate(-50%,-50%) scale('+(u*(j===7?1.38:1))+')';
 });
 if(t>=5)alpha(r,'rSpots',0);else alpha(r,'rSpots',1);
 if(t>3.74&&t<10.6)home(r,t,start);
 let yaw=-1.38+1.45*s(t,9.43,12.08)+.85*s(t,13.2,15.2)-.91*s(t,15.25,16.9);
 if(t>9.2&&t<17.16)window.rTour().render(q(r,'ftLens'),yaw,-.065-.1*s(t,11,13),1.37-.49*s(t,15.3,16.9),[0,1,0],hour);
 style(r,'rView',{opacity:out,transform:'scale('+(1.01+.28*s(t,16,19))+')',transformOrigin:'30% 54%'});
 caption(r,t,[[0,'КОРПУС 1','Квартиры с видом во двор'],[2.62,'СВОБОДНО','Квартира № 74'],[4.27,'КВАРТИРА № 74','Вид сверху'],[6.39,'КВАРТИРА № 74','Расстановка мебели'],[9.98,'СЕДЬМОЙ ЭТАЖ','Кухня-гостиная'],[14.1,'ВЕЧЕРНИЙ СВЕТ','У окна'],[16.49,'ИЗ ОКНА КВАРТИРЫ','Внутренний двор'],[19.35,'ГЕНПЛАН','Три корпуса'],[21.62,'КОРПУС 1','От дня к вечеру'],[25.9,'ОЧНЫЙ ПОКАЗ','Квартира № 74'],[29.41,'КОРПУС 1','Квартиры с видом во двор']]);
 tab(r,s(t,4,4.58)+s(t,6.12,6.66)+s(t,9.4,10)+s(t,15.95,16.52)-4*s(t,19.01,19.78));
 orient(r,t<10||t>18.8?m.yaw:yaw);alpha(r,'rBearing',1-suite);light(r,t<18?hour:sun,pulse(t,10.7,11.1,14.6,15.04)+pulse(t,21.4,21.9,25.39,25.9));
 let c=q(r,'rCall');c.style.opacity=pulse(t,25.74,26.13,29.03,29.46);c.classList.toggle('sent',t>27.53);c.style.transform='scale('+(1-.075*pulse(t,27.31,27.46,27.5,27.72))+')';
 click(r,t,[[2.34,x,y,102,67],[6.12,470,52,49,80],[9.05,361,306,70,95],[15.91,691,52,-51,62],[27.49,769,641,84,-58]]);
}};
V[19]={duration:23,html:()=>'<div class="rTour rDraft">'+skyline+'<div class="rDrawing">'+O[19].html()+'</div><div class="rWalk" style="background-image:url('+A('arch')+')"></div>'+lower+tabs(['Чертежи','Сборка','Двор','Улица'])+compass+sundial+pointer+'</div>',tick:(r,t)=>{
 const opening=1-s(t,2.85,4.46),paper=opening+s(t,22,23),rise=s(t,3.91,9.87),n=s(t,12.28,16.6);
 const m=camera(...path([[0,0,1.565,104,0,0,-1],[4,0,1.565,104,0,0,-1],[7.3,-.33,.96,100,0,7,-4],[10,-.58,.57,95,0,13,-4],[13.62,.29,.45,85,0,13,-4],[16.92,.1,.049,58,0,16,-9],[18.6,-.53,-.11,45,0,17,-12]],t));
 if(t<18.85){
   const ok=showworld(r,m,t,n,rise),target=q(r,'rWorld');
   if(!ok){if(!q(target,'es6'))target.innerHTML=O[19].html();target.style.filter='brightness('+(1-.27*n)+')';O[19].tick(target,Math.min(12.27,3.8+Math.max(0,t-3.8)*.82))}
   else if(q(target,'es6')){q(target,'es6').remove();target.style.filter='none'}
 }
 if(paper>.001){let layer=q(r,'rDrawing');O[19].tick(layer,opening>0?Math.min(t*.97,3.95):0)}
 alpha(r,'rDrawing',paper);
 let walk=s(t,17.35,18.57)*(1-s(t,22,23));
 style(r,'rWalk',{opacity:walk,transform:'scale('+(1.2-.19*s(t,17,22))+')'});
 caption(r,t,[[0,'АРХИТЕКТУРА','План и фасад'],[3.58,'СБОРКА ПО ЭТАЖАМ','Три корпуса'],[9.57,'ПРОВЕРКА ОБЗОРА','Внутри квартала'],[12.64,'АРХИТЕКТУРНАЯ ПОДСВЕТКА','Вечер во дворе'],[17.94,'ПЕРВЫЙ КОРПУС','Вид с улицы'],[22.5,'АРХИТЕКТУРА','План и фасад']]);
 orient(r,m.yaw);tab(r,s(t,2.81,3.38)+s(t,9.1,9.59)+s(t,17.26,17.93)-3*s(t,22.07,22.79));
 light(r,n,pulse(t,12,12.5,16.84,17.35));
 click(r,t,[[2.85,416,54,63,51],[9.12,543,54,85,69],[17.26,639,54,-34,96]]);
}};

for(let n of [1,36])V[n]={duration:24,html:()=>skyline,tick:(r,t)=>{
 const p=.5-.5*Math.cos(t*Math.PI/12),z=.5-.5*Math.cos(t*Math.PI/6),c=n===1;
 let m=c?camera(-.77+.98*p,-.18+.32*p,46+14*p,3,18,-11,1230,1600,900):camera(.48-.94*p,.42-.29*p,74-6*p,0,14,-4,1150,1600,900);
 showworld(r,m,t,c?.22+.78*p:.39+.61*p);
 if(!c)document.querySelectorAll('.last .subtitle>div').forEach((a,i)=>{a.style.setProperty('--focus',s(t,2+i*6,7+i*6)*(1-s(t,22,24)))})
}};
window.r9={O,V,A,camera,draw,clamp,s,pulse,q,e,set,style,span,px,alpha,path,pointer,click,skyline,showworld,tabs,tab,compass,orient,sundial,light,lower,caption,view,room};
})();

 
;(()=>{
const {O,V,A,camera,draw,clamp,s,pulse,q,e,set,style,span,px,alpha,path,pointer,click,skyline,showworld,tabs,tab,compass,orient,sundial,light,lower,caption,view,room}=window.r9;
const status=[0,1,0,0,0,0,2,1,2,0,0,0,1,0,1,0,0,2,0,1,1,0,2,0];
const focus=[5,11,15,21],tick=(t,x)=>s(t,x-.32,x+.32);
function patch(m,x,y,z,w,h){
 return [[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2],[x-w/2,y-h/2]].map(a=>m.project(...a,z).slice(0,2).map(j=>j.toFixed(1)).join(',')).join(' ')
}
const arrow='<svg class="rPlane" viewBox="0 0 940 720">'+span(24,i=>'<polygon class="rApt"></polygon><text class="rNo" text-anchor="middle" fill="#fff"></text>')+'</svg>';
V[8]={duration:18,html:()=>'<div class="rTour">'+skyline+arrow+lower+tabs(['Выгрузка CRM','Продажи','Тест цены'])+'<div class="rStock rg"><span><i class="rs0"></i>Продано 6</span><span><i class="rs1"></i>Бронь 4</span><span><i class="rs2"></i>Свободно 14</span></div><div class="rNewPrice rg">8 млн ₽ <b>→</b> 8,16 млн ₽</div>'+compass+pointer+'</div>',tick:(r,t)=>{
 const f=pulse(t,.06,3.8,15.9,18),reveal=pulse(t,2,5.7,16,17.4),test=pulse(t,9.3,10.36,15.5,16.3);
 const m=camera(-.21*(1-f)+Math.sin(t*.62)*.058*f,.13*(1-f),76-41*f,0,16+3.65*f,-7-7*f,768);
 const web=showworld(r,m,t,.29);
 if(!web)style(r,'rWorld',{backgroundSize:'2390px auto',backgroundPosition:'right top'});
 const texts=e(r,'rNo');
 e(r,'rApt').forEach((el,i)=>{
  let x=6*(i%4)-9,y=25.5-3*Math.floor(i/4),st=status[i],u=focus.includes(i),a=s(t,1.9+i*.122,2.38+i*.122)*(1-s(t,15.94,17.25)),light=(u?test:0);
  let [X,Y]=m.project(x,y,-13.51),pts=patch(m,x,y,-13.51,5.61,2.62);
  if(!web){X=255+i%4*144;Y=201+Math.floor(i/4)*63;pts= [X-69,Y-28,X+69,Y-28,X+69,Y+28,X-69,Y+28].join(' ')}
  el.setAttribute('points',pts);el.setAttribute('fill',light>.45?'#3b464f':['#778493','#00865e','#d86816'][st]);
  el.setAttribute('stroke',light>.45?'#fff5ce':'#fffa');el.setAttribute('stroke-width',1+light*3.1);
  el.style.opacity=a*(u?.86:.8-.44*test);
  let z=texts[i];z.setAttribute('x',X);z.setAttribute('y',Y+7);z.style.opacity=a*(u?1:1-.73*test);
  z.textContent=light>.45?'+2%':['','✓','Бронь'][st];
 });
 alpha(r,'rNewPrice',test);alpha(r,'rStock',pulse(t,2.5,3.1,15.58,16.57));
 tab(r,tick(t,3.2)+tick(t,9.57)-2*tick(t,16.35));orient(r,m.yaw);
 caption(r,t,[[0,'ОТДЕЛ ПРОДАЖ','24 студии · отдельный дом'],[3.16,'ДОГОВОРЫ ЗА МЕСЯЦ','6 продаж при плане 4'],[9.58,'4 ИЗ 14 СВОБОДНЫХ','Тест цены'],[15.95,'ОТДЕЛ ПРОДАЖ','24 студии · отдельный дом']]);
 click(r,t,[[3.04,504,51,80,74],[9.43,612,50,65,58]]);
}};
const wind='<svg class="rPlane" viewBox="0 0 940 720"><g class="rLit">'+span(16,j=>'<polygon/>')+'</g><g class="rAir" fill="none" stroke-linecap="round">'+span(6,i=>'<path stroke="#bce9fa" stroke-width="2.7" opacity=".6"/><path stroke="#fbffff" stroke-width="4" stroke-dasharray="14 86" pathLength="100"/>')+'</g><ellipse class="rOld" fill="#f3a1565c" stroke="#ffd19f" stroke-width="3"/><ellipse class="rNew" fill="#7af6cd69" stroke="#a9ffda" stroke-width="3"/></svg>';
V[6]={duration:20,html:()=>'<div class="rTour">'+skyline+wind+lower+tabs(['Солнце','Поток воздуха','Перенос'])+compass+'<div class="rLegend rg"></div><div class="rPlay rg">Площадка</div>'+pointer+'</div><div class="rFallback">'+O[6].html()+'</div>',tick:(r,t)=>{
 const m=camera(...path([[0,-.27,.14,59,0,18,-10],[5.3,.07,.07,44,0,18,-14],[10.37,.075,.99,65,0,5,-2],[16.4,-.17,1.15,61,0,4,-1],[18.2,-.26,1.17,62,0,4,-1],[20,-.27,.14,59,0,18,-10]],t));
 m.move=pulse(t,12.44,14.68,18.14,19.6);let ok=showworld(r,m,t,.02);q(r,'rFallback').style.visibility=ok?'hidden':'visible';if(!ok){O[6].tick(q(r,'rFallback'),t*.9);return}
 let air=pulse(t,7.63,9.3,18.3,19.5),move=pulse(t,12.44,14.68,18.14,19.6);
 e(r,'rLit polygon').forEach((el,i)=>{
  const x=(i%4)*6-9,y=22.5-3*Math.floor(i/4),shade=i%4===0;
  let u=pulse(t,.73+.105*i,1.32+.105*i,5.5,6.83);
  el.style.opacity=u;el.setAttribute('points',patch(m,x,y,-13.5,5.44,2.63));
  el.setAttribute('stroke',shade?'#b8daff':'#fff4bf');el.setAttribute('stroke-width',2.2);el.setAttribute('fill',shade?'#1e3662ae':'#ffbb4985');
 });
 alpha(r,'rAir',air);
 let lines=e(r,'rAir path');
 for(let i=0;i<6;i++){
  let d='';for(let j=0;j<=32;j++){
   let f=j/32,z=18-29*f,x=-7+i*.83+Math.sin(f*5.4+t*.58)*1.03+f*f*3.2;
   let a=m.project(x,2+Math.sin(f*4)*.79,z);
   d+=(j?'L':'M')+a[0].toFixed(1)+','+a[1].toFixed(1);
  }
  lines[2*i].setAttribute('d',d);lines[2*i+1].setAttribute('d',d);lines[2*i+1].style.strokeDashoffset=-t*(47+2*i)-i*25
 }
 for(let [n,x,z,b] of [['Old',-4,4,air*(1-.5*move)],['New',5,3,move]]){
  let a=m.project(x,.29,z),el=q(r,'r'+n);el.style.opacity=b;['cx','cy','rx','ry'].forEach((c,j)=>el.setAttribute(c,[a[0],a[1],a[2]*4.7,a[2]*4.7*Math.sin(m.pitch)][j]));
 }
 let pos=m.project(-4+9*move,1,4-move);
 style(r,'rPlay',{opacity:air,transform:'translate('+px(pos[0])+','+px(pos[1]+50)+') translateX(-50%)'});
 set(r,'rPlay',move>.55?'Новое место':'Площадка');
 set(r,'rLegend',t<6.94?'<i></i>12 на солнце <i></i>4 в тени':t<12.93?'Ветер проходит через площадку':'В стороне от потока');
 alpha(r,'rLegend',pulse(t,2.33,2.91,5.34,6.08)+pulse(t,9.1,9.67,18.18,19.22));
 orient(r,m.yaw);tab(r,tick(t,6.16)+tick(t,12.52)-2*tick(t,18.82));
 caption(r,t,[[0,'09:00  ·  СХЕМА ОСВЕЩЕНИЯ','16 окон во двор'],[6.1,'ВЕТЕР МЕЖДУ КОРПУСАМИ','Где играют дети'],[12.64,'ВАРИАНТ ДЛЯ ПРОВЕРКИ','Сдвигаем площадку'],[18.75,'09:00  ·  СХЕМА ОСВЕЩЕНИЯ','16 окон во двор']]);
 click(r,t,[[6,450,54,60,55],[12.35,629,50,53,60]]);
}};
for(let n of [5,7,17]){
 let o=O[n];
 V[n]={duration:o.duration,html:()=>o.html()+compass+'<div class="rRoute rg"></div>'+pointer,tick:(r,t)=>{
  o.tick(r,t);
  let a=n===5, b=n===7, map=q(r,a?'plMap':'plOrbit'),f=pulse(t,1,6,o.duration-3.1,o.duration),angle=-.12*Math.sin(t*.32)*f;
  map.style.transform+=' rotate('+angle+'rad) scale('+(1+.123*f)+')';
  orient(r,angle);
  const x=q(r,'rRoute');let label,y=110,L=27,k=1;
  if(a){
   let u=s(t,1.2,5.4),v=s(t,7.68,11.86);map.style.transform='scale('+(1.015+.123*f)+') rotate('+angle+'rad) translate('+px(87*f-110*u+51*v)+','+px(14*f)+')';
   label=t<3.12?'1 адрес':t<10.8?'2 участка':'Сверить границы';k=pulse(t,.46,1.14,15.2,16.65);L=30;
   let line=q(r,'plMap').querySelector('g path');line.setAttribute('stroke-dashoffset',-t*15);
   q(r,'plTagA').style.color='#fff';q(r,'plTagA').style.opacity=1-.5*u+.5*v;
   q(r,'plParcelA').style.fillOpacity=.17+.27*(1-u+v);q(r,'plParcelB').style.fillOpacity=.12+.34*u;
   click(r,t,[[3.99,365,333,70,42],[8.02,578,405,62,-57],[11.3,179,128,69,62]]);
  }else if(b){
   const z=pulse(t,5.5,7.55,11.27,13.3);
   map.style.transform='scale('+(1.016+.037*f+.136*z)+') rotate('+angle+'rad) translate('+px(92*z)+',-3px)';
   label=t<6.2?'60 / 60':t<12.5?'30 / 60':'42 + 34 = 76 млн ₽';
   k=pulse(t,2.72,3.32,18.7,19.75);let p=q(r,'plRoad');p.style.strokeDashoffset=1-s(t,.55,4.35);p.style.strokeWidth=5+1.5*Math.sin(t*2.35);
   click(r,t,[[5.65,312,376,78,-55],[11.79,716,360,68,31]]);
  }else{
   q(r,'plOther').style.opacity=0;map.style.transform='translate('+px(293+Math.cos(.32*t)*8)+' ,0) scale('+(1.134+.045*f)+') rotate('+angle*.55+'rad)';
   label=t<7?'Акты готовности':t<11?'Водоснабжение':'Обе проверки';L=321;y=30;k=pulse(t,.66,1.4,16.6,17.8);
   e(r,'plDot').forEach((el,j)=>{
    if(j>=30){el.style.opacity=0;return}let a=el.firstChild,d=s(t,10.84,12.2);a.style.strokeWidth=(j<23&&(j<10||j>14))?1+d*3:1;
    a.style.stroke=(j<23&&(j<10||j>14))?'#aaf4d1':'#fff';
    el.style.opacity*=1-((j>=10&&j<15)||j>22?d*.69:0);
   });
   click(r,t,[[3.47,133,285,87,-35],[7.28,123,397,63,53],[11.16,124,534,71,26]])
  }
  x.textContent=label;x.style.cssText='opacity:'+k+';top:'+y+'px;left:'+L+'px;transform:translateY('+((1-k)*16)+'px)';
 }};
}
})();


;(()=>{
const {O,V,A,camera,clamp,s,pulse,q,e,set,style,span,px,alpha,path,pointer,click,skyline,showworld,tabs,tab,compass,orient,sundial,light,lower,caption,room}=window.r9;
const wrap=(n,d,h,run,clock=x=>x)=>{let o=O[n];V[n]={duration:d,html:()=>'<div class="mBase">'+o.html()+'</div>'+h+pointer,tick:(r,t)=>{
 let a=q(r,'mBase');o.tick(a,clock(t));run(r,t,a)
}}};
const shade=(r,val,center='center')=>style(r,'mBase',{transformOrigin:center,transform:'scale('+(1+.059*val)+')',filter:val>0?'brightness('+(1-val*.41)+') blur('+val*3+'px)':'none'});
const pop=(r,k,u,d=40)=>style(r,k,{opacity:u,transform:'translateY('+px((1-u)*d)+') scale('+(.962+.038*u)+')'});
const withNode='<div class="mDetail rg"><div class="mLegend">РАЗРЕЗ УЗЛА</div><svg width="365" height="232" viewBox="0 0 365 232"><defs><linearGradient id="tray"><stop stop-color="#f8d49d"/><stop offset="1" stop-color="#926242"/></linearGradient><linearGradient id="pipe"><stop stop-color="#81a6b8"/><stop offset="1" stop-color="#324d62"/></linearGradient></defs><rect x="28" y="115" width="230" height="87" rx="3" fill="url(#pipe)" stroke="#abe8ff"/><path d="M37 121h212v74H37Z" stroke="#dcf4ff" fill="none" stroke-width="2"/><path d="M97 56v87h98V56" stroke="url(#tray)" fill="none" stroke-width="9"/><g stroke="#ffca7b" stroke-width="6" fill="#62432d">'+span(3,j=>'<circle cx="'+(117+j*29)+'" cy="127" r="11"/>')+'</g><rect x="91" y="115" width="109" height="32" fill="#ff685ca1"/><path d="M205 115H289M205 147H289M284 115V147" fill="none" stroke="white" stroke-width="1.5"/><text x="295" y="136" fill="#fff" font-size="17">50 мм</text><text x="114" y="43" fill="#ffcd9b" font-size="21">Лоток</text><text x="72" y="183" fill="white" font-size="20">Воздуховод</text></svg><span>Инженер сверяет отметки до монтажа.</span></div>';
wrap(9,17,withNode,(r,t)=>{
 const k=pulse(t,8.35,9.33,12.41,13.23),a=q(r,'ixVolume');
 pop(r,'mDetail',k);
 q(r,'ixDuct').style.opacity=Number(q(r,'ixDuct').style.opacity)*(1-k);
 q(r,'ixTray').style.opacity=Number(q(r,'ixTray').style.opacity)*(1-k);
 a.style.transform+=' translateX('+px(-176*k)+') scale('+(1-.27*k)+')';
 q(r,'ixGuides').style.opacity=1-.54*k;
 click(r,t,[[3.41,211,362,-89,-57],[8.46,472,325,73,71],[14.68,607,630,65,-33]]);
},t=>t-3*s(t,8.35,12.61));
const transfer='<div class="mEvent rg"><span></span><i></i><b></b></div>';
wrap(14,19,transfer,(r,t)=>{
 const m=q(r,'mEvent'),f=pulse(t,7.67,8.24,17.29,18.3);
 pop(r,'mEvent',f,-26);m.firstChild.textContent=t<12.36?'15 минут без движения':'Диспетчеру';
 m.lastChild.textContent=t<12.36?'Уточнить у прораба':'Сверить подачу машин';
 q(r,'bsview').style.transform+=' scale('+(1+pulse(t,7.3,9.6,13.68,18.88)*.155)+')';
 q(r,'bsview').style.transformOrigin='48% 66%';
 q(r,'bsdigger').style.borderWidth=t>=7.7?'3px':'2px';
 click(r,t,[[7.47,525,352,160,-54],[12.35,622,132,64,59]]);
},t=>Math.min(t,14.4)+2.6*s(t,15,19));
wrap(15,18,transfer,(r,t)=>{
 let b=q(r,'bsphoto'),p=pulse(t,9.8,12.45,15.75,18);
 if(!q(r,'mAngle')){
  let a=document.createElement('div');a.className='mAngle';['bsview','bsmeasure','bsgreen','bsred','bssize','bssweep'].forEach(c=>a.appendChild(q(r,c)));b.prepend(a)
 }
 style(r,'mAngle',{transformOrigin:'67% 55%',transform:'scale('+(1+p*.277)+')'});
 let m=q(r,'mEvent');pop(r,'mEvent',pulse(t,11.67,12.4,16.3,17.5),-23);
 m.firstChild.textContent='До обшивки';m.lastChild.textContent='Назначить замер';
 click(r,t,[[2.71,474,420],[10.23,647,409,72,-19],[14.55,521,132]]);
},t=>t-s(t,12.8,16.53));
wrap(16,19,'<div class="mHouses rg"><span>4-й этаж · маршрут обхода</span><div>'+span(8,i=>'<i>'+(i<5?'✓':i-4)+'</i>')+'</div><strong>Три квартиры к проверке</strong></div>',(r,t)=>{
 let f=pulse(t,12.01,12.8,16.8,18);pop(r,'mHouses',f,21);
 e(r,'mHouses i').forEach((el,i)=>el.style.opacity=i<5?.71:.21+.79*s(t,12.23+(i-5)*.8,12.8+(i-5)*.8));
 let u=pulse(t,8.9,10.45,11.55,12.97);q(r,'bsfeed').style.scale=1+.088*u;q(r,'bsfeed').style.transformOrigin='20% 65%';
 click(r,t,[[3.51,118,292],[7.38,668,305],[10.13,160,441],[13.2,701,410,40,52]]);
},t=>t-2*s(t,11,17));
const eye='<svg viewBox="0 0 940 720" class="rPlane"><polygon class="mRay" stroke="#ffefb9" stroke-width="2" fill="#ffdc9175"/><circle class="mA" r="10" stroke="#fff" stroke-width="3" fill="#ffb053"/><circle class="mB" r="13" stroke="white" stroke-width="3" fill="#7ef7cb"/></svg>';
wrap(20,27,'<div class="mYard rTour">'+skyline+eye+compass+lower+'</div>'+tabs(['Из окна','Прогулка','Площадка','Тихая зона']),(r,t)=>{
 let j=q(r,'mYard'),a=1-s(t,3.54,4.52)+s(t,26.01,27);j.style.opacity=a;
 if(a>0){
  let u=s(t,0,4.48)*(1-s(t,23,26)),m=camera(-.345+.378*u,.61-.48*u,79-47*u,-3,14+4*u,-3-10*u);
  let ok=showworld(r,m,t,.17,1,.95);orient(j,m.yaw);
 if(!ok){j.style.opacity=0;q(r,'sl24').style.opacity=1}
  let p=m.project(-3,19.5,-13.6),b=m.project(-4,1.3,4),c=m.project(-8,1,6),d=m.project(0,1.1,6);
  q(j,'mRay').setAttribute('points',[p,c,d].map(h=>h[0]+','+h[1]).join(' '));
  alpha(j,'mRay',s(t,.22,1.3));[p,b].forEach((v,i)=>{let el=q(r,i?'mB':'mA');el.setAttribute('cx',v[0]);el.setAttribute('cy',v[1])});
  caption(j,t,[[0,'КВАРТИРА № 74','Линия обзора']]);
 }
 let transition=s(t,11.76,12.6);
 q(r,'sl24 .ftSub').style.opacity=1-transition;
 q(r,'sl7 .esCap').style.visibility=t>12.85?'visible':'hidden';
 tab(r,s(t,13.63,14.37)+s(t,18.52,19.13)+s(t,23.33,23.86)-3*s(t,26.33,27));
 click(r,t,[[3.33,468,309,89,65],[8.15,286,369,68,31],[13.88,384,51,100,75],[18.66,533,48],[23.43,698,54]]);
},t=>Math.min(23.56,Math.max(3.28,t-1.11)*.903));
wrap(22,33.6,tabs(['План','Семья','Кабинет','Панорама'])+sundial,(r,t)=>{
 let a=s(t,6.6,7.27)+s(t,13.97,14.76)+s(t,16.11,17.05)-3*s(t,32.4,33.56);
 tab(r,a);click(r,t,[[6.83,417,53],[13.97,526,51],[16.4,696,50],[24.6,727,580,80,-62]]);
 let n=pulse(t,26.19,27.7,31.11,32.85);light(r,n,pulse(t,23.45,24.3,30.05,31.05));
 const u=pulse(t,12.27,13.51,15.47,16.61);
 style(r,'sl8',{transformOrigin:'36% 46%'});
 let canvas=q(r,'sl8 .ixModel'); canvas.style.scale=1+.038*u;
},t=>Math.min(32.65,t*.975));
wrap(23,21,tabs(['Исходник','Дуб','Классика','Лофт'])+'<div class="mCrop rg"><strong>Сверка с исходником</strong><div><span>Рама</span><span>Высота</span><span>Ширина</span></div></div>',(r,t)=>{
 let g=pulse(t,14.33,15.43,18.38,19.47),h=1-s(t,18.88,21);
 tab(r,(s(t,1.27,2.1)+s(t,6.07,6.87)+s(t,10.28,11.18))*h);
 const o=q(r,'ft21');o.style.transformOrigin='52% 43%';o.style.transform='scale('+(1+.090*g)+')';
 q(r,'ftSub').style.transform='translateY('+px(-25*g)+')';q(r,'ftColors').style.transform='translate(-'+px(25*g)+',-'+px(22*g)+')';
 pop(r,'mCrop',g);alpha(r,'rTabs',1-g);q(r,'ftOutline').style.opacity=g;
 e(r,'mCrop span').forEach((a,i)=>{let k=s(t,15+i*.83,15.55+i*.83);a.style.opacity=.44+.56*k;a.style.color=k>.5?'#affece':'white'});
 click(r,t,[[1.3,433,51],[6.06,517,56],[10.56,635,52],[14.41,231,165,52,79],[16.98,768,442,-110,67]]);
},t=>t-2*s(t,14,18.86));
wrap(24,28,'<div class="mScale rg"><span>Одинаковые кухни</span><div>'+span(80,i=>'<i></i>')+'</div><b></b></div>',(r,t)=>{
 const k=pulse(t,24.67,25.25,27.37,28),count=Math.round(80*s(t,24.69,25.89));
 pop(r,'mScale',k);e(r,'mScale i').forEach((el,j)=>el.style.background=j<count?'#ffe5b6':'#fff3');
 set(r,'mScale b',count===80?'80 × 15 тыс. ₽<br>1,2 млн ₽':count+' × 15 тыс. ₽');
 click(r,t,[[3.83,476,57],[7.83,658,55],[11.68,708,490],[18.4,618,396],[20.06,475,368],[24.05,788,627,-118,-75]]);
 const a=q(r,'sl23 .ftCabinet');a.style.transform='scale('+(1+.058*pulse(t,15.68,17.34,19.45,21.03))+')';
},t=>Math.min(25.55,t-2.45*s(t,22,27.75)));
})();



;(()=>{
const {O,V,A,camera,clamp,s,pulse,q,e,set,style,span,px,alpha,path,pointer,click,skyline,showworld,tabs,tab,compass,orient,sundial,light,lower,caption}=window.r9;
const fmt=x=>Math.round(x).toLocaleString('ru-RU'),fixed=x=>x.toFixed(2).replace('.',',');
const sections=window.topics10={
 2:[
 ['Поступления','6 млн ₽','По графику ждали 90 млн ₽. На счета эскроу поступило 84 млн ₽.','Сверить даты и суммы платежей.',30,4.2,12.4],
 ['Цены','6 продаж при плане 4','Уточняем, какая часть спроса связана со скидкой. Брони считаем отдельно.','Проверить цену на четырёх студиях.',8,5.1,13.2],
 ['Проект','50 мм','Кабельный лоток пересекает воздуховод. Если начать монтаж, узел придётся переделывать.','Вернуть узел инженеру до монтажа.',9,4.41,12.72],
 ['Закупки','+120 тыс. ₽','Вместе с доставкой окна за 1,2 млн ₽ стоят 1,32 млн ₽. У другого поставщика комплект дешевле.','Сравнить цены с доставкой.',11,5.71,12],
 ['Стройка','96 тыс. ₽','Две лишние смены ожидания стоят по 48 тыс. ₽. Перевозчик может привезти окна раньше.','Получить тариф за срочную доставку.',13,5.8,14.9],
 ['Реклама','Вдвое дороже','Во второй кампании заявка дешевле, но визит стоит 20 тыс. ₽ против 10 тыс. ₽ в первой.','Связать затраты с визитами и сделками.',29,2.1,9.43]],
 31:[
 ['Корпус № 2','6 млн ₽ к сверке','Финансовый директор проверяет разрыв по платежам. Если сумма выше лимита, обновляем план финансирования.','Сегодня до 12:00',30,2,11],
 ['Посёлок','30 млн ₽ сейчас','Столько останется у компании, если разделить работы на очереди. Цена отсрочки — 4 млн ₽.','Директор по инвестициям · в четверг',7,3.8,16.3],
 ['Две площадки','Одна бригада','Директор по строительству проверяет даты передачи. Приоритет получает объект, где задержка сорвёт выдачу ключей.','Сегодня до 14:00',16,2,13]],
 32:[
 ['Новая цена','Отложить','Слишком мало сопоставимых квартир. Скидка и этаж могут исказить результат теста.','Сначала подобрать группу сравнения.',8,4,14],
 ['Анализ звонков','Связать данные','Расшифровки есть, но по ним нельзя узнать, дошёл ли покупатель до показа.','Связать звонки с визитами в CRM.',27,1.8,11.8],
 ['Сверка смет','Взять в пилот','Есть исходные предложения, договоры и платежи. На старых закупках можно проверить каждую находку.','Сравнить с работой закупщика.',10,.2,12.6]]
};
const rowLabels=rows=>'<div class="bMenu rg"><i></i>'+rows.map(a=>'<span>'+a[0]+'</span>').join('')+'</div>';
function control(r,index){
 const b=q(r,'bMenu'),list=[...b.querySelectorAll('span')];if(!b.sizes)b.sizes=list.map(k=>[k.offsetLeft,k.offsetWidth]);
 const a=Math.floor(index),c=Math.min(a+1,list.length-1),f=index-a,u=b.sizes[a],v=b.sizes[c];
 b.firstChild.style.cssText='transform:translateX('+px(u[0]*(1-f)+v[0]*f)+');width:'+px(u[1]*(1-f)+v[1]*f);
 list.forEach((g,i)=>g.classList.toggle('act',i===Math.round(index)))
}
const cash='<div class="bFunds">'+['Обязательства по графику','Поступило на эскроу','Требует сверки'].map((x,i)=>'<div><div>'+x+'</div><b>'+[90,84,6][i]+' млн ₽</b><i></i></div>').join('')+'</div>';
const channels='<div class="bChannels"><div><i>А</i><b>3 333 ₽</b><span>за заявку</span></div><div><i>Б</i><b>1 429 ₽</b><span>за заявку</span></div></div>';
for(let n of [2,31,32]){
 const rows=sections[n],duration=n===2?4.65:6;
 V[n]={duration:duration*rows.length,html:()=>'<div class="bFlow bFlow'+n+'">'+rowLabels(rows)+rows.map(([topic,amount,issue,choice],j)=>'<div class="bCopy"><b>'+amount+'</b><p>'+issue+'</p><strong>'+choice+'</strong></div>').join('')+'<div class="bMini"></div>'+pointer+'</div>',tick:(r,t)=>{
  const j=Math.min(rows.length-1,Math.floor(t/duration)),local=t-duration*j;
  const [ch,value,issue,result,d,a,z]=rows[j],active=j+s(local,duration-.35,duration)*.5*(j<rows.length-1?1:0)-.5*(1-s(local,0,.35))*(j?1:0);
  control(r,active);const u=local/duration,k=s(local,0,.59),fade=1-s(local,duration-.29,duration);
  e(r,'bCopy').forEach((el,i)=>{
   el.style.opacity=j===i?1:0;if(j!==i)return;
   [...el.children].forEach((child,k)=>{let b=s(local,.06+k*.21,.65+k*.21);child.style.opacity=(.28+.72*b)*(.42+.58*fade);child.style.transform='translateY('+px((1-b)*18)+')'})
  });
  const panel=q(r,'bMini'),bank=(n!==32&&j===0),ad=n===2&&j===5;
  let o=V[d];if(panel.dataset.j!=j){
   panel.dataset.j=j;panel.innerHTML=bank?cash:ad?channels:'<div class="bShot">'+o.html()+'</div>';
  }
  panel.style.transform='perspective(2200px) rotateY('+((1-k)*-12+(.5-u)*3)+'deg) translateX('+px((1-k)*45)+') scale('+(.975+.025*k)+')';
  panel.style.opacity=.43+.57*Math.min(k,fade);
  if(bank){
   e(panel,'bFunds>div').forEach((el,i)=>{let f=s(u,i*.2,i*.2+.37);el.querySelector('i').style.width=(f*[100,93.3333,6.6667][i])+'%';el.style.opacity=.35+.65*f})
  }else if(ad){
   e(panel,'bChannels>div').forEach((el,i)=>{let f=s(u,.36,.63);el.querySelector('b').textContent=fmt(f>.5?(i?20000:10000):(i?1429:3333))+' ₽';el.querySelector('span').textContent=f>.5?'за визит':'за заявку';el.classList.toggle('low',i===(f>.5?0:1))})
  }else o.tick(q(panel,'bShot'),a+(z-a)*u);
  const el=q(r,'bMenu'),dest=el.sizes[Math.min(rows.length-1,j+1)];
  click(r,local,j===rows.length-1?[]:[[duration-.32,dest[0]+dest[1]*.6,38,57,38]]);
 }}
}
const board=(n,d,h,run)=>V[n]={duration:d,html:()=>'<div class="bView bV'+n+'">'+h+pointer+'</div>',tick:run};
const ledger=['Стоимость договоров','По графику на сегодня','Поступило на эскроу'];
board(3,18,'<div class="bAccount">'+ledger.map((a,i)=>'<div><span>'+a+'</span><b>'+[120,90,84][i]+' млн ₽</b></div>').join('')+'</div><div class="bAccountBar"><i></i><i></i><i></i></div><div class="bGuide"><span>84 млн ₽ поступило</span><span>6 млн ₽ к сверке</span><span>30 млн ₽ позже</span></div><div class="bFoot"></div>',(r,t)=>{
 const a=s(t,2.83,5.05),b=s(t,6.5,8.4),c=s(t,9.3,10.8),end=s(t,16.56,18);
 const cells=e(r,'bAccount>div');
 cells.forEach((el,i)=>{let u=[1,a,b][i];el.style.opacity=.16+.84*u;el.classList.toggle('spot',i===(b>.5?2:a>.5?1:0));el.style.transform='translateY('+px((1-u)*18)+')'});
 e(r,'bAccountBar i').forEach((el,i)=>{el.style.width=[100-25*a-5*b,5*b,25*a][i]+'%';el.style.opacity=i===2?1-.36*c:1});
 e(r,'bGuide span').forEach((el,i)=>el.style.opacity=[b,c,a][i]);
 set(r,'bFoot',t<3.46?'Сумма договоров включает будущие взносы.':t<7.24?'120 − 30 = 90 млн ₽. У части платежей срок ещё не наступил.':t<12?'90 − 84 = 6 млн ₽. Это разница между графиком и выписками.':'До звонка клиенту проверяем даты платежей и переносы по договорам.');
 click(r,t,[[3.12,733,78],[6.68,1258,78],[9.09,1080,225,47,-62]]);
});
const adData=[['А','1 млн ₽','10 000','300','3%','100'],['Б','100 тыс. ₽','1 000','70','7%','5']];
board(18,18,'<div class="bAds"><header>'+['Кампания','Расходы','Клики','Заявки','Конверсия','Визиты'].map(x=>'<span>'+x+'</span>').join('')+'</header>'+adData.map(a=>'<div>'+a.map(x=>'<span>'+x+'</span>').join('')+'</div>').join('')+'</div><div class="bRate">'+rowLabels([['За заявку'],['За визит']])+'<div class="bTrack"><b>А</b><i></i><strong></strong></div><div class="bTrack"><b>Б</b><i></i><strong></strong></div></div><div class="bFoot"></div>',(r,t)=>{
 let k=pulse(t,6.54,8.22,16.52,18);
 control(r,k);
 e(r,'bAds>div').forEach((row,i)=>{
  [...row.children].forEach((cell,j)=>{let f=s(t,j*.41+i*.23,j*.41+i*.23+.84);cell.style.opacity=j===5?.15+.85*k:.42+.58*f;cell.style.transform='translateY('+px((1-f)*12)+')';cell.classList.toggle('guide',k>.5?i===0&&j===5:i===1&&j===4)});
 });
 e(r,'bTrack').forEach((el,i)=>{
  let w=k>.5?(i?20000:10000):(i?1429:3333),ratio=i?.429+.571*k:1-.5*k;
  el.querySelector('i').style.width=px(s(t,1.36,3.5)*ratio*394);
  el.querySelector('strong').textContent=fmt(w)+' ₽';el.classList.toggle('low',i===(k>.5?0:1));
 });
 set(r,'bFoot',k<.5?'Кампания Б даёт больше заявок на 100 кликов. Проверяем записи в CRM.':t<12?'Из 70 заявок кампании Б только пять дошли до показа. Визит обходится в 20 000 ₽.':'В кампании А один визит стоил вдвое дешевле. Дальше сравниваем договоры и маржу.');
 click(r,t,[[6.66,1264,50,53,102],[11.3,781,158,51,48]]);
});
board(33,18,'<div class="bDeduct"><span>От найденных расхождений к экономии</span><div class="bStack"><i></i><i></i><i></i></div><div class="bBreak">'+['Нашёл ИИ','Условия разные','Уже нашёл отдел','Сверено с оплатой'].map((a,i)=>'<div>'+a+'<b>'+['500','−140','−180','180'][i]+' тыс. ₽</b></div>').join('')+'</div></div><div class="bCounter rg"><span>Сумма к проверке</span><strong></strong><div></div></div><div class="bFoot"></div>',(r,t)=>{
 let a=s(t,3.28,5),b=s(t,7.53,9.33),c=s(t,11,12.36),n=500-140*a-180*b;
 e(r,'bStack i').forEach((el,i)=>el.style.width=([n,180*b,140*a][i]/5)+'%');
 e(r,'bBreak>div').forEach((el,i)=>{let f=[1,a,b,c][i];el.style.opacity=.14+.86*f;el.style.transform='translateY('+px((1-f)*14)+')'});
 set(r,'bCounter span',c>.5?'Подтверждённая сумма':'Сумма к проверке');
 set(r,'bCounter strong',fmt(n)+' тыс. ₽');set(r,'bCounter div',c>.5?'500 − 140 − 180':b>.001?'360 − '+fmt(180*b):a>.001?'500 − '+fmt(140*a):'Все отклонения');
 q(r,'bCounter').style.setProperty('--tone',c>.42?'#99e7cf':'#fff2dc');
 set(r,'bFoot',t<3.4?'У поставщика и закупщика могли различаться комплектация и условия доставки.':t<7.6?'140 тыс. ₽ относятся к разным условиям. Исключаем их из расчёта.':t<11.38?'Вычитаем ещё 180 тыс. ₽, которые закупщик нашёл сам.':'180 тыс. ₽ дополнительной экономии. Расходы на проверку учтём при оценке окупаемости.');
 click(r,t,[[3.46,362,239],[7.75,629,249],[11.1,826,249]]);
});
board(34,20,'<div class="bGraph"><svg viewBox="0 0 898 323"><g stroke="#c3d6e833" stroke-dasharray="4 7" fill="none"><path d="M56 69H846M56 168H846M56 267H846"/><path d="M109 56V288M448 56V288M790 56V288"/></g><path d="M109 267L448 168L790 69" fill="none" stroke="#ffe0a6" stroke-width="4" pathLength="1" class="bTrend"/><g class="bNeedle" fill="#ffefdf"><path d="M0 0V110" stroke="#ffedcd" stroke-width="2"/><circle r="23" opacity=".19"/><circle r="9" stroke="#fff9" stroke-width="3"/></g></svg><div class="bScale"><span>0,25%</span><span>0,50%</span><span>0,75%</span></div><div class="bZero">Порог окупаемости</div><div class="bProfit">+300 тыс. ₽</div><div class="bLoss">−300 тыс. ₽</div></div><div class="bTotal rg"><div>Снижение цены <b></b></div><div>Экономия <b></b></div><div>Затраты <b>600 тыс. ₽</b></div><div>За год <b></b></div></div><div class="bFoot"></div>',(r,t)=>{
 const x=.25+.25*s(t,2.98,5.3)+.25*s(t,8.54,11.35)-.25*s(t,14.3,16.72),delta=Number(x.toFixed(2))*1200-600,tx=109+(Number(x.toFixed(2))-.25)*1362,ty=168-delta*.33;
 q(r,'bTrend').style.strokeDasharray='1';q(r,'bTrend').style.strokeDashoffset=1-s(t,.06,2.46);
 q(r,'bNeedle').setAttribute('transform','translate('+tx+' '+ty+')');q(r,'bNeedle path').setAttribute('d','M0 0V'+(290-ty));
 let a=e(r,'bTotal b');a[0].textContent=fixed(x)+'%';a[1].textContent=fmt(delta+600)+' тыс. ₽';a[3].textContent=Math.round(delta)===0?'0 ₽':(delta>0?'+':'−')+fmt(Math.abs(delta))+' тыс. ₽';a[3].style.color=delta>1?'#98ebcf':delta< -1?'#ffb48c':'#fff1d2';
 set(r,'bFoot',t<4.2?'Снижение цены на четверть процента покрывает лишь половину расходов.':t<9.3?'300 тыс. ₽ на запуск + 12 месяцев × 25 тыс. ₽ за работу = 600 тыс. ₽.':t<15.2?'При снижении цены на 0,75% после затрат на систему остаётся 300 тыс. ₽.':'При 0,50% экономия равна затратам. Для положительного результата нужно больше.');
 click(r,t,[[3.18,447,292],[8.8,781,292],[14.5,449,292]]);
});
const road=[
 ['1–5','Зафиксировать базу','30 предложений на одну спецификацию. Замерить время и пропуски отдела.','Закупщик заранее определяет, какой пропуск считать критическим.'],
 ['6–15','Сверить старые сметы','Две группы независимо проверяют одинаковые файлы. Сравнить расхождения.','Отделяем находки ИИ от тех ошибок, которые закупщики находят сами.'],
 ['16–25','Проверить на новых заявках','Сотрудник перепроверяет результат и ведёт журнал исправлений.','Измеряем время ручной проверки, повторные ошибки и изменение цены заказа.'],
 ['26–30','Подвести итог','Финансист сверяет оплаты. Руководитель закупок проверяет качество.','Расширять пилот стоит при устойчивой экономии выше затрат и без критических пропусков.']
];
board(35,21,'<div class="bSchedule">'+span(30,i=>'<i></i>')+'<b></b></div><div class="bPlan">'+road.map(a=>'<div><span>Дни '+a[0]+'</span><b>'+a[1]+'</b><p>'+a[2]+'</p></div>').join('')+'</div><div class="bFoot"></div>',(r,t)=>{
 const j=Math.min(3,Math.floor(t/5)),a=[0,5,15,25],b=[5,15,25,30],v=a[j]+1+(b[j]-a[j]-1)*s(t,j*5,j*5+4.81),x=clamp(v/30);
 e(r,'bSchedule i').forEach((el,i)=>el.classList.toggle('ok',i<v));
 q(r,'bSchedule b').style.left=px(8+1343*x);set(r,'bSchedule b','День '+Math.max(1,Math.ceil(v)));
 e(r,'bPlan>div').forEach((el,i)=>{let k=pulse(t,i*5-.21,i*5+.42,i*5+4.69,i===3?21.6:i*5+5.25);el.style.setProperty('--sel',k);el.style.transform='translateY('+px(-8*k)+')'});
 set(r,'bFoot',road[j][3]);click(r,t,[[4.68,524,149],[9.68,871,149],[14.68,1217,149]])
});
})();



;(()=>{
const {O,V,A,camera,clamp,s,pulse,q,e,set,style,span,px,alpha,path,pointer,click,skyline,showworld,tabs,tab,compass,orient,sundial,light,lower,caption,room}=window.r9;
const fmt=x=>x.toLocaleString('ru-RU',{maximumFractionDigits:2}),bills='<svg class="fWire" width="940" height="720" viewBox="0 0 940 720"><path pathLength="1" stroke="#ffe0a6" stroke-width="3" stroke-linecap="round" fill="none"/><circle r="7" fill="#ffe2ac" stroke="#a16f34" stroke-width="2"/></svg>';
const scene=(n,d,h,run,clock=x=>x)=>{
 let o=O[n];
 V[n]={duration:d,html:()=>'<div class="fBase">'+o.html()+'</div>'+h+pointer,tick:(r,t)=>{
  let root=q(r,'fBase');o.tick(root,clock(t));run(r,t,root)
 }}};
function pop(r,c,v,dy=50,x=0){style(r,c,{opacity:v,transform:'perspective(1600px) translate3d('+px(x*(1-v))+','+px(dy*(1-v))+',0) rotateX('+(-8*(1-v))+'deg) scale('+(.915+.085*v)+')'})}
function shade(r,k){style(r,'fBase',{transform:'scale('+(1-.045*k)+')',filter:k>.02?'brightness('+(1-.47*k)+') blur('+3.4*k+'px)':'none'})}
function route(r,path,p,active){
 const u=q(r,'fWire');u.style.opacity=active;let v=u.firstChild;v.setAttribute('d',path);v.style.strokeDasharray='1';v.style.strokeDashoffset=1-p;
 let g=v.getPointAtLength(p*v.getTotalLength());u.lastChild.setAttribute('cx',g.x);u.lastChild.setAttribute('cy',g.y);
}
const draft='<div class="fDraft rg"><div class="fKicker">Закупщику на согласование</div><b>Доставка 50 окон</b><p>Уточните, пожалуйста, стоимость доставки до стройплощадки и дату отгрузки.</p><div class="fRef">Заявка № 17 &nbsp;·&nbsp; Поставщик № 10</div><div class="fMailRow"><span>Черновик письма</span><strong>Проверить условия</strong></div></div>';
scene(4,17,draft+bills,(r,t)=>{
 const a=pulse(t,8.48,9.33,13.43,14.4),line=pulse(t,5.63,6.21,8.18,8.7);
 route(r,'M388 459C444 459 478 458 548 458',s(t,5.91,6.73),line);
 shade(r,a);pop(r,'fDraft',a,121,77);
 q(r,'fDraft p').style.clipPath='inset(0 0 '+(100-100*s(t,9.18,10.48))+'% 0)';
 e(r,'fqitem').forEach((el,i)=>{let k=pulse(t,3.54+i%3*1.1,3.86+i%3*1.1,4.52+i%3*1.13,4.95+i%3*1.3);el.style.transform='scale('+(1+.037*k)+')'});
 const chip=q(r,'fqchip');if(t>14.1)chip.textContent='60 → 20 мин';else if(t<6)chip.textContent='2 файла';
 click(r,t,[[.88,182,178],[5.87,795,456,59,-89],[8.46,612,619],[12.35,686,511],[15.48,789,55]]);
});
const detail='<div class="fFormula rg"><div class="fTag"></div><strong></strong><div class="fText"></div></div>';
scene(10,20,detail,(r,t)=>{
 let a=[1.91,6.1,11.06],n=t<5.4?0:t<10.06?1:2,k=pulse(t,a[n],a[n]+.53,a[n]+1.97,a[n]+2.46),sum=pulse(t,14.4,15.2,18.64,19.65);
 let el=q(r,'fFormula');pop(r,'fFormula',Math.max(k,sum),-26);el.classList.toggle('total',sum>.035);
 const test=[['E20 · Арматура','800 × (78 000 − 63 000)','12 млн ₽'],['E30 · Бетон','6 000 × (8 300 − 6 800)','9 млн ₽'],['E45 · Фасад','10 000 × (3 800 − 3 100)','7 млн ₽']];
 const values=sum>.035?['Тестовые ошибки','12 + 9 + 7','28 млн ₽']:test[n];
 [...el.children].forEach((a,i)=>a.textContent=values[i]);
 e(r,'fq11tag').forEach((b,j)=>{let u=pulse(t,a[j],a[j]+.49,a[j]+1.55,a[j]+2.43);b.style.transform='translateY('+px(-12*u)+')';b.style.borderColor='rgba(255,215,132,'+(.09+.79*u)+')'});
 q(r,'fqsheet').style.transform='scale('+(1+.038*k)+')';q(r,'fqsheet').style.transformOrigin='88% 68%';
 click(r,t,[[1.83,818,350,68,124],[6.06,815,353,-56,90],[11.03,821,351,55,80],[14.67,634,608,102,12]]);
});
const quotes='<div class="fQuotes rg"><small>Одинаковый комплект · 50 окон</small><h2>С учётом доставки</h2>'+['№ 10','№ 25'].map((a,i)=>'<div class="fLine"><span>'+a+'</span><div><i></i><b></b></div><strong>'+(i?'1 290 000 ₽':'1 320 000 ₽')+'</strong></div>').join('')+'<div class="fLegend"><i></i>Окна <i></i>Доставка </div><div class="fNext">№ 25 дешевле на 30 000 ₽<span>До заказа проверить наличие, материалы и срок.</span></div></div>';
scene(11,19,quotes,(r,t)=>{
 const k=pulse(t,10.62,11.57,16.3,17.22);
 pop(r,'fQuotes',k,51);shade(r,k);
 e(r,'fLine').forEach((el,i)=>{
  let a=s(t,11.5+i*.53,12.58+i*.53),b=s(t,13.11,14.27);
  el.querySelector('i').style.width=(i?97.7272:90.909)*a+'%';el.querySelector('b').style.width=(i?0:9.091*b)+'%';el.lastChild.style.opacity=s(t,13.47,14.21);
 });
 pop(r,'fNext',s(t,14.07,14.75),24);
 click(r,t,[[4.82,703,370,-49,66],[7.38,778,179],[10.78,603,253,109,66],[15.26,631,533]]);
});
scene(12,21,bills,(r,t)=>{
 let i=t<5.94?0:t<10.71?1:2,dt=t-[.2,6.1,10.8][i],k=pulse(dt,2.65,2.95,3.77,4.14);
 route(r,'M790 381Q854 397 854 452V'+(522+i*43)+'Q854 '+(545+i*43)+' 811 '+(545+i*43),s(dt,2.79,3.46),k);
 let l=q(r,'fq13log');l.style.transform='perspective(1200px) rotateX('+(1-s(t,0,2.2))*22+'deg) scale('+(1+.023*k)+')';
 e(r,'fq13line').forEach((line,j)=>{const a=pulse(t,[3.32,9.31,13.98][j],[3.6,9.76,14.45][j],[5.12,10.11,17.45][j],[5.67,10.73,18.38][j]);line.style.background=j===2?'rgba(246,192,103,'+.37*a+')':'rgba(119,208,180,'+.34*a+')'});
 click(r,t,[[1,245,204],[6.67,245,289],[11.4,248,367],[15.87,688,66,103,116]]);
});
const wait='<div class="fDelay rg"><div class="fKicker">Цена ускорения · 70 тыс. ₽</div><h2>Сколько смен сбережём?</h2><div class="fChoices"><div>Одна смена</div><div>Две смены</div></div><div class="fSavings"><span></span><b></b></div><div class="fDecision"></div></div>';
scene(13,24,wait,(r,t)=>{
 let k=pulse(t,14.85,15.74,22.63,23.71),good=t>18.53;shade(r,k);pop(r,'fDelay',k);
 e(r,'fChoices div').forEach((el,i)=>el.classList.toggle('act',i===+good));let el=q(r,'fSavings');el.classList.toggle('good',good);
 el.firstChild.textContent=good?'96 000 − 70 000':'48 000 − 70 000';el.lastChild.textContent=good?'+26 000 ₽':'−22 000 ₽';
 set(r,'fDecision',good?'Ускорить, если обе смены оплачиваются.':'Ждать выгоднее, если оплачивается только одна смена.');
 e(r,'fq17event').forEach((el,i)=>{let a=pulse(t,[.2,4.83,9][i],[.8,5.35,9.56][i],[3.66,7.88,11.33][i],[4.12,8.4,12.11][i]);el.style.boxShadow='inset 0 0 0 2px rgba(255,223,174,'+a*.75+')'});
 click(r,t,[[1.11,168,190],[5,471,194],[9.33,745,195],[14.97,773,596,45,-96],[18.48,629,333,-72,55]]);
},t=>Math.min(t,21));
const idCard='<div class="fApt rg"><div class="fPhoto" style="background-image:url('+A('arch')+')"><div>№ 74</div></div><b>7-й этаж</b><span>Однокомнатная<br>Оба окна во двор</span><span class="fOK">Свободно</span></div>';
scene(25,21,idCard,(r,t)=>{
 let k=pulse(t,5.35,6.05,8.83,9.54),m=pulse(t,15.23,16.23,19.72,20.86);pop(r,'fApt',k,16,112);
 q(r,'fApt .fPhoto').style.backgroundSize=(230+42*s(t,5,9.39))+'% auto';
 let el=q(r,'cmConnect');el.style.boxShadow='0 0 '+px(18+21*m)+' rgba(65,252,174,'+(.2+.12*Math.sin(t*3))+')';el.style.scale=1+.031*m;
 e(r,'cmFeature').forEach((el,i)=>{let a=pulse(t,.93+4*i,1.56+4*i,4.18+i*4,4.83+i*4);el.style.transform='translateX('+px(8*a)+')';el.style.opacity=1-k});
 click(r,t,[[4.95,336,261],[7.38,789,352,39,58],[11.71,734,441,-63,72],[15.45,428,599,68,-57]]);
});
const loan='<div class="fQuiz rg"><span>Квартира за 8 млн ₽</span><h2>Первый взнос</h2><div class="fLoan"><i></i><b></b></div><div class="fParts"><div>Взнос 20%<b>1,6 млн ₽</b></div><div>Кредит 80%<b>6,4 млн ₽</b></div></div><p>На 15 лет под 8% годовых</p><div class="fMonthly">61 162 ₽ в месяц</div><small>Условный расчёт без страховки и комиссий</small></div>';
scene(26,21,loan,(r,t)=>{
 let k=pulse(t,14.68,15.52,19.74,20.58);
 shade(r,k);pop(r,'fQuiz',k);
 let a=s(t,15.27,16.44);q(r,'fLoan i').style.width=100-80*a+'%';q(r,'fLoan b').style.width=80*a+'%';
 pop(r,'fMonthly',s(t,16.59,17.22),29);alpha(r,'fParts',a);
 q(r,'cmLoanBody').style.transform='rotateY('+(1-s(t,0,1.41))*-60+'deg)';
 click(r,t,[[4.99,441,335],[9.18,461,476],[14.83,739,581,-43,-67],[18.54,689,522]]);
});
const sound='<div class="fVoice rg"><div><small>Звонок № 1 842</small><b>02:03</b></div><div class="fAudio">'+span(74,i=>'<i style="height:'+(8+67*Math.abs(Math.sin(i*.72)*Math.cos(i*.19)))+'px"></i>')+'</div><h2>«Перезвоните после шести»</h2><p>В CRM нет задачи на повторный звонок.</p><span>Передать запись руководителю</span></div>';
scene(27,18,sound,(r,t)=>{
 let k=pulse(t,9.6,10.5,16.23,17.19),v=s(t,10.33,14.8);
 shade(r,k);pop(r,'fVoice',k,100,-77);q(r,'fVoice b').textContent='02:'+('0'+Math.floor(3+v*9)).slice(-2);
 e(r,'fAudio i').forEach((el,i)=>{el.style.backgroundColor=i<74*v?'#a2efd1':'#455a72';el.style.transform='scaleY('+(1+.45*Math.exp(-Math.pow((i-74*v)/4,2)))+')'});
 pop(r,'fVoice h2',s(t,11.13,12.19),24);pop(r,'fVoice p',s(t,12.08,13.24),19);pop(r,'fVoice>span',s(t,13.4,14.27),17);
 click(r,t,[[2.69,280,283],[9.81,337,506],[14.93,574,475]]);
},t=>Math.min(14.98,t));
scene(28,26,bills,(r,t)=>{
 let p=s(t,5.93,6.96);route(r,'M691 307Q815 307 815 365T718 459H408',p,pulse(t,5.8,6.1,6.98,7.42));
 let f=pulse(t,19.41,20.6,24.52,25.39),a=q(r,'cm29 .cmCompare');a.style.transform='perspective(1700px) rotateY('+f*-4+'deg) translateX('+px(-10*f)+')';
 e(r,'cm29 .cmCompare>div').forEach((el,i)=>el.style.scale=1+(i?.028:-.036)*f);
 click(r,t,[[.55,64,139],[4.12,644,310,51,60],[8.93,753,437],[13.46,72,148],[17.31,361,371],[21.32,754,426]]);
},t=>Math.min(25.28,t));
scene(29,19,'<div class="fSwitch rg"><i></i><span>10%</span><span>5%</span></div>',(r,t)=>{
 let k=pulse(t,11.55,12.42,16.81,17.89),min=k>.5;
 q(r,'fSwitch i').style.transform='translateX('+px(83*k)+')';
 e(r,'fSwitch span').forEach((c,j)=>c.classList.toggle('hit',j===+min));
 let a=q(r,'cmStage:last-child');[...a.children].slice(1).forEach((el,j)=>el.textContent=(min?['7','7,7','+0,7']:['14','15,4','+1,4'])[j]);
 q(a,'cmScale').style.width=min?'.7%':'1.4%';q(a,'cmTrack i').style.width=min?'.07%':'.14%';
 set(r,'cmMath span:nth-child(2) b',min?'5%':'10%');
 set(r,'cmGain>div>div',min?'20 × 70% × 5% × 1 млн ₽':'20 × 70% × 10% × 1 млн ₽');
 set(r,'cmGain>b',min?'+700 тыс. ₽':'+1,4 млн ₽');
 q(r,'cmGain').style.background=min?'#735031a8':'linear-gradient(120deg,#1d484a,#1a3d3f)';q(r,'cmGain>b').style.color=min?'#ffdeae':'#9aeacb';
 click(r,t,[[2.7,633,241],[4.79,681,326],[11.87,846,51,18,102],[17.16,770,49,71,81]]);
});
const reconciliation='<div class="fChange rg"><div class="fKicker">Южный корпус · журнал бронирования</div><h2>Две брони сняли</h2><div class="fSlots">'+['09:00','10:00'].map((v,i)=>'<div><b>'+v+'</b><i></i><i></i><strong>'+(i?'63 свободны':'61 свободна')+'</strong></div>').join('')+'</div><p>Отчёт и CRM сверяем на одно время.</p></div>';
scene(30,18,reconciliation,(r,t)=>{
 let k=pulse(t,7.59,8.47,13.71,14.72),c=s(t,14.71,15.72);
 pop(r,'fChange',k);shade(r,k);
 e(r,'fSlots>div').forEach((el,j)=>{
  el.style.opacity=.32+.68*s(t,8.35+2*j,8.93+2*j);
  [...el.querySelectorAll('i')].forEach((b,i)=>{
   let f=j?s(t,10.6+.7*i,11.27+.7*i):0;
   b.textContent=f<.5?'Бронь':'Свободно';b.style.background=f<.5?'#b05f24':'#485869';b.style.transform='rotateX('+(-180*f+(f>.5?180:0))+'deg)';
  });
 });
 const row=q(r,'uxReport>div:nth-child(3)');
 if(c>.5){row.classList.remove('flag');row.classList.add('clear');set(r,'uxBottom strong','Остатки сошлись');set(r,'uxBottom span','В отчёте на 10:00 и в CRM свободны 63 квартиры.')}
 else row.classList.remove('clear');
 row.children[2].textContent=c>.5?'63':'61';row.children[3].textContent=c>.5?'0':'+2';
 click(r,t,[[2.85,610,142],[7.56,823,367],[11.1,572,407],[14.67,651,368]]);
});
})();



// The same camera projects the buildings in browsers without a WebGL context.
;(()=>{
window.project10=(host,m,t,n,rise,focus)=>{
 let c=host.querySelector('canvas.simple10');if(!c){c=document.createElement('canvas');c.className='simple10';host.append(c);c.width=m.W;c.height=m.H}
 let a=c.getContext('2d'),rect=(x,y,w,h,fill)=>{a.fillStyle=fill;a.fillRect(x,y,w,h)},P=m.project;
 let sky=a.createLinearGradient(0,0,0,m.H);
 sky.addColorStop(0,n>.58?'#233757':'#89b4d2');sky.addColorStop(.64,n>.58?'#cd8e70':'#f7efe0');rect(0,0,m.W,m.H,sky);
 let stroke=(pts,fill,edge)=>{if(pts.some(v=>!Number.isFinite(v[0])||v[2]<0))return;a.beginPath();for(let x of pts)a.lineTo(x[0],x[1]);a.closePath();a.fillStyle=fill;a.fill();if(edge){a.strokeStyle=edge;a.stroke()}};
 let ground=(x,z,X,Z,c,H=.02)=>stroke([P(x,H,z),P(X,H,z),P(X,H,Z),P(x,H,Z)],c);
 function circle(x,z,rx,rz,col){stroke(Array.from({length:42},(_,j)=>P(x+rx*Math.sin(j*.1496),.04,z+rz*Math.cos(j*.1496))),col)}
 for(let i=-65;i<60;i+=5)ground(-80,i,80,i+5.1,'#7c9056');
 ground(-31,-12,31,-10,'#cdbca7');ground(-32,18,32,20,'#d7c6ad');for(let x of [-17,0,17])ground(x-1,-11,x+1,19,'#cdbaa6');
 circle(0,4,12,8.4,'#e6d3ac');circle(0,4,10.3,6.65,'#8da567');let k=m.move??1;
 circle(-4+9*k,4-k,4.52,4.52,'#d9aa67');
 let objects=[];
 function cube(x,z,w,d,H,id){
  let x2=x+w,z2=z+d;
  let push=(x,z,f)=>objects.push([Math.hypot(m.C[0]-x,m.C[2]-z),f]);
  if(H<.01)return;
  for(let [X,Z,dx,dz,b] of [[x,z2,w,0,m.C[2]>z2],[x2,z,-w,0,m.C[2]<z],[x,z,0,d,m.C[0]<x],[x2,z2,0,-d,m.C[0]>x2]]){
   if(!b)continue;
   push(X+dx/2,Z+dz/2,()=>{
    let face=(l,y,h,u,color)=>stroke([P(X+dx*l,y,Z+dz*l),P(X+dx*u,y,Z+dz*u),P(X+dx*u,h,Z+dz*u),P(X+dx*l,h,Z+dz*l)],color);
    face(0,0,H,1,id?'#d9c6a9':'#ac7848');
    let cols=Math.round(Math.abs(dx+dz)/6);
    if(id)for(let f=0;f<H/3;f++)for(let v=0;v<cols;v++){
     let a=f*3+.18,b=Math.min(a+2.7,H);
     if(a>b)continue;
     let light=id===1&&v===3&&f===6&&focus>.4;
     for(let j=0;j<2;j++)face((v+.083+j*.421)/cols,a,b,(v+.49+j*.421)/cols,light?'#ffc376':(v+f+id)%4&&n<.68?'#55718c':(v+f)%3?'#aa9170':'#3e5264');
     face(v/cols,f*3,Math.min(f*3+.15,H),(v+1)/cols,'#534f48');
    }
   })
  }
  if(m.C[1]>H)push(x+w/2,z+d/2,()=>ground(x,z,x+w,z+d,id?'#938c85':'#b96b44',H))
 }
 for(let [x,z,w,d,f,i] of window.towers10)cube(x,z,w,d,Math.min(f*3,Math.max(0,Math.min(1,rise*1.3-(i-1)*.15))*38),i);
 let u=9*k-4,z=4-k;cube(u-1,z-1,2,2,2.7,0);
 for(let i=0;i<18;i++){
  let x=i%2?-14:14,z=-9+3.1*Math.floor(i/2),[X,Y,d]=P(x,3,z);
  if(d<=0)continue;objects.push([Math.hypot(m.C[0]-x,m.C[2]-z),()=>{a.fillStyle=i%3?'#465e34':'#617e44';a.beginPath();a.arc(X,Y,1.9*d,0,6.29);a.fill()}])
 }
 objects.sort((a,b)=>b[0]-a[0]);objects.forEach(x=>x[1]());
 rect(0,0,m.W,m.H,'rgba(9,24,51,'+.46*n+')');
 return true
}
})();


 
;(()=>{
const {s,pulse,q,e,span,set,px,alpha,style,path,clamp,tabs,tab,lower,caption,camera,showworld,skyline,compass,orient}=window.r9;
const V=window.Visuals,D=window.scriptData;
const walls=[[0,0,.39,.18],[2.65,0,.70,.18],[5.61,0,.39,.18],[0,.18,.18,6.14],[5.82,.18,.18,6.14],[0,6.32,2.77,.18],[3.77,6.32,2.23,.18],[3.08,.18,.12,2.58],[3.08,3.69,2.74,.12],[3.96,3.81,.12,.34],[3.96,5.04,.12,1.28]];
const windows=[[.39,0,2.26,.18],[3.35,0,2.26,.18]],doors=[[2.77,6.32,1,.18],[3.08,2.76,.12,.93],[3.96,4.15,.12,.89]];
const ports=[[.195,.35,1.55,0],[3.075,.38,1.83,0],[5.805,.44,.69,0],[5.805,.44,2.94,0],[.195,1.15,5.46,0],[.23,1.032,5.36,1],[4.71,1.032,3.83,1],[.21,.55,5.33,2],[5.78,.55,4.29,2]];
const fit={walls,windows,doors,ports},cvt=c=>[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/255);
window.flat10=fit;
const scene=(mode)=>{
 const inside=mode==="inside",raw=[],faces=[];let code=0;
 function face(v,col,mat=0,dim=1){
  let a=cvt(col).map(x=>Math.min(1,x*dim));
  faces.push({v,a,code,mat});
  for(let i=1;i<v.length-1;i++)for(let pt of [v[0],v[i],v[i+1]])raw.push(...pt,...a,mat,code)
 }
 function box(x,z,w,d,y,h,c,m=0,r=0){
  let top=[],K=Math.min(r,w/2,d/2),n=K?4:0;
  for(let j=0;j<4;j++)for(let i=0;i<=n;i++){
   let a=(j-2+(n?i/n:0))*Math.PI/2;
   top.push([x+(j===0||j===3?K:w-K)+K*Math.cos(a),y+h,z+(j<2?K:d-K)+K*Math.sin(a)])
  }
  for(let i=0;i<top.length;i++){let p=top[i],b=top[(i+1)%top.length],dx=b[0]-p[0],dz=b[2]-p[2],f=Math.hypot(dx,dz);if(f>.00001)face([[p[0],y,p[2]],[b[0],y,b[2]],b,p],c,m,.8+.17*(dx+.43*dz)/f)}
  face(top,c,m);if(y>0)face(top.map(([x,_,z])=>[x,y,z]),c,m,.59)
 }
 function disk(x,z,y,r,h,c,m=0){box(x-r,z-r,2*r,2*r,y,h,c,m,r)}
 function plant(x,z,y,r){
  disk(x,z,y,r*.54,r*1.35,'d3ae86');disk(x,z,y+r*1.35,r*.47,.005,'4d3722');
  for(let i=0;i<18;i++){
   let a=i*2.4,p=Math.sin(a)*r,b=Math.cos(a)*r,h=y+r*1.33,s=h+(i*.074+.13)*r;
   const o=[x,h,z],tip=[x+p,s+.26*r,z+b],mid=[x+p*.52,s+.42*r,z+b*.52];
   for(let f of [-1,1])face([o,[mid[0]+b*.21*f,s+.18*r,mid[2]-p*.21*f],tip,mid],['587040','354632','748649'][i%3],0,f>0?.94:1.09)
  }
 }
 const timber='bc855b',oak='cd9b72',ivory='f6ecda',iron='34302a',linen='d0b596',steel='bfc1bd',pale='eee3d2',leaf='485c4e';
 function seat(x,z,c=leaf){disk(x,z,.02,.094,.405,iron);disk(x,z,.43,.237,.073,c,3);box(x-.22,z+.133,.44,.111,.49,.35,c,3,.055)}
 function sink(x,z){box(x,z,.456,.501,.882,.021,steel,0,.055);box(x+.028,z+.03,.4,.442,.903,.007,'59605d',0,.05);box(x+.063,z+.07,.334,.36,.91,.005,'9b9d91',0,.04);disk(x+.159,z+.208,.918,.04,.008,iron);
 box(x-.037,z+.219,.036,.035,.873,.31,iron);box(x-.031,z+.219,.186,.035,1.17,.029,iron);box(x+.127,z+.219,.029,.035,1.11,.063,iron)}
 if(mode==='kitchen'){
  box(-.12,-.2,3.24,.125,-.1,2.7,'e1d8ce',2);
  box(-.13,-.08,3.26,1.1,-.095,.095,'bfa687',4);
  for(let j=0;j<5;j++){
   let x=j*.6;box(x,-.072,.594,.36,1.49,.89,pale,2);box(x,.26,.594,.03,1.49,.89,'f5eddf',0);box(x,.11,.59,.14,1.457,.028,'ffd99d',6);
   box(x,-.02,.04,.595,.084,.775,timber,2);box(x+.56,-.02,.04,.595,.084,.775,timber,2);
   box(x,0,.59,.56,.05,.058,iron);
   if(j===0||j===3||j===4){for(let i=0;i<3;i++)box(x,.568,.593,.041,.09+.253*i,.243,j===3?iron:oak,2)}
  }
  box(0,-.038,3,.68,.863,.047,ivory,0);box(0,-.015,3,.059,.92,.032,'b0a290');
  box(.842,-.05,.094,.451,.27,.11,'8a999b');box(.854,.033,.062,.105,.27,.30,'a3a6a4');
  for(let j=0;j<2;j++){let x=.79+.188*j;box(x,-.05,.042,.19,.56,.054,j?'dd7864':'4788bb')}
  box(1.86,.014,.48,.556,.917,.019,'323335',0,.03);
  code=6;box(.66,.043,.48,.452,.72,.206,steel,0,.035);box(.697,.08,.409,.38,.926,.006,'626660',0,.049);
  disk(.894,.21,.932,.042,.005,iron);box(.87,.014,.038,.045,.926,.338,iron);box(.87,.014,.038,.201,1.248,.035,iron);box(.87,.175,.038,.04,1.17,.10,iron);
  box(.842,.152,.094,.119,.45,.28,'a5b5bc');box(.842,.073,.09,.16,.43,.06,steel);
  code=0;plant(2.712,.35,.92,.182)
 }else{
  box(.015,.015,5.97,6.47,-.15,.15,oak,1);box(4.075,3.81,1.76,2.51,.002,.013,'c9c1b2',4);
  if(inside)box(0,0,6,6.5,2.785,.1,"efebe6");code=1;for(let p of walls)box(...p,0,2.79,'efe5cf',8);
  code=2;for(let p of [...windows,...doors])box(...p,2.23,.56,pale,8);
  code=0;
  for(let [x,z,w,d] of windows){
   box(x,z,w,d,0,.248,'e9d8bd',8);if(!inside)box(x,.042,w,.05,.25,1.22,'ccddeb',5);
   for(let i=0;i<=2;i++)box(x+w*i/2-.016,.111,.032,.06,.237,inside?2.009:1.237,iron);
   for(let i of [.249,inside?2.206:1.44])box(x,.13,w,.038,i,.046,iron);
   box(x,.04,w,.201,.232,.033,'e6dccb');
  }
  if(mode==='clash'){
   code=7;box(1.06,.90,.48,4.21,2.48,.37,'69aac9',9);
   for(let i=0;i<6;i++)box(1.04,1.05+i*.77,.52,.034,2.46,.414,steel,9);
   code=8;
   for(let j of [0,.28])box(.45,3.12+j,3.32,.024,2.8,.134,'e2984b',9);
   for(let i=0;i<26;i++)box(.46+i*.129,3.12,.035,.304,2.8,.026,'f6cf8e',9);
   code=9;box(1.049,3.107,.502,.331,2.797,.058,'ff473a',6)
  }else{
   code=3;
   for(let i=0;i<5;i++){
    let z=3.23+.6*i;
    box(.18,z,.556,.593,.012,.85,timber,2);
    for(let k=0;k<3;k++)box(.737,z,.035,.585,.093+.252*k,.244,i===1?iron:oak,2);
    box(.19,z,.317,.589,1.5,.87,'f3e7d5',2);
   }
   box(.18,3.22,.636,3.03,.86,.032,ivory);sink(.304,5.08);
   box(.225,3.861,.554,.528,.899,.018,'2a2b2b',0,.014);
   for(let i=0;i<4;i++){let a=.37+(i%2)*.253,b=4.01+Math.floor(i/2)*.24;disk(a,b,.918,.098,.005,'676d6c');disk(a,b,.924,.09,.002,'343536')}
   plant(.473,3.48,.896,.15);
   box(.64,.948,1.84,1.854,.019,.018,'e9d9c0',3,.11);
   box(.2,1.02,.308,1.644,.1,.325,oak,2,.043);box(.214,1.09,.063,1.49,.687,.89,iron);
   box(.282,1.131,.012,1.411,.721,.81,'182733');
   plant(.4,.61,.015,.218);
   if(inside){
    for(let i=0;i<38;i++){box(.181,.35+i*.061,.025,.048,0,2.78,i%2?timber:oak,2)}
    for(let x of [.196,2.68])for(let i=0;i<10;i++)box(x+i*.036,.216+Math.sin(i*1.72)*.04,.065,.067,.05,2.7,i%2?'f1e4ce':'ddd2ba',3,.023);
    for(let i=0;i<3;i++){let z=1.11+.54*i;box(3.015,z,.055,.46,1.04,.72,iron);box(3.005,z+.021,.012,.418,1.064,.673,ivory);box(3.001,z+.06,.01,.34,1.16,.5,[leaf,timber,'e5bc7a'][i],3)}
    box(.197,.244,2.86,.037,2.699,.05,'ffe7b1',6)
   }
   box(2.21,.796,.824,2.092,.06,.28,'85715a',3,.104);
   box(2.83,.792,.205,2.084,.247,.57,linen,3,.093);
   for(let i=0;i<3;i++){
    box(2.17,.925+i*.598,.68,.585,.299,.165,'dbc6ac',3,.075);
    box(2.63,.93+i*.598,.22,.587,.381,.427,'e5d3b9',3,.082);
   }
   for(let z of [.779,2.71])box(2.164,z,.855,.177,.239,.39,'c4ac92',3,.075);
   box(2.385,1.004,.306,.31,.445,.255,leaf,3,.108);box(2.41,2.221,.342,.343,.433,.28,'bb764c',3,.078);
   disk(1.31,1.96,.02,.18,.38,'7c5134',2);disk(1.31,1.96,.401,.347,.052,timber,2);
   box(1.141,1.81,.25,.21,.46,.033,ivory);disk(1.475,2.05,.454,.063,.078,'fdfaf2');
   box(3.47,.53,2.29,2.401,.025,.02,'c5afa1',3,.055);
   box(3.668,.9,2.12,1.653,.046,.342,'785643',2,.052);box(5.648,.847,.138,1.774,.03,1.04,'9c8369',3,.068);
   box(3.65,.91,2.003,1.638,.355,.195,ivory,3,.093);box(3.56,.86,1.48,1.75,.44,.21,'f4ead7',3,.092);
   for(let i=0;i<2;i++){let z=.334+2.32*i;box(5.267,z,.469,.476,.017,.427,timber,2,.084);disk(5.49,z+.252,.449,.12,.238,'ffe0b0',6);box(5.086,1+i*.754,.467,.66,.54,.145,'fff8e6',3,.065)}
   box(3.77,.827,.531,1.802,.52,.171,'81988c',3,.048);
   box(4.15,3.165,1.644,.50,.02,2.207,timber,2);
   for(let i=0;i<3;i++)box(4.166+i*.541,3.128,.523,.036,.04,2.174,'d5ac84',2);
   box(4.127,5.45,1.658,.805,.025,.521,'f7f5ea',0,.095);box(4.222,5.52,1.475,.66,.546,.024,'b4c9c4',0,.13);disk(5.50,5.79,.571,.054,.009,steel);
   box(5.234,3.892,.534,.78,.02,.845,oak,2);sink(5.292,3.99);
   box(5.135,4.834,.611,.46,.02,.401,'f5f4ed',0,.212);box(5.205,4.91,.413,.317,.423,.052,'cdceca',0,.152);
   box(1.058,5.813,1.51,.459,.018,2.164,timber,2);
   disk(1.76,4.257,.018,.15,.701,'534338');disk(1.76,4.257,.725,.464,.052,'e1bb90',2);plant(1.76,4.26,.785,.128);
   seat(1.73,4.913);seat(1.73,3.59);
   code=4;box(1.04,.229,1.17,.365,.095,.379,oak,2,.024);box(1.04,.223,1.17,.376,.465,.092,'b1b8a2',3,.038);plant(1.252,.409,.559,.121);
   code=5;for(let x of [.866,2.136])for(let z of [.236,.73])box(x,z,.035,.035,.012,.74,iron);
   box(.814,.193,1.4,.59,.747,.057,'9a6d4a',2,.025);box(1.22,.325,.614,.40,.807,.029,'514a45',0,.02);box(1.33,.217,.465,.074,.83,.297,iron);seat(1.53,1.139);
   code=0;
  }
 }
 return {raw:new Float32Array(raw),faces}
};



function renderer(){
 let canvas=document.createElement('canvas'),gl=canvas.getContext('webgl',{antialias:true,alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:false}),cache={};
 let p,loc={},ctx;
 if(gl){
  p=gl.createProgram();
  function sh(k,v){let a=gl.createShader(k);gl.shaderSource(a,v);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(a));gl.attachShader(p,a)}
  sh(gl.VERTEX_SHADER,[
 'attribute vec3 pos,c;attribute vec2 opt;',
 'uniform vec3 U,V,N,center;uniform float fp,zoom,cut,furn,office,plan,offset,swap,net,conflict;',
 'varying vec3 col,xyz;varying float mat;',
 'void main(){vec3 v=pos;float k=opt.y;col=c;mat=opt.x;',
 'if(k==1.)v.y=min(cut,v.y);if(k==2.&&cut<2.24)v.y=-2.;',
 'if(k>=3.&&k<=5.){float h=furn;if(k==4.)h*=1.-office;if(k==5.)h*=office;v.y=v.y*h; if(h<.005)v.y=-1.;}',
 'if(k==6.){v.x+=.60*(1.-swap);v.y+=.21*sin(swap*3.14159);}',
 'if((k==7.||k==8.)&&net<.03)v.y=-2.;if(k==9.&&conflict<.1)v.y=-2.;',
 'if((k==2.&&cut<2.24)||((k==7.||k==8.)&&net<.03)||(k==9.&&conflict<.1)||(k>=3.&&k<=5.&&v.y<-.148)){gl_Position=vec4(3.,3.,3.,1.);return;}xyz=v;vec3 d=v-center;float h=dot(d,N);if(fp>.5)gl_Position=vec4(dot(d,U)*zoom/470.,dot(d,V)*zoom/360.,-h*1.001-.06,-h);else gl_Position=vec4(dot(d,U)*zoom/470.,dot(d,V)*zoom/360.+offset/360.,-h*.08,1.);}'
  ].join('\n'));
  sh(gl.FRAGMENT_SHADER,[
  'precision highp float;varying vec3 col,xyz; varying float mat;uniform float plan,net,conflict,furn;',
  'float hash(vec2 p){return fract(sin(dot(p,vec2(13.13,78.87)))*23243.44);}',
  'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}',
  'float aa(vec2 p,vec2 c,vec2 r,float k){return 1.-smoothstep(-.04,k,length(max(abs(p-c)-r,0.)));}',
  'void main(){ vec3 a=col;vec2 p=xyz.xz;float h=xyz.y;float g=hash(floor((p+h*.888)*390.));',
  'if(mat==1.||mat==2.){vec2 v=(mat==1.?p:p+h*.18)*vec2(6.6,.64);v.y+=hash(vec2(floor(v.x),1.));vec2 u=fract(v);float b=hash(floor(v));',
  'a*=.91+.14*b+.144*noise(vec2((v.x+sin(7.*p.y)*.038)*11.,v.y*3.))-.16*step(min(u.x,u.y*8.),.014);}',
  'if(mat==3.)a*=.964+.073*g;if(mat==4.)a*=.94-.24*step(min(fract(p.x*2.),fract(p.y*2.)),.015);',
  'float light=(1.-smoothstep(.2,4.4,p.y))*(.5+.33*step(.22,fract((p.x-.24*p.y)/3.)));',
  'if(mat==1.||mat==4.){float shadow=aa(p,vec2(2.64,1.81),vec2(.4,.99),.33)+aa(p,vec2(1.38,1.83),vec2(.141),.29)*.65+aa(p,vec2(.44,4.7),vec2(.34,1.54),.29)+aa(p,vec2(4.7,1.73),vec2(1.07,.862),.32)+aa(p,vec2(1.73,4.223),vec2(.288,.42),.34)*.5;',
  'float w=min(min(p.x-.18,5.82-p.x),min(p.y-.18,6.32-p.y));float edge=1.-smoothstep(-.07,.31,w);a*=1.-.33*min(1.,edge+aa(p,vec2(3.14,1.41),vec2(.059,1.34),.22)+aa(p,vec2(4.6,3.737),vec2(1.5,.07),.22))-.35*min(1.,shadow)*furn;}',
  'a*=.81+.16*smoothstep(-.38,.73,h)+.24*light;a+=vec3(.119,.084,.049)*light+(g-.5)*.021;',
  'if(mat==5.)a=vec3(.73,.866,.91)+.155*step(.49,fract(p.x*1.336));if(mat==6.)a=col*1.19;',
  'if(mat==8.)a=mix(a,vec3(.19,.235,.274),.38*smoothstep(.83,1.04,h));',
  'if(mat==8.)a=mix(a,vec3(.132,.176,.237),plan);else if(mat!=9.&&mat!=6.)a=mix(a,mix(vec3(.951,.932,.87),vec3(.77,.85,.85),step(4.,mat)),plan);',
  'gl_FragColor=vec4(a,1.);}'
  ].join('\n'));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
 }else ctx=canvas.getContext('2d');
 function show(parent,mode,param){
  let {fp=0,yaw=0,pitch=Math.PI/2,zoom=76,center=[3,0,3.25],cut=1.07,furn=0,office=0,plan=0,swap=0,offset=15,net=0,conflict=0}=param;
  let m=camera(yaw,pitch,35),{U,V,N}=m;
  if(!parent.contains(canvas))parent.prepend(canvas);
  let size=window.filmQuality||Math.min(1.65,Math.max(1,innerWidth*devicePixelRatio/1540));
  if(canvas.width!==Math.round(940*size)){canvas.width=Math.round(940*size);canvas.height=Math.round(720*size);if(gl)gl.viewport(0,0,canvas.width,canvas.height)}
  if(fp&&!gl){ctx.clearRect(0,0,940,720);return null}let model=cache[mode];if(!model){model=cache[mode]=scene(mode);if(gl){model.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,model.vb);gl.bufferData(gl.ARRAY_BUFFER,model.raw,gl.STATIC_DRAW)}}
  const project=(x,y,z)=>{let a=x-center[0],b=y-center[1],c=z-center[2];return [470+(a*U[0]+c*U[2])*zoom,360-offset-(a*V[0]+b*V[1]+c*V[2])*zoom,a*N[0]+b*N[1]+c*N[2]]};
  if(gl){
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.bindBuffer(gl.ARRAY_BUFFER,model.vb);
   for(let [k,d,o] of [['pos',3,0],['c',3,3],['opt',2,6]]){
    let h=gl.getAttribLocation(p,k);gl.enableVertexAttribArray(h);gl.vertexAttribPointer(h,d,gl.FLOAT,false,32,o*4)
   }
   for(let [k,v] of Object.entries({U,V,N,center,fp,zoom,cut,furn,office,plan,swap,offset,net,conflict})){
    let a=loc[k]||(loc[k]=gl.getUniformLocation(p,k));Array.isArray(v)?gl.uniform3fv(a,v):gl.uniform1f(a,v)
   }
   gl.drawArrays(gl.TRIANGLES,0,model.raw.length/8)
  }else{
   ctx.setTransform(size,0,0,size,0,0);ctx.clearRect(0,0,940,720);
   let draw=[];
   for(let {v,a,code:k,mat} of model.faces){
    if(k===2&&cut<2.25||k>=7&&k<=8&&net<.03||k===9&&conflict<.1)continue;
    let f=k===4?furn*(1-office):k===5?furn*office:k===3?furn:1;if(f<.08)continue;
    let pts=v.map(([x,y,z])=>project(x+(k===6?.6*(1-swap):0),k===1?Math.min(cut,y):y*f,z));
    let color=plan>.66&&mat!==9&&mat!==6?(mat===8?'#263343':'#e9dcc6'):'rgb('+a.map(j=>Math.round(j*255))+')';
    draw.push([pts.reduce((a,f)=>a+f[2],0)/pts.length+(mat===1?-8:0),pts,color])
   }
   draw.sort((a,b)=>a[0]-b[0]);for(let [,p,c] of draw){ctx.beginPath();p.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=.6;ctx.stroke()}
  }
  return project
 }
 return show
}
let render;function draw(r,m,param){if(!render)render=renderer();return render(q(r,'uStage'),m,param)}
const planUI='<div class="uStage"><svg class="uLine" viewBox="0 0 940 720"></svg><div class="uPins"></div></div>';
const put=(r,items)=>{let z=q(r,'uPins');if(z.children.length!==items.length)z.innerHTML=span(items.length,()=>'<i></i>');
 items.forEach(([[x,y],title,a=1,col='#ffdc96',side=''],j)=>{let h=z.children[j];h.className='upin '+side;if(h.textContent!==title)h.textContent=title;h.style.cssText='opacity:'+clamp(a)+';transform:translate('+px(x)+','+px(y)+');--pt:'+col})
};
const lines=(r,svg)=>set(r,'uLine',svg);
const projectLine=(points,stroke='#85dacf',w=2,dash='')=>'<polyline points="'+points.map(x=>x[0].toFixed(2)+','+x[1].toFixed(2)).join(' ')+'" fill="none" stroke="'+stroke+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
function floorLabels(r,P,a){
 if(a<=0){lines(r,'');return}
 let shapes='',corners=windows.map(([x,z,w,d])=>[[x,z+.047],[x+w,z+.047],[x+w,z+.13],[x,z+.13],[x,z+.047]]);
 for(let c of corners)shapes+=projectLine(c.map(([x,z])=>P(x,.25,z)),'#41728e',2.55);
 for(let [x,z,w,d] of doors){
  let arc=[];for(let i=0;i<24;i++){let b=i*Math.PI/46;arc.push(w>d?P(x+w-w*Math.cos(b),0,z-w*Math.sin(b)):P(x+w+d*Math.sin(b),0,z+d*Math.cos(b)))}
  shapes+=projectLine(arc,'#94734b',1.65,'4 3')+projectLine([arc[23],w>d?P(x+w,0,z):P(x+w,0,z)],'#926745',2.4)
 }
 let xy=P(3,.01,-.23);lines(r,'<g opacity="'+a+'">'+shapes+'<text x="'+xy[0]+'" y="'+xy[1]+'" text-anchor="middle" fill="#263544" font-size="18" font-weight="600">Два окна во двор</text></g>')
}
function unit(r,t,compact){
 let turn=compact?s(t,1.64,3.96):pulse(t,2.52,6.07,21.8,25);
 let furn=compact?s(t,2.54,4.24):pulse(t,3.95,6.33,21.7,23.24);
 let f=compact?0:pulse(t,9.21,11.44,18.75,21.27),look=compact?s(t,4.23,7.89):pulse(t,11.53,14.73,16.84,19.37);
 let yaw=turn*(compact?-.26+.51*look:-.245+.465*s(t,5.53,10.06)-.48*s(t,14.29,20.56)),pitch=Math.PI/2-turn*(.698+.22*look);
 let zoom=(compact?72:73)-turn*4+look*(compact?14:85);
 let cx=3-(compact?.79:1.55)*look,cz=3.25-(compact?1:1.98)*look;
 let P=draw(r,'unit',{turn,furn,office:f,yaw,pitch,zoom,center:[cx,.28*turn+.31*look,cz],plan:1-turn,offset:compact?7:4});
 floorLabels(r,P,1-s(turn,0,.38));q(r,'uStage').style.setProperty('--sheet',1-turn);
 let tag=compact?pulse(t,3.83,4.45,6.87,7.55):pulse(t,6.25,6.99,8.48,9.21)+pulse(t,19.21,19.73,21.32,21.83);
 put(r,[[P(1.6,.9,3.02),'Кухня-гостиная',tag,'#ffdea6','upLeft'],[P(4.95,.72,1.78),'Спальня',tag,'#ffdea6'],[P(1.94,.97,.74),'Стол 140 см',f*s(t,11.47,12.37),'#99f7d0']]);
 return P
}
V[22]={duration:25,html:()=>'<div class="rTour">'+planUI+lower+tabs(['План','Для семьи','Рабочее место','Сравнение'])+'</div>',tick:(r,t)=>{
 unit(r,t,false);
 tab(r,s(t,2.69,3.26)+s(t,9.18,9.95)+s(t,18.46,19.06)-3*s(t,22,22.72));
 caption(r,t,[[0,'КВАРТИРА № 74','Исходный план'],[3.17,'ВАРИАНТ 1  /  БАНКЕТКА','Скамья у окна'],[9.63,'ВАРИАНТ 2  /  ТА ЖЕ КОМНАТА','Стол у окна'],[14.06,'ВАРИАНТ 2  /  ВИД СБОКУ','Место для кресла'],[18.84,'БЕЗ ПЕРЕНОСА СТЕН','Возвращаем скамью'],[22.42,'КВАРТИРА № 74','Исходный план']])
}};
D[22][1]='Хватит ли места для работы дома?';D[22][2]='Семья сомневается, брать ли квартиру побольше. Показываем, как вместо скамьи у окна встанет стол шириной 1,4 м.';D[22][3]='Менеджер показывает оба варианта на одном плане. Покупатель видит, где останутся проходы и как стол встанет рядом с диваном.';
window.suite10={put,lines,projectLine,planUI,draw,unit,floorLabels};
})();



;(()=>{
const {O,V,A,camera,clamp,s,pulse,q,e,set,style,span,px,alpha,path,skyline,showworld,tabs,tab,compass,orient,sundial,light,lower,caption,room}=window.r9;
const {put,lines,projectLine,planUI,draw,unit,floorLabels}=window.suite10,D=window.scriptData;
const segment=(t,a,b=.52)=>s(t,a,a+b);
const label=(x,y,msg,sz=20,fill='#1d3b51')=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" text-anchor="middle" fill="'+fill+'" font-weight="550">'+msg+'</text>';
const full=(n,d,h,run)=>V[n]={duration:d,html:()=>'<div class="rTour">'+h+'</div>',tick:run};
const methods=(r,t,ticks,end)=>tab(r,ticks.reduce((v,p)=>v+s(t,p-.31,p+.31),0)-ticks.length*s(t,end-.31,end+.31));
full(9,21,planUI+lower+tabs(['План','Узел в 3D','Отметки','Инженеру'])+'<div class="uMeasure rg"><strong>Разрез в точке А</strong><svg viewBox="0 0 310 255"><rect x="14" y="12" width="114" height="75" rx="3" fill="#ecaf69"/><rect x="36" y="59" width="91" height="192" fill="#6db7d2" rx="3"/><rect x="36" y="59" width="91" height="28" fill="#ff544c"/><path d="M37 59h111M37 87h111" stroke="#fff" stroke-dasharray="4 3"/>'+label(225,53,'2 850 мм',21,'#c7ebff')+label(225,103,'2 800 мм',21,'#ffc897')+label(71,43,'Лоток',20,'#402100')+label(219,180,'Воздуховод',19,'#b3edff')+'</svg><b>2 850 − 2 800 = 50 мм</b></div>',(r,t)=>{
 let tilt=pulse(t,4.6,9,17.69,20.54),inspect=pulse(t,10.48,11.86,15.71,16.98),net=pulse(t,1.43,2.1,18.86,20.13),hit=pulse(t,8.75,9.23,17.69,19.36);
 let P=draw(r,'clash',{net,conflict:hit,plan:1-tilt,pitch:Math.PI/2-tilt*1.168,yaw:-tilt*.62,center:[3-1.7*tilt+.55*inspect,2.815*tilt,3.25+.3*inspect],zoom:71+tilt*228+inspect*89,cut:.46,offset:12});
 q(r,'uStage').style.setProperty('--sheet',1-tilt);
 let x=P(1.30,2.83,3.27);
 let g=pulse(t,2.19,2.78,4.22,5),h=pulse(t,7.77,8.37,10.14,10.6)+pulse(t,16.61,17.04,17.75,18.04);
 put(r,[[x,'Точка А',g,'#ffb057'],[P(1.23,2.85,1.57),'Воздуховод',g,'#6adbff'],[P(3.63,2.92,3.26),'Лоток',g,'#ffae46'],[P(1.24,2.86,3.28),'50 мм',h*hit,'#ff5647','upLeft']]);
 lines(r,'<circle cx="'+x[0]+'" cy="'+x[1]+'" r="'+(40+44*tilt)+'" stroke="'+(hit>.45?'#ff7755':'#de8f43')+'" fill="none" stroke-width="3" opacity="'+Math.max(g,hit)+'"/>');
 style(r,'uMeasure',{opacity:inspect,transform:'translateX('+px((1-inspect)*23)+')'});
 methods(r,t,[4.62,10.73,16.46],18.9);
 caption(r,t,[[0,'ТЕХНИЧЕСКОЕ ПОМЕЩЕНИЕ','План инженерных сетей'],[2.34,'ПЕРЕСЕЧЕНИЕ НА ПЛАНЕ','Проверяем высоты'],[5.06,'ТОТ ЖЕ УЗЕЛ','Вид в объёме'],[10.71,'ТОЧКА А','Нахлёст 50 мм'],[16.48,'ДО НАЧАЛА РАБОТ','Узел на проверке'],[19.35,'ТЕХНИЧЕСКОЕ ПОМЕЩЕНИЕ','План инженерных сетей']]);
});
D[9][1]='Можно ли начинать монтаж?';D[9][3]='Верх воздуховода на 50 мм выше низа лотка. Агент передаёт узел инженеру. Бригада ждёт исправленный чертёж.';
full(24,27,planUI+lower+tabs(['Электрика','Вентиляция','Вода','Мойка','Серия'])+'<div class="uMoney rg"></div>',(r,t)=>{
 let j=t<3.6?0:t<7.15?1:2,close=pulse(t,8.93,11.34,24.49,26.67),sw=s(t,15.59,17.82);
 let P;
 if(t<11||t>24.97){
  let P=draw(r,'unit',{furn:1,center:[3-2.41*close,.44,3.25+2.08*close],zoom:75+243*close,yaw:.085*Math.sin(t*.73)+close*1.57,pitch:1.021+.176*Math.cos(t*.56)-.465*close,offset:17});
  put(r,window.flat10.ports.map(([x,y,z,k],i)=>[P(x,y,z),k===0?'':i===5?'Кухня':i===6?'Санузел':i===7?'Выводы воды':'Ванная',k===j?1-s(close,.025,.23):0,['#f6c361','#68e6b9','#58cbff'][k],k===0?'dot':i===6||i===8?'upLeft':'']));
  lines(r,'')
 }else{
  let P=draw(r,'kitchen',{center:[1.5,1.06,.22],yaw:.24-.44*s(t,11,22),pitch:.372-.19*s(t,12.76,16.38)+.126*s(t,17.36,20.54),zoom:188+32*pulse(t,12.33,15.11,18.05,21.2),swap:sw,offset:6});
  let a=P(.89,.375,.366),b=P(1.49-.6*sw,.863,.359),c=P(.89,.863,.359);
  put(r,[[a,'Выводы',1,'#73d7ff','upLeft'],[b,'Мойка',1,'#ffe297']]);
  lines(r,projectLine([a,c,b],sw>.96?'#36e8ac':'#f67b4a',5,'7 5'));
 }
 q(r,'uStage').style.opacity=1-pulse(t,10.24,10.995,11,11.65)-pulse(t,24.28,24.95,24.99,25.76);
 let fees=t<15.62?'Перенос труб<b>18 000 ₽</b>':t<20.36?'Замена секций<b>3 000 ₽</b>':'80 × 15 000 ₽<b>1,2 млн ₽</b>';
 set(r,'uMoney',fees);alpha(r,'uMoney',pulse(t,12.21,12.83,24.18,24.73));
 methods(r,t,[3.6,7.15,10.98,20.34],24.98);
 caption(r,t,[[0,'КВАРТИРА № 74','Розетки в комнатах'],[3.6,'КУХНЯ И САНУЗЕЛ','Вентиляция'],[7.15,'КУХНЯ И ВАННАЯ','Точки подключения'],[11,'ВЫВОДЫ В СОСЕДНЕЙ СЕКЦИИ','Смещение 60 см'],[15.68,'МЕНЯЕМ ПРОЕКТ КУХНИ','Смещаем мойку'],[17.98,'СЕКЦИЯ № 2','Мойка над выводами'],[20.34,'18 000 − 3 000 ₽','Разница 15 000 ₽'],[24.98,'КВАРТИРА № 74','Розетки в комнатах']])
});
const towerPlan=(m)=>{
 let out='<defs><pattern id="grid10" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#2a597118"/></pattern></defs><rect width="940" height="720" fill="url(#grid10)"/>',P=(a,b)=>m.project(a,0,b).slice(0,2);
 for(let [x,z,w,d,n,j] of window.towers10){
  let verts=[P(x,z),P(x+w,z),P(x+w,z+d),P(x,z+d)],c=P(x+w/2,z+d/2);
  out+='<polygon points="'+verts.join(' ')+'" fill="#fffdf3" stroke="#203c51" stroke-width="3.3"/>';
  for(let i=1;i<w/6;i++)out+=projectLine([P(x+6*i,z+d),P(x+6*i,z+d-1.73)],'#2d465b',2);
  out+=label(...c,n+' эт.',21);
 }
 let a=P(0,-26),b=P(0,16);out+=label(a[0],a[1]-14,'Фасад 48 м',20);
 let p=P(5,3);out+='<ellipse cx="470" cy="'+P(0,4)[1]+'" rx="110" ry="78" fill="none" stroke="#73937e" stroke-width="2"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="36" fill="#f2bc78" stroke="#a36d48"/>';
 let u=728,v=270;
 out+='<g transform="translate('+u+' '+v+') scale(.9)"><rect x="-15" y="-25" width="220" height="221" rx="13" fill="#fff9ee" stroke="#82929e"/>'+label(95,4,'Корпус 1',19)+span(12,i=>span(8,j=>'<rect x="'+(j*23+4)+'" y="'+(22+i*12)+'" width="21" height="10" fill="#c6d9db" stroke="#25435a" stroke-width=".75"/>'))+label(94,187,'12 этажей',17)+'</g>';
 return out
};
full(19,24,skyline+'<svg class="uDraft" viewBox="0 0 940 720"></svg>'+lower+tabs(['Чертежи','Сборка','Двор','Фасад'])+compass+sundial,(r,t)=>{
 let m=camera(...path([[0,0,Math.PI/2,104,0,0,-5],[4.12,0,Math.PI/2,104,0,0,-5],[7.81,-.31,1.01,100,0,7,-4],[10,-.58,.57,95,0,13,-4],[13.62,.29,.45,85,0,13,-4],[16.92,.1,.049,58,0,16,-9],[19.79,-.415,-.183,37,2,18,-13],[21.5,-.05,-.253,34,2,18,-13],[23.97,0,Math.PI/2,104,0,0,-5]],t));
 let h=pulse(t,4.11,10.08,21.65,23.91),n=pulse(t,12.15,16.73,21.3,23.6);
 let ok=showworld(r,m,t,n,h);let svg=q(r,'uDraft');if(!svg.children.length)svg.innerHTML=towerPlan(camera(0,Math.PI/2,104,0,0,-5));
 svg.style.opacity=1-pulse(t,3.12,4.13,21.56,23.38);
 if(!ok){q(r,'rWorld').style.backgroundSize='200% auto';q(r,'rWorld').style.backgroundPosition='right top'}
 orient(r,m.yaw);light(r,n,pulse(t,12.16,12.69,16.71,17.4));methods(r,t,[3.71,9.75,17.64],22.61);
 caption(r,t,[[0,'ПЛАН И ФАСАД','Три корпуса'],[3.76,'СБОРКА ПО ЭТАЖАМ','12, 9 и 7 этажей'],[9.73,'ВИД СО ДВОРА','Проверка фасада'],[12.61,'ПОДСВЕТКА','Вечер во дворе'],[17.56,'КОРПУС 1','Фасад вблизи'],[22.76,'ПЛАН И ФАСАД','Три корпуса']])
});
D[19][3]='Архитектор сверяет этажность и расположение окон. Из утверждённой модели отдел продаж получает общий вид и крупные планы фасада.';
const yardView=(t,f)=>{let p=f*.18+.566;return camera(Math.PI+.304+.12*f,p,20,-1.5-Math.sin(Math.PI+.304+.12*f)*Math.cos(p)*20,19.52-20*Math.sin(p),-13.35-Math.cos(Math.PI+.304+.12*f)*Math.cos(p)*20,642)};
const target='<div class="uPins"></div><svg class="uLine" viewBox="0 0 940 720"></svg>';
full(20,24,skyline+target+'<div class="uConcept" style="background-image:url('+A('arch')+')"></div>'+lower+tabs(['Обзор','Из окна','Площадка','Тихий двор']), (r,t)=>{
 let first=t<4.96||t>21.89,f=pulse(t,4.31,4.95,4.98,5.63)+pulse(t,21.25,21.86,21.91,22.58);
 let m=first?camera(-.29+.11*Math.sin(t*.35),.63,76,0,11,-4):yardView(t,s(t,5,9.73));
 let on=pulse(t,10.38,11.42,21.18,21.92);
 if(on<1){showworld(r,m,t,.208,1,1)}
 let P=m.project,b=P(5,1.83,3),a=P(-3,19.48,-13.6);
 lines(r,first?projectLine([a,b],'#ffe7b0',3,'8 5'):'');
 put(r,[[a,'Квартира № 74',first?1:0,'#ffdf95','upLeft'],[b,'Площадка',1,'#83f0d7',first?'':'upLeft']]);
 style(r,'uConcept',{opacity:on,backgroundPosition:'0% 100%',transform:'scale(1.36) translateX('+(10-26*s(t,14.55,18.16))+'%)'});
 alpha(r,'uPins',(1-on)*(1-f));alpha(r,'uLine',1-f);alpha(r,'rWorld',1-f);
 methods(r,t,[4.97,10.97,16.33],21.88);
 caption(r,t,[[0,'КОРПУС 1  /  СЕДЬМОЙ ЭТАЖ','Линия обзора'],[4.97,'ВИД ИЗ ОКНА','Видна игровая зона'],[10.93,'ЭСКИЗ БЛАГОУСТРОЙСТВА','Детская площадка'],[16.38,'ЭСКИЗ БЛАГОУСТРОЙСТВА','Место для чтения'],[21.9,'КОРПУС 1  /  СЕДЬМОЙ ЭТАЖ','Линия обзора']])
});
D[20][2]='Семья хочет видеть площадку из окна. Менеджер проверяет обзор с седьмого этажа и отдельно показывает эскизы игровых и тихих зон.';
const data=[[1,10,1],[2,9,0],[4,9,1],[5,8,2],[6,9,0],[1,7,0],[2,6,1],[3,6,2],[4,7,2],[5,5,0],[1,4,0],[6,5,2],[4,4,1],[3,3,2]];
const dots='<div class="rSpots">'+data.map(([j,k,i])=>'<i class="rs'+i+'"></i>').join('')+'</div><div class="rStock rg"><span><i class="rs0"></i>Продано</span><span><i class="rs1"></i>Бронь</span><span><i class="rs2"></i>Свободно</span></div>';
const locate='<div class="rLocate rg"><i></i><div>Квартира № 74<span>7-й этаж · 2 окна во двор</span></div></div>';
const cta='<div class="rCall"><span>Записаться на просмотр&nbsp; ↗</span><b>✓ &nbsp; Заявка в отделе продаж</b></div>';
full(21,30,skyline+dots+locate+planUI+lower+tabs(['Обзор','План','Мебель','Внутри','Двор','Показ'])+cta,(r,t)=>{
 let focus=pulse(t,2.15,2.93,4.16,4.6),isView=t>12.75&&t<18.63,f=s(t,12.84,18.62),sun=pulse(t,19.67,25.38,27.38,30);
 let m=isView?yardView(t,s(t,15.95,18.61)):camera(...path([[0,-.335,.29,72,0,16,-7],[2.25,-.052,.043,42,-1,20,-13],[3.85,.015,.02,23,-3,19.65,-14],[4.89,.01,.01,8,-3,19.5,-14],[18.58,-.374,.694,88,0,10,-3],[22.33,-.177,.23,68,0,16,-9],[26,.013,.045,41,-3,19.5,-14],[27.83,.013,.045,41,-3,19.5,-14],[30,-.335,.29,72,0,16,-7]],t));
 let stage=pulse(t,4.29,5.07,11.0,11.82),zw=pulse(t,18.07,18.62,18.65,19.33);
 let fp=t>=11.5&&t<15.95;
 if(fp){
  let k=s(t,11.52,14.02),c=s(t,13.91,15.95),a=.56-1.10*k+.844*c,p=(.134+.041*Math.sin(t))*(1-c)+.566*c,z=2.991-2.79*c;
  let m=camera(Math.PI+a,p,1,-1.47-Math.sin(Math.PI+a)*Math.cos(p),19.31+.21*c-Math.sin(p),-13.35-Math.cos(Math.PI+a)*Math.cos(p),561+81*c);
  showworld(r,m,t,.195);
  let live=draw(r,'inside',{fp:1,center:[1.47,1.31+.21*c,z],zoom:561+81*c,yaw:a,pitch:p,cut:2.79,furn:1});
  if(live){lines(r,'');put(r,[])}else{unit(r,6.4,true)}
  q(r,'uStage').classList.toggle('through',!!live);stage=1-s(t,15.67,15.93);
 }else{
  q(r,'uStage').classList.remove('through');
  if(t<5.2||t>=15.94)showworld(r,m,t,.17+.83*sun,1,focus+pulse(t,22,24,27.73,29.3));
 }
 let [x,y]=m.project(-3,19.5,-13.6);
 style(r,'rLocate',{opacity:focus,transform:'translate('+px(x)+','+px(y-55)+') translate(-50%,-100%)'});
 alpha(r,'rStock',pulse(t,.96,1.62,2.4,2.74));
 e(r,'rSpots i').forEach((el,j)=>{
  let [i,k]=data[j],pos=m.project(i*6-21,k*3+1.5,-13.5);
  let u=pulse(t,.29+j*.055,.8+j*.055,2.35+j*.024,2.81+j*.024);
  el.style.cssText='opacity:'+u+';transform:translate('+px(pos[0])+','+px(pos[1])+') translate(-50%,-50%) scale('+(u*(j===7?1.38:1))+')';
 });
 alpha(r,'uStage',stage);alpha(r,'rWorld',1-zw);
 if(stage>0&&!fp)unit(r,t-4.58,true);
 let shade=pulse(t,11.06,11.49,11.53,11.92);
 alpha(r,'uStage',stage*(1-shade));alpha(r,'rWorld',(1-zw)*(1-shade));
 methods(r,t,[4.65,7.09,11.5,15.94,21.55],29.41);
 caption(r,t,[[0,'КОРПУС 1','Квартиры с видом во двор'],[2.59,'СВОБОДНО','Квартира № 74'],[4.65,'КВАРТИРА № 74','Вид сверху'],[7.09,'КВАРТИРА № 74','Расстановка мебели'],[11.51,'КВАРТИРА № 74','Внутри гостиной'],[15.92,'СЕДЬМОЙ ЭТАЖ','Вид из окна'],[18.64,'КОРПУС 1','Расположение во дворе'],[21.63,'ВЕЧЕРНИЙ ПОКАЗ','Квартира № 74'],[29.55,'КОРПУС 1','Квартиры с видом во двор']]);
 let c=q(r,'rCall');c.style.opacity=pulse(t,23.17,23.65,28.27,29.09);c.classList.toggle('sent',t>26.41);c.style.transform='scale('+(1-.063*pulse(t,26.21,26.39,26.44,26.76))+')'
});
})();



;(()=>{
const {V,A,s,pulse,q,e,span,set,px,alpha,style,path,clamp}=window.r9,D=window.scriptData;
const pal=['#079ac8','#14a68b','#ec9442','#6977ca','#7191ac','#d2614d'],fmt=x=>x.toLocaleString('ru-RU',{maximumFractionDigits:2}),p=(v,i)=>'style="--tone:'+pal[i]+';--v:'+v+'"';
const icon=n=>'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+[
'M3 4H10V10H3ZM14 4H21V10H14ZM3 14H10V20H3ZM14 14H21V20H14Z',
'M3 20V4m1 16h17M7 16v-3m5 3V7m5 9v-6',
'M11 3a9 9 0 1 0 10 10H11zM15 2v7h7a9 9 0 0 0-7-7z',
'M4 4h16v16H4zM7 8h9M7 12h6M7 16h4',
'M3 20h18M4 16l5-6 4 3 7-9m-6 0h6v6',
'M3 10l9-7 9 7v11h-7v-7h-4v7H3z',
'M4 13l5 5L20 6',
'M4 7h16M8 3v8m8-3v12M4 16h16'
 ][n%8]+'"/></svg>';
function ring(items,total,text,hint,size=157){
 let start=0,html='';
 items.forEach(([n,c],i)=>{let portion=n/total;html+='<circle class="dzArc" cx="60" cy="60" r="51" fill="none" transform="rotate(-90 60 60)" stroke="'+pal[c]+'" stroke-width="12" pathLength="100" stroke-dasharray="'+(100*portion)+' 100" stroke-dashoffset="'+(-start*100)+'" data-p="'+portion+'"/>';start+=portion});
 return '<div class="dzRing" style="width:'+size+'px;height:'+size+'px"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="51" fill="none" stroke="#0e375513" stroke-width="12"/>'+html+'</svg><div><b>'+text+'</b>'+hint+'</div></div>'
}
function legend(a){return '<div class="dzLegend">'+a.map(([name,v,i])=>'<div><i style="background:'+pal[i]+'"></i>'+name+'<b>'+v+'</b></div>').join('')+'</div>'}
function bars(data,cap,title=''){
 return (title?'<h3>'+title+'</h3>':'')+'<div class="dzBars">'+data.map(([label,value,c,display])=>'<div '+p(value/cap,c)+'><span>'+label+'</span><div><i class="dzBar"></i></div><b>'+(display||fmt(value))+'</b></div>').join('')+'</div>'
}
const tile=(name,val,i=0)=>'<div class="dzCard dzKpi" '+p(0,i)+'><div><i></i>'+name+'</div><b>'+val+'</b></div>';
const note=(v,c=0)=>'<div class="dzNote" '+p(0,c)+'>'+icon(c===1?6:c===2?3:4)+'<span>'+v+'</span></div>';
const panel=(s,k='')=>'<div class="dzCard '+k+'">'+s+'</div>';
const stack=(...rows)=>'<div class="dzStack">'+rows.join('')+'</div>';
const row=(...cols)=>'<div class="dzRow">'+cols.join('')+'</div>';
function table(rows,columns,hi=-1,color=1){
 return '<div class="dzTable" style="--tpl:'+columns+';--hi:'+pal[color]+'">'+rows.map((h,i)=>'<div class="'+(i===hi?'pick':'')+'">'+h.map(x=>'<span>'+x+'</span>').join('')+'</div>').join('')+'</div>'
}
function run(n,title,tabs,durations,body,wide=true){
 const d=durations.reduce((x,k)=>x+k,0);
 V[n]={duration:d,html:()=>'<section class="dz '+(wide?'dzWide':'dzTall')+'"><div class="dzRail"><strong>'+icon(5)+'<span>Девелопмент</span></strong>'+tabs.map((x,j)=>'<div>'+icon([0,1,2,3,4,6][j%6])+'<span>'+x+'</span></div>').join('')+'<em>'+icon(7)+'</em></div><section class="dzArea"><div class="dzTop"><b>'+title+'</b><span></span><i></i></div><div class="dzSheet"></div></section></section>',tick:(r,t)=>{
  let local=t,j=0;while(j<durations.length-1&&local>=durations[j])local-=durations[j++];
  const a=q(r,'dzSheet'),end=durations[j],g=s(local,.03,1.14);
  let fill=typeof body==='function'?body(j,local,g,t):body[j];
  if(a._value!==fill){a.innerHTML=fill;a._value=fill}
  let switched=a._j!==j;if(switched){a._j=j;e(r,'dzRail>div').forEach((el,k)=>el.classList.toggle('sel',k===j));q(r,'dzTop span').textContent=tabs[j]}
  q(r,'dzTop i').style.setProperty('--pos',t/d);
  e(a,'dzCard,.dzNote').forEach((el,i)=>{
   let lag=(i%7)*.078,f=s(local,lag,lag+.51),finish=s(local,end-.285,end);
   el.style.opacity=(.54+.46*f)*(1-.32*finish);
   el.style.transform='translate3d(0,'+((f-1)*11-4*finish)+'px,0)'
  });
  e(a,'dzArc').forEach((el,i)=>{el.setAttribute('stroke-dasharray',100*Number(el.dataset.p)*(n===27?1:s(local,.13+i*.08,.99+i*.1))+' 100')});
  e(a,'dzBar').forEach((el,i)=>el.style.transform='scaleX('+s(local,.1+i*.086,.96+i*.09)+')');
  e(a,'dzRise').forEach((el,i)=>el.style.transform='scaleY('+s(local,.04+i*.138,.98+i*.13)+')');
  e(a,'dzReveal').forEach((el,i)=>{el.style.strokeDashoffset=1-s(local,.12,1.17)});
  e(a,'dzStep').forEach((el,i)=>el.style.opacity=.15+.85*s(local,.2+i*.375,.66+i*.375));
  e(a,'dzCount').forEach((el,i)=>{let v=el.dataset.v;el.textContent=fmt(Math.round(v*s(local,.12+i*.07,1.10+i*.09)))})
 }}
}
const count=n=>'<span class="dzCount" data-v="'+n+'">'+fmt(n)+'</span>';
window.dash10={run,pal,fmt,p,icon,ring,legend,bars,tile,note,panel,row,stack,table,count};
const simple=(a,b,c,tone=0)=>panel('<h3>'+a+'</h3><div class="dzHero" style="color:'+pal[tone]+'">'+b+'</div><p>'+c+'</p>','dzComment');
const topics=window.topics10;
const riskCharts=[
 ['Поступления на эскроу, млн ₽',[['По графику',90,4],['Выписка',84,0],['Сверить',6,2]],90],
 ['Студии за месяц, шт.',[['План',4,4],['Продажи',6,0],['Брони',4,2]],6],
 ['Разрез узла А, мм',[],1],
 ['Цена за комплект, тыс. ₽',[['№ 10 · окна',1200,4],['С доставкой',1320,2],['№ 25 · всё',1290,1]],1320],
 ['Стоимость простоя, тыс. ₽',[['1 смена',48,4],['2 смены',96,2],['Ускорение',70,0]],96],
 ['Стоимость визита, ₽',[['Кампания А',10000,1],['Кампания Б',20000,2]],20000]
];
const sectionDiag='<svg viewBox="0 0 480 185" width="100%" height="178"><rect x="14" y="12" width="135" height="72" rx="4" fill="#ecac64"/><rect x="36" y="56" width="113" height="125" rx="4" fill="#79cbe0"/><rect x="36" y="56" width="113" height="28" fill="#d55c43"/><path d="M37 56H206M37 84H206" stroke="#144458" stroke-dasharray="4 3"/><g fill="#15293c" font-size="21"><text x="215" y="48">Воздуховод · 2 850</text><text x="215" y="100">Лоток · 2 800</text><text x="215" y="152" font-weight="650">Разница 50 мм</text></g></svg>';
for(let n of [2,31,32]){
 let data=topics[n];
 if(n===2){data[1][1]='6 продаж вместо 4';data[4][3]='Сопоставить две смены с доплатой за ускорение.'}
 if(n===31){data[0][3]='Финансовый директор · сегодня до 12:00';data[2][3]='Директор по строительству · сегодня до 14:00';data[2][2]='На двух объектах нужна одна бригада. Здесь отстают на три квартиры. Директор сопоставит даты выдачи ключей.'}
 if(n===32){data[0][2]='Четырёх студий мало для вывода по всему корпусу. На результат влияют этаж и скидка.';data[1][3]='Связать звонки с визитами в CRM.'}
 run(n,({2:'Отклонения по проектам',31:'Повестка собственника',32:'Готовность к пилоту'})[n],data.map(x=>x[0]),data.map(x=>n===2?5.83:7.13),data.map(([name,value,issue,result],i)=>{
  let [cap,points,max]=riskCharts[n===2?i:0];
  let right=points.length?bars(points,max,cap):'<h3>'+cap+'</h3>'+sectionDiag;
  if(n===31&&i===1)right=bars([['Весь посёлок',72,4],['I очередь',42,0],['II очередь',34,0],['Вместе',76,2]],76,'Дороги и сети, млн ₽');
  if(n===31&&i===2)right=bars([['6-й этаж',10,1,'10 из 10'],['5-й этаж',8,1,'8 из 8'],['4-й этаж',5,2,'5 из 8']],10,'Первый объект · готовность квартир');
  if(n===32)right=table([
  [['Критерий','Что известно'],['Продажи','6 договоров'],['Свободно','14 студий'],['Для теста','4 студии']],
  [['Критерий','Что известно'],['Аудио','5 000 звонков'],['Текст','Можно извлечь'],['Визит','Нужна связь с CRM']],
  [['Критерий','Что известно'],['Предложения','Есть копии'],['Условия','Есть договоры'],['Цена','Есть платежи']]][i],'1fr 1.24fr',3,i===2?1:2);
  return stack(row(simple(n===2?'Сигнал':n===31?'Решение':'Следующий шаг',value,issue,n===32&&i===2?1:0),panel(right,'dzReport')),note(result,n===32&&i!==2?2:1))
 }))
}
run(3,'Платежи по договорам',['Договоры','К оплате','Сверка'],[5,5,8],[0,1,2].map(j=>{
 let due=j>0,check=j===2;
 let arr=check?[[84,1],[6,2],[30,4]]:due?[[90,0],[30,4]]:[[120,0]];
 let names=check?[['В выписке','84 млн ₽',1],['На проверку','6 млн ₽',2],['Срок впереди','30 млн ₽',4]]:due?[['Срок наступил','90 млн ₽',0],['Срок впереди','30 млн ₽',4]]:[['Сумма договоров','120 млн ₽',0]];
 return stack(row(panel('<h3>Платежи по рассрочке</h3><div class="dzSplit">'+ring(arr,120,'120','млн ₽',164)+legend(names)+'</div>'),panel(bars([['Договоры',120,0],...(due?[['К оплате',90,0]]:[]),...(check?[['Поступило',84,1]]:[])],120,'На дату отчёта, млн ₽'))),note(['120 млн ₽ — общая сумма договоров с рассрочкой.','120 − 30 = 90 млн ₽ уже должны быть на эскроу.','90 − 84 = 6 млн ₽. Сверяем дату выписки и переносы платежей.'][j],check?2:0))
}));
const spend=[1000000,100000],clicks=[10000,1000],leads=[300,70],visits=[100,5];
run(18,'Реклама и продажи',['Заявки','Визиты','Вывод'],[6.1,6.1,7.3],[0,1,2].map(j=>{
 const cost=spend.map((v,k)=>Math.round(v/(j?visits:leads)[k])),cap=Math.max(...cost);
 return stack(row(panel(table([['Канал','Бюджет, ₽','Клики','Заявки','Конверсия','Визиты'],...['А','Б'].map((l,i)=>[l,fmt(spend[i]),fmt(clicks[i]),fmt(leads[i]),fmt(leads[i]/clicks[i]*100)+'%',j?visits[i]:'—'])],'.75fr 1.5fr 1fr 1fr 1.31fr .88fr',j?1:2),'dzAd'),panel(bars(cost.map((v,i)=>['Канал '+('АБ'[i]),v,i===+!j?1:2]),cap,j?'Стоимость визита, ₽':'Стоимость заявки, ₽'),'dzAdCost')),note(['Из 1 000 кликов в канале Б получили 70 заявок. Каждая обошлась в 1 429 ₽.','Сверили визиты с CRM. Из 70 заявок канала Б до показа дошли пять человек.','Показ в канале А вдвое дешевле. Следующая проверка — стоимость сделки.'][j],j===2?1:0))
}));
const money=[500,140,180,180];
run(33,'Проверка экономии',['Сигналы','Исключения','Без ИИ','Сверка оплат'],[4,4.5,4.5,6.2],[0,1,2,3].map(j=>{
 let rest=[500,360,180,180][j],title=['На проверке','После сверки','Сверх ручной проверки','Подтверждено'][j];
 let b=money.map((n,i)=>'<div style="opacity:'+(i<=j?1:.19)+'"><b>'+(i&&i<3?'−':'')+n+'</b><div class="dzFall"><i class="dzRise" style="bottom:'+([0,72,36,0][i])+'%;height:'+n/5+'%;background:'+pal[[0,2,3,1][i]]+'"></i></div><span>'+['Нашёл ИИ','Отсеяли','Нашли сами','По оплатам'][i]+'</span></div>').join('');
 return stack(row(panel('<h3>Разница в цене, тыс. ₽</h3><section class="dzWater">'+b+'</section>','dzWaterCard'),panel('<h3>'+title+'</h3><div class="dzHero">'+rest+' тыс. ₽</div><p>'+['Нужна проверка условий','500 − 140 = 360','360 − 180 = 180','500 − 140 − 180 = 180'][j]+'</p>','dzTotal')),note(['Каждая находка требует проверки комплектации, объёма и доставки.','140 тыс. ₽ объясняются другими условиями. Вычитаем их из суммы.','Закупщики сами выявили ещё 180 тыс. ₽ на тех же документах.','Подтвердили снижение цены по платежам. Теперь учитываем затраты на ИИ.'][j],j===3?1:0))
}));
run(34,'Первый год работы',['0,25%','0,50%','0,75%'],[5,6.73,6.77],[0,1,2].map(j=>{
 const gross=(j+1)*300,net=gross-600;
 const plot='<svg class="dzPlot" viewBox="0 0 650 206"><g stroke="#3256783a" stroke-dasharray="4 5"><path d="M81 22h505M81 162h505"/><path d="M80 92h512" stroke="#0b4648" stroke-width="1.35"/></g><g font-size="19" fill="#36506b"><text x="52" y="25" text-anchor="end">+300</text><text x="52" y="99" text-anchor="end">0</text><text x="52" y="167" text-anchor="end">−300</text></g><path class="dzReveal" d="M92 162L332 92L572 22" fill="none" stroke="#078ab6" stroke-width="5" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/>'+[0,1,2].map(i=>'<g transform="translate('+(92+i*240)+',0)"><circle cy="'+(162-70*i)+'" r="'+(i===j?12:7)+'" fill="'+pal[[2,0,1][i]]+'" stroke="white" stroke-width="3"/><text y="199" text-anchor="middle" fill="#143a4f" font-size="20">'+['0,25%','0,50%','0,75%'][i]+'</text></g>').join('')+'</svg>';
 return stack(row(panel('<h3>Результат за год, тыс. ₽</h3>'+plot,'dzCurve'),panel(table([['Снижение цены',['0,25%','0,50%','0,75%'][j]],['Сбережём',gross+' тыс. ₽'],['Расходы','600 тыс. ₽'],['Итого',(net===0?'0':(net>0?'+':'−')+Math.abs(net)+' тыс.')+' ₽']],'1fr 1fr',3,[2,0,1][j]))),note(['Даже 300 тыс. ₽ экономии покроют только половину расходов.','Точка окупаемости за год равна 600 тыс. ₽ / 120 млн ₽ = 0,5%.','При снижении цены на 0,75% за первый год останется 300 тыс. ₽.'][j],[2,0,1][j]))
}));
const ranges=[[1,5],[6,15],[16,25],[26,30]];
run(35,'Пилот по закупкам',['Подготовка','Архив','Новые сметы','Итоги'],[5,5.6,5.6,6.6],(j,l,u)=>{
 let t=Math.min(30,ranges[j][0]+Math.floor((ranges[j][1]-ranges[j][0]+1)*s(l,0,4.06)));
 return stack(panel('<div class="dzCalendar"><h3>День '+t+' из 30</h3><div>'+span(30,i=>'<i style="color:'+(i<t?"white":"#385168")+';background:'+(i<t?pal[[0,3,0,1][i<5?0:i<15?1:i<25?2:3]]:'#17364d18')+'">'+(i+1)+'</i>')+'</div></div>','dzDates'),row(...ranges.map(([a,b],k)=>panel('<h3>Дни '+a+'–'+b+'</h3><p>'+['Отобрать 30 предложений','Проверить старые сметы','Сверить новые закупки','Проверить оплаты'][k]+'</p>',j===k?'dzPick':'dzSmall'))),note(['Зафиксировать время и число ошибок при ручной проверке.','На одних документах сравнить находки отдела и ИИ.','Каждую правку подтверждает закупщик. Ошибки заносят в журнал.','Расширять пилот при экономии выше затрат и без критических пропусков.'][j],j===3?1:0))
});
})();



;(()=>{
const {V,A,s,pulse,q,e,span,set,px,alpha,style,path,clamp}=window.r9,D=window.scriptData;
const {run,pal,fmt,p,icon,ring,legend,bars,tile,note,panel,row,stack,table,count}=window.dash10;
const metrics=(...tiles)=>'<div class="dzMetrics">'+tiles.join('')+'</div>';
const data=[[10,1200,120],[8,1260,85],[25,1290,0],[19,1320,50],[4,1390,0]];
function offers(j){
 let bids=[...data].sort((a,b)=>a[1]-b[1]+(j?a[2]-b[2]:0));
 let arr=bids.map(([id,n,d])=>['№ '+id,fmt(n*1000),j?(d?fmt(d*1000):'Включена'):'…',j?fmt((n+d)*1000):'—']);
 return table([['Поставщик','Окна, ₽','Доставка, ₽','Итого, ₽'],...arr],'1fr 1fr 1.14fr 1.14fr',1,j?1:2)
}
run(11,'Закупка окон',['Файлы','Цены','С доставкой','Сравнение'],[5.52,4.7,5.7,6.42],(j,t)=>{
 if(j===0){
  let k=Math.min(30,Math.floor(1+29*s(t,0,4.23))),files=span(30,i=>'<div class="'+(i<k?'dzReady':'')+'">'+icon(3)+'<span>№ '+(i+1)+'</span></div>');
  return stack(metrics(tile('Окон','50'),tile('Камер в пакете','2',3),tile('Загружено',k+' из 30',1)),panel('<h3>Предложения поставщиков</h3><div class="dzFiles">'+files+'</div>'),note(k===30?'30 предложений загружено. Сверяем объёмы и условия.':'Из каждого файла извлекаем цену окон и условия доставки.'))
 }
 if(j===1||j===2)return stack(metrics(tile('В выборке','5 из 30'),tile(j===1?'Дешевле окна':'Дешевле заказ',j===1?'№ 10':'№ 25',j===1?2:1),tile('Комплект','50 окон',3)),panel(offers(j===2),'dzBuy'),note(j===1?'У № 10 самая низкая цена окон. Стоимость доставки ещё не учтена.':'У № 10 доставка стоит 120 тыс. ₽. У № 25 она входит в цену.',j===1?2:1));
 return stack(metrics(tile('Поставщик № 10','1 320 000 ₽'),tile('Поставщик № 25','1 290 000 ₽',1),tile('Разница','30 000 ₽',1)),panel('<h3>Заказ с доставкой, тыс. ₽</h3><div class="dzStreams">'+[0,1].map((x,i)=>'<div><b>№ '+(x?25:10)+'</b><section class="dzBar"><i style="width:'+(x?97.72727:90.90909)+'%">'+(x?'1 290':'1 200')+'</i>'+(x?'':'<i>120</i>')+'</section></div>').join('')+'</div>'+legend([['Окна у № 10','Доставка отдельно',0],['Цена № 25','Доставка включена',1]])),note('Закупщику предстоит подтвердить комплектацию и срок у № 25.',1))
},false);
const days=[12,13,14,15,16];
function cal(stage){
 let body=[['График',12,0],['Поставщик',16,2],['Ускорение',14,1]];
 return '<section class="dzCal"><div><span>Май</span>'+days.map(v=>'<span>'+v+'</span>').join('')+'</div>'+body.map(([name,d,i],k)=>'<div class="dzStep"><span>'+name+'</span>'+days.map(v=>v===d?'<b style="background:'+pal[i]+'">Окна</b>':v<d&&v>=13?'<strong>Пауза</strong>':'<i>·</i>').join('')+'</div>').join('')+'</section>'
}
run(13,'Срок поставки',['Даты','Две смены','Одна смена','Решение'],[7,5.3,5.3,6],(j,l)=>{
 if(!j)return stack(metrics(tile('График работ','12 мая'),tile('Письмо завода','16 мая',2),tile('Перевозчик','14 мая',1)),panel('<h3>Дата прибытия до начала смены</h3>'+cal()),note('Монтаж с 13 мая. Если привезти окна 14-го вместо 16-го, освободятся две смены.'))
 let both=j!==2,save=both?96:48;
 return stack(metrics(tile('Смена бригады','48 000 ₽'),tile('Доплата за рейс','70 000 ₽',2),tile('Разница',both?'+26 000 ₽':'−22 000 ₽',both?1:2)),panel(bars([['Простой',save,both?1:2,save+' 000 ₽'],['Доплата',70,4,'70 000 ₽']],100,'Затраты, которых можно избежать')+'<div class="dzSum">'+(both?'2 × 48 000 − 70 000 = 26 000 ₽':'48 000 − 70 000 = −22 000 ₽')+'</div>'),note(['','Если обе смены оплачиваются, доплата за срочный рейс окупается.','Если бригада одну смену работает на другом объекте, дешевле ждать.','Уточнить у прораба, сколько смен оплачивается. При двух сменах ускорить поставку.'][j],both?1:2))
},false);
D[13][1]='Когда окупится срочная доставка?';
const wave=(id,k,at)=>'<div class="dzWave"><strong>№ '+id+'</strong><div>'+span(73,i=>'<i style="height:'+(7+60*Math.abs(Math.sin(i*.72)*Math.cos(i*.19)))+'px;background:'+(i<73*k?pal[0]:'#183e602c')+'"></i>')+'</div><b>'+at+'</b></div>';
const dialogue=(tag,text,c=0)=>'<div class="dzSpeech dzStep" style="--tone:'+pal[c]+'"><small>'+tag+'</small><div>'+text+'</div></div>';
run(27,'Анализ звонков',['Отдел','Система','Проверка'],[5,7,7.3],(j,l)=>{
 if(j===2)return stack(panel('<h3>Фрагмент звонка</h3>'+wave('1 842',s(l,.09,4.54),'02:'+String(3+Math.floor(s(l,.09,4.54)*9)).padStart(2,'0'))+dialogue('Покупатель','«Перезвоните после шести».')+dialogue('Проверка в CRM','Задачи на повторный звонок нет.',2)),note('Руководитель сверяет запись и проверяет, не договорились ли стороны о другом времени.',2));
 let a=j?Math.round(20+80*s(l,.05,4.16)):20;
 return stack(metrics(tile('Звонков за месяц','5 000'),tile('Проверено',fmt(a*50),1),tile('Вне проверки',fmt(5000-a*50),2)),panel('<h3>Охват контроля</h3><div class="dzSplit">'+ring([[20,0],[a-20,1]],100,a+'%','охват',190)+legend([['Прослушал отдел','1 000',0],['Добавила система',fmt((a-20)*50),1]])+'</div><div class="dzCells">'+span(100,i=>'<i style="background:'+(i<20?pal[0]:i<a?pal[1]:'#28435614')+'"></i>')+'</div>'),note(j?'Один блок равен 50 звонкам. Отдельно проверяем пропуски и ложные тревоги.':'Отдел успевает прослушать только каждый пятый разговор.'))
},false);
run(28,'Контроль обещаний',['Обещание','Задача','Запрос','Разбор'],[5.05,6.73,5.2,7.8],(j,l)=>{
 let call=j<2,done=l>2.58,a=call?'1 842':'1 915',b=call?'Я на работе. Перезвоните после шести.':'Вечером можно посмотреть квартиру?',c=call?'Хорошо, до связи!':'Давайте позже созвонимся.';
 return stack(panel(wave(a,s(l,0,4.25),call?'02:12':'02:24')+dialogue('Покупатель','«'+b+'»')+dialogue('Менеджер','«'+c+'»',call?0:2)),panel(j===0?'<h3>Задача в CRM</h3><p>Менеджер пообещал перезвонить. Записи в календаре пока нет.</p>':j===1?'<h3>'+(done?'Менеджер принял задачу':'Предложение системы')+'</h3><div class="dzAction">18:30<span>Перезвонить покупателю</span></div>':j===2?'<h3>Что упустили</h3><p>Покупатель просил о показе. Менеджер не предложил дату и время.</p>':'<h3>Вариант для тренировки</h3><p>«Завтра есть окно в 19:00. Записать вас на просмотр?»</p>','dzCall'),note(['Проверить конец разговора и поставить задачу.','Время для звонка выбрал менеджер. Запись на показ пока не согласована.','Уточнить, какие вечерние окна для просмотра свободны.','Сверять отдельно договорённость о встрече и фактический визит.'][j],call?0:1))
},false);
run(29,'Воронка продаж',['Записи','Явка','Сделки 10%','Сделки 5%'],[4.4,4.5,6.2,6.34],(j,l)=>{
 let rate=j===3?.05:.10;let a=[1000,200,140,140*rate],b=[1000,220,154,154*rate];
 let rows=a.map((n,k)=>[['Заявки','Записи','Визиты','Сделки в среднем'][k],!k||k<=j+1?fmt(n):'—',!k||k<=j+1?fmt(b[k]):'—',!k?'0':k<=j+1?'+'+fmt(b[k]-n):'—']);
 return stack(metrics(tile('Записи','20% → 22%'),tile('Явка',j?'70%':'—',1),tile('Визит в сделку',j>1?fmt(rate*100)+'%':'—',3)),panel(table([['Этап','Было','Прогноз','Прирост'],...rows],'1.85fr .8fr 1fr 1fr',Math.min(4,j+2),j===3?2:1)+'<div class="dzSum">'+['220 − 200 = 20 новых записей','20 × 70% = 14 визитов','14 × 10% × 1 млн ₽ = 1,4 млн ₽','14 × 5% × 1 млн ₽ = 700 тыс. ₽'][j]+'</div>'),note(['Число заявок в обеих группах одинаковое. Меняется доля записей на показ.','Из 20 дополнительных записей при явке 70% ожидаем 14 встреч.','1,4 сделки — средний прирост по серии периодов. Вычитаем расходы на систему.','При вдвое меньшей конверсии прогноз до затрат на ИИ снижается до 700 тыс. ₽.'][j],j===3?2:1))
},false);
run(30,'Остатки квартир',['Расхождение','Журнал','Сверка'],[5.42,8,6.3],(j,l)=>{
 let released=l<2?0:l<4?1:2;
 if(j===1)return stack(metrics(tile('В 09:00','61 квартира'),tile('Снято броней',released,2),tile('Свободно',61+released,1)),panel('<h3>Южный корпус · изменения после выгрузки</h3>'+table([['Время','Бронь 1','Бронь 2','Свободно'],['09:00','Есть','Есть','61'],...(released>=1?[['09:25','Снята','Есть','62']]:[]),...(released>=2?[['09:50','Снята','Снята','63']]:[])],'1fr 1fr 1fr 1fr',released+1)+(released===2?'<div class="dzSum">61 + 2 = 63 квартиры</div>':'')),note('В 09:00 обе квартиры были забронированы. Сверяем журнал снятия броней.'));
 const a=j?63:61,info=j?'10:00':'09:00';
 return stack(metrics(tile('Выгрузка отчёта',info),tile('Данные CRM','10:00',3),tile('Разница',j?'0':'+2',j?1:2)),panel(table([['Корпус','Отчёт','CRM','Разница'],['Северный',84,84,0],['Южный',a,63,63-a],['Западный',48,48,0]],'1.4fr 1fr 1fr 1fr',2,j?1:2)+'<div class="dzSum">'+(j?'Все три корпуса сверены на 10:00':'В отчёте на две квартиры меньше')+'</div>'),note(j?'Экономист подтвердил снятие обеих броней. В продажу возвращаются две квартиры.':'Сначала проверяем время обновления и историю броней по южному корпусу.',j?1:2))
},false);
D[30][1]='Почему не сходятся остатки квартир?';
})();



;(()=>{
const {V,O,A,s,pulse,q,e,span,set,px,alpha,style,path,clamp,tabs,tab,lower,caption}=window.r9,D=window.scriptData;
function wrap(n,fn){
 let ref=V[n];V[n]={...ref,tick(r,t){ref.tick(r,t);fn(r,t)}}
}
D[2][1]='Где проверить риск потерь?';
D[4][1]='Что не вошло в цену окон?';D[4][5]='В примере на сверку уходит втрое меньше времени. Отдельно проверяем, сколько условий пропустил агент.';
D[6][1]='Где разместить площадку?';D[6][3]='Сдвигаем площадку на модели за пределы потока. Инженер проверит ветер по сезонам и свет в течение дня.';
D[7][5]='На год высвобождаем 30 млн ₽. Если выгода от этих денег не превысит 4 млн ₽, один этап обойдётся дешевле.';
D[10][1]='28 млн ₽ уже сэкономили?';D[10][5]='Экономию можно признать, когда закупщик подтвердит одинаковые условия, а финансист сверит оплату.';
D[12][1]='На какие письма может ответить бот?';
D[14][1]='Сколько времени техника ждёт?';
D[15][1]='Где остановить обшивку?';D[15][5]='В отдельном проекте в Берлине так оценили стоимость переделки одной перегородки, которой удалось избежать.';
D[16][1]='Где бригада рискует потерять смену?';
D[17][4]='18 из 30 домов';D[17][5]='Столько домов прошли обе проверки. Для передачи покупателю служба приёмки сверит остальные документы.';
D[21][3]='В туре он видит план, заходит в гостиную и смотрит во двор. После записи менеджер получает номер квартиры.';
D[22][4]='Проверить на одном типе';D[22][5]='Сравните долю записей на показ для одинаковых квартир с туром и без него.';
D[23][1]='Сколько стоит готовый кадр?';D[23][3]='До публикации редактор проверяет проём и вид из окна. После проверки добавляет пометку о виртуальной отделке.';
D[23][5]='Столько стоила генерация в одном проекте. Ранее кадр обходился в 50 €. К новой цене добавьте стоимость проверки и доработок.';
D[24][3]='После перестановки секций мойка оказывается над выводами. Перед заказом серии проверьте, где расположены трубы в каждой квартире.';
D[25][1]='Что бот решит без менеджера?';
D[26][1]='Когда покупатель узнает платёж?';
D[27][3]='Проверяйте вручную разговоры с отметками и без них. Считайте ложные тревоги и пропуски.';
D[28][4]='Обещание и встреча';D[28][5]='Перезвонить и записать на показ — разные задачи. В CRM отдельно фиксируют фактический визит.';
D[29][1]='Что дают ещё 20 записей на показ?';D[29][5]='При конверсии 5% ожидаем 700 тыс. ₽. В обоих сценариях из результата вычитаем затраты на систему.';
D[31][2]='Разбираем вопросы, которые выходят за лимит директора проекта или затрагивают несколько площадок.';
D[32][2]='Сравним три идеи по доступности данных, возможности проверить результат и цене ошибки.';
D[33][4]='Снижение цены на 180 тыс. ₽';D[33][5]='В примере эту сумму подтвердили по оплатам. Чтобы оценить чистый эффект, вычтите расходы на систему и проверку.';
D[34][2]='Проверяем закупки на 120 млн ₽. Запуск стоит 300 тыс. ₽, сопровождение и проверка — 25 тыс. ₽ в месяц.';
D[35][1]='Расширять ли пилот через 30 дней?';
wrap(4,(r,t)=>{
 q(r,'fqchip').textContent=t<6.12?'2 файла':t<14.06?'1 расхождение':'60 → 20 мин';
 if(t>14.27){q(r,'fq3status>div:last-child strong').textContent='Запрос готов к проверке';q(r,'fq3status>div:last-child small').textContent='Закупщику осталось согласовать письмо поставщику.'}
 else{q(r,'fq3status>div:last-child strong').textContent='В цене нет доставки';q(r,'fq3status>div:last-child small').textContent='Агент готовит запрос тарифа на доставку до объекта.'}
});
wrap(5,(r,t)=>{
 let a=q(r,'plMap');a.style.transformOrigin='50% 50%';
 let k=pulse(t,.3,4.2,12.9,17),v=pulse(t,4.25,8.35,11,15.9);
 a.style.transform='scale('+(1.025+.075*k)+') translate('+px(51*k-70*v)+',0) rotate('+((v-k)*3)+'deg)';
 set(r,'plTitle',t<4.88?'Две записи с одним адресом':t<11?'Сравнение участков':'Сверка с документами');
 if(t>4.9&&t<11)set(r,'plNote','<b>Участок А ближе к воде</b><span>Проверить координаты до оценки риска подтопления.</span>')
});
wrap(7,(r,t)=>{
 let a=pulse(t,5.62,7.23,11.31,13.07),f=pulse(t,0,6,16,20);
 q(r,'plOrbit').style.transform='translate('+px(a*54)+','+px(-9-3*f+6*a)+') scale('+(1.029+.017*f+.036*a)+') rotate('+(.017*Math.sin(.31*t))+'rad)';
 let h=q(r,'rRoute');h.style.left='609px';h.style.top='24px';h.textContent=t<6.2?'60 домов':t<12.5?'Первые 30 домов':'30 + 30 домов'});
wrap(8,(r,t)=>{let title=q(r,'rName span');if(t<3.16||t>=15.95){title.textContent='ВЫГРУЗКА ИЗ CRM';q(r,'rName b').textContent='24 студии'}});
wrap(10,(r,t)=>{q(r,'fqsheet').style.transform='none';q(r,'fq11summary>div>span').style.color='#2c536a';q(r,'fq11summary>div>span').textContent=t>11.14?'Нашли все три ошибки':'Ошибки в тестовой смете'});
wrap(12,(r,t)=>{let a=q(r,'fWire');if(a)a.style.display='none';q(r,'fq13push').style.transform='translateY('+px(-7*(1-Number(q(r,'fq13push').style.opacity)))+')';e(r,'fq13line').forEach((el,i)=>{let v=pulse(t,[3.32,9.25,13.98][i],[3.75,9.62,14.54][i],[5.3,10.22,18.16][i],[5.95,10.74,18.8][i]);el.style.boxShadow='inset '+px(v*7)+' 0 '+(i===2?'#dd8819':'#00a47c')})});
wrap(14,(r,t)=>{let u=pulse(t,7.3,9.6,13.68,18.88);q(r,'bsview').style.transform='scale('+(1.005+u*.068)+')';q(r,'bsview').style.transformOrigin='28% 60%';q(r,'mEvent').style.top='77px';});
wrap(15,(r,t)=>{q(r,'mAngle').style.transformOrigin='69% 67%';q(r,'mAngle').style.transform='scale('+(1+.125*pulse(t,10.44,12.37,15.8,17.92))+')'});
wrap(16,(r,t)=>{let c=q(r,'bsrep');c.style.transform='translateX('+px((1-Number(c.style.opacity))*20)+')';e(r,'bstrow').forEach((row,i)=>{row.style.setProperty('--bs-clr',i===2?'#df8721':'#009c89')});q(r,'bsdecision span').textContent='Сверить три квартиры и при необходимости перенести выход бригады.';e(r,'mHouses i').forEach((a,i)=>{if(i>4)a.textContent=i+1})});
wrap(17,(r,t)=>{let z=pulse(t,0,9,15,18);q(r,'plOrbit').style.transform='translate('+px(288+9*z)+',32px) scale('+(1.104+.037*z)+') rotate('+(.018*Math.sin(.39*t))+'rad)';q(r,'plNext').textContent=t<3?'Сверяем список домов':t<7?'7 домов ещё строятся':t<11?'5 домов без акта на воду':'18 прошли обе проверки';q(r,'plLedger small').textContent=t<3?'Сверяем с графиком':'7 ещё строятся';q(r,'plLedger>div:nth-child(5)').lastChild.nodeValue='Нет акта на воду'});
V[23]={duration:23,html:()=>'<div class="rTour">'+span(4,i=>'<div class="kPhoto" style="background-image:url('+A('rooms')+');background-position:'+(i%2?'right':'left')+' '+(i<2?'top':'bottom')+'"></div>')+'<div class="kEdge"></div><div class="kCheck"><i></i><i></i></div>'+lower+tabs(['Исходник','Дуб','Классика','Лофт','Сверка'])+'<div class="kTag rg">Виртуальная отделка</div></div>',tick:(r,t)=>{
 let seq=[s(t,2.38,4.34),s(t,6.31,8.32),s(t,10.28,12.32)],end=s(t,18.11,21.5),verify=pulse(t,14.42,15.39,21.06,22.17);
 let active=0,edge=0;
 e(r,'kPhoto').forEach((a,i)=>{
  let w=i?seq[i-1]:1;
  let front=i?end:0;
  a.style.clipPath='inset(0 '+px(177.5+940*(1-w))+' 0 '+px(178+940*front)+')';
  if(i&&w>.5)active=i;
  if(w>0&&w<1)edge=w
 });
 if(end>.001&&end<.999)edge=end;
 style(r,'kEdge',{transform:'translateX('+px(edge*940)+')',opacity:edge>0?1:0});
 alpha(r,'kCheck',verify);alpha(r,'kTag',(1-end)*s(t,2.61,3.8)*(1-verify));
 tab(r,s(t,2.88,3.68)+s(t,6.98,7.66)+s(t,10.94,11.67)+s(t,14.42,15.15)-4*s(t,21.48,22.15));
 caption(r,t,[[0,'ОТДЕЛЬНЫЙ ПРИМЕР','Фото до ремонта'],[3.29,'ВАРИАНТ 1','Светлый дуб'],[7.27,'ВАРИАНТ 2','Неоклассика'],[11.32,'ВАРИАНТ 3','Лофт'],[14.91,'КОНТУР С ИСХОДНОГО ФОТО','Сверяем раму'],[18.12,'СЛЕВА ИСХОДНЫЙ КАДР','Сравниваем проём'],[21.58,'ОТДЕЛЬНЫЙ ПРИМЕР','Фото до ремонта']])
}};
wrap(25,(r,t)=>{
 let k=pulse(t,5.35,6.05,8.83,9.54);q(r,'fApt').style.transform='translateX('+px((1-k)*16)+')';
 if(k>.01){let h=q(r,'fPhoto');if(!q(h,'rWorld'))h.insertAdjacentHTML('afterbegin','<div class="rWorld"></div>');
 let m=window.r9.camera(-.24+.38*s(t,5,9),.145,48,-3,19.5,-14,845,940,720);window.r9.showworld(h,m,t,.17,1,1)}
 q(r,'cmSHead').innerHTML='Что решает бот';q(r,'fApt>span').innerHTML='Кухня-гостиная<br>и спальня';});
wrap(26,(r,t)=>{
 let u=s(t,4.6,5.51);q(r,"cmLoanBody circle:first-child").style.stroke=u<.3?"#8daebf":"#d69b51";q(r,'cmCircle').setAttribute('stroke-dasharray',(80*u)+' 100');
 let v=s(t,15.18,16.31);q(r,'fLoan i').style.width=20*v+'%';q(r,'fLoan b').style.width=80*v+'%';
 e(r,'cmCalcRow').forEach((a,i)=>a.style.opacity=s(t,[4.44,4.95,8.83,10.65][i],[4.92,5.43,9.28,11.2][i]));
});
})();


;
(()=>{
const $=s=>document.getElementById(s), main=$('stage'), content=$('scene'), asset=window.asset, data=window.scriptData;
const total=data.length-1, pad=n=>String(n).padStart(2,'0');
let idx=0,anim=null,frame=null,epoch=0,cycle=0,hidden=0,prev=0,mode=0;
const chapter=$('chapter'), nature=$('nature');
let viewRotated=false,rotateFallback=false;
main.style.setProperty('--arch','url("'+new URL(asset('arch'),document.baseURI).href+'")');
main.style.setProperty('--village','url('+new URL(asset('village'),document.baseURI).href+')');
function resize(){
 viewRotated=!!(rotateFallback||document.fullscreenElement||document.webkitFullscreenElement)&&innerHeight>innerWidth;
 const k=viewRotated?Math.min(innerHeight/1600,innerWidth/900):Math.min(innerWidth/1600,innerHeight/900);
 main.style.transform='translate(-50%,-50%) rotate('+(viewRotated?90:0)+'deg) scale('+k+')';
 const extra=Math.min(2.2,Math.max(1,1/k*.74));
 $('control').style.transformOrigin='right bottom';$('control').style.transform='scale('+extra+')';
 $('rail').style.width=(1265-(extra-1)*196)+'px';
}
resize();addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);
const num=()=>Number((location.hash.match(/^#(?:s-)?(\d{1,2})$/)||[])[1])||1;
const tidy=s=>s.replace(/(^|\s)(в|и|на|у|с|к|по|из|за|от|о|а|до|для|со|во|об|или|не|но|при|ещё) /gi,'$1$2\u00a0').replace(/(\d) (?=(?:млн|тыс|\d{3}\b|₽|€|мм|мин|см))/g,'$1\u00a0').replace(/(млн|тыс\.) (?=[₽€])/g,'$1\u00a0').replace(/№ /g,'№\u00a0');
function fit(){
 const n=document.querySelector('.copyPanel');if(!n)return;
 n.classList.remove('dense','den2');n.style.justifyContent='flex-start';
 if(n.scrollHeight>n.clientHeight+1)n.classList.add('dense');
 if(n.scrollHeight>n.clientHeight+1)n.classList.add('den2');
 n.style.justifyContent='';
}
const author='<div class="author">Роман Исаев<span>Основатель ИИ41</span></div>';
const poster=()=>`<div id="speaker"><svg viewBox="0 0 800 1202" role="img" aria-label="Роман Исаев с микрофоном"><defs><clipPath id="silhouette"><path d="M56 1048 50 919Q40 879 49 728L56 635Q79 549 133 494Q164 461 205 462Q242 450 294 443L310 421Q313 377 321 366L333 365L319 358L321 332L312 303L306 280L317 287L304 265L316 270L306 250L317 257L318 246L329 244L345 221Q360 131 450 119Q505 115 550 126Q589 132 619 168Q641 184 646 217L642 231L630 239L622 268L616 294L602 314L596 337L590 379L588 396Q634 399 622 485L625 498L606 507L600 516L596 613Q627 623 619 650L614 652L596 645L594 652L594 666L574 666L574 659L557 668L598 668L598 654L608 655L614 669Q636 677 622 703L626 728Q642 845 625 976L606 1130L475 1176L188 1103Z"/></clipPath></defs><image href="${asset('portrait')}" x="0" y="0" width="800" height="1202" clip-path="url(#silhouette)"/></svg></div>`;
const isBoard=n=>[2,3,18,31,32,33,34,35].includes(n);
const isCine=n=>[6,7,15,17,19,20,21,22,23,24].includes(n);
function mount(){
 if(anim.dispose&&frame)anim.dispose(frame);
 frame=document.createElement('div');frame.className='vis';frame.innerHTML=anim.html();
 (idx===1||idx===total?$('coverArt'):$('windowFrame')).replaceChildren(frame);
}
function paint(t){
 anim.tick?.(frame,t);
 const d=anim.duration, f=Math.min(1,Math.max(0,(d-t)/.56)),start=cycle>0?Math.min(1,t/.4):1;
 main.style.setProperty('--reading',(18+80*t/d)+'%');
 frame.style.opacity=([1,19,21,36].includes(idx))?1:.86+.14*Math.min(f,start);
}
function go(n,update=true){
 n=Math.max(1,Math.min(total,n));if(n===idx)return;
 if(anim?.dispose&&frame)anim.dispose(frame);
 $('coverArt').replaceChildren(); idx=n;frame=null;prev=0;cycle=0;anim=null;
 const [ch,title,issue,action,value,meaning,ref]=data[n];
 main.className=n===1?'book cover':n===total?'book last':isBoard(n)?'board':isCine(n)?'cinema':'insight';
 chapter.textContent=ch;
 nature.textContent=ref||'';
 $('steps').innerHTML='<b>'+pad(n)+'</b>  /  '+total;
 $('position').style.width=(n*100/total)+'%';
 $('back').disabled=n===1;$('next').disabled=n===total;
 if(update&&num()!==n)try{history.replaceState(null,'','#s-'+n)}catch{location.hash='s-'+n}
 if(n===1)content.innerHTML=poster()+'<div class="front">'+author+'<h1>Бетон, деньги<br>и нейросети</h1><div class="subtitle">Новая экономика<br>девелопмента</div></div>';
 else if(n===total)content.innerHTML='<div class="front"><h1>Какую закупку<br>проверим первой?</h1><div class="subtitle"><div><i>01</i>Завтра выберите один тип закупок.</div><div><i>02</i>Назначьте закупщика и финансиста.</div><div><i>03</i>Через 30 дней сверьте эффект с оплатами.</div></div></div><div id="endcard"><img src="'+asset('contact')+'" alt="QR-код сайта ii41.ru"><b>ii41.ru</b><span>Сайт ИИ41 · Роман Исаев</span></div>';
 else {
  if(isBoard(n))content.innerHTML='<div class="boardHead"><h1>'+tidy(title)+'</h1><p>'+tidy(issue)+'</p></div><div id="windowFrame"></div><div class="boardTake"><b>'+value+'</b><span>'+tidy(meaning)+'</span></div>';
  else content.innerHTML='<div class="copyPanel"><h1>'+tidy(title)+'</h1><p>'+tidy(issue)+'</p><p>'+tidy(action)+'</p><div class="takeaway"><strong>'+value+'</strong><span>'+tidy(meaning)+'</span></div></div><div id="windowFrame"></div>';
  anim=window.Visuals[n];mount();paint(0);fit();
 }
 if(n===1||n===total){anim=window.Visuals[n];mount();paint(0)}
 main.dataset.slide=n;fit();
 epoch=performance.now();
}
function loop(now){
 requestAnimationFrame(loop);
 if(hidden||!anim||now<prev+14)return;prev=now;
 let t=Math.max(0,(now-epoch)*.001);
 if(t>=anim.duration){epoch=now;cycle++;t=0}
 paint(t)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hidden=performance.now();else if(hidden){epoch+=performance.now()-hidden;hidden=0}});
function full(){
 let d=document,m=d.documentElement,enter=m.requestFullscreen||m.webkitRequestFullscreen,exit=d.exitFullscreen||d.webkitExitFullscreen;
 if(rotateFallback){rotateFallback=false;fschange();return}
 if(d.fullscreenElement||d.webkitFullscreenElement){exit?.call(d);return}
 if(enter){let res=enter.call(m);res?.catch(()=>{rotateFallback=true;fschange()})}else{rotateFallback=true;fschange()}
}
function fschange(){
 const active=!!(rotateFallback||document.fullscreenElement||document.webkitFullscreenElement);
 $('full').setAttribute('aria-label',active?'Выйти из полноэкранного режима':'Полный экран');
 $('full').querySelector('path').setAttribute('d',active?'M9 4v5H4 M20 9h-5V4 M15 20v-5h5 M4 15h5v5':'M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5');
 resize()
}
document.addEventListener('fullscreenchange',fschange);document.addEventListener('webkitfullscreenchange',fschange);
$('full').onclick=full;$('next').onclick=()=>go(idx+1);$('back').onclick=()=>go(idx-1);
addEventListener('hashchange',()=>go(num(),false));
addEventListener('keydown',ev=>{
 if(ev.altKey||ev.metaKey||ev.ctrlKey)return;
 const k=ev.key; if(k==='Escape'&&rotateFallback){rotateFallback=false;fschange()}
 if(k==='Enter'&&ev.target.closest?.('button'))return;
 if(['ArrowRight','PageDown','ArrowDown',' ','Enter'].includes(k)){ev.preventDefault();if(!ev.repeat)go(idx+1)}
 if(['ArrowLeft','PageUp','ArrowUp','Backspace'].includes(k)){ev.preventDefault();if(!ev.repeat)go(idx-1)}
 if(['f','F','а','А'].includes(k)&&!ev.repeat){ev.preventDefault();full()}
});
let down;
main.addEventListener('pointerdown',e=>{down=e.target.closest('nav')||!e.isPrimary||e.button!==0?null:{x:e.clientX,y:e.clientY}});
main.addEventListener('pointercancel',()=>{down=null});
main.addEventListener('pointerup',e=>{
 if(!down||e.target.closest('nav')||!e.isPrimary)return;
 let dx=e.clientX-down.x,dy=e.clientY-down.y;down=null;
 if(viewRotated)[dx,dy]=[dy,-dx];
 if(Math.abs(dx)>34&&Math.abs(dx)>Math.abs(dy))go(idx+(dx<0?1:-1));
 else if(Math.abs(dx)<12&&Math.abs(dy)<12){const r=main.getBoundingClientRect();go(idx+((viewRotated?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width)<.21?-1:1))}
});
go(num(),false);requestAnimationFrame(loop);
document.fonts.ready.then(fit);
let keys=['portrait','arch','village','clash0','sites','work','loader','district','loft','flat','office','blank','empty','graphite','rooms','apt','install0','install1','contact'];
const preloaded=[];function preload(){if(!keys.length)return;let p=new Image();preloaded.push(p);p.onload=p.onerror=preload;p.fetchPriority='low';p.src=asset(keys.shift())}
const assetSlide=[1,6,7,9,14,14,14,17,21,22,22,22,22,22,23,24,24,24,36];
const priorities=new Map(keys.map((key,i)=>[key,assetSlide[i]]));
const dist=k=>Math.abs(idx-priorities.get(k))+(priorities.get(k)<idx?3:0);
keys.sort((a,b)=>dist(a)-dist(b));
if(!navigator.connection?.saveData||window.inlineAssets)for(let j=0;j<3;j++)preload();

})();
