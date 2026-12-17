/* TUGO.DEV 1.0.0 — DOM-driven, dependency-free interactions. */
'use strict';
const dictionary = {
  en: {
    nav_experience:'Experience',nav_projects:'Projects',nav_education:'Education',nav_skills:'Skills',nav_contact:'Contact',
    hero_overline:'TUGULDUR SAKHIYA / SOFTWARE DEVELOPER',
    hero_intro:'Computer Science and Information Engineering graduate. I build production websites, web applications, and software experiments.',
    see_experience:'Experience',download_cv:'Download CV',based_mongolia:'Ulaanbaatar, Mongolia',scroll_cue:'SCROLL TO EXPLORE',
    heading_experience:'Production experience',subtitle_experience:'VIA Technologies · September 2025 to March 2026',
    via_role:'Web Developer Intern · New Taipei City, Taiwan',via_summary:'Designed, developed and deployed two public-facing websites, working with PHP, JavaScript and CMS components.',company_site:'Company website',
    impact_label:'Leadership & impact',
    heading_projects:'Selected projects',subtitle_projects:'A selection of applications and interface work.',
    heading_education:'Education',subtitle_education:'Academic background and verified credentials.',
    tku_name:'Tamkang University',tku_degree:'Bachelor of Engineering · Computer Science and Information Engineering',
    must_name:'Mongolian University of Science and Technology',must_major:'International Business Management · one academic year',
    credential_heading:'Diplomas, scholarships & certificates',credential_note:'Original documents. Select any image to view it full size.',
    heading_skills:'Technical skills',subtitle_skills:'Languages, frameworks, services and tools.',
    category_languages:'Languages',category_frontend:'Front-end',category_backend:'Back-end',category_tools:'Tools',
    contact_title:'Get in touch.',back_top:'Back to top',
    impact_statement:'Building a place for everyone.',impact_desc:'Community initiatives focused on inclusion, participation, and belonging.',
    ngo_role:'Director · Byatskhan Laa',club_role:'Founder & volunteer leader · 30–45 members',
    ngo_story:'As director, I collaborated with other nonprofits and volunteers on educational and community programs supporting more than 200 children and people with disabilities. We raised funds, organized social events, and created opportunities for young people to take part.',
    club_story:'I led Altruistic, a volunteer club under the NGO, coordinating 30–45 people to help children with disabilities take part in community events, activities, and competitions. The point was participation and belonging, not publicity.',
    club_caption:'Community volunteer initiative',impact_metric_people:'People reached',impact_metric_volunteers:'Active volunteers',impact_metric_years:'Community service',
    hackathon_quote:'Hackathons in 2026: Claude versus Claude.',quote_attribution:'— Tuguldur Sakhiya',map_title:'Across two places.',map_subtitle:'Ulaanbaatar · Taipei',map_ulaanbaatar:'ULAANBAATAR',map_taipei:'TAIPEI',
    site_eyebrow:'LIVE WEBSITE',site_live:'Visit live site ↗',doc_default:'Document',
    aria_nav_main:'Main navigation',aria_nav_home:'TUGO.DEV · Home',aria_nav_lang:'Language',aria_nav_menu:'Menu',aria_nav_mobile:'Mobile navigation',aria_marquee:'Continuously scrolling technology logos',
    aria_case_esg_expand:'Expand VIA ESG screenshots',aria_case_esg_group:'VIA ESG screenshots',aria_case_esg_home:'View VIA ESG homepage',aria_case_esg_interior:'View VIA ESG interior page',
    aria_case_brillify_expand:'Expand Brillify screenshots',aria_case_brillify_group:'Brillify screenshots',aria_case_brillify_home:'View Brillify homepage',aria_case_brillify_interior:'View Brillify interior page',
    aria_metric_people:'200+ People reached',aria_metric_volunteers:'30–45 Active volunteers',aria_metric_years:'2019-2021 Community service',
    aria_project_mind:'View MindDeck case study',aria_project_sigma:'View SigmaTimer case study',aria_project_brat:'View BRAT/STAGE case study',aria_project_liquid:'View Liquid Chrome case study',aria_project_weather:"View Tugo's Weather case study",aria_project_thing:'View ThingRanker case study',
    aria_carousel_region:'Seven original documents, awards, and certificates, automatically scrolling. Hover or focus a document to pause, select to enlarge.',aria_carousel_track:'Original academic documents, awards, and certificates',
    aria_doc_diploma:'View Bachelor of Engineering · 2026',aria_doc_pres:'View Presidential Scholarship · 2022',aria_doc_moe:'View Taiwan MOE Scholarship · 2022',aria_doc_highschool:'View 12-year school transcript · 2021',aria_doc_ai900:'View Azure AI Fundamentals · 2025',aria_doc_datacamp_ai:'View DataCamp AI Fundamentals · 2026',aria_doc_datacamp_data:'View DataCamp Data Literacy · 2026',
    aria_map:'Animated connection from Ulaanbaatar, Mongolia to Taipei, Taiwan',
    aria_site_close:'Close website screenshots',aria_site_prev:'Previous screenshot',aria_site_next:'Next screenshot',aria_doc_close:'Close document',aria_detail_close:'Close dialog',
    alt_site_image:'Production website screenshot',alt_doc_image:'Selected document preview',alt_portrait:'Tuguldur Sakhiya in formal clothing, black-and-white cutout portrait',alt_case_esg:'Actual VIA ESG homepage, captured by Tuguldur',alt_case_brillify:'Actual Brillify homepage, captured by Tuguldur'
  },
  mn: {
    nav_experience:'Ажлын туршлага',nav_projects:'Бүтээлүүд',nav_education:'Боловсрол',nav_skills:'Ур чадвар',nav_contact:'Холбоо барих',
    hero_overline:'САХЬЯАГИЙН ТӨГӨЛДӨР / ПРОГРАМ ХАНГАМЖ ХӨГЖҮҮЛЭГЧ',
    hero_intro:'Компьютерын шинжлэх ухаан, мэдээллийн инженерчлэлийн бакалавр. Бодит хэрэглээнд нэвтрүүлсэн цахим хуудас, веб хэрэглүүр, програм хангамжийн шийдэл хөгжүүлдэг.',
    see_experience:'Ажлын туршлага',download_cv:'Намтар татах',based_mongolia:'Монгол Улс, Улаанбаатар хот',scroll_cue:'ДООШ ГҮЙЛГЭНЭ ҮҮ',
    heading_experience:'Бодит төслүүдийн туршлага',subtitle_experience:'VIA Technologies · 2025 оны 9-р сар – 2026 оны 3-р сар',
    via_role:'Веб хөгжүүлэлтийн дадлагажигч · Тайвань, Шинэ Тайбэй',
    via_summary:'PHP, JavaScript болон контент удирдлагын систем ашиглан олон нийтэд нээлттэй хоёр цахим хуудсыг загварчилж, хөгжүүлэн ашиглалтад оруулсан.',
    company_site:'Компанийн цахим хуудас',impact_label:'Манлайлал, нийгмийн оролцоо',
    heading_projects:'Сонгосон бүтээлүүд',subtitle_projects:'Хөгжүүлсэн програм болон хэрэглэгчийн интерфэйсийн ажлуудаас.',
    heading_education:'Боловсрол',subtitle_education:'Суралцсан байдал, албан ёсны гэрчилгээ, шагнал.',
    tku_name:'Тамкан их сургууль',tku_degree:'Инженерийн бакалавр · Компьютерын шинжлэх ухаан, мэдээллийн инженерчлэл',
    must_name:'Шинжлэх ухаан, технологийн их сургууль',must_major:'Олон улсын бизнесийн менежмент · нэг хичээлийн жил',
    credential_heading:'Диплом, тэтгэлэг, гэрчилгээ',credential_note:'Баримт бичгийг томруулан үзэхийн тулд зураг дээр дарна уу.',
    heading_skills:'Техникийн ур чадвар',subtitle_skills:'Програмчлалын хэл, фреймворк, үйлчилгээ, хөгжүүлэлтийн хэрэгслүүд.',
    category_languages:'Програмчлалын хэл',category_frontend:'Фронтенд',category_backend:'Бэкенд',category_tools:'Хэрэгслүүд',
    contact_title:'Холбоо барих',back_top:'Эхэнд очих',
    impact_statement:'Хүн бүр оролцох боломжтой орчны төлөө.',impact_desc:'Хүртээмж, оролцоо, хамтын ажиллагааг дэмжсэн сайн дурын санаачилгууд.',
    ngo_role:'Захирал · «Бяцхан лаа» ТББ',club_role:'Үүсгэн байгуулагч, удирдагч · 30–45 сайн дурын гишүүн',
    ngo_story:'«Бяцхан лаа» төрийн бус байгууллагыг удирдах хугацаандаа бусад ТББ болон сайн дурын оролцогчидтой хамтран боловсрол, нийгмийн оролцоог дэмжих хөтөлбөрүүд зохион байгуулсан. Эдгээр үйл ажиллагаагаар 200 гаруй хүүхэд, хөгжлийн бэрхшээлтэй иргэнд хүрч, хөрөнгө босгох, олон нийтийн арга хэмжээнд оролцох боломж бүрдүүлэхэд анхаарсан.',
    club_story:'Тус ТББ-ын дэргэдэх «Altruistic» сайн дурын клубыг удирдан, 30–45 гишүүний оролцоог зохион байгуулж байв. Ялангуяа хөгжлийн бэрхшээлтэй хүүхдүүдийг нийгмийн арга хэмжээ, уралдаан тэмцээнд идэвхтэй оролцуулах, бусадтай хамт байх боломжийг нэмэгдүүлэхэд чиглэн ажилласан.',
    club_caption:'Сайн дурын олон нийтийн санаачилга',impact_metric_people:'Хүрсэн хүмүүс',impact_metric_volunteers:'Идэвхтэй гишүүд',impact_metric_years:'Нийгмийн сайн дурын ажил',
    hackathon_quote:'2026 оны хакатон: Claude-ийн эсрэг Claude.',quote_attribution:'— САХЪЯА ТӨГӨЛДӨР',map_title:'Хоёр хотыг холбосон замнал.',map_subtitle:'Улаанбаатар · Тайбэй',map_ulaanbaatar:'УЛААНБААТАР',map_taipei:'ТАЙБЭЙ',
    site_eyebrow:'БИКЕДИЙН ВЭБ',site_live:'Вэб сайтээр зочлох ↗',doc_default:'Баримт бичиг',
    aria_nav_main:'Үндсэн цэс',aria_nav_home:'TUGO.DEV · Нүүр хуудас',aria_nav_lang:'Хэл',aria_nav_menu:'Цэс',aria_nav_mobile:'Утасны цэс',aria_marquee:'Тасралтгүй гүйлгэх технологийн логотүүд',
    aria_case_esg_expand:'VIA ESG-ийн дэлгэцийн зургуудыг томруулах',aria_case_esg_group:'VIA ESG-ийн зургууд',aria_case_esg_home:'VIA ESG-ийн нүүр хуудсыг үзэх',aria_case_esg_interior:'VIA ESG-ийн дотоод хуудсыг үзэх',
    aria_case_brillify_expand:'Brillify-ийн дэлгэцийн зургуудыг томруулах',aria_case_brillify_group:'Brillify-ийн зургууд',aria_case_brillify_home:'Brillify-ийн нүүр хуудсыг үзэх',aria_case_brillify_interior:'Brillify-ийн дотоод хуудсыг үзэх',
    aria_metric_people:'200+ хүрсэн хүмүүс',aria_metric_volunteers:'30–45 идэвхтэй гишүүд',aria_metric_years:'2019-2021 нийгмийн ажил',
    aria_project_mind:'MindDeck-ийн тохиолдлын судалгааг үзэх',aria_project_sigma:'SigmaTimer-ийн тохиолдлын судалгааг үзэх',aria_project_brat:'BRAT/STAGE-ийн тохиолдлын судалгааг үзэх',aria_project_liquid:'Liquid Chrome-ийн тохиолдлын судалгааг үзэх',aria_project_weather:'Tugo-ийн цаг агаарын тохиолдлын судалгааг үзэх',aria_project_thing:'ThingRanker-ийн тохиолдлын судалгааг үзэх',
    aria_carousel_region:'Долоон боловсролын баримт бичиг, шагнал, гэрчилгээ автоматаар гүйлгэнэ. Түр зогсоохын тулд хүрэх буюу фокуслана уу; сонгож томруулна уу.',aria_carousel_track:'Боловсролын баримт бичиг, шагнал, гэрчилгээ',
    aria_doc_diploma:'Инженерийн бакалаврын диплом · 2026',aria_doc_pres:'Төрийн тэргүүний тэтгэлэг · 2022',aria_doc_moe:'Тайванийн ЗХУ-ын тэтгэлэг · 2022',aria_doc_highschool:'12 жилийн сургуулийн дүгнэлт · 2021',aria_doc_ai900:'Azure AI Fundamentals · 2025',aria_doc_datacamp_ai:'DataCamp · Хиймэл оюуны суурь ойлголт · 2026',aria_doc_datacamp_data:'DataCamp · Өгөгдлийн бичиг үсэг · 2026',
    aria_map:'Улаанбаатар, Монголоос Тайбэй, Тайвань хүрэх хөдөлгөөнт холболт',
    aria_site_close:'Вэб зургуудыг хаах',aria_site_prev:'Өмнөх зураг',aria_site_next:'Дараагийн зураг',aria_doc_close:'Баримт бичгийг хаах',aria_detail_close:'Диалогийг хаах',
    alt_site_image:'Бикедийн вэб сайтын зураг',alt_doc_image:'Сонгосон баримт бичгийн зураг',alt_portrait:'Тугулдур Сахьяагийн формал хувцаст хар цагаан зурган дүр',alt_case_esg:'Тугулдурын авсан VIA ESG-ийн жинхэнэ нүүр хуудас',alt_case_brillify:'Тугулдурын авсан Brillify-ийн жинхэнэ нүүр хуудас'
  }
};
const projects={
 mind:{title:'MindDeck',category:{en:'AI learning platform',mn:'Хиймэл оюунд суурилсан сургалтын систем'},summary:{en:'AI-powered flashcard generation from study material, with review tools and user accounts. Tested with more than 30 students and professors.',mn:'Сургалтын материалаас хиймэл оюунаар давтлагын карт үүсгэж, суралцах явцыг удирдах веб платформ. 30 гаруй оюутан, багшийн оролцоотой туршсан.'},images:['assets/minddeck-home.webp','assets/minddeck-deck.webp'],tags:['React','AI integration','Full stack'],live:'https://minddeck-smoky.vercel.app/',code:'https://github.com/tugoverx/MindDeck'},
 sigma:{title:'SigmaTimer',category:{en:'Real-time web app',mn:'Бодит цагийн веб хэрэглүүр'},summary:{en:'Cross-device Pomodoro timer built with Node.js and WebSockets. Session state synchronizes between connected clients.',mn:'Node.js, WebSockets ашиглан төхөөрөмжүүдийн хооронд ажлын хугацаа, төлөвийг бодит цагт уялдуулдаг Помодоро таймер.'},images:[],tags:['Node.js','WebSockets','State synchronization'],live:null,code:'https://github.com/sigmatimer'},
 brat:{title:'BRAT/STAGE',category:{en:'Spotify extension',mn:'Spotify өргөтгөл'},summary:{en:'Immersive fullscreen lyrics, typography and playback controls for Spicetify and SpotiKit.',mn:'Spicetify болон SpotiKit-д зориулсан бүтэн дэлгэцийн дууны үг, хөдөлгөөнт хэвлэлийн дизайн, тоглуулах удирдлага бүхий өргөтгөл.'},images:['assets/brat-session.webp','assets/brat-settings-themes.webp'],tags:['JavaScript','Spicetify','SpotiKit'],live:'https://spotikit.com/install/Tuguldurs526/brat-stage-spicetify',code:'https://github.com/tugoverx/brat-stage-spicetify'},
 liquid:{title:'Liquid Chrome',category:{en:'Spotify theme',mn:'Spotify интерфэйсийн загвар'},summary:{en:'Customizable metallic and glass surfaces for Spicetify, including a live appearance editor.',mn:'Spicetify-д зориулсан металл болон шилэн гадаргуутай, харагдах байдлыг шууд тохируулах боломж бүхий интерфэйсийн загвар.'},images:['assets/liquid-chrome-desktop.webp','assets/liquid-chrome-studio.webp'],tags:['CSS','JavaScript','Spicetify'],live:null,code:'https://github.com/tugoverx/liquid-glass-spicetify'},
 weather:{title:"Tugo's Weather",category:{en:'Chrome extension',mn:'Chrome өргөтгөл'},summary:{en:'Privacy-first weather extension with current conditions, a five-day forecast and local storage. Reached 1.68k Chrome Web Store installs in the last 12 months.',mn:'Одоогийн цаг агаар, тав хоногийн урьдчилсан мэдээ, төхөөрөмж дээр хадгалах тохиргоотой, хувийн мэдээллийн нууцлалд төвлөрсөн Chrome өргөтгөл. Сүүлийн 12 сард Chrome Web Store-оос 1.68 мянган удаа суулгасан.'},images:['assets/weather-chrome-store-promo.png','assets/weather-screenshot.webp','assets/weather-chrome-store-installs.png'],tags:['TypeScript','React','Manifest V3'],live:'https://chromewebstore.google.com/detail/tugos-weather-app/kelfigfhomnnebheemdoobjedlcbohfa',code:null},
 thing:{title:'ThingRanker',category:{en:'Pairwise ranking app',mn:'Хослуулан эрэмбэлэх систем'},summary:{en:'A ranking platform using pairwise comparisons and Bayesian/Elo-style scoring, built with PHP and MySQL.',mn:'Хос сонголтыг харьцуулан Bayesian/Elo төрлийн онооны загвараар эрэмбэлдэг PHP, MySQL-д суурилсан систем.'},images:['assets/thingranker-home.webp','assets/thingranker-compare.webp','assets/thingranker-ratings.webp'],tags:['PHP','MySQL','Pairwise ranking'],live:'http://ranker.jacklucksack.com/',code:'https://github.com/Spheroman/ThingRanker'}
};
const documents={
 diploma:{name:{en:'Bachelor of Engineering · Tamkang University',mn:'Инженерийн бакалаврын диплом · Тамкан их сургууль'},image:'assets/credentials/diploma-preview.webp',file:'assets/credentials/Bachelor_Engineering_Diploma.pdf',info:'https://english.tku.edu.tw/'},
 pres:{name:{en:'Presidential Scholarship 2100 · Mongolia',mn:'Монгол Улсын Ерөнхийлөгчийн илгээлт – 2100'},image:'assets/presidential-document.webp',file:'assets/credentials/Presidential_Scholarship_Award.webp',info:'https://president.mn/39229/'},
 moe:{name:{en:'Taiwan Ministry of Education Scholarship',mn:'Тайванийн Боловсролын яамны тэтгэлэг'},image:'assets/taiwan-document.webp',file:'assets/credentials/Taiwan_MOE_Award.webp',info:'https://english.moe.gov.tw/cp-24-16833-23C09-1.html'},
 ai900:{name:{en:'Microsoft Certified · Azure AI Fundamentals',mn:'Microsoft Certified · Azure AI Fundamentals гэрчилгээ'},image:'assets/azure-ai900-certificate.png',file:'assets/credentials/Microsoft_AI900_Certificate.pdf',info:'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/'},
 datacampAI:{name:{en:'DataCamp · AI Fundamentals · December 12, 2026',mn:'DataCamp · Хиймэл оюуны суурь ойлголт · 2026 оны 12-р сарын 12'},image:'assets/credentials/datacamp-ai-fundamentals-preview.svg',file:'assets/credentials/AIF0023385916362.pdf'},
 datacampData:{name:{en:'DataCamp · Data Literacy · December 12, 2026',mn:'DataCamp · Өгөгдлийн бичиг үсэг · 2026 оны 12-р сарын 12'},image:'assets/credentials/datacamp-data-literacy-preview.svg',file:'assets/credentials/DL0032928021533.pdf'}
};
let language='en';

// V10 content refinements and extra assets.
dictionary.en.hero_name_html='TUGULDUR<br><em>SAKHIYA.</em>';
dictionary.mn.hero_name_html='САХЪЯА<br><em>ТӨГӨЛДӨР</em>';
dictionary.mn.heading_projects='Хувийн төслүүд';
dictionary.mn.tku_name='Тамканы их сургууль';
dictionary.en.must_major='First year of a bachelor\'s program before receiving a Presidential scholarship to continue studies in Taiwan.';
dictionary.mn.must_major='Бакалаврын эхний жил. Дараа нь Монгол Улсын Ерөнхийлөгчийн тэтгэлэг авч Тайваньд үргэлжлүүлэн суралцсан.';
dictionary.en.credential_note='Original documents, awards, and academic records. Select any image to view it full size.';
dictionary.mn.credential_note='Анхны эх баримтууд, тэтгэлэг, академик материалууд. Зураг дээр дарж бүтнээр нь харна уу.';
dictionary.mn.hero_overline='САХЪЯА ТӨГӨЛДӨР / ПРОГРАМ ХАНГАМЖ ХӨГЖҮҮЛЭГЧ';
projects.liquid.live=null;
documents.highschool={name:{en:'12-year General Education Transcript · Mongolia',mn:'12 жилийн ерөнхий боловсролын дүнгийн хавсралт · Монгол'},image:'assets/credentials/highschool-transcript.webp',file:'assets/credentials/highschool-transcript.webp',info:'assets/credentials/highschool-transcript.webp'};
documents.presceremony={name:{en:'Presidential Scholarship Ceremony · 2022',mn:'Ерөнхийлөгчийн тэтгэлэг гардуулах ёслол · 2022'},image:'assets/credentials/presidential-ceremony.webp',file:'assets/credentials/presidential-ceremony.webp',info:'https://president.mn/39229/'};
const $=(q,root=document)=>root.querySelector(q);
const $$=(q,root=document)=>Array.from(root.querySelectorAll(q));
document.addEventListener('error',event=>{
 const img=event.target;
 if(!(img instanceof HTMLImageElement))return;
 if(img.dataset.fallback&&!img.dataset.fallbackApplied){
  img.dataset.fallbackApplied='true';
  img.src=img.dataset.fallback;
  return;
 }
 if(img.closest('.project-art')){
  img.classList.add('load-error');
  return;
 }
 const iconGroup=img.closest('.skill-tag, .marquee-logo');
 if(!iconGroup)return;
 if(new URL(img.src,document.baseURI).origin===location.origin)img.style.display='none';
 else{img.parentElement?.classList.add('icon-unavailable');img.remove();}
},true);
// Site images prefer locally captured screenshots. A WordPress mShots URL is an online fallback.
$$('.website-capture').forEach(img=>{
 let triedRemote=false;
 img.addEventListener('load',()=>{img.classList.add('is-loaded')});
 if(img.complete && img.naturalWidth>0)img.classList.add('is-loaded');
 img.addEventListener('error',()=>{
   if(!triedRemote && img.dataset.remote){triedRemote=true;img.src=img.dataset.remote;}
   else img.classList.add('load-error');
 });
});
function setLang(lang){language=lang==='mn'?'mn':'en';document.documentElement.lang=language;$$('[data-i18n]').forEach(el=>{const value=dictionary[language][el.dataset.i18n];if(value!==undefined)el.textContent=value;});$$('[data-i18n-aria]').forEach(el=>{const value=dictionary[language][el.dataset.i18nAria];if(value!==undefined)el.setAttribute('aria-label',value);});$$('[data-i18n-alt]').forEach(el=>{const value=dictionary[language][el.dataset.i18nAlt];if(value!==undefined)el.setAttribute('alt',value);});$$('[data-copy-en]').forEach(el=>{el.textContent=el.dataset[language==='mn'?'copyMn':'copyEn'];});$$('[data-lang]').forEach(btn=>{const selected=btn.dataset.lang===language;btn.setAttribute('aria-pressed',String(selected));btn.classList.toggle('is-current',selected)});try{localStorage.setItem('tugoLang',language)}catch(e){}document.dispatchEvent(new CustomEvent('tugo:langchange',{detail:{language}}));}
$$('[data-lang]').forEach(btn=>btn.addEventListener('click',()=>setLang(btn.dataset.lang)));
try{setLang(localStorage.getItem('tugoLang')||'en')}catch(e){setLang('en')}

// Animated hero. The video is a silent decorative layer, sourced from a dedicated drop-in folder.
const intro=$('#intro');const heroVideo=$('#hero-video');const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
if(heroVideo){
  const choices=['background-video/background.mp4','background.mp4'];
  let nextSource=0;
  let runningSource=false;
  heroVideo.muted=true;heroVideo.defaultMuted=true;heroVideo.volume=0;heroVideo.loop=true;
  heroVideo.autoplay=true;heroVideo.playsInline=true;
  const activate=()=>{intro.classList.remove('video-unavailable');intro.classList.add('video-active')};
  const deactivate=()=>intro.classList.remove('video-active');
  const begin=()=>{
    heroVideo.muted=true;heroVideo.volume=0;
    const task=heroVideo.play();
    if(task&&typeof task.catch==='function')task.catch(()=>{
       // A playable video can be visible even when the browser requires an interaction.
       if(heroVideo.readyState>=2)activate();
    });
  };
  const advance=()=>{
    if(nextSource>=choices.length){deactivate();intro.classList.add('video-unavailable');updateIntro();return;}
    runningSource=false;
    // The <video> element intentionally has no src in HTML. Assign once here.
    // Calling load() after changing src triggers an unnecessary second MP4 request.
    heroVideo.src=choices[nextSource++];
    begin();
  };
  heroVideo.addEventListener('loadeddata',()=>{runningSource=true;activate();begin()});
  heroVideo.addEventListener('canplay',()=>{runningSource=true;activate()});
  heroVideo.addEventListener('playing',()=>{runningSource=true;activate()});
  heroVideo.addEventListener('error',()=>{if(!runningSource)advance();else deactivate()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden && heroVideo.paused && heroVideo.readyState>=2)begin()});
  advance();
}
let scrollPending=false;function updateIntro(){scrollPending=false;if(!intro)return;const travel=Math.max(1,intro.offsetHeight-window.innerHeight);const progress=Math.min(1,Math.max(0,(-intro.getBoundingClientRect().top)/travel));const p=reduced.matches?1:(1-Math.pow(1-progress,1.55));intro.style.setProperty('--intro',p.toFixed(4));intro.classList.toggle('is-revealed',p>.04)}
window.addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(updateIntro)}},{passive:true});window.addEventListener('resize',updateIntro);updateIntro();

// Loader waits only for DOM. Video failure cannot trap the site behind it.
let loader=$('#loader');window.addEventListener('load',()=>{setTimeout(()=>loader&&loader.classList.add('done'),160)},{once:true});setTimeout(()=>loader&&loader.classList.add('done'),850);

// Accessible reveal animations that never hide elements without JS.
if('IntersectionObserver' in window&&!reduced.matches){document.documentElement.classList.add('js-animate');const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}},{threshold:.08,rootMargin:'0px 0px -20px 0px'});$$('.reveal').forEach(el=>observer.observe(el));}

// Nav and back to top.
const menu=$('.nav-menu'),mobileNav=$('#mobile-nav');function closeMenu(){if(menu)menu.setAttribute('aria-expanded','false');if(mobileNav)mobileNav.hidden=true}if(menu)menu.addEventListener('click',()=>{const next=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(next));mobileNav.hidden=!next});$$('.mobile-nav a').forEach(a=>a.addEventListener('click',closeMenu));
$$('a[href="#top"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();closeMenu();window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})}));

// Hover preview uses ONLY dedicated text on its actual anchor; no shared stale image state.
const tooltip=$('#tooltip'),ttText=$('#tip-text');let activeTip=null;let tipTimeout=0;
function moveTip(x,y){if(!tooltip)return;const gap=17;const rect=tooltip.getBoundingClientRect();const px=Math.min(window.innerWidth-rect.width-12,Math.max(12,x+gap));const py=(y+rect.height+gap>window.innerHeight)?Math.max(12,y-rect.height-gap):y+gap;tooltip.style.left=px+'px';tooltip.style.top=py+'px'}
function showTip(el,e){if(window.matchMedia('(hover: none)').matches)return;clearTimeout(tipTimeout);activeTip=el;const content=(language==='mn'?el.dataset.tipMn:el.dataset.tip)||el.dataset.tip;if(!content)return;ttText.textContent=content;tooltip.classList.add('shown');tooltip.setAttribute('aria-hidden','false');moveTip(e?.clientX??el.getBoundingClientRect().left,e?.clientY??el.getBoundingClientRect().bottom)}
function hideTip(){activeTip=null;tooltip.classList.remove('shown');tooltip.setAttribute('aria-hidden','true')}
function bindTipTarget(el){el.addEventListener('pointerenter',e=>showTip(el,e));el.addEventListener('pointermove',e=>{if(activeTip===el)moveTip(e.clientX,e.clientY)});el.addEventListener('pointerleave',hideTip);el.addEventListener('focus',()=>{const r=el.getBoundingClientRect();showTip(el,{clientX:r.left,clientY:r.bottom})});el.addEventListener('blur',hideTip)}
$$('.tip-target').forEach(bindTipTarget);
window.addEventListener('scroll',hideTip,{passive:true});

// Shared modal system, separated by project ID. Modal state is reset for every selection.
const detail=$('#detail-modal'),modalTitle=$('#modal-title'),modalKick=$('#modal-kicker'),modalDesc=$('#modal-description'),modalTags=$('#modal-tags'),modalGallery=$('#modal-gallery'),modalLinks=$('#modal-links');
const modalTriggers=new WeakMap();
function showModal(dialog){
 hideTip();
 modalTriggers.set(dialog,document.activeElement);
 if(typeof dialog.showModal==='function')dialog.showModal();
 else dialog.setAttribute('open','');
 const initialFocus=dialog.querySelector('[autofocus],button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])');
 if(initialFocus)initialFocus.focus();
}
function registerDialog(dialog){
 dialog.addEventListener('cancel',event=>{event.preventDefault();dialog.close()});
 dialog.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
   event.preventDefault();
   if(typeof dialog.close==='function')dialog.close();
   else{
    dialog.removeAttribute('open');
    dialog.dispatchEvent(new Event('close'));
   }
   return;
  }
  if(event.key!=='Tab')return;
  const focusable=[...dialog.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length);
  if(!focusable.length){event.preventDefault();return}
  const first=focusable[0],last=focusable[focusable.length-1];
  if(event.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){event.preventDefault();last.focus()}
  else if(!event.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){event.preventDefault();first.focus()}
 });
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{
  hideTip();
  const trigger=modalTriggers.get(dialog);
  modalTriggers.delete(dialog);
  if(trigger instanceof HTMLElement&&trigger.isConnected)trigger.focus();
 });
}
function addExternal(label,url){if(!url)return;const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label+' ↗';modalLinks.appendChild(a)}
let currentProjectId=null;
function renderProject(id){const p=projects[id];if(!p)return;modalTitle.textContent=p.title;modalKick.textContent=p.category[language];modalDesc.textContent=p.summary[language];modalTags.replaceChildren();p.tags.forEach(t=>{const tag=document.createElement('span');tag.textContent=t;modalTags.appendChild(tag)});modalLinks.replaceChildren();addExternal(language==='mn'?'Вебсайт / суулгах':'Live / install',p.live);addExternal('GitHub',p.code);modalGallery.replaceChildren();if(p.images.length){p.images.forEach((path,index)=>{const im=document.createElement('img');im.src=path;im.alt=p.title+' screenshot '+(index+1);im.loading='lazy';im.addEventListener('error',()=>{im.remove();if(!modalGallery.children.length)galleryFallback()}, {once:true});im.addEventListener('click',()=>window.open(path,'_blank','noopener,noreferrer'));modalGallery.appendChild(im)})}else{galleryFallback()}}
function openProject(id){const p=projects[id];if(!p)return;currentProjectId=id;renderProject(id);showModal(detail)}
function galleryFallback(){const box=document.createElement('div');box.className='no-screenshot';box.innerHTML='<span>25:00</span><small>Real-time synchronization</small>';modalGallery.appendChild(box)}
$$('[data-open-project]').forEach(btn=>btn.addEventListener('click',()=>openProject(btn.dataset.openProject)));
$$('[data-close-modal]').forEach(btn=>btn.addEventListener('click',()=>detail.close()));

const docModal=$('#document-modal'),docTitle=$('#document-title'),docImg=$('#document-image'),docLink=$('#document-download');
let currentDocKey=null;
const documentImageSizes={diploma:[1400,989],pres:[1408,2048],moe:[1449,2047],ai900:[1200,928],highschool:[2047,1449],presceremony:[1220,1593],datacampAI:[1100,633],datacampData:[1100,633]};
function renderDocument(key){const doc=documents[key];if(!doc)return;docTitle.textContent=doc.name[language];docImg.src=doc.image;docImg.alt=doc.name[language];[docImg.width,docImg.height]=documentImageSizes[key]||[docImg.naturalWidth,docImg.naturalHeight];docLink.href=doc.file;const isPdf=doc.file.toLowerCase().endsWith('.pdf');docLink.textContent=language==='mn'?(isPdf?'Бүтэн файл нээх ↗':'Бүтэн зураг харах ↗'):(isPdf?'Open full file ↗':'View full image ↗');const infoLink=$('#document-info');if(/^https?:\/\//i.test(doc.info)){infoLink.href=doc.info;infoLink.hidden=false;infoLink.textContent=language==='mn'?'Дэлгэрэнгүй ↗':'Program details ↗'}else{infoLink.hidden=true}}
function openDocument(key){const doc=documents[key];if(!doc)return;currentDocKey=key;renderDocument(key);showModal(docModal)}
$$('[data-open-doc]').forEach(btn=>btn.addEventListener('click',()=>openDocument(btn.dataset.openDoc)));
$$('[data-close-doc]').forEach(btn=>btn.addEventListener('click',()=>docModal.close()));
for(const d of [detail,docModal])registerDialog(d);

// User-supplied video is optional. If absent, CSS artwork fills the stage gracefully.
// Reduced motion replaces the immersive scroller with a static readable introduction.

// V8 case-study image toggles, with no external screenshot service.
const caseSources={esg:['assets/sites/esg-hero.webp','assets/sites/esg-award.webp'],brillify:['assets/sites/brillify-hero.webp','assets/sites/brillify-products.webp']};
const caseWebsites={esg:'https://esg.viatech.com/',brillify:'https://brillify.com/'};
const siteTitles={esg:'VIA ESG',brillify:'Brillify'};
const caseState={esg:0,brillify:0};
$$('[data-set-site]').forEach(button=>button.addEventListener('click',()=>{
 const key=button.dataset.setSite,index=Number(button.dataset.index);
 const card=button.closest('.case-study'); if(!card||!caseSources[key]?.[index])return;
 caseState[key]=index;card.querySelector('.case-hero-img').src=caseSources[key][index];
 card.querySelector('.glass-label').textContent=siteTitles[key]+' · 0'+(index+1)+' / 02';
 card.querySelectorAll('.case-thumb').forEach(t=>{t.classList.toggle('is-active',Number(t.dataset.index)===index);t.setAttribute('aria-pressed',String(Number(t.dataset.index)===index))});
}));
const siteDialog=$('#site-modal');let currentCase='esg';let currentSlide=0;
function renderCaseModal(){const shots=caseSources[currentCase];$('#site-modal-name').textContent=siteTitles[currentCase];$('#site-modal-image').src=shots[currentSlide];$('#site-modal-image').alt=siteTitles[currentCase]+' actual screenshot '+(currentSlide+1);$('#site-counter').textContent=String(currentSlide+1).padStart(2,'0')+' / '+String(shots.length).padStart(2,'0');$('#site-live-link').href=caseWebsites[currentCase];}
$$('[data-open-site]').forEach(button=>button.addEventListener('click',()=>{currentCase=button.dataset.openSite;currentSlide=caseState[currentCase]||0;renderCaseModal();showModal(siteDialog);}));
$('#site-prev').addEventListener('click',()=>{currentSlide=(currentSlide-1+caseSources[currentCase].length)%caseSources[currentCase].length;renderCaseModal();});
$('#site-next').addEventListener('click',()=>{currentSlide=(currentSlide+1)%caseSources[currentCase].length;renderCaseModal();});
$('#site-modal-close').addEventListener('click',()=>siteDialog.close());
registerDialog(siteDialog);
// Video diagnostics: if background.mp4 is missing, gracefully leave the gradient.
// For single-file demo, place background.mp4 beside the downloaded HTML file.


// V9 subtle pointer depth. CSS variables are updated, so layout never needs recalculating.
if(window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduced.matches){
  const surfaces=$$('.depth-reactive');
  for(const el of surfaces){
    let rect=null,frame=0,last=null;
    const render=()=>{frame=0;if(!last)return;const x=last.x,y=last.y;
      el.style.setProperty('--depth-x',(x*100).toFixed(2)+'%');
      el.style.setProperty('--depth-y',(y*100).toFixed(2)+'%');
      el.style.setProperty('--tilt-x',((.5-y)*3.7).toFixed(2)+'deg');
      el.style.setProperty('--tilt-y',((x-.5)*3.7).toFixed(2)+'deg');
      el.style.setProperty('--sheen-x',((x-.5)*76).toFixed(1)+'px');};
    el.addEventListener('pointerenter',()=>{rect=el.getBoundingClientRect()});
    el.addEventListener('pointermove',e=>{if(!rect)rect=el.getBoundingClientRect();
      last={x:Math.min(1,Math.max(0,(e.clientX-rect.left)/Math.max(1,rect.width))),y:Math.min(1,Math.max(0,(e.clientY-rect.top)/Math.max(1,rect.height)))};
      if(!frame)frame=requestAnimationFrame(render);
    },{passive:true});
    el.addEventListener('pointerleave',()=>{rect=null;last=null;if(frame)cancelAnimationFrame(frame);frame=0;
      el.style.setProperty('--depth-x','50%');el.style.setProperty('--depth-y','50%');
      el.style.setProperty('--tilt-x','0deg');el.style.setProperty('--tilt-y','0deg');el.style.setProperty('--sheen-x','0px');
    });
  }
}
// Section ambient glows travel slightly as visitors scroll. Single rAF for all chapters.
if(!reduced.matches){
  const scenes=$$('section[data-scroll-scene]');
  let sceneQueued=false;
  const updateScenes=()=>{sceneQueued=false;for(const sec of scenes){const r=sec.getBoundingClientRect();
    if(r.bottom<0||r.top>innerHeight)continue;
    const ratio=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));
    sec.style.setProperty('--scene-progress',ratio.toFixed(3));
    sec.style.setProperty('--scene-opacity',(.35+.65*ratio).toFixed(3));
  }};
  const queue=()=>{if(!sceneQueued){sceneQueued=true;requestAnimationFrame(updateScenes)}};
  window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);
  updateScenes();
}


// V10 localized hero title and a marquee that mirrors the technical-skills section.
const heroTitleEl=document.getElementById('hero-title');
function updateLanguageDependentContent(lang){
  if(heroTitleEl){
    heroTitleEl.innerHTML=dictionary[lang].hero_name_html||'TUGULDUR<br><em>SAKHIYA.</em>';
  }
  if(detail.open&&currentProjectId)renderProject(currentProjectId);
  if(docModal.open&&currentDocKey)renderDocument(currentDocKey);
  if(siteDialog.open)renderCaseModal();
}
document.addEventListener('tugo:langchange',event=>updateLanguageDependentContent(event.detail.language));
updateLanguageDependentContent(language);

function buildSkillMarquee(){
  const marquee=document.querySelector('#marquee .marquee-track');
  if(!marquee) return;
  const sourceSkills=[...document.querySelectorAll('#skills .skill-tag')];
  if(!sourceSkills.length) return;
  marquee.replaceChildren();
  for(let setIndex=0; setIndex<2; setIndex++){
    const set=document.createElement('div');
    set.className='marquee-set seamless-set';
    if(setIndex>0)set.setAttribute('aria-hidden','true');
    sourceSkills.forEach((skill,idx)=>{
      const logo=document.createElement('a');
      logo.className='marquee-logo tip-target';
      if(setIndex>0)logo.tabIndex=-1;
      logo.href=skill.href || '#';
      if(skill.target) logo.target=skill.target;
      if(skill.rel) logo.rel=skill.rel;
      logo.dataset.tip=skill.querySelector('span:last-child')?.textContent?.trim() || skill.textContent.trim();
      logo.dataset.tipMn=logo.dataset.tip;
      const fallback=skill.querySelector('.skill-brand-fallback')?.cloneNode(true) || null;
      const icon=skill.querySelector('img')?.cloneNode(true) || null;
      if(fallback){
        const fallbackIcon=fallback.querySelector('img');
        fallback.classList.add('marquee-fallback');
        if(fallbackIcon)fallbackIcon.removeAttribute('loading');
        logo.appendChild(fallback);
      }else if(icon){icon.removeAttribute('loading');logo.appendChild(icon);}
      const text=document.createElement('span');
      text.textContent=skill.querySelector('span:last-child')?.textContent?.trim() || skill.textContent.trim();
      logo.appendChild(text);
      set.appendChild(logo);
      bindTipTarget(logo);
    });
    marquee.appendChild(set);
  }
}
buildSkillMarquee();


// ===== V10.1 UX polish =====
dictionary.en.quote_attribution='— Tuguldur Sakhiya';
dictionary.mn.quote_attribution='— САХЪЯА ТӨГӨЛДӨР';

(function navActiveState(){
  const ids=['experience','projects','education','skills','contact'];
  const navLinks=[...document.querySelectorAll('.nav-shell a[href^="#"], .mobile-nav a[href^="#"]')];
  const setActive=id=>{
    navLinks.forEach(link=>link.classList.toggle('is-active', link.getAttribute('href')==='#'+id));
  };
  const update=()=>{
    const probe=window.scrollY + window.innerHeight * 0.32;
    let active=ids[0];
    for(const id of ids){
      const sec=document.getElementById(id);
      if(sec && probe >= sec.offsetTop) active=id;
    }
    setActive(active);
  };
  window.addEventListener('scroll',()=>requestAnimationFrame(update),{passive:true});
  window.addEventListener('resize',update);
  update();
})();

(function addRevealToLateItems(){
  document.querySelectorAll('.document-link-row, .contact-link, .education-card').forEach(el=>el.classList.add('reveal'));
})();

// Keep ceremony link caption localized without showing the image card in-grid.
(function localizeCeremonyLink(){
  const link=document.querySelector('.doc-inline-link');
  if(!link) return;
  const apply=()=>{link.childNodes[0].textContent = (language==='mn' ? 'Ерөнхийлөгчийн тэтгэлэг гардуулах ёслолын зураг ' : 'Presidential scholarship ceremony photo ');};
  apply();
  document.addEventListener('tugo:langchange',apply);
})();




/* TUGO.DEV V12 / glass nav and archive enhancement.
   The entire archive auto-scrolls via CSS, duplicated twice for a mathematically seamless loop.
   Controls are document buttons; hovering/focusing the rail freezes the animation in-place. */
(() => {
  'use strict';
  const nav=document.querySelector('.site-nav');
  if (nav){
    let ticking=false;
    const update=()=>{ ticking=false; nav.classList.toggle('v12-scrolled',window.scrollY>80); };
    const queue=()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}};
    window.addEventListener('scroll',queue,{passive:true});
    update();
  }
  const carousel=document.querySelector('#documents-carousel');
  if(!carousel)return;
  const track=carousel.querySelector('.documents-carousel-track');
  if(!track)return;
  // V11 binds click handlers only to elements present at parse time. All V12 items
  // are pre-rendered before main.js executes, so original modal logic is retained.
  // Allow animation to resume after the mouse leaves, without resetting its progress.
  // aria-hidden cloned cards are intentionally excluded from the tab order while
  // remaining mouse-clickable, as in the user's infinite-logo slider reference.
  carousel.addEventListener('mouseenter',()=>carousel.classList.add('glass-hovered'));
  carousel.addEventListener('mouseleave',()=>carousel.classList.remove('glass-hovered'));
})();

/* V13 targeted fixes. No dependencies; preserves V12 behavior elsewhere. */
(() => {
 'use strict';
 // Status translation, including all five badges instead of only Liquid Chrome.
 const statuses=[...document.querySelectorAll('.project-status[data-status]')];
 function localizeStatuses(){
   const isMn=document.documentElement.lang==='mn';
   for(const badge of statuses){
     const label=badge.querySelector('.status-label');
     if(!label)continue;
     const status=label.dataset.statusKind;
     label.textContent=status==='live'?(isMn?'ҮЙЛЧИЛГЭЭНД':'LIVE'):(isMn?'НИЙТЛЭГДСЭН':'PUBLISHED');
     badge.setAttribute('aria-label',label.textContent);
   }
 }
 localizeStatuses();
 document.addEventListener('tugo:langchange',()=>{localizeStatuses();queueFitQuote()});

 // Quote: fit on one line at desktop widths and scale down slightly if needed.
 const quote=document.querySelector('.one-line-quote');
 function fitQuote(){
   if(!quote)return;
   quote.style.fontSize=''; quote.style.whiteSpace='nowrap';
   const base=parseFloat(getComputedStyle(quote).fontSize)||38;
   let size=base;
   const min=window.innerWidth<550?12:20;
   while(size>min && quote.scrollWidth>quote.clientWidth+1){size-=1;quote.style.fontSize=size+'px';}
   if(quote.scrollWidth>quote.clientWidth+1 && window.innerWidth<380){
     quote.style.whiteSpace='normal';quote.style.fontSize='17px';
   }
 }
 fitQuote();
 let fitFrame=0;
 function queueFitQuote(){
   if(fitFrame)return;
   fitFrame=requestAnimationFrame(()=>{fitFrame=0;fitQuote()});
 }
 window.addEventListener('resize',queueFitQuote,{passive:true});
 if(document.fonts?.ready) document.fonts.ready.then(queueFitQuote);

 // The archive rail recycles its five original document nodes.
})();

/* TUGO.DEV V14 — single-instance, seamless looping document rail.
 * No cloned documents: recycle original DOM nodes and compensate the translation
 * by precisely the removed card width plus gap for a visually seamless wrap.
 */
(() => {
  'use strict';
  const gallery=document.getElementById('documents-carousel');
  const viewport=gallery?.querySelector('.documents-carousel-viewport');
  const track=document.getElementById('documents-carousel-track');
  const set=track?.querySelector('.document-single-set');
  if(!gallery || !viewport || !track || !set)return;
  const cards=[...set.children].filter(el=>el.matches('.carousel-document'));
  if(cards.length<2 || new Set(cards.map(el=>el.dataset.openDoc)).size!==cards.length)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const dialog=document.getElementById('document-modal');
  let visible=false;
  let pausedForHover=false;
  let pausedForFocus=false;
  let pressed=false;
  let offset=0;
  let lastTime=0;
  let raf=0;
  const speed=36; // px/second: readable while browsing, smoothly continuous.
  const gap=()=>parseFloat(getComputedStyle(set).columnGap)||0;
  const shouldPause=()=>reduced.matches||!visible||document.hidden||pausedForHover||pausedForFocus||pressed||!!dialog?.open;
  const paint=()=>{if(reduced.matches){track.style.removeProperty('transform');return}track.style.transform=`translate3d(${-offset.toFixed(3)}px,0,0)`};
  function frame(now){
    raf=0;
    if(shouldPause()){lastTime=0;return}
    const dt=lastTime?Math.min(55,now-lastTime):0;
    lastTime=now;
    offset+=speed*dt/1000;
    let safeguard=0;
    let first=set.firstElementChild;
    while(first && safeguard++ < cards.length){
      const distance=first.getBoundingClientRect().width+gap();
      if(!(distance>0) || offset<distance)break;
      offset-=distance;
      set.appendChild(first);
      first=set.firstElementChild;
    }
    paint();
    raf=requestAnimationFrame(frame);
  }
  const stop=()=>{
    if(raf)cancelAnimationFrame(raf);
    raf=0;
    lastTime=0;
  };
  const start=()=>{
    if(!raf&&!shouldPause())raf=requestAnimationFrame(frame);
  };
  const sync=()=>{if(shouldPause())stop();else start()};
  function setHover(){pausedForHover=!!set.querySelector('.carousel-document:hover');sync()}
  for(const card of cards){
    card.addEventListener('pointerenter',()=>{pausedForHover=true;sync()});
    card.addEventListener('pointerleave',()=>{requestAnimationFrame(setHover)});
    card.addEventListener('focus',()=>{pausedForFocus=true;sync()});
    card.addEventListener('blur',()=>{pausedForFocus=set.contains(document.activeElement);sync()});
  }
  viewport.addEventListener('pointerleave',()=>{pausedForHover=false;sync()});
  viewport.addEventListener('focusout',()=>{queueMicrotask(()=>{pausedForFocus=set.contains(document.activeElement);sync()})});
  // Mobile readers can hold their finger to pause the rail before selecting a card.
  viewport.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse'){pressed=true;sync()}},{passive:true});
  window.addEventListener('pointerup',()=>{pressed=false;sync()},{passive:true});
  window.addEventListener('pointercancel',()=>{pressed=false;sync()},{passive:true});
  window.addEventListener('blur',()=>{pressed=false;sync()});
  document.addEventListener('visibilitychange',sync);
  dialog?.addEventListener('close',sync);
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting||false;lastTime=0;sync();},{threshold:0.02});
    io.observe(gallery);
  }else visible=true;
  const motionChange=()=>{
    offset=0;lastTime=0;paint();
    sync();
  };
  if(reduced.addEventListener)reduced.addEventListener('change',motionChange);
  else reduced.addListener(motionChange);
  window.addEventListener('resize',()=>{offset=0;lastTime=0;paint()},{passive:true});
  // Preserve document button focus/modal listeners while moving these exact nodes.
  paint();
  sync();
  window.addEventListener('pagehide',stop,{once:true});
})();

/* TUGO.DEV V15 — screen-reader announcements and accessibility utilities.
* Subscribes to the shared language event and announces language switches through
 * a visually-hidden live region. The carousel has no user-facing pause control
 * (it pauses implicitly on hover/focus/dialog), so only language is announced.
 */
(() => {
  'use strict';
  const region = document.getElementById('live-region');
  const yearMetric = document.querySelector('.metric-tile[data-i18n-aria="aria_metric_years"]');
  const yearText = '2019 - 2021';
  let announced = null;

  function updateLanguage(lang) {
    const selected = lang === 'mn' ? 'mn' : 'en';
    document.querySelectorAll('.impact-story .glass-status, .metric-tile[data-i18n-aria="aria_metric_years"] b').forEach((date) => {
      date.textContent = yearText;
    });
    document.querySelectorAll('.impact-story[data-tip], .impact-story[data-tip-mn]').forEach((story) => {
      for (const key of ['tip', 'tipMn']) {
        if (story.dataset[key]) story.dataset[key] = story.dataset[key].replace(/2019\s*[-–—]\s*(?:21|2021)/g, yearText);
      }
    });
    if (yearMetric) {
      yearMetric.setAttribute('aria-label', selected === 'mn' ? '2019 - 2021 нийгмийн ажил' : '2019 - 2021 Community service');
    }
  }

  updateLanguage(language);
  document.addEventListener('tugo:langchange',event=>{
    const selected=event.detail.language;
    updateLanguage(selected);
    if(!region||announced===selected)return;
    announced=selected;
    region.textContent=selected==='mn'?'Хэл: Монгол':'Language: English';
  });

  const marquee = document.getElementById('marquee');
  if (marquee) {
    marquee.setAttribute('role', 'region');
    const duplicate = marquee.querySelector('.marquee-set:nth-child(2)');
    if (duplicate) {
      duplicate.setAttribute('aria-hidden', 'true');
      duplicate.querySelectorAll('a, button, [tabindex]').forEach((item) => {
        item.setAttribute('tabindex', '-1');
      });
    }
  }

  // main.js adds these reveal targets after its initial observer is created.
  if ('IntersectionObserver' in window && document.documentElement.classList.contains('js-animate')) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    document.querySelectorAll('.reveal:not(.visible)').forEach((element) => observer.observe(element));
  }
})();

/* TUGO.DEV V16: interactive portfolio visuals. */
(() => {
  'use strict';

  const projectSkills = {
    mind: ['react', 'ai'],
    sigma: ['node', 'websockets'],
    brat: ['css', 'javascript'],
    liquid: ['css'],
    weather: ['react', 'javascript'],
    thing: ['php', 'mysql']
  };
  const localeRefreshers = [];

  function setCopy(element, en, mn) {
    element.dataset.copyEn = en;
    element.dataset.copyMn = mn;
    element.textContent = document.documentElement.lang === 'mn' ? mn : en;
  }

  function addCopyElement(parent, tag, className, en, mn) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    setCopy(element, en, mn);
    parent.append(element);
    return element;
  }

  function applyLocale(locale) {
    const lang = locale === 'mn' ? 'mn' : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-copy-en]').forEach((element) => {
      element.textContent = element.dataset[lang === 'mn' ? 'copyMn' : 'copyEn'];
    });
    document.querySelectorAll('[data-aria-en]').forEach((element) => {
      element.setAttribute('aria-label', element.dataset[lang === 'mn' ? 'ariaMn' : 'ariaEn']);
    });
    localeRefreshers.forEach((refresh) => refresh(lang));
  }

  function addImpactMetric() {
    const metrics = document.querySelector('.impact-metrics');
    if (!metrics || metrics.querySelector('[data-v16-metric]')) return;
    const tile = document.createElement('span');
    tile.className = 'metric-tile glass-surface';
    tile.dataset.v16Metric = '';
    tile.style.setProperty('--metric-i', '3');
    tile.tabIndex = 0;
    tile.dataset.ariaEn = '60 percent growth in outreach';
    tile.dataset.ariaMn = 'Оролцогчдод хүрэх хүртээмж 60 хувиар өссөн';
    const value = document.createElement('b');
    value.textContent = '60%';
    tile.append(value);
    addCopyElement(tile, 'small', '', 'Outreach growth', 'Хүртээмжийн өсөлт');
    metrics.append(tile);
  }

  function addJourneyCaption() {
    const map = document.querySelector('.map-shell');
    const mapImage = map?.querySelector('.world-map');
    if (!map || !mapImage || map.querySelector('.journey-caption')) return;
    const caption = document.createElement('p');
    caption.className = 'journey-caption';
    const beacon = document.createElement('span');
    beacon.className = 'journey-beacon';
    beacon.setAttribute('aria-hidden', 'true');
    caption.append(beacon);
    addCopyElement(caption, 'span', '', 'Mongolia → Taiwan · Computer Science', 'Монгол Улс → Тайвань · Компьютерын шинжлэх ухаан');
    mapImage.before(caption);
  }

  function createDemoShell(projectId, title, titleMn, note, noteMn) {
    const section = document.createElement('section');
    section.className = 'project-demo';
    section.setAttribute('aria-labelledby', `demo-title-${projectId}`);
    const heading = document.createElement('div');
    heading.className = 'project-demo-heading';
    const titleElement = document.createElement('h4');
    titleElement.id = `demo-title-${projectId}`;
    setCopy(titleElement, title, titleMn);
    heading.append(titleElement);
    addCopyElement(heading, 'p', '', note, noteMn);
    section.append(heading);
    return section;
  }

  function addFlashcardDemo(article) {
    const demo = createDemoShell(
      'mind',
      'Try a sample flashcard',
      'Жишээ давтлагын картыг туршиж үзээрэй',
      'A local example; no study data is sent or saved.',
      'Орон нутгийн жишээ бөгөөд сургалтын мэдээлэл илгээхгүй, хадгалахгүй.'
    );
    const card = document.createElement('div');
    card.className = 'flashcard-demo';
    const prompt = document.createElement('p');
    prompt.className = 'flashcard-prompt';
    prompt.setAttribute('aria-live', 'polite');
    prompt.setAttribute('aria-atomic', 'true');
    const answerButton = document.createElement('button');
    answerButton.className = 'demo-control';
    answerButton.type = 'button';
    answerButton.setAttribute('aria-expanded', 'false');
    let revealed = false;
    function refresh(locale) {
      setCopy(
        prompt,
        revealed ? 'HyperText Markup Language.' : 'What does HTML stand for?',
        revealed ? 'HyperText Markup Language.' : 'HTML гэдэг нь ямар үгийн товчлол вэ?'
      );
      setCopy(
        answerButton,
        revealed ? 'Show question' : 'Reveal answer',
        revealed ? 'Асуултыг харуулах' : 'Хариултыг харуулах'
      );
      answerButton.setAttribute('aria-expanded', String(revealed));
      answerButton.lang = locale;
    }
    answerButton.addEventListener('click', () => {
      revealed = !revealed;
      refresh(document.documentElement.lang);
    });
    refresh(document.documentElement.lang);
    card.append(prompt, answerButton);
    demo.append(card);
    article.querySelector('.project-trigger')?.after(demo);
    localeRefreshers.push(refresh);
  }

  function addTimerDemo(article) {
    const demo = createDemoShell(
      'sigma',
      'Run a focus timer',
      'Төвлөрөх таймер ажиллуулах',
      'A 25-minute timer on this page only; it does not sync.',
      'Зөвхөн энэ хуудсанд ажиллах 25 минутын таймер бөгөөд синк хийхгүй.'
    );
    const timer = document.createElement('div');
    timer.className = 'timer-demo';
    const output = document.createElement('output');
    output.className = 'timer-output';
    output.setAttribute('role', 'timer');
    output.setAttribute('aria-live', 'off');
    output.dataset.ariaEn = '25-minute focus timer';
    output.dataset.ariaMn = '25 минутын төвлөрөх таймер';
    const announcement = document.createElement('p');
    announcement.className = 'demo-status sr-only';
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    const controls = document.createElement('div');
    controls.className = 'timer-controls';
    const buttons = {};
    [['start', 'Start', 'Эхлүүлэх'], ['pause', 'Pause', 'Түр зогсоох'], ['reset', 'Reset', 'Шинэчлэх']].forEach(([key, en, mn]) => {
      const button = document.createElement('button');
      button.className = 'demo-control';
      button.type = 'button';
      setCopy(button, en, mn);
      buttons[key] = button;
      controls.append(button);
    });
    let remaining = 25 * 60;
    let deadline = 0;
    let interval = 0;
    let hasStarted = false;
    function announce(en, mn) {
      setCopy(announcement, en, mn);
      announcement.lang = document.documentElement.lang;
    }
    function render() {
      const minutes = Math.floor(remaining / 60).toString().padStart(2, '0');
      const seconds = (remaining % 60).toString().padStart(2, '0');
      output.textContent = `${minutes}:${seconds}`;
    }
    function stop() {
      if (interval) window.clearInterval(interval);
      interval = 0;
      remaining = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
      render();
    }
    buttons.start.addEventListener('click', () => {
      if (interval || remaining <= 0) return;
      deadline = performance.now() + remaining * 1000;
      announce(
        hasStarted ? 'Focus timer resumed.' : 'Focus timer started.',
        hasStarted ? 'Төвлөрөх таймерыг үргэлжлүүллээ.' : 'Төвлөрөх таймер эхэллээ.'
      );
      hasStarted = true;
      interval = window.setInterval(() => {
        remaining = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
        render();
        if (remaining === 0) {
          window.clearInterval(interval);
          interval = 0;
          announce('Focus session complete.', 'Төвлөрөх хугацаа дууслаа.');
        }
      }, 250);
    });
    buttons.pause.addEventListener('click', () => {
      if (interval) {
        stop();
        announce('Focus timer paused.', 'Төвлөрөх таймерыг түр зогсоолоо.');
      }
    });
    buttons.reset.addEventListener('click', () => {
      if (interval) window.clearInterval(interval);
      interval = 0;
      remaining = 25 * 60;
      render();
      announce('Focus timer reset to 25 minutes.', 'Таймерыг 25 минут болгон шинэчиллээ.');
    });
    render();
    timer.append(output, controls, announcement);
    demo.append(timer);
    article.querySelector('.project-trigger')?.after(demo);
  }

  function addRankingDemo(article) {
    const demo = createDemoShell(
      'thing',
      'Try a sample ranking',
      'Жишээ эрэмбэлэлтийг туршиж үзээрэй',
      'Choose a sample option. Nothing is submitted or saved.',
      'Жишээ сонголт хийнэ үү. Юу ч илгээгдэхгүй, хадгалагдахгүй.'
    );
    const options = document.createElement('div');
    options.className = 'ranking-options';
    const status = document.createElement('p');
    status.className = 'demo-status';
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    status.setAttribute('role', 'status');
    const choices = [
      { en: 'Design', mn: 'Дизайн' },
      { en: 'Travel', mn: 'Аялал' },
      { en: 'Food', mn: 'Хоол' }
    ];
    let selected = -1;
    function refresh(locale) {
      Array.from(options.children).forEach((button, index) => {
        button.setAttribute('aria-pressed', String(index === selected));
      });
      if (selected < 0) {
        setCopy(status, 'Your selection will appear here.', 'Таны сонголт энд харагдана.');
      } else {
        const choice = choices[selected];
        setCopy(
          status,
          `Sample choice: ${choice.en}. Nothing was saved.`,
          `Жишээ сонголт: ${choice.mn}. Юу ч хадгалаагүй.`
        );
      }
      status.lang = locale;
    }
    choices.forEach((choice, index) => {
      const button = document.createElement('button');
      button.className = 'demo-choice';
      button.type = 'button';
      button.setAttribute('aria-pressed', 'false');
      setCopy(button, choice.en, choice.mn);
      button.addEventListener('click', () => {
        selected = index;
        refresh(document.documentElement.lang);
      });
      options.append(button);
    });
    refresh(document.documentElement.lang);
    demo.append(options, status);
    article.querySelector('.project-trigger')?.after(demo);
    localeRefreshers.push(refresh);
  }

  function setupConstellation() {
    const field = document.querySelector('.constellation-field');
    if (!field) return;
    const svg = field.querySelector('.constellation-lines');
    const projectNodes = Array.from(field.querySelectorAll('[data-project-node]'));
    const skillNodes = Array.from(field.querySelectorAll('[data-skill-filter]'));
    let activeSkill = 'all';
    const paths = [];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const resizeTargets = [field, ...skillNodes, ...projectNodes];
    let visible = !('IntersectionObserver' in window);
    let drawFrame = 0;

    Object.entries(projectSkills).forEach(([project, skills]) => {
      const target = projectNodes.find((node) => node.dataset.projectNode === project);
      if (!target) return;
      skills.forEach((skill) => {
        const source = skillNodes.find((node) => node.dataset.skillFilter === skill);
        if (!source) return;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.classList.add('constellation-link');
        path.dataset.skill = skill;
        path.dataset.project = project;
        svg.append(path);
        paths.push({ path, source, target, skill, project });
      });
    });

    function drawConnections() {
      if (!visible) return;
      const bounds = field.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      svg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
      paths.forEach(({ path, source, target }) => {
        const sourceBounds = source.getBoundingClientRect();
        const targetBounds = target.getBoundingClientRect();
        const startX = sourceBounds.right - bounds.left;
        const startY = sourceBounds.top + sourceBounds.height / 2 - bounds.top;
        const endX = targetBounds.left - bounds.left;
        const endY = targetBounds.top + targetBounds.height / 2 - bounds.top;
        const curve = Math.max(20, (endX - startX) * .42);
        path.setAttribute('d', `M${startX},${startY} C${startX + curve},${startY} ${endX - curve},${endY} ${endX},${endY}`);
      });
    }

    function scheduleDraw() {
      if (!visible) return;
      if (reducedMotion.matches) {
        drawConnections();
        return;
      }
      if (drawFrame) return;
      drawFrame = window.requestAnimationFrame(() => {
        drawFrame = 0;
        drawConnections();
      });
    }

    function selectSkill(skill) {
      activeSkill = skill;
      skillNodes.forEach((node) => {
        const selected = node.dataset.skillFilter === activeSkill;
        node.setAttribute('aria-pressed', String(selected));
      });
      projectNodes.forEach((node) => {
        const connected = node.dataset.connects.split(' ').includes(activeSkill);
        node.classList.toggle('is-muted', activeSkill !== 'all' && !connected);
      });
      paths.forEach(({ path, skill: pathSkill }) => {
        path.classList.toggle('is-muted', activeSkill !== 'all' && pathSkill !== activeSkill);
        path.classList.toggle('is-connected', activeSkill !== 'all' && pathSkill === activeSkill);
      });
    }

    skillNodes.forEach((node) => {
      node.addEventListener('click', () => {
        const selected = node.dataset.skillFilter;
        selectSkill(selected === 'all' || selected === activeSkill ? 'all' : selected);
      });
    });
    selectSkill('all');
    const observer = 'ResizeObserver' in window ? new ResizeObserver(scheduleDraw) : null;
    function observeGeometry(shouldObserve) {
      if (observer) {
        observer.disconnect();
        if (shouldObserve) resizeTargets.forEach((target) => observer.observe(target));
      } else if (shouldObserve) {
        window.addEventListener('resize', scheduleDraw, { passive: true });
      } else {
        window.removeEventListener('resize', scheduleDraw);
      }
    }
    if ('IntersectionObserver' in window) {
      const visibilityObserver = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        observeGeometry(visible);
        if (visible) scheduleDraw();
        else if (drawFrame) {
          window.cancelAnimationFrame(drawFrame);
          drawFrame = 0;
        }
      });
      visibilityObserver.observe(field);
    } else {
      observeGeometry(true);
      scheduleDraw();
    }
    localeRefreshers.push(scheduleDraw);
  }

  function setupComparison(card, index) {
    const chooser = card.querySelector('.case-choose');
    const thumbnails = Array.from(card.querySelectorAll('.case-thumb img'));
    if (!chooser || thumbnails.length < 2) return;
    const site = chooser.querySelector('[data-set-site]')?.dataset.setSite || `site-${index}`;
    const panelId = `page-comparison-${site}`;
    const toggle = document.createElement('button');
    toggle.className = 'case-comparison-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', panelId);
    const panel = document.createElement('div');
    panel.className = 'case-comparison-panel';
    panel.id = panelId;
    panel.hidden = true;
    const frame = document.createElement('div');
    frame.className = 'comparison-frame';
    const baseImage = document.createElement('img');
    baseImage.src = thumbnails[0].getAttribute('src');
    baseImage.alt = '';
    baseImage.setAttribute('aria-hidden', 'true');
    const overlayImage = document.createElement('img');
    overlayImage.className = 'comparison-overlay';
    overlayImage.src = thumbnails[1].getAttribute('src');
    overlayImage.alt = '';
    overlayImage.setAttribute('aria-hidden', 'true');
    const divider = document.createElement('span');
    divider.className = 'comparison-divider';
    divider.setAttribute('aria-hidden', 'true');
    const range = document.createElement('input');
    range.className = 'comparison-range';
    range.type = 'range';
    range.min = '15';
    range.max = '85';
    range.value = '50';
    range.setAttribute('aria-valuetext', '50% revealed');
    range.dataset.ariaEn = 'Reveal between homepage and interior page';
    range.dataset.ariaMn = 'Нүүр болон дотор хуудасны хооронд харуулах';
    const labels = document.createElement('div');
    labels.className = 'comparison-labels';
    addCopyElement(labels, 'span', '', 'Homepage', 'Нүүр хуудас');
    addCopyElement(labels, 'span', '', 'Interior page', 'Дотор хуудас');
    addCopyElement(
      panel,
      'p',
      'comparison-caption',
      'Compare the homepage with an interior page; this is not a before-and-after redesign.',
      'Нүүр хуудсыг дотор хуудастай харьцуулна; энэ нь шинэчлэлийн өмнөх ба дараах харьцуулалт биш.'
    );
    frame.append(baseImage, overlayImage, divider, range);
    panel.prepend(frame, labels);
    chooser.append(toggle);
    chooser.after(panel);

    let activeLocale = 'en';
    function updateToggle(locale) {
      activeLocale = locale;
      const isOpen = !panel.hidden;
      setCopy(toggle, isOpen ? 'Hide comparison' : 'Compare pages', isOpen ? 'Харьцуулалтыг нуух' : 'Хуудсуудыг харьцуулах');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.lang = locale;
      updateRange();
    }
    function updateRange() {
      frame.style.setProperty('--split', `${range.value}%`);
      range.setAttribute('aria-valuetext', activeLocale === 'mn' ? `${range.value} хувийг харуулж байна` : `${range.value}% revealed`);
    }
    toggle.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      updateToggle(document.documentElement.lang);
      if (!panel.hidden) range.focus();
    });
    range.addEventListener('input', updateRange);
    updateRange();
    updateToggle(document.documentElement.lang);
    localeRefreshers.push(updateToggle);
  }

  function init() {
    addImpactMetric();
    addJourneyCaption();
    setupConstellation();
    document.querySelectorAll('.case-study').forEach(setupComparison);

    const demos = [
      ['mind', addFlashcardDemo],
      ['sigma', addTimerDemo],
      ['thing', addRankingDemo]
    ];
    demos.forEach(([project, addDemo]) => {
      const article = document.querySelector(`.project-card[data-project="${project}"]`);
      if (article && !article.querySelector('.project-demo')) addDemo(article);
    });

    document.addEventListener('tugo:langchange', (event) => {
      applyLocale(event.detail.language);
    });
    applyLocale(document.documentElement.lang);
  }

  init();
})();
