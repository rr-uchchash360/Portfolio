// All text: [English, Bangla]. Edit links here.
const LINKS={
 resume:"resume.pdf", // file name in the repo root, or a full URL
 github:"https://github.com/rr-uchchash360",
 linkedin:"https://linkedin.com/in/rr-uchchash360",
 email:"connect.rru@gmail.com",
 connect:"https://rr-uchchash360.github.io/connect/"};
const G="https://github.com/rr-uchchash360/", P="https://rr-uchchash360.github.io/";
const UI={
 name:["Md. Rafiur Rahman","মো. রাফিউর রহমান"],
 hero:["Software engineer who takes ideas all the way to working products.","সফটওয়্যার ইঞ্জিনিয়ার, আইডিয়াকে নিয়ে যাই কাজ করা প্রোডাক্ট পর্যন্ত।"],
 sub:["IUT Software Engineering graduate with iOS and Flutter internship experience. My work spans a self-hosted YouTube client, an open-source iOS widget, a 64-district map game, a privacy extension, and many more.","আইইউটি থেকে সফটওয়্যার ইঞ্জিনিয়ারিং, সাথে iOS ও Flutter ইন্টার্নশিপ। বানিয়েছি সেলফ-হোস্টেড ইউটিউব ক্লায়েন্ট, ওপেন সোর্স iOS উইজেট, ৬৪ জেলার ম্যাপ গেম, একটি প্রাইভেসি এক্সটেনশন এবং আরও অনেক কিছু।"],
 start:["View portfolio","পোর্টফোলিও দেখুন"],resume:["Download resume","রিজিউমে ডাউনলোড"],
 why:["Why it matters","কেন কাজে লাগে"],open:["Open project","প্রজেক্ট দেখুন"],play:["Play","খেলুন"],how:["How I work","আমি যেভাবে কাজ করি"],
 journey:["Journey","যাত্রা"],toLight:["Switch to light theme","লাইট থিমে যান"],toDark:["Switch to dark theme","ডার্ক থিমে যান"],skip:["Skip to content","মূল অংশে যান"],langName:["Language","ভাষা"],
place:["Dhaka, Bangladesh","ঢাকা, বাংলাদেশ"],
 during:["Internship","ইন্টার্নশিপ"],awards:["Achievements","অর্জন"],
 grad:[["Oct 2025","অক্টোবর ২০২৫"],["Graduated","গ্র্যাজুয়েশন সম্পন্ন"],["B.Sc. in Software Engineering.","বি.এসসি. ইন সফটওয়্যার ইঞ্জিনিয়ারিং।"]],
 say:["Collaborate","কলাবরেট করুন"],collab:["I would love to collaborate. If you have an idea or a project, let’s build it together.","আমি কলাবরেট করতে চাই। আপনার কোনো আইডিয়া বা প্রজেক্ট থাকলে চলুন একসাথে বানাই।"],
 more:["To know more, visit my GitHub and LinkedIn.","আরও জানতে আমার গিটহাব আর লিঙ্কডইন ঘুরে আসুন।"],email:["Email me","ইমেইল করুন"],gmail:["Write in Gmail","Gmail-এ লিখুন"],copy:["Copy address","ঠিকানা কপি করুন"],copied:["Copied","কপি হয়েছে"]};
// Chapters in story order. items: [title, meta, text, url]
const CHAPTERS=[
 {id:"roots",nav:["Roots","শুরু"],title:["Where it began","যেখান থেকে শুরু"],
  lead:["School and college came first.","প্রথমে স্কুল, তারপর কলেজ।"],
  items:[[["Ideal School & College","আইডিয়াল স্কুল অ্যান্ড কলেজ"],["2009–2018","২০০৯–২০১৮"],["Studied here up to SSC.","এখানে এসএসসি পর্যন্ত পড়েছি।"]],
   [["Dhaka College","ঢাকা কলেজ"],["2018–2020","২০১৮–২০২০"],["Completed HSC.","এইচএসসি শেষ করেছি।"]]]},
 {id:"learn",nav:["Learning","শেখা"],title:["Learning to build","বানাতে শেখা"],
  lead:["University is where I studied software formally.","বিশ্ববিদ্যালয়ে সফটওয়্যার নিয়ে আনুষ্ঠানিক পড়াশোনা।"],
  items:[[["B.Sc. in Software Engineering, IUT","বি.এসসি. সফটওয়্যার ইঞ্জিনিয়ারিং, আইইউটি"],["Jul 2021","জুলাই ২০২১"],["The core of my formal training.","আমার আনুষ্ঠানিক প্রশিক্ষণের মূল অংশ।"]]]},
 {id:"work",nav:["Work","কাজ"],title:["First time in industry","ইন্ডাস্ট্রিতে প্রথমবার"],
  lead:["An internship moved my work onto real phones.","ইন্টার্নশিপে আমার কাজ পৌঁছাল আসল ফোনে।"],
  items:[[["Mobile App Developer, Bondstein Technologies","মোবাইল অ্যাপ ডেভেলপার, Bondstein Technologies"],["Jun–Oct 2024","জুন–অক্টোবর ২০২৪"],["iOS (Swift) and Flutter, around Track My Vehicle and Track My Vehicle Lite on the App Store.","App Store-এর ট্র্যাক মাই ভেহিকল ও ট্র্যাক মাই ভেহিকল লাইট অ্যাপ ঘিরে iOS (Swift) ও Flutter-এর কাজ।"]]]},
 {id:"projects",nav:["Projects","প্রজেক্ট"],title:["Four things I have built","আমার বানানো চারটি জিনিস"],
  lead:["What each one is, what you can do with it, and why it matters.","প্রতিটি কী, তা দিয়ে কী করা যায় এবং কেন তা কাজে লাগে।"],items:[]},
 {id:"skills",nav:["Skills","দক্ষতা"],title:["What I carry","আমার ঝুলিতে যা আছে"],
  lead:["Tools picked up along the way.","পথ চলতে চলতে শেখা টুল।"],
  items:[[["Languages","ভাষা"],"",["C, C++, C#, Java, Python, JavaScript","C, C++, C#, Java, Python, JavaScript"]],
   [["Mobile and web","মোবাইল ও ওয়েব"],"",["Swift, SwiftUI, Flutter, React, Node, Express","Swift, SwiftUI, Flutter, React, Node, Express"]],
   [["Testing and data","টেস্টিং ও ডেটা"],"",["Selenium, Playwright, Postman, JMeter, MySQL, MongoDB","Selenium, Playwright, Postman, JMeter, MySQL, MongoDB"]]]},
 {id:"next",nav:["Next","সামনে"],title:["What's next","সামনের পথ"],
  lead:["The story is still being written.","গল্প এখনও লেখা হচ্ছে।"],
  items:[[["Next goal","পরবর্তী লক্ষ্য"],"",["Find a software job and make Amar Bangladesh much better.","সফটওয়্যারে একটি চাকরি পাওয়া এবং আমার বাংলাদেশকে আরও অনেক ভালো করা।"]]]}
];

// [name, type, summary, why it matters, features[], tools, url]
const PROJECTS=[
[["YourTube","YourTube"],["Self-hosted YouTube frontend","সেলফ-হোস্টেড ইউটিউব ফ্রন্টএন্ড"],
["My own client for YouTube that you can host yourself. It keeps the videos you know and changes who is in charge of the experience.","ইউটিউবের জন্য আমার নিজের ক্লায়েন্ট, যা নিজেই হোস্ট করা যায়। ভিডিও একই, কিন্তু অভিজ্ঞতার নিয়ন্ত্রণ ব্যবহারকারীর হাতে।"],
["It gives users more room to customise and more control over their own data.","ব্যবহারকারী পান বেশি কাস্টমাইজেশন আর নিজের ডেটার ওপর বেশি নিয়ন্ত্রণ।"],
[["Video playback with Picture-in-Picture","পিকচার-ইন-পিকচার সহ ভিডিও দেখা"],["Search for videos and channels","ভিডিও ও চ্যানেল সার্চ"],["Incognito Mode","Incognito Mode"],["Cloud sync","ক্লাউড সিঙ্ক"]],"Cloudflare Workers","https://yourtube.tomarnol.workers.dev/"],
[["Ayyam","আইয়াম"],["Open-source iOS widget","ওপেন সোর্স iOS উইজেট"],
["A Scriptable widget that puts the Muslim day and year on the iPhone home screen: the current waqt, what comes next and how long is left.","একটি স্ক্রিপ্টেবল উইজেট, যা আইফোনের হোম স্ক্রিনে মুসলিম দিন ও বছর তুলে ধরে: এখন কোন ওয়াক্ত, এরপর কী, আর কত সময় বাকি।"],
["Prayer times, fasting and special days are visible at a glance, in English or Bangla.","নামাজের সময়, রোজা ও বিশেষ দিন এক নজরেই দেখা যায়, বাংলা বা ইংরেজিতে।"],
[["Prayer times calculated from the sun’s position, with forbidden and nafl times","সূর্যের অবস্থান থেকে নামাজের সময়, সাথে নিষিদ্ধ ও নফল সময়"],["Sehri and Iftar countdowns on fasting days","রোজার দিনে সেহরি ও ইফতারের কাউন্টডাউন"],["Hijri date with moon-sighting input","চাঁদ দেখার তথ্যসহ হিজরি তারিখ"],["Countdowns to Ramadan, both Eids and more","রমজান, দুই ঈদসহ বিশেষ দিনের কাউন্টডাউন"],["Weather, moon phase and a year heatmap","আবহাওয়া, চাঁদের দশা ও বছরের হিটম্যাপ"],["Sunnah fast reminders and adjustable prayer offsets","সুন্নত রোজার রিমাইন্ডার ও নামাজের সময় সমন্বয়"],["Light, dark and custom accent colour; local cache","লাইট, ডার্ক ও নিজের পছন্দের রং; লোকাল ক্যাশ"]],"JavaScript, Scriptable, iOS 15+",P+"Ayyam/"],
[["Amar Bangladesh","আমার বাংলাদেশ"],["Geography game","ভূগোলের খেলা"],
["A game built around the map of Bangladesh and its 64 districts. You learn where each one is by playing, not by memorising a list.","বাংলাদেশের মানচিত্র আর ৬৪ জেলা নিয়ে একটি খেলা। তালিকা মুখস্থ না করে খেলতে খেলতে চেনা যায় কোন জেলা কোথায়।"],
["Several games look at the same map in different ways, so practice stays fresh.","একই মানচিত্র নিয়ে নানা রকম খেলা, তাই চর্চায় একঘেয়েমি আসে না।"],
[["Find districts with Tap on Map and Spot the Name","ট্যাপ অন ম্যাপ ও স্পট দ্য নেম দিয়ে জেলা চেনা"],["Rebuild the map in Jigsaw","জিগস দিয়ে মানচিত্র জোড়া"],["Neighbour Net, Compass, Memory Matrix and Liars","নেইবার নেট, কম্পাস, মেমরি ম্যাট্রিক্স ও লায়ার্স"],["Single-player and multiplayer","একক ও মাল্টিপ্লেয়ার"],["Clues, difficulty levels and timed play","ক্লু, কঠিনতার ধাপ ও সময় ধরে খেলা"]],"TypeScript, Tailwind CSS","https://amar-bangladesh.onrender.com/"],
[["No-Cookie YouTube","No-Cookie YouTube"],["Chrome extension","Chrome এক্সটেনশন"],
["A privacy extension that redirects YouTube videos to youtube-nocookie.com, Google’s privacy-enhanced embed domain.","একটি প্রাইভেসি এক্সটেনশন, যা ইউটিউব ভিডিওকে গুগলের youtube-nocookie.com ডোমেইনে পাঠায়।"],
["It makes the more private way of watching a one-switch habit.","একটি সুইচেই তুলনামূলক ব্যক্তিগতভাবে ভিডিও দেখা অভ্যাস হয়ে যায়।"],
[["Four ways to open a video: new tab, current tab, overlay or floating player","ভিডিও খোলার চার উপায়: নতুন ট্যাব, বর্তমান ট্যাব, ওভারলে বা ফ্লোটিং প্লেয়ার"],["Playback speed control with keyboard shortcuts","কিবোর্ড শর্টকাটসহ স্পিড কন্ট্রোল"],["Light, dark and system themes","লাইট, ডার্ক ও সিস্টেম থিম"],["Export and import of settings","সেটিংস এক্সপোর্ট ও ইমপোর্ট"],["Redirect indicators and adjustable redirect delay","রিডাইরেক্ট নির্দেশক ও বিলম্বের সময় নির্ধারণ"]],"JavaScript, Chrome extension",P+"No-Cookie-YouTube/"]];

const AWARDS=[
[["Top 6 team","সেরা ৬ দল"],["Code Rush CTF","Code Rush CTF"]],
[["70% scholarship","৭০% স্কলারশিপ"],["PTAK Case Competition","PTAK Case Competition"]],
[["Finalist","ফাইনালিস্ট"],["HULT Prize","HULT Prize"]],
[["Certified","সার্টিফায়েড"],["CSCA","CSCA"]]];
