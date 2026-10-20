/* ═══ I18N — English ⇄ বাংলা ═══
   English lives in the HTML. Elements marked data-t="key" (and data-t-ph for placeholders)
   swap to the Bangla below; the originals are captured on load so switching back is exact.
   Other scripts listen for the 'langchange' event to update animated/dynamic text. */
window.I18N=(()=>{
const KEY='uk-lang';

/* Bangla for the page (values may contain HTML) */
const BN={
'skip':'মূল অংশে যান',
'ld.syn':'সংশ্লেষণ চলছে','ld.sound':'শব্দসহ প্রবেশ করুন','ld.silent':'নিঃশব্দে প্রবেশ করুন',
'ld.note':'মৃদু অ্যাম্বিয়েন্ট মিউজিক ও কোমল সাউন্ড ইফেক্ট · ওপরের বার থেকে যেকোনো সময় বদলানো যাবে',
'nav.about':'পরিচিতি','nav.exp':'অভিজ্ঞতা','nav.proj':'প্রজেক্ট','nav.skills':'দক্ষতা','nav.gallery':'গ্যালারি',
'nav.story':'গল্প','nav.contact':'যোগাযোগ','nav.edu':'শিক্ষা','cv':'সিভি ডাউনলোড',

'n.md':'মো.','n.usha':'ইউশা','n.khan':'খান',
'hero.kicker':'বুয়েট সিএসই · ঢাকা, বাংলাদেশ',
'hero.roles':'ফুল-স্ট্যাক ডেভেলপার, প্রোডাক্ট বিল্ডার ও রসায়ন শিক্ষক',
'hero.sub':'আমি ফুল-স্ট্যাক প্রোডাক্ট তৈরি করি আর সহজ করে বিজ্ঞান শেখাই। <strong>Factorite</strong>-এর সহ-প্রতিষ্ঠাতা, <strong>Allin1Exam</strong>-এর ডেভেলপার এবং দেশের তিনটি এডটেক প্ল্যাটফর্মের রসায়ন শিক্ষক।',
'hero.cta1':'আমার কাজ দেখুন','hero.cta2':'কথা বলি','hero.spin':'ঘোরাতে টেনে ধরুন',
'hero.mol':'C₈H₁₀N₄O₂ · ক্যাফেইন','hero.code':'&lt;/&gt; · কোড','hero.scroll':'স্ক্রল',

'about.lede':'দুটি ভিন্ন বিষয়, একই অভ্যাস: মূল নীতিতে ভেঙে দেখা, তারপর আবার গড়ে তোলা।',
'about.lab':'রসায়ন · ল্যাবে','about.who':'আমি কে',
'about.big':'বুয়েটের একজন <em>সিএসই শিক্ষার্থী</em>, যে সফটওয়্যার বানায় আর বিজ্ঞান শেখায়।',
'about.txt':'ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট, নেটওয়ার্কড অ্যাপ্লিকেশন ও ক্লায়েন্ট সফটওয়্যার প্রজেক্টে হাতে-কলমে অভিজ্ঞ। Factorite-এর সহ-প্রতিষ্ঠাতা, Allin1Exam-এর ডেভেলপার এবং রসায়ন ও আইসিটি শিক্ষক — দেশের তিনটি এডটেক প্ল্যাটফর্মের জন্য একাডেমিক কনটেন্ট তৈরি করেছি (২০২৩–২০২৬)।',
'about.facts':'<li><b>পড়াশোনা</b><span>বুয়েটে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিংয়ে বিএসসি (২০২২ – বর্তমান)</span></li><li><b>নির্মাণ</b><span>Factorite-এর সহ-প্রতিষ্ঠাতা (আগস্ট ২০২৬ – বর্তমান) · Allin1Exam-এর ডেভেলপার</span></li><li><b>শিক্ষকতা</b><span>টেন মিনিট স্কুল, উদ্ভাস ও উৎকর্ষে রসায়ন ও আইসিটি (২০২৩ – ২০২৬)</span></li><li><b>নেতৃত্ব</b><span>আইইইই কম্পিউটার সোসাইটি বুয়েট · হেল্প বুয়েটিয়ান</span></li><li><b>অবস্থান</b><span>বাসাবো, ঢাকা, বাংলাদেশ</span></li>',
'about.touch':'যোগাযোগ করুন','about.now':'এখন যা বানাচ্ছি',
'about.now1':'আগস্ট ২০২৬ থেকে সহ-প্রতিষ্ঠাতা · বিশ্ববিদ্যালয়ের সহপাঠীদের সঙ্গে ক্লায়েন্ট সফটওয়্যার ও ডিজিটাল প্রোডাক্ট',
'about.now2':'এসএসসি, এইচএসসি ও ভর্তি পরীক্ষার্থীদের জন্য অনলাইন মূল্যায়ন প্ল্যাটফর্ম',
'about.nowp1':'<b>Factorite</b>-এ রিকোয়ারমেন্ট থেকে ইমপ্লিমেন্টেশন পর্যন্ত ক্লায়েন্ট প্রজেক্টে কাজ করি — সাইবার সিকিউরিটি ও ডিজাইন টিমের সঙ্গে মিলে — এবং প্রতিষ্ঠানের কারিগরি ও ব্যবসায়িক ভিত্তি গড়তে সাহায্য করি।',
'about.nowp2':'<b>Allin1Exam</b> বাংলাদেশের শিক্ষার্থীদের জন্য নিয়ে আসছে এমসিকিউ পরীক্ষা, পারফরম্যান্স অ্যানালিটিক্স, লিডারবোর্ড, শিক্ষকদের প্রশ্নব্যাংক ও পরীক্ষা ব্যবস্থাপনা।',
'about.nowcta':'প্রজেক্টে Allin1Exam দেখুন',
'about.s1':'এডটেক প্ল্যাটফর্মে শিক্ষকতা',
'about.s1more':'<li><b>টেন মিনিট স্কুল</b><span>রসায়ন শিক্ষক ও কনটেন্ট ডেভেলপার · মে ২০২৫ – মে ২০২৬</span></li><li><b>উদ্ভাস একাডেমিক অ্যান্ড অ্যাডমিশন কেয়ার</b><span>রসায়ন শিক্ষক · আগস্ট ২০২৩ – এপ্রিল ২০২৫</span></li><li><b>উৎকর্ষ (অন্যরকম এডটেক লিমিটেড)</b><span>রসায়ন ও আইসিটি রিসার্চ অ্যাসোসিয়েট ও শিক্ষক · জুলাই ২০২৩ – এপ্রিল ২০২৫</span></li>',
'about.s2':'বড় সফটওয়্যার প্রজেক্ট',
'about.s2more':'<li><b>Allin1Exam</b><span>শিক্ষামূলক মূল্যায়ন প্ল্যাটফর্ম · নির্মাণাধীন</span></li><li><b>CampusX</b><span>বিশ্ববিদ্যালয়ের সোশ্যাল প্ল্যাটফর্ম · React, Vue 3, Node.js, PostgreSQL</span></li><li><b>IPL Player Transfer System</b><span>মাল্টি-ক্লায়েন্ট ডেস্কটপ অ্যাপ · Java, JavaFX, সকেট</span></li><li><b>Sudoku King</b><span>গ্রাফিক্যাল গেম · C++, OpenGL, iGraphics</span></li>',
'about.s3':'সহ-প্রতিষ্ঠিত উদ্যোগ',
'about.s3more':'<li><b>Factorite</b><span>আগস্ট ২০২৬-এ বিশ্ববিদ্যালয়ের সহপাঠীদের সঙ্গে সহ-প্রতিষ্ঠা — ক্লায়েন্ট সফটওয়্যার সরবরাহ ও ডিজিটাল প্রোডাক্ট তৈরির জন্য</span></li>',
'about.s4':'বুয়েট ভর্তি মেধাক্রম',
'about.s4more':'<li><b>বুয়েট</b><span>৯৪তম মেধাক্রম — ইঞ্জিনিয়ারিং ভর্তি</span></li><li><b>ঢাকা বিশ্ববিদ্যালয়</b><span>৬৪৩তম মেধাক্রম</span></li><li><b>মেডিকেল</b><span>৯৪৩তম মেধাক্রম — ময়মনসিংহ মেডিকেল কলেজ</span></li><li><b>এইচএসসি</b><span>ট্যালেন্টপুল বৃত্তি · ঢাকা বোর্ডে ১০৫তম</span></li>',
'about.based':'অবস্থান','about.city':'বাসাবো, ঢাকা','about.time':'স্থানীয় সময় · GMT+6',
'c.email':'ইমেইল','c.phone':'ফোন','about.buet':'বুয়েট · সিএসই',

'exp.lede':'সফটওয়্যার তৈরি, অসংখ্য ধারণা শেখানো আর কমিউনিটির নেতৃত্ব। বিস্তারিত দেখতে যেকোনো ভূমিকায় ক্লিক করুন।',
'f.all':'সব','cat.dev':'সফটওয়্যার','cat.teach':'শিক্ষকতা','cat.lead':'নেতৃত্ব',
'k.focus':'ফোকাস','k.skills':'ব্যবহৃত দক্ষতা','k.subjects':'বিষয়',
'd.factorite':'আগস্ট ২০২৬ – বর্তমান','o.factorite':'Factorite · বাংলাদেশ','x.factorite.h':'সহ-প্রতিষ্ঠাতা — Factorite',
'x.factorite.ul':'<li>বিশ্ববিদ্যালয়ের সহপাঠীদের সঙ্গে একটি সফটওয়্যার উদ্যোগ সহ-প্রতিষ্ঠা করেছি — ক্লায়েন্ট সফটওয়্যার সরবরাহ ও ডিজিটাল প্রোডাক্ট তৈরির জন্য</li><li>সাইবার সিকিউরিটি ও ডিজাইন টিমের সঙ্গে রিকোয়ারমেন্ট থেকে ইমপ্লিমেন্টেশন পর্যন্ত ক্লায়েন্ট প্রজেক্টে কাজ করি</li><li>প্রতিষ্ঠানের কারিগরি ও ব্যবসায়িক ভিত্তি গড়ায় সহায়তা করি: ডেলিভারি, প্রোডাক্ট ও ক্লায়েন্টদের সঙ্গে সমন্বয়</li>',
'x.factorite.chips':'<span>ক্লায়েন্ট সফটওয়্যার</span><span>ফুল-স্ট্যাক ডেভেলপমেন্ট</span><span>প্রোডাক্ট তৈরি</span><span>টিমওয়ার্ক</span>',
'd.10ms':'মে ২০২৫ – মে ২০২৬','o.10ms':'টেন মিনিট স্কুল','x.10ms.h':'রসায়ন শিক্ষক ও কনটেন্ট ডেভেলপার',
'x.10ms.ul':'<li>নবম–দ্বাদশ শ্রেণির শিক্ষার্থীদের অনলাইনে রসায়ন পড়িয়েছি</li><li>রেকর্ডেড ক্লাসের জন্য একাডেমিক স্ক্রিপ্ট ও ডিজিটাল কনটেন্ট লিখেছি</li>',
'x.10ms.chips':'<span>লাইভ অনলাইন ক্লাস</span><span>একাডেমিক স্ক্রিপ্ট লেখা</span><span>রেকর্ডেড ক্লাস</span><span>নবম–দ্বাদশ শ্রেণির রসায়ন</span>',
'd.hb':'২০২৫ – বর্তমান','o.hb':'হেল্প বুয়েটিয়ান','x.hb.h':'এক্সিকিউটিভ মেম্বার — হেল্প বুয়েটিয়ান',
'x.hb.ul':'<li>২০২৫ থেকে সদস্য, এখন এক্সিকিউটিভ টিমে দায়িত্ব পালন করছি</li>',
'd.ieee':'২০২৪ – বর্তমান','o.ieee':'আইইইই সিএস · বুয়েট','x.ieee.h':'অর্গানাইজিং কমিটি কো-অর্ডিনেটর — আইইইই কম্পিউটার সোসাইটি, বুয়েট স্টুডেন্ট ব্রাঞ্চ',
'x.ieee.ul':'<li>বর্তমানে ব্রাঞ্চের অর্গানাইজিং কমিটির সমন্বয় করছি</li><li>২০২৪ থেকে এক্সিকিউটিভ মেম্বার — টেকনিক্যাল ইভেন্ট, ওয়ার্কশপ ও সিএস কমিউনিটির উদ্যোগ</li>',
'x.ieee.chips':'<span>ইভেন্ট আয়োজন</span><span>ওয়ার্কশপ</span><span>টিম সমন্বয়</span>',
'd.udvash':'আগস্ট ২০২৩ – এপ্রিল ২০২৫','o.udvash':'উদ্ভাস একাডেমিক অ্যান্ড অ্যাডমিশন কেয়ার','x.udvash.h':'রসায়ন শিক্ষক',
'x.udvash.ul':'<li>এইচএসসি শিক্ষার্থীদের বোর্ড পরীক্ষা ও বিশ্ববিদ্যালয় ভর্তি পরীক্ষার জন্য পড়িয়েছি</li><li>পরীক্ষাভিত্তিক সমস্যা সমাধানে জোর দিয়েছি</li>',
'x.udvash.chips':'<span>এইচএসসি রসায়ন</span><span>ভর্তি পরীক্ষার প্রস্তুতি</span><span>সমস্যা সমাধান</span>',
'd.utk':'জুলাই ২০২৩ – এপ্রিল ২০২৫','o.utk':'উৎকর্ষ (অন্যরকম এডটেক লিমিটেড)','x.utk.h':'রসায়ন ও আইসিটি রিসার্চ অ্যাসোসিয়েট ও শিক্ষক',
'x.utk.ul':'<li>একাডেমিক ও ভর্তি প্রোগ্রামের জন্য রসায়ন ও আইসিটি কনটেন্ট তৈরি করেছি</li><li>লাইভ ও রেকর্ডেড ক্লাস এবং সংক্ষিপ্ত ভিডিও লেকচার নিয়েছি</li><li>প্রবলেম সেট, প্রেজেন্টেশন স্লাইড ও পরীক্ষার উপকরণ তৈরি করেছি</li>',
'x.utk.chips':'<span>রসায়ন ও আইসিটি কনটেন্ট</span><span>লাইভ ও রেকর্ডেড ক্লাস</span><span>প্রবলেম সেট</span><span>স্লাইড ও পরীক্ষা</span>',
'd.ndc':'২০২২ – ২০২৩','o.ndc':'নটর ডেম কলেজ','x.ndc.h':'অ্যাসোসিয়েট জেনারেল সেক্রেটারি — নেচার স্টাডি ক্লাব',
'x.ndc.ul':'<li>বিজ্ঞান প্রচার ও প্রকৃতিভিত্তিক শিক্ষা উদ্যোগে নেতৃত্ব দিয়েছি</li>',
'd.tutor':'জুলাই ২০২১ – বর্তমান','o.tutor':'স্বাধীনভাবে','x.tutor.h':'প্রাইভেট টিউটরিং ও মেন্টরশিপ',
'x.tutor.ul':'<li>ষষ্ঠ–দ্বাদশ শ্রেণির শিক্ষার্থীদের রসায়ন, পদার্থবিজ্ঞান, গণিত ও আইসিটিতে ব্যক্তিগতভাবে মেন্টর করেছি</li>',
'x.tutor.chips':'<span>রসায়ন</span><span>পদার্থবিজ্ঞান</span><span>গণিত</span><span>আইসিটি</span>',

'proj.lede':'ওয়েব, ডেস্কটপ, নেটওয়ার্কড আর গ্রাফিক্স — পুরো কেস স্টাডি দেখতে যেকোনো প্রজেক্টে ক্লিক করুন।',
'proj.scroll':'স্ক্রল করতে থাকুন','proj.swipe':'সোয়াইপ করুন','proj.feat':'★ ফিচার্ড','proj.dev':'নির্মাণাধীন',
'mock.top':'রসায়ন · এমসিকিউ','mock.q':'প্রশ্ন ৭. কোন আয়ন টকটকে লাল শিখা দেয়?',
'a1.kind':'শিক্ষামূলক মূল্যায়ন প্ল্যাটফর্ম',
'a1.desc':'বাংলাদেশের এসএসসি, এইচএসসি ও বিশ্ববিদ্যালয় ভর্তি পরীক্ষার্থীদের জন্য অনলাইন মূল্যায়ন প্ল্যাটফর্ম — এমসিকিউ পরীক্ষা, পারফরম্যান্স অ্যানালিটিক্স, লিডারবোর্ড, শিক্ষকদের প্রশ্নব্যাংক ও পরীক্ষা ব্যবস্থাপনা। যেখানে বছরের পর বছর শিক্ষকতার অভিজ্ঞতা মিশেছে সফটওয়্যারে।',
'a1.stack':'<li>ফুল-স্ট্যাক</li><li>এডটেক</li><li>অ্যানালিটিক্স</li><li>প্রশ্নব্যাংক</li>',
'a1.more':'<div class="more-grid"><div><span class="more-k">কাদের জন্য</span><p>বাংলাদেশের এসএসসি, এইচএসসি ও বিশ্ববিদ্যালয় ভর্তি পরীক্ষার্থী — এবং যে শিক্ষকেরা তাদের প্রস্তুত করেন।</p></div><div><span class="more-k">অবস্থা</span><p>সক্রিয়ভাবে তৈরি হচ্ছে।</p></div></div><span class="more-k">ফিচার</span><ul class="feat-list"><li>এমসিকিউ পরীক্ষা</li><li>পারফরম্যান্স অ্যানালিটিক্স</li><li>লিডারবোর্ড</li><li>শিক্ষকদের প্রশ্নব্যাংক</li><li>পরীক্ষা ব্যবস্থাপনা</li></ul>',
'cx.kind':'বিশ্ববিদ্যালয়ের সোশ্যাল প্ল্যাটফর্ম',
'cx.desc':'বুয়েট শিক্ষার্থীদের জন্য একটি সোশ্যাল নেটওয়ার্ক — নিউজ ফিড, ফ্রেন্ডশিপ, মেসেজিং, গ্রুপ, শিক্ষার্থীদের মার্কেটপ্লেস, টিউশন বোর্ড ও অ্যাডমিন অ্যানালিটিক্স। PostgreSQL ডেটাবেসের ওপর JWT-সুরক্ষিত API।',
'cx.more':'<div class="more-grid"><div><span class="more-k">প্রেক্ষাপট</span><p>বুয়েট টার্ম প্রজেক্ট (লেভেল ২, টার্ম ১)।</p></div><div><span class="more-k">আর্কিটেকচার</span><p>ওয়েব ফ্রন্ট-এন্ড, Node.js/Express REST API, PostgreSQL ডেটাবেস, JWT অথেন্টিকেশন।</p></div></div><span class="more-k">ফিচার</span><ul class="feat-list"><li>নিউজ ফিড</li><li>ফ্রেন্ডশিপ</li><li>মেসেজিং</li><li>গ্রুপ</li><li>শিক্ষার্থীদের মার্কেটপ্লেস</li><li>টিউশন বোর্ড</li><li>অ্যাডমিন অ্যানালিটিক্স</li></ul>',
'proj.demo':'ডেমো দেখুন',
'ipl.kind':'মাল্টি-ক্লায়েন্ট ডেস্কটপ অ্যাপ',
'ipl.desc':'অ্যাডমিন, ক্লাব ম্যানেজার ও ভিউয়ার — তিন ধরনের ভূমিকাসহ একটি মাল্টি-ক্লায়েন্ট ডেস্কটপ অ্যাপ্লিকেশন। SHA-256 অথেন্টিকেশন, JavaFX ইন্টারফেস এবং সকেট-ভিত্তিক সার্ভার, যা প্রতিটি সংযুক্ত ক্লায়েন্টে লাইভ আপডেট পাঠায়।',
'ipl.more':'<div class="more-grid"><div><span class="more-k">প্রেক্ষাপট</span><p>বুয়েট টার্ম প্রজেক্ট (লেভেল ১, টার্ম ২)।</p></div><div><span class="more-k">আর্কিটেকচার</span><p>একাধিক JavaFX ক্লায়েন্টসহ Java সকেট সার্ভার; প্রতিটি সংযুক্ত ক্লায়েন্টে আপডেট লাইভ পৌঁছায়।</p></div></div><span class="more-k">মূল বৈশিষ্ট্য</span><ul class="feat-list"><li>অ্যাডমিন, ক্লাব ম্যানেজার ও ভিউয়ার ভূমিকা</li><li>SHA-256 অথেন্টিকেশন</li><li>লাইভ ক্লায়েন্ট ব্রডকাস্টিং</li><li>Maven বিল্ড</li></ul>',
'sk.kind':'গ্রাফিক্যাল সুডোকু গেম',
'sk.desc':'একাধিক কঠিনতার স্তর, লাইভ স্কোরিং, ভুল ট্র্যাকিং, লিডারবোর্ড ও ব্যাকগ্রাউন্ড মিউজিকসহ একটি ডেস্কটপ সুডোকু গেম — iGraphics লাইব্রেরির মাধ্যমে OpenGL-এ রেন্ডার করা।',
'sk.more':'<div class="more-grid"><div><span class="more-k">প্রেক্ষাপট</span><p>বুয়েট টার্ম প্রজেক্ট (লেভেল ১, টার্ম ১)।</p></div><div><span class="more-k">রেন্ডারিং</span><p>iGraphics লাইব্রেরির মাধ্যমে OpenGL ও GLUT।</p></div></div><span class="more-k">ফিচার</span><ul class="feat-list"><li>একাধিক কঠিনতার স্তর</li><li>লাইভ স্কোরিং</li><li>ভুল ট্র্যাকিং</li><li>লিডারবোর্ড</li><li>ব্যাকগ্রাউন্ড মিউজিক</li></ul>',
'proj.more':'আরও এক্সপেরিমেন্ট','proj.all':'সবকিছু দেখুন GitHub-এ',

'gh.lede':'প্রতিবার ভিজিটে সরাসরি GitHub থেকে আনা — কন্ট্রিবিউশন, ভাষা ও সম্প্রতি আপডেট হওয়া রিপোজিটরি।',
'gh.live':'লাইভ','gh.profile':'প্রোফাইল দেখুন','gh.repos':'পাবলিক রিপোজিটরি','gh.contrib':'কন্ট্রিবিউশন · গত ১২ মাস',
'gh.top':'প্রধান ভাষা','gh.since':'GitHub-এ আছি','gh.less':'কম','gh.morel':'বেশি',
'gh.langs':'রিপোজিটরিগুলোর ভাষা','gh.recent':'সম্প্রতি আপডেট','gh.loading':'লাইভ ডেটা আনা হচ্ছে…',

'skills.lede':'দক্ষতার পর্যায় সারণি। প্রতিটি গ্রুপ জ্বলছে সত্যিকারের শিখা পরীক্ষার রঙে — যেকোনো মৌলের ওপর হোভার বা ট্যাপ করে উল্টে দেখুন।',
'g.all':'সব মৌল','g.lang':'প্রোগ্রামিং ভাষা','g.web':'ওয়েব ও ডেটাবেস','g.desk':'ডেস্কটপ ও নেটওয়ার্কিং','g.tool':'টুলস','g.teach':'শিক্ষকতা ও কনটেন্ট',
'e.lang':'প্রোগ্রামিং ভাষা','e.sql':'PostgreSQL কোয়েরি','e.style':'স্টাইলিং','e.resp':'রেসপন্সিভ UI','e.cxdb':'CampusX ডেটাবেস',
'e.sess':'নিরাপদ সেশন','e.ipl':'IPL ডেস্কটপ UI','e.win':'উইন্ডো ও ইনপুট','e.bcast':'লাইভ ব্রডকাস্টিং','e.multi':'মাল্টি-ক্লায়েন্ট অ্যাপ',
'e.vc':'ভার্সন কন্ট্রোল','e.collab':'কোড ও সহযোগিতা','e.editor':'এডিটর','e.api':'API টেস্টিং','e.build':'Java বিল্ড','e.decks':'লেকচার স্লাইড',
'e.live':'লাইভ ক্লাস','e.liveb':'টেন মিনিট স্কুল · উদ্ভাস · উৎকর্ষ','e.rec':'রেকর্ডেড ক্লাস','e.recb':'ভিডিও লেকচার',
'e.script':'স্ক্রিপ্ট লেখা','e.scriptb':'একাডেমিক স্ক্রিপ্ট','e.el':'ই-লার্নিং','e.elb':'ডিজিটাল কনটেন্ট',
'e.exam':'পরীক্ষা প্রণয়ন','e.examb':'প্রবলেম সেট ও পরীক্ষা','e.chem':'রসায়ন','e.chemb':'নবম–দ্বাদশ · এইচএসসি · ভর্তি',
'e.ict':'আইসিটি','e.ictb':'উৎকর্ষের কনটেন্ট',

'gal.lede':'স্টুডিও, ল্যাব, ক্লাসরুম আর ক্যাম্পাস। টেনে দেখুন, বড় করে দেখতে ক্লিক করুন।',
'gal.1':'ক্লাস চলছে · উৎকর্ষ স্টুডিও','gal.2':'টেন মিনিট স্কুল · টিম','gal.3':'বুয়েট · কম্পিউটার সায়েন্স',
'gal.4':'উৎকর্ষ · কনটেন্ট টিম','gal.5':'রসায়ন ল্যাব','gal.6':'অনারেবল মেনশন অ্যাওয়ার্ড · নটর ডেম কলেজ',

'edu.lede':'আইডিয়াল স্কুল থেকে নটর ডেম কলেজ হয়ে বুয়েট — বুয়েট, ঢাবি ও মেডিকেলে মেধাক্রমে স্থান।',
'edu.buet.yr':'২০২২ — বর্তমান','edu.buet.deg':'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিংয়ে বিএসসি',
'edu.buet.inst':'বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয় (বুয়েট), ঢাকা','edu.buet.note':'৯৪তম মেধাক্রমে ভর্তি',
'edu.buet.more':'<li><b>বিভাগ</b><span>কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং</span></li><li><b>টার্ম প্রজেক্ট</b><span>Sudoku King (L1T1) · IPL Player Transfer System (L1T2) · CampusX (L2T1)</span></li><li><b>কমিউনিটি</b><span>আইইইই কম্পিউটার সোসাইটি বুয়েট স্টুডেন্ট ব্রাঞ্চ · হেল্প বুয়েটিয়ান</span></li>',
'edu.hsc.yr':'২০২০ — ২০২২','edu.hsc.deg':'উচ্চ মাধ্যমিক সার্টিফিকেট (এইচএসসি)','edu.hsc.inst':'নটর ডেম কলেজ, মতিঝিল, ঢাকা',
'edu.hsc.note':'ট্যালেন্টপুল বৃত্তি · ঢাকা বোর্ডে ১০৫তম',
'edu.hsc.more':'<li><b>বৃত্তি</b><span>ট্যালেন্টপুল · ঢাকা বোর্ডে ১০৫তম</span></li><li><b>পুরস্কার</b><span>অনারেবল মেনশন অ্যাওয়ার্ড, নটর ডেম কলেজ</span></li><li><b>ক্লাব</b><span>অ্যাসোসিয়েট জেনারেল সেক্রেটারি, নেচার স্টাডি ক্লাব (২০২২ – ২০২৩)</span></li>',
'edu.ssc.yr':'২০১০ — ২০২০','edu.ssc.deg':'মাধ্যমিক স্কুল সার্টিফিকেট (এসএসসি)','edu.ssc.inst':'আইডিয়াল স্কুল অ্যান্ড কলেজ, বনশ্রী, ঢাকা',
'edu.ssc.note':'সাধারণ গ্রেডে বৃত্তি',
'adm.tag':'বিশ্ববিদ্যালয় ভর্তি','adm.title':'বুয়েট, ঢাবি ও মেডিকেলে চান্স','adm.buet':'বুয়েট','adm.buetl':'মেধাক্রম · ইঞ্জিনিয়ারিং',
'adm.du':'ঢাকা বিশ্ববিদ্যালয়','adm.dul':'মেধাক্রম','adm.med':'মেডিকেল','adm.medl':'মেধাক্রম · ময়মনসিংহ মেডিকেল কলেজ',
'aw.tag':'অর্জন','aw.title':'অনারেবল মেনশন অ্যাওয়ার্ড','aw.org':'নটর ডেম কলেজ, ঢাকা',
'aw.p':'একাডেমিক ফলাফল, সহশিক্ষা কার্যক্রম ও শতভাগ উপস্থিতির জন্য ফাদার হেমন্তের হাত থেকে পাওয়া — পুরো ব্যাচের সব শিক্ষার্থীর মধ্যে বিশেষ স্বীকৃতি।',

'story.title':'গল্পটা',
'story.quote':'ছোটবেলা থেকেই বিশ্বাস করতাম, সেরা শিক্ষকেরা শুধু ব্যাখ্যা করেন না — তাঁরা <em>দেখতে</em> শেখান। এই বিশ্বাসই আমাকে একসঙ্গে হোয়াইটবোর্ড আর কম্পাইলারের কাছে নিয়ে গেছে।',
'story.attr':'— ইউশা খান, বাসাবো, ঢাকা',
'story.h1':'কেন রসায়ন?',
'story.p1':'রসায়নই প্রথম বিষয়, যা আমাকে অনুভব করিয়েছে বিজ্ঞান জীবন্ত — মুখস্থ করার সূত্র নয়, আবিষ্কার করার মতো প্যাটার্ন। আমি এটা সেভাবেই পড়াই, যেভাবে নিজে শিখতে চেয়েছিলাম: আগে কৌতূহল।',
'story.h2':'কেন কম্পিউটার সায়েন্স?',
'story.p2':'বুয়েটে এসে পেয়েছি দ্বিতীয় একটি ভাষা — যা দিয়ে কল্পনার যেকোনো কিছু বানানো যায়। এখন সেটাই কাজে লাগাচ্ছি: Factorite-এর সহ-প্রতিষ্ঠা আর Allin1Exam তৈরি, যেখানে ক্লাসরুমের বছরগুলো রূপ নিচ্ছে শিক্ষার্থীদের জন্য সফটওয়্যারে।',
'story.h3':'যা আমাকে চালিত করে',
'story.p3':'একজন শিক্ষার্থী যখন অবশেষে জারণ সংখ্যা বুঝে ফেলে। একটা কোড যখন প্রথম চেষ্টাতেই কম্পাইল হয়। দুটো সম্পূর্ণ আলাদা অনুভূতি — কিন্তু একই রোমাঞ্চ। তাই প্রতিদিন দুটোই করি।',

'ct.t1':'চলুন গড়ি','ct.t2':'একসঙ্গে।',
'ct.sub':'ক্লায়েন্ট প্রজেক্টের জন্য ফুল-স্ট্যাক ডেভেলপার, রসায়ন শিক্ষক কিংবা এডটেক প্রোডাক্টে সহযোগী — অর্থবহ আলোচনার জন্য আমি সবসময় প্রস্তুত।',
'ct.copy':'ইমেইল কপি করুন','f.send':'বার্তা পাঠান',
'f.name':'আপনার নাম','f.email':'আপনার ইমেইল','f.subject':'বিষয় (ডেভ প্রজেক্ট, শিক্ষকতা, সহযোগিতা…)','f.msg':'আপনার বার্তা…',
'ft.mid':'ডেভেলপার <em>×</em> রসায়ন শিক্ষক · ঢাকা','ft.top':'ওপরে ফিরুন ↑'
};

/* strings used from JavaScript */
const UI={
  en:{title:'Md. Usha Khan · Developer & Chemistry Instructor',
    roles:['Full-Stack Developer','Product Builder','Chemistry Instructor','BUET CSE Undergraduate','Co-founder @ Factorite'],
    copied:'Email copied ✓',sndOn:'Sound on — soft ambient',sndOff:'Sound off',langNow:'English',langAria:'বাংলায় দেখুন',langTo:'বাং',
    need:'Please fill in your name, email and message.',sending:'Sending…',sent:'Sent ✓',send:'Send message',
    ok:"Your message is on its way to Usha's inbox!",err:'Something went wrong. Email directly: mdushakhan007@gmail.com',
    ghTip:'{n} contributions · {d}',ghErr:'GitHub is taking a break right now — see everything directly on the profile.',
    ghNoDesc:'No description yet',ghUpdated:'Updated {t}',ghFetched:'fetched {t}',ghStars:'{n} stars',
    toLight:'Switch to light theme',toDark:'Switch to dark theme',lightOn:'Light theme',darkOn:'Dark theme',
    cur:{}},
  bn:{title:'মো. ইউশা খান · ডেভেলপার ও রসায়ন শিক্ষক',
    roles:['ফুল-স্ট্যাক ডেভেলপার','প্রোডাক্ট বিল্ডার','রসায়ন শিক্ষক','বুয়েট সিএসই শিক্ষার্থী','Factorite-এর সহ-প্রতিষ্ঠাতা'],
    copied:'ইমেইল কপি হয়েছে ✓',sndOn:'সাউন্ড চালু — মৃদু সুর',sndOff:'সাউন্ড বন্ধ',langNow:'বাংলা',langAria:'View in English',langTo:'EN',
    need:'অনুগ্রহ করে নাম, ইমেইল ও বার্তা লিখুন।',sending:'পাঠানো হচ্ছে…',sent:'পাঠানো হয়েছে ✓',send:'বার্তা পাঠান',
    ok:'আপনার বার্তা ইউশার ইনবক্সে পৌঁছে যাচ্ছে!',err:'কিছু একটা সমস্যা হয়েছে। সরাসরি ইমেইল করুন: mdushakhan007@gmail.com',
    ghTip:'{d}: {n}টি কন্ট্রিবিউশন',ghErr:'এই মুহূর্তে GitHub থেকে তথ্য আনা যাচ্ছে না — সরাসরি প্রোফাইলে দেখুন।',
    ghNoDesc:'এখনও বিবরণ নেই',ghUpdated:'আপডেট: {t}',ghFetched:'{t} আনা হয়েছে',ghStars:'{n}টি স্টার',
    toLight:'লাইট থিমে যান',toDark:'ডার্ক থিমে যান',lightOn:'লাইট থিম',darkOn:'ডার্ক থিম',
    cur:{'Open':'খুলুন','Play':'চালান','View':'দেখুন','Get CV':'সিভি','Write':'লিখুন','Sound':'সাউন্ড','Lang':'ভাষা','Spin':'ঘোরান','Theme':'থিম'}}
};

let lang='en';
const orig=new Map(),origPh=new Map(),origCur=new Map();
document.querySelectorAll('[data-t]').forEach(el=>orig.set(el,el.innerHTML));
document.querySelectorAll('[data-t-ph]').forEach(el=>origPh.set(el,el.getAttribute('placeholder')));
document.querySelectorAll('[data-cursor]').forEach(el=>origCur.set(el,el.dataset.cursor));

const DIG='০১২৩৪৫৬৭৮৯';
const num=n=>lang==='bn'?String(n).replace(/\d/g,d=>DIG[d]):String(n);
const t=(k,vars)=>{let s=(UI[lang][k]!==undefined?UI[lang][k]:UI.en[k]);if(vars&&typeof s==='string')for(const v in vars)s=s.replace('{'+v+'}',vars[v]);return s;};
// final text for a counter: 94th / ৯৪তম
const ordinal=(n,suf)=>lang==='bn'?num(n)+(suf?'তম':''):n+(suf||'');

let fontLoaded=false;
function loadBanglaFont(){
  if(fontLoaded)return;fontLoaded=true;
  const l=document.createElement('link');l.rel='stylesheet';
  l.href='https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@500;600;700;800&family=Hind+Siliguri:wght@400;500;600&display=swap';
  document.head.appendChild(l);
}

function apply(next,persist=true){
  lang=next==='bn'?'bn':'en';
  const bn=lang==='bn';
  if(bn)loadBanglaFont();
  document.documentElement.lang=bn?'bn':'en';
  orig.forEach((html,el)=>{const k=el.dataset.t;el.innerHTML=bn&&BN[k]!==undefined?BN[k]:html;});
  origPh.forEach((ph,el)=>{const k=el.dataset.tPh;el.setAttribute('placeholder',bn&&BN[k]?BN[k]:ph);});
  origCur.forEach((c,el)=>{el.dataset.cursor=bn&&UI.bn.cur[c]?UI.bn.cur[c]:c;});
  document.title=t('title');
  const b=document.getElementById('lang');
  if(b){b.setAttribute('aria-label',t('langAria'));b.querySelector('.lang-to').textContent=t('langTo');b.setAttribute('lang',bn?'en':'bn');}
  if(persist)try{localStorage.setItem(KEY,lang);}catch(e){}
  document.dispatchEvent(new CustomEvent('langchange',{detail:lang}));
}

let saved=null;try{saved=localStorage.getItem(KEY);}catch(e){}
if(saved==='bn')apply('bn',false);

document.getElementById('lang')?.addEventListener('click',()=>apply(lang==='bn'?'en':'bn'));

return {get lang(){return lang;},t,num,ordinal,set:apply,toggle:()=>apply(lang==='bn'?'en':'bn'),
  locale:()=>lang==='bn'?'bn-BD':'en-US'};
})();
