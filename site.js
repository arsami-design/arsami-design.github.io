/* All words of the site. Every line has a Russian and an English version. */
const T={ru:{menu:'Меню',close:'Закрыть',home:'Главная',portfolio:'Портфолио',services:'Услуги и стоимость',about:'Обо мне',contact:'Контакты',start:'Обсудить проект',view:'Смотреть портфолио',
 abouth:'Обо мне',
 contacth:'Расскажите, что хотите создать',contactp:'Напишите в двух словах, что вам нужно, для чего и к какому сроку.',soon:'Скоро',all:'Все',feat:'Избранное',more:'Все проекты',wabout:'О проекте',back:'На главную',
 wtry:'Попробовать бота',wagain:'Показать ещё раз',botname:'Telegram-ассистент',wtype:'Тип проекта',wtask:'Задача',widea:'Идея',wrole:'Моя роль',wout:'Результат',wby:'Инструменты',wnext:'Следующая работа',src:'Исходное фото товара',was:'До',now:'После',prev:'Предыдущее',next:'Следующее',
 workp:'Выберите, что хотите посмотреть.',onreq:'Стоимость по запросу',choose:'Выбрать пакет',term:'Срок —',sample:'Пример проекта',
 fwhat:'Что нужно',funsure:'Пока не знаю',fidea:'О проекте',fideap:'Что хотите создать и для чего',fwhen:'К какому сроку',fwhenp:'Например, к 15 марта',sendtg:'Отправить в Telegram',sendmail:'Отправить на email',
 ferr:'Напишите пару слов о проекте, чтобы я поняла, что вам нужно.',fok:'Открываю чат с готовым текстом. Остаётся нажать «Отправить». Если текст не появился, просто вставьте его: он уже скопирован.',fokm:'Открываю письмо с готовым текстом. Остаётся нажать «Отправить». Если письмо не открылось, вставьте текст сами: он уже скопирован.',fhello:'Здравствуйте, Амина! Хочу обсудить проект.'},
en:{menu:'Menu',close:'Close',home:'Home',portfolio:'Portfolio',services:'Services & Pricing',about:'About',contact:'Contact',start:'Start a project',view:'View portfolio',
 abouth:'About me',
 contacth:'Tell me what you want to make',contactp:'Write a few words about what you need, what it is for and when you need it.',soon:'Coming soon',all:'All',feat:'Featured',more:'View All Projects',wabout:'About the project',back:'Home',
 wtry:'Try the bot',wagain:'Play again',botname:'Telegram assistant',wtype:'Project type',wtask:'The task',widea:'The idea',wrole:'My role',wout:'Result',wby:'Tools',wnext:'Next work',src:'Original product photo',was:'Before',now:'After',prev:'Previous',next:'Next',
 workp:'Choose what you would like to see.',onreq:'Price on request',choose:'Choose package',term:'Ready in',sample:'Example project',
 fwhat:'What you need',funsure:'Not sure yet',fidea:'About the project',fideap:'What you want to make and what it is for',fwhen:'When you need it',fwhenp:'For example, by 15 March',sendtg:'Send in Telegram',sendmail:'Send by email',
 ferr:'Please write a few words about the project so I know what you need.',fok:'Opening the chat with your text ready. Just press Send. If the text is not there, paste it: it is already copied.',fokm:'Opening an email with your text ready. Just press Send. If it did not open, paste the text yourself: it is already copied.',fhello:'Hello Amina! I would like to discuss a project.'}};
/* first screen, under the name */
const INTRO={ru:'Я Амина — дизайнер и AI-креатор, основательница ARSAMI DESIGN.\nСоздаю изображения, видео и графический дизайн для брендов и авторских проектов.',
en:'I’m Amina, a designer and AI creator, the founder of ARSAMI DESIGN.\nI create images, videos and graphic design for brands and independent projects.'};
/* about: one line per paragraph */
const ABOUT={ru:['Я Амина — дизайнер и AI-креатор, основательница ARSAMI DESIGN. Соединяю графический дизайн и возможности ИИ, чтобы создавать проекты с характером.',
'Жизнь в разных странах сформировала мой взгляд на эстетику. В нём есть влияние разных культур, языков и людей, с которыми меня свела жизнь. Этот опыт помогает свободнее сочетать идеи и находить решения за пределами привычного.',
'Работаю с вами лично — от первой идеи до готового результата.'],
en:['I’m Amina, a designer and AI creator, the founder of ARSAMI DESIGN. I bring graphic design and AI together to create projects with character.',
'Living in different countries shaped how I see beauty. It carries the influence of different cultures, languages and the people life has brought me together with. That experience helps me combine ideas more freely and find solutions beyond the usual.',
'I work with you personally, from the first idea to the finished result.']};
/* the scroll: name and its line */
const STEPS={ru:[
['Графический дизайн','Фирменные материалы, печатная продукция и цифровой дизайн для брендов, мероприятий и авторских проектов.'],
['AI-фотография','Создаю изображения с вашим продуктом или с нуля по идее — от предметных кадров до концептуальных фотосессий.'],
['Видео','Разрабатываю концепцию и создаю AI-видео — с продуманной эстетикой и вниманием к каждому кадру.'],
['Визуальные пакеты для соцсетей','Серия изображений и AI-видео в едином стиле — с вашим продуктом или на основе выбранной концепции.'],
['Сайты','Создаю сайты с продуманной структурой и выразительным дизайном — чтобы представить вас и ваш проект.'],
['Боты','Создаю ботов, которые отвечают на вопросы и принимают заявки в Telegram и Instagram даже ночью.']],
en:[
['Graphic design','Brand materials, print and digital design for brands, events and independent projects.'],
['AI photography','I create images with your product or from scratch, from product shots to conceptual photo shoots.'],
['Video','I develop the concept and create AI videos with a considered look and attention to every frame.'],
['Visual packages for social media','A series of images and AI videos in one style, with your product or based on a concept you choose.'],
['Websites','I create websites with a clear structure and expressive design to present you and your project.'],
['Bots','I create bots that answer questions and take requests in Telegram and Instagram, even at night.']]};
/* the portfolio page: kinds of work. The works themselves are in works.js, the pictures and films in the folder works */
const KINDS={ru:['Графический дизайн','AI-фотография','Видео','Сайты','Чат-боты','Тексты'],en:['Graphic Design','AI Photography','Video','Websites','Chatbots','Copywriting']},DIR='works/';

/* where people can reach me */
const ME={instagram:'arsami_design',telegram:'arsami_design',mail:'arsami.designs@gmail.com',bot:'https://t.me/arsami_assist_bot'};

/* the Telegram bot shown on a phone. The talk itself is always in Russian, like the real bot. live: with links and movement; otherwise a still picture for the cover */
const BOTSAYS=['Добро пожаловать в ARSAMI DESIGN!','Я — виртуальный ассистент Амины, дизайнера и AI‑креатора.','Здесь вы можете познакомиться с услугами, посмотреть работы, узнать стоимость и оставить заявку на проект.','С чего начнём?'],BOTKEYS=['Услуги','Стоимость','Портфолио','Обсудить проект','Написать Амине'];
const phone=live=>`<div class="phone${live?'':' still'}" lang="ru"${live?'':' aria-hidden="true"'}><div class="screen">
<div class="pbar" aria-hidden="true"><b>9:41</b><i></i><svg viewBox="0 0 66 14"><path d="M1 9h3v4H1zM6 7h3v6H6zM11 4h3v9h-3zM16 1h3v12h-3z"/><path d="M32 3.2c2.700 0 5.200 1 7.100 2.800l1.200-1.300A12 12 0 0 0 32 1.400a12 12 0 0 0-8.300 3.300l1.200 1.300A10.200 10.200 0 0 1 32 3.200zm0 4.100c1.600 0 3 .6 4.100 1.600l1.300-1.300A7.800 7.800 0 0 0 32 5.500c-2.100 0-4 .8-5.400 2.100l1.300 1.300A6 6 0 0 1 32 7.300zM30 10.600a2.900 2.900 0 0 1 4 0l-2 2.100z"/><rect x="44.500" y="1.500" width="18" height="11" rx="3.200" fill="none" stroke="currentColor" opacity=".45"/><rect x="46.200" y="3.200" width="14.600" height="7.600" rx="1.800"/><path d="M64 5v4c.9-.3 1.500-1.100 1.500-2S64.900 5.300 64 5z" opacity=".45"/></svg></div>
<div class="ptop"><svg viewBox="0 0 12 20" aria-hidden="true"><path d="M10 2 2 10l8 8" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg><p><b>ARSAMI ASSIST</b><span><em>бот</em><em>печатает…</em></span></p><i aria-hidden="true">A</i></div>
<div class="chat"><small class="on">Сегодня</small><div class="msg mine">/start<time>9:41 <svg viewBox="0 0 16 10" aria-hidden="true"><path d="m1 5.500 3 3L10.500 1.500M7 8l.6.500L14.500 1.500" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linecap="round" stroke-linejoin="round"/></svg></time></div>
<div class="talk"><div class="dots" aria-hidden="true"><i></i><i></i><i></i></div><div class="msg">${BOTSAYS.map(x=>`<p>${x}</p>`).join('')}<time>9:41</time></div><div class="keys">${BOTKEYS.map(k=>live?`<a href="${ME.bot}" target="_blank" rel="noopener">${k}</a>`:`<span>${k}</span>`).join('')}</div></div></div>
<div class="pin" aria-hidden="true"><b><i></i>Меню</b><span>Сообщение</span><svg viewBox="0 0 20 24"><rect x="6.500" y="1.500" width="7" height="13" rx="3.500" fill="none" stroke="currentColor" stroke-width="1.700"/><path d="M2.500 11a7.500 7.500 0 0 0 15 0M10 18.500V22" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg></div><u aria-hidden="true"></u></div></div>`;
/* the talk: /start, the bot is typing, the message, then the buttons one by one */
let talkTimers=[];
function talk(p){talkTimers.forEach(clearTimeout);const mine=p.querySelector('.mine'),msg=p.querySelector('.talk .msg'),keys=[...p.querySelectorAll('.keys>*')],all=[mine,msg,...keys];
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){all.forEach(e=>e.classList.add('on'));return}
 all.forEach(e=>e.classList.remove('on'));p.classList.remove('typing');const at=(ms,f)=>talkTimers.push(setTimeout(f,ms));
 at(600,()=>mine.classList.add('on'));at(1300,()=>p.classList.add('typing'));at(3100,()=>{p.classList.remove('typing');msg.classList.add('on')});keys.forEach((k,i)=>at(3900+i*260,()=>k.classList.add('on')))}

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store=(k,v)=>{try{if(v===undefined)return localStorage[k];localStorage[k]=v}catch(e){}};
let lang=location.hash==='#ru'||(!store('arsamiLang')&&/^ru/i.test(navigator.language))?'ru':store('arsamiLang')||'en',kind=-2;/* -2 featured, -1 all */
const L=x=>x[lang==='ru'?0:1],esc=x=>x.replace(/"/g,'&quot;'),tag=w=>L(LABEL[w.l]);
function works(){const t=T[lang],used=KINDS[lang].map((k,i)=>[k,i]).filter(k=>WORKS.some(w=>w.k.includes(k[1])));
 $('#kinds').innerHTML=[[t.feat,-2],[t.all,-1],...used].map(k=>`<button value="${k[1]}" aria-pressed="${k[1]===kind}">${k[0]}</button>`).join('');
 const feat=kind===-2,top=feat?FEATURED:FIRST[kind]||[],place=w=>(top.indexOf(w.id)+1)||99,list=WORKS.filter(w=>feat?top.includes(w.id):kind<0||w.k.includes(kind)).sort((a,b)=>place(a)-place(b)),src=(w,f)=>DIR+w.id+'/'+f;$('#works').className=feat?'feat':kind<0?'every':'';$('#more').hidden=!feat;$('#more').textContent=t.more+' →';
 $('#works').innerHTML=list.map((w,i)=>`<li class="${w.id==='cedric'?'first':(feat?['yudashkin','sharrini'].includes(w.id):w.half&&kind<0||kind===0&&top.includes(w.id))?'half':w.big&&(kind<0||w.id==='metalh')?'big':w.bot?'bot'+(kind<0?' wideone':''):''}"><a href="#/work/${w.id}"><figure>${w.id==='cedric'?[1,2,3,4,5].map(n=>`<img src="${src(w,'s'+n+'.jpg')}" alt="">`).join(''):w.bot?phone():`<img src="${src(w,w.cover||(w.film?'poster.jpg':'01.jpg'))}" alt="" loading="lazy">`}${w.film&&(w.k[0]===2||w.id==='podarok')?'<i aria-hidden="true"></i>':''}</figure><b>${L(w.t)}</b><span lang="en">${w.s}</span><small>${tag(w)}</small></a></li>`).join('');
 $$('#kinds button').forEach(b=>b.onclick=()=>{kind=+b.value;works();$(`#kinds [value="${kind}"]`).focus()})}
$('#more').onclick=()=>{kind=-1;works();$('#kinds').scrollIntoView();$('#kinds [value="-1"]').focus({preventScroll:true})};
/* one work: words first, then the film and the pictures */
function work(id){const t=T[lang],n=WORKS.findIndex(w=>w.id===id),w=WORKS[n],v=$('#v-work');if(!w){v.innerHTML='';return}
 const d=DIR+id+'/',next=WORKS[(n+1)%WORKS.length],pics=PICS[id]||[],row=(a,b)=>b?`<div><dt>${a}</dt><dd>${b}</dd></div>`:'';
 v.className='view'+(w.bot||w.film&&!pics.length?' film':'');
 const film=w.film?`<video controls playsinline preload="metadata" poster="${d}poster.jpg" width="${w.film[0]}" height="${w.film[1]}" style="--r:${w.film[0]/w.film[1]}" aria-label="${esc(L(w.t))}"><source src="${d}film.mp4" type="video/mp4"></video>`:'';
 v.innerHTML=`<div class="tell"><a class="back" href="#/portfolio">${t.portfolio}</a><h2 tabindex="-1">${L(w.t)}</h2><p class="lead" lang="en">${w.s}</p>${w.bot?`<a class="btn try" href="${ME.bot}" target="_blank" rel="noopener">${t.wtry} ↗</a>`:''}<dl>${w.rows?w.rows.map(r=>row(L(r[0]),Array.isArray(L(r[1]))?`<ul>${L(r[1]).map(x=>`<li>${x}</li>`).join('')}</ul>`:L(r[1]))).join(''):row(t.wtype,tag(w))+row(t.wabout,L(w.about))+row(t.wtask,L(w.task))+row(t.widea,L(w.idea))+row(t.wrole,L(w.role))+row(t.wby,w.by)+row(t.wout,L(w.out))}</dl>${w.note?`<p class="note">${L(w.note)}</p>`:''}${w.link?`<a class="btn" href="${d+w.link[0]}" target="_blank" rel="noopener">${w.link[lang==='ru'?1:2]}</a>`:''}</div>
 ${w.duo?'':film}
 ${w.bot?`<div class="demo">${phone(1)}<button class="again">${t.wagain}</button></div>`:''}
 ${pics.length?(b=>w.story?`<div class="pics story"><div class="r1">${b[0]}<div>${b[1]+b[2]}</div>${b[3]}</div><div class="r2">${b[4]}<div>${b[5]+b[6]}</div></div><div class="r3">${b[7]+b[8]}</div></div>`:(w.duo?`<div class="pics duo">${b.shift()+film}</div>`:'')+`<div class="pics${w.wide?' pairs':''}">${b.join('')}</div>`)(pics.map((p,i)=>{const c=w.cap&&w.cap[i+1];return `<button style="--r:${p[1]}"${w.wide&&w.wide.includes(i+1)?' class="wide"':''} aria-label="${esc(L(w.t))}, ${i+1} / ${pics.length}${c?', '+t[c]:''}"><img src="${d+p[0]}" alt="" loading="lazy">${c?`<span>${t[c]}</span>`:''}</button>`})):''}
 <div class="after"><a class="btn" href="#/project">${t.start}</a><a class="nextwork" href="#/work/${next.id}"><span>${t.wnext}</span><b>${L(next.t)}</b><i lang="en">${next.s}</i></a></div>`;
 $$('#v-work .pics button').forEach((b,i)=>b.onclick=()=>look(i));
 const p=v.querySelector('.phone');talkTimers.forEach(clearTimeout);if(p){v.querySelector('.again').onclick=()=>talk(p);const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();if(p.isConnected)talk(p)}},{threshold:.35});o.observe(p)}}
/* the pictures one by one, large */
const viewer=$('#viewer');let shot=0;
function look(i){const bs=$$('#v-work .pics button');if(!bs.length)return;shot=(i+bs.length)%bs.length;const c=bs[shot].querySelector('span');viewer.querySelector('img').src=bs[shot].querySelector('img').src;viewer.querySelector('img').alt=bs[shot].getAttribute('aria-label');viewer.querySelector('figcaption').textContent=(c?c.textContent+'  ':'')+(shot+1)+' / '+bs.length;if(!viewer.open)viewer.showModal()}
viewer.querySelector('.prev').onclick=()=>look(shot-1);viewer.querySelector('.next').onclick=()=>look(shot+1);viewer.querySelector('.shut').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer||e.target.tagName==='FIGURE')viewer.close()};viewer.onkeydown=e=>{if(e.key==='ArrowLeft')look(shot-1);if(e.key==='ArrowRight')look(shot+1)};viewer.onclose=()=>$$('#v-work .pics button')[shot]?.focus();
/* services and prices. Everything written there comes from prices.js */
const opened=new Set(),cost=x=>lang==='ru'?x.price:x.euro,money=(x,from=1)=>{const ru=lang==='ru',n=cost(x);if(!n)return T[lang].onreq;const d=String(n).replace(/\B(?=(\d{3})+$)/g,ru?'\u00a0':',');return(from?(ru?'от':'from')+'\u00a0':'')+(ru?d+'\u00a0₽':'€'+d)+(x.unit?' '+L(x.unit):'')};
const fold=(id,head,body)=>`<div class="fold rise${opened.has(id)?' shown':''}" data-fold="${id}"><h3><button aria-expanded="${opened.has(id)}" aria-controls="f-${id}">${head}</button></h3><div class="inside" id="f-${id}"><div>${body}</div></div></div>`;
function services(){const t=T[lang],P=PRICES,no=i=>`<i>0${i+1}</i>`,rates=l=>`<ul class="rates">${l.map(x=>`<li><div><b>${L(x.name)}</b>${x.text?`<p>${L(x.text)}</p>`:''}</div><strong${cost(x)?'':' class="req"'}>${money(x)}</strong>${x.time?`<span>${L(x.time)}</span>`:''}</li>`).join('')}</ul>`;
 $('#v-services h2').textContent=L(P.title);$('#v-services>p').textContent=L(P.intro);
 $('#list').innerHTML=P.list.map((s,i)=>{const min={...Object.fromEntries([['price',s.from],['euro',s.fromEuro]].map(([k,v])=>[k,v||Math.min(...(s.packs||s.items).filter(x=>x[k]).map(x=>x[k]))])),unit:s.unit},ask=`<a class="btn" href="#/project" data-pick="${i}">${t.start}</a>`,notes=s.notes.map(n=>`<p>${L(n)}</p>`).join('');
  return fold(s.id,`${no(i)}<b>${L(s.name)}</b><em>${money(min)}</em>`,s.packs?
  `<p class="about1">${L(s.about)}</p><ul class="packs">${s.packs.map(p=>`<li><h4>${p.name}</h4><strong>${money(p,0)}</strong>${[p.photos,p.videos].map(q=>`<p class="many"><b>${q[0]}</b>${q[lang==='ru'?1:2]}</p>`).join('')}${s.every.map(e=>`<p>${L(e)}</p>`).join('')}<p><span>${t.term}</span> ${L(p.time)}</p><a class="btn" href="#/project" data-pick="${i}" data-pack="${p.name}" aria-label="${t.choose} ${p.name}">${t.choose}</a></li>`).join('')}</ul><div class="two"><div class="notes">${notes}${ask}</div><div><small>${L(s.extra.label)}</small><h4>${L(s.extra.name)}</h4>${rates(s.extra.items)}</div></div>`:
  `<div class="two"><div class="notes"><p class="about1">${L(s.about)}</p>${notes}<div class="acts">${ask}${s.bot?`<a class="btn" href="${ME.bot}" target="_blank" rel="noopener">${t.wtry}</a>`:''}</div>${s.bot?`<a class="sample" href="#/work/assist">${t.sample}: ARSAMI ASSIST</a>`:''}</div>${rates(s.items)}</div>`)}).join('');
 $('#terms').innerHTML=`<h3 class="rise">${L(P.termsTitle)}</h3>`+P.terms.map((x,i)=>fold('t'+i,`${no(i)}<b>${L(x[0])}</b>`,x.slice(1).map(p=>`<p>${L(p)}</p>`).join(''))).join('');
 $('#final').innerHTML=`<h3>${L(P.endTitle)}</h3><p>${L(P.endText)}</p><a class="btn main" href="#/project">${t.start}</a>`;
 $$('#v-services .fold').forEach(f=>f.querySelector('button').onclick=e=>{const id=f.dataset.fold,on=!opened.has(id);on?opened.add(id):opened.delete(id);f.classList.toggle('shown',on);e.currentTarget.setAttribute('aria-expanded',on)});
 $$('#v-services .rise').forEach(e=>seen.observe(e))}
/* things appear softly the first time they are scrolled to */
const seen=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
/* the choices in the request. pack: the package chosen on the services page */
let pack='';
function picks(only){const on=only?[]:$$('#picks input').map(e=>e.checked);if(only)only.forEach(i=>on[i]=true);
 $('#picks').innerHTML=[...PRICES.list.map(s=>L(s.name)+(s.packs&&pack?': '+pack:'')),T[lang].funsure].map((s,i)=>`<label><input type="checkbox"${on[i]?' checked':''}><span>${s}</span></label>`).join('')}
function words(){const t=T[lang];document.documentElement.lang=lang;$$('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$$('[data-p]').forEach(e=>e.placeholder=t[e.dataset.p]);$$('[data-l]').forEach(e=>e.setAttribute('aria-label',t[e.dataset.l]));
 $('#intro').textContent=INTRO[lang];$('#aboutp').innerHTML=ABOUT[lang].map(p=>`<p>${p}</p>`).join('');$('#show').innerHTML=STEPS[lang].map(w=>`<section class="step"><div class="track"><div class="hold"><b>${w[0]}</b><p>${w[1]}</p></div></div></section>`).join('');
 $('#prices').innerHTML=[['#/portfolio',t.portfolio],['#/services',t.services],['#/project',t.start]].map(d=>`<li><a class="door" href="${d[0]}"><b>${d[1]}</b><i aria-hidden="true"></i></a></li>`).join('');
 services();works();if(document.body.dataset.view==='work')work(document.body.dataset.id);
 picks();$('#askerr').textContent=$('#askok').textContent='';
 $$('.links').forEach(u=>u.innerHTML=[['Instagram','https://www.instagram.com/'+ME.instagram+'/','@'+ME.instagram],['Telegram','https://t.me/'+ME.telegram,'@'+ME.telegram],['Email','mailto:'+ME.mail,ME.mail]].map((l,i)=>`<li><a href="${l[1]}"${i<2?' target="_blank" rel="noopener"':''}><span>${l[0]}</span><u>${l[2]}</u></a></li>`).join(''));
 $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.value===lang));dispatchEvent(new Event('resize'))}
$$('.lang button').forEach(b=>b.onclick=()=>{store('arsamiLang',lang=b.value);words()});
/* the request: puts the answers into one message and opens it in Telegram or in an email. The site itself stores and sends nothing */
$('#ask').onsubmit=e=>{e.preventDefault();const t=T[lang],f=e.target.elements,idea=f.idea.value.trim(),mail=e.submitter?.value==='mail';$('#askerr').textContent=idea?'':t.ferr;$('#askok').textContent='';if(!idea){f.idea.setAttribute('aria-invalid',true);f.idea.focus();return}
 const picks=$$('#picks input').filter(c=>c.checked).map(c=>c.nextElementSibling.textContent).join(', '),text=[t.fhello,'',...[[t.fwhat,picks],[t.fidea,idea],[t.fwhen,f.when.value.trim()]].filter(r=>r[1]).map(r=>r[0]+': '+r[1])].join('\n');
 navigator.clipboard?.writeText(text).catch(()=>{});$('#askok').textContent=mail?t.fokm:t.fok;
 if(mail)location.href=`mailto:${ME.mail}?subject=${encodeURIComponent('ARSAMI DESIGN')}&body=${encodeURIComponent(text)}`;else open(`https://t.me/${ME.telegram}?text=${encodeURIComponent(text)}`,'_blank','noopener')};
$('#ask').addEventListener('input',e=>{if(e.target.name==='idea'){$('#askerr').textContent='';e.target.removeAttribute('aria-invalid')}});
/* "request a quote" next to a service marks that service in the request */
/* a button on the services page brings its service or package into the request */
addEventListener('click',e=>{const a=e.target.closest('[data-pick]');if(!a)return;pack=a.dataset.pack||'';picks([+a.dataset.pick]);$('#askok').textContent=''});
/* the name always fills the same width, whatever the font */
const name=$('h1');function fit(){name.style.fontSize='100px';const w=document.createRange();w.selectNodeContents(name);const k=w.getBoundingClientRect().width/100,W=document.documentElement.clientWidth,small=W<760;if(k)name.style.fontSize=Math.min((small?W-2*name.getBoundingClientRect().left:W*.575)/k,innerHeight*(small?.3:.4))+'px'}
document.fonts.load("200 100px Unbounded",'ARSAMI').then(()=>{fit();dispatchEvent(new Event('resize'))});fit();addEventListener('resize',fit);document.fonts.ready.then(fit);
/* pages: #/portfolio, #/services and #/project open on their own; everything else is the home page */
const menu=$('#menu'),bar=()=>document.body.classList.toggle('in',!!document.body.dataset.view||scrollY>innerHeight*.5);let homeY=0,listY=0;
history.scrollRestoration='manual';
function route(){const h=location.hash,[view,id='']=h.startsWith('#/')?h.slice(2).split('/'):[''],old=document.body.dataset.view||'',was=document.body.dataset.id||'',real=view!=='work'||WORKS.some(w=>w.id===id),known=!real?'portfolio':view&&document.getElementById('v-'+view)?view:'';if(menu.open)menu.close();if(viewer.open)viewer.close();
 if(known!==old||id!==was){if(!old)homeY=lastY;if(old==='portfolio')listY=pageY;document.body.dataset.id=id;if(known==='work')work(id);else $('#v-work').innerHTML='';document.body.dataset.view=known;$('main').hidden=!!known;$$('.view').forEach(v=>v.hidden=v.id!=='v-'+known);dispatchEvent(new Event('resize'));scrollTo({top:known==='portfolio'&&old==='work'?listY:known?0:homeY,behavior:'instant'});pageY=scrollY;if(known)$('#v-'+known+' h2').focus({preventScroll:true})}
 if(!known&&/^#\w+$/.test(h)&&h!=='#ru'&&h!=='#en'){const e=document.getElementById(h.slice(1));if(e)e.scrollIntoView({behavior:old||h==='#contact'?'instant':'smooth',block:'start'})}
 if(h==='#/'&&!old)scrollTo({top:0});bar()}
let lastY=0,pageY=0;addEventListener('scroll',()=>{if(!document.body.dataset.view)lastY=scrollY;pageY=scrollY;bar()},{passive:true});
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;if(a.getAttribute('href')===location.hash){e.preventDefault();route()}else if(a.classList.contains('logo'))homeY=0});
$('.open').onclick=()=>menu.showModal();$('.shut').onclick=()=>menu.close();
addEventListener('hashchange',route);words();route();

