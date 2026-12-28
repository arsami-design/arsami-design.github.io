/* УСЛУГИ И СТОИМОСТЬ. Все цены сайта меняются только здесь.

   price: число в рублях для русской версии. 1500 на сайте станет «от 1 500 ₽».
   euro:  число в евро для английской версии. 20 станет «from €20». Сами друг в друга они не пересчитываются.
   Нет цены: будет «Стоимость по запросу» и «Price on request».
   unit:  добавка после цены, например «за слайд».
   time:  срок.
   Минимальная цена направления считается сама. Если нужна другая, она указана в from и fromEuro.
   Тексты идут парами: [русский, английский]. */
const PRICES={
title:['Услуги и стоимость','Services & Pricing'],
intro:['Каждый проект начинается с идеи. Выберите интересующее вас направление, чтобы познакомиться с услугами и ориентировочной стоимостью работы.','Every project begins with an idea. Choose the direction that interests you to see the services and approximate prices.'],

list:[
{id:'photo',name:['AI-фотография','AI photography'],
 about:['Создание рекламных изображений, предметная AI-фотография, fashion-кампании, визуализация продукции и контент для социальных сетей.','Advertising images, AI product photography, fashion campaigns, product visualisation and content for social media.'],
 items:[
  {name:['1 изображение','1 image'],price:1500,euro:20,time:['1–2 рабочих дня','1–2 working days']},
  {name:['5 изображений','5 images'],price:5000,euro:70,time:['2–3 рабочих дня','2–3 working days']},
  {name:['10 изображений','10 images'],price:9000,euro:120,time:['3–5 рабочих дней','3–5 working days']},
  {name:['15 изображений','15 images'],price:13000,euro:170,time:['5–7 рабочих дней','5–7 working days']}],
 notes:[['В стоимость входят разработка визуального направления, генерация, отбор и обработка изображений.','Includes the visual direction, generation, selection and retouching of the images.']]},

{id:'video',name:['AI-видео','AI video'],
 about:['Создание рекламных видео, визуальных историй, видеоприглашений и анимации с использованием AI-инструментов.','Advertising videos, visual stories, video invitations and animation made with AI tools.'],
 items:[
  {name:['Анимация и монтаж готовых материалов','Animation and editing of ready materials'],price:4000,euro:55,time:['2–3 рабочих дня','2–3 working days']},
  {name:['Индивидуальное видеоприглашение','Personal video invitation'],price:10000,euro:130,time:['3–5 рабочих дней','3–5 working days']},
  {name:['Создание AI-видео с нуля','AI video from scratch'],price:13000,euro:170,time:['от 5 рабочих дней','from 5 working days']}],
 notes:[['Разработка концепции, сценария, генерация визуальных материалов, анимация, монтаж и звуковое оформление в зависимости от задачи.','Concept, script, generation of visuals, animation, editing and sound, depending on the task.'],
  ['Стоимость сценарных и сложных рекламных проектов рассчитывается индивидуально.','Scripted and complex advertising projects are priced individually.']]},

{id:'packs',name:['Визуальные пакеты для соцсетей','Visual packages for social media'],
 about:['Готовые серии визуального контента для брендов, коллекций, новых продуктов и рекламных кампаний в единой стилистике.','Ready series of visual content in one style for brands, collections, new products and advertising campaigns.'],
 packs:[
  {name:'MINI',price:8000,euro:110,photos:['5','AI-фотографий','AI photos'],videos:['1','мини AI-видео','mini AI video'],time:['3–5 рабочих дней','3–5 working days']},
  {name:'STANDARD',price:15000,euro:190,photos:['10','AI-фотографий','AI photos'],videos:['2','мини AI-видео','mini AI videos'],time:['5–7 рабочих дней','5–7 working days']},
  {name:'SIGNATURE',price:22000,euro:270,photos:['15','AI-фотографий','AI photos'],videos:['3','мини AI-видео','mini AI videos'],time:['7–10 рабочих дней','7–10 working days']}],
 every:[['Единое визуальное направление','One visual direction'],['2 раунда правок','2 rounds of changes']],
 notes:[['Мини AI-видео — вертикальные видео продолжительностью 10–15 секунд, состоящие из 2–3 связанных кадров на основе изображений из пакета.','Mini AI videos are vertical videos of 10–15 seconds made of 2–3 connected shots based on the images in the package.'],
  ['Все материалы передаются в готовом для публикации формате. Ведение социальных сетей и размещение контента в стоимость не входят.','All materials are delivered ready to publish. Managing social media and posting the content are not included.'],
  ['Сценарные Reels и рекламные видеоролики рассчитываются отдельно.','Scripted Reels and advertising videos are priced separately.']],
 extra:{label:['Дополнительная услуга','Additional service'],name:['Разработка контент-плана','Content plan'],items:[
  {name:['7 дней','7 days'],price:3000,euro:40},
  {name:['14 дней','14 days'],price:5000,euro:65},
  {name:['30 дней','30 days'],price:9000,euro:115}]}},

{id:'design',from:2000,fromEuro:30,unit:['за макет','per layout'],name:['Графический дизайн','Graphic design'],
 about:['Разработка печатных и цифровых материалов для брендов, бизнеса, мероприятий и культурных проектов.','Printed and digital materials for brands, businesses, events and cultural projects.'],
 items:[
  {name:['Печатные и цифровые материалы','Printed and digital materials'],text:['Афиши, постеры, рекламные баннеры, приглашения, закладки, листовки и наклейки.','Playbills, posters, advertising banners, invitations, bookmarks, flyers and stickers.'],price:2000,euro:30,time:['1–3 рабочих дня','1–3 working days']},
  {name:['Дизайн меню и прайс-листов','Menu and price list design'],price:2000,euro:30,time:['2–5 рабочих дней','2–5 working days']},
  {name:['Дизайн презентаций','Presentation design'],price:500,euro:8,unit:['за слайд','per slide'],time:['от 2 рабочих дней','from 2 working days']},
  {name:['Развитие фирменного стиля на основе существующего логотипа','Developing a visual identity from an existing logo']},
  {name:['Допечатная подготовка макетов','Preparing layouts for print'],text:['Подготовка файлов в соответствии с техническими требованиями типографии, настройка вылетов, цветовых профилей и контуров реза.','Preparing files to the printer’s technical requirements, setting up bleeds, colour profiles and cut lines.']}],
 notes:[]},

{id:'sites',name:['Разработка сайтов','Website development'],
 about:['Создание и редизайн современных сайтов, разработка структуры, визуальной концепции и адаптивного интерфейса.','Creating and redesigning modern websites: structure, visual concept and an interface that adapts to every screen.'],
 items:[
  {name:['Лендинг / Одностраничный сайт','Landing page / One-page website'],price:15000,euro:220,time:['5–10 рабочих дней','5–10 working days']},
  {name:['Многостраничный сайт','Multi-page website'],price:35000,euro:500,time:['от 14 рабочих дней','from 14 working days']},
  {name:['Редизайн существующего сайта','Redesign of an existing website'],price:20000,euro:290,time:['от 7 рабочих дней','from 7 working days']}],
 notes:[['Итоговая стоимость зависит от количества страниц, функциональности, языковых версий, индивидуальной графики, анимации и объёма наполнения.','The final price depends on the number of pages, functions, language versions, custom graphics, animation and amount of content.'],
  ['Домен, хостинг и платные сторонние сервисы оплачиваются отдельно.','The domain, hosting and paid third-party services are paid separately.']]},

{id:'bots',name:['Чат-боты и автоматизация','Chatbots and automation'],
 about:['Разработка Telegram-ботов для автоматизации коммуникации с клиентами, презентации услуг и сбора заявок.','Telegram bots that automate communication with clients, present services and collect requests.'],
 items:[
  {name:['Информационный Telegram-бот','Informational Telegram bot'],price:20000,euro:280,time:['5–7 рабочих дней','5–7 working days']},
  {name:['Telegram-бот со сбором заявок','Telegram bot that collects requests'],price:25000,euro:350,time:['7–10 рабочих дней','7–10 working days']},
  {name:['Индивидуальная автоматизация','Custom automation']}],
 notes:[['В зависимости от проекта разработка включает проектирование сценария, написание сообщений, настройку интерактивного меню, логики переходов и тестирование.','Depending on the project, the work includes planning the conversation, writing the messages, setting up the interactive menu and its logic, and testing.'],
  ['Платные подписки и сторонние интеграции оплачиваются отдельно.','Paid subscriptions and third-party integrations are paid separately.']],
 bot:1}
],

termsTitle:['Условия сотрудничества','Terms of work'],
terms:[
 [['Оплата','Payment'],
  ['Заказы до 5 000 ₽ включительно выполняются по 100% предоплате.','Orders up to and including €60 are paid in full in advance.'],
  ['Для заказов свыше 5 000 ₽ предусмотрена предоплата 50%. Оставшиеся 50% оплачиваются после согласования результата и до передачи финальных файлов.','For orders over €60, 50% is paid in advance. The remaining 50% is paid after the result is approved and before the final files are handed over.']],
 [['Сроки','Timing'],
  ['Сроки выполнения указаны в рабочих днях и отсчитываются с момента получения предоплаты и всех необходимых материалов.','Times are given in working days and are counted from the moment the advance payment and all necessary materials are received.'],
  ['Возможность срочного выполнения обсуждается индивидуально.','Urgent work is discussed individually.']],
 [['Правки','Changes'],
  ['В стоимость каждой услуги входят два раунда правок в рамках согласованной концепции.','Every service includes two rounds of changes within the agreed concept.'],
  ['Дополнительные правки и изменения первоначального технического задания оплачиваются отдельно по предварительному согласованию.','Further changes and changes to the original brief are paid separately and agreed in advance.']],
 [['Стоимость','Price'],
  ['Итоговая стоимость проекта зависит от сложности, объёма работы и сроков реализации.','The final price depends on the complexity, the amount of work and the timing.'],
  ['Точная стоимость согласовывается до начала работы.','The exact price is agreed before the work begins.']]
],

endTitle:['Есть идея, которую хочется реализовать?','Do you have an idea you want to bring to life?'],
endText:['Расскажите о вашем проекте, и мы обсудим концепцию, сроки и стоимость.','Tell me about your project and we will discuss the concept, timing and price.']
};
