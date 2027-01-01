const $=s=>document.querySelector(s), root=document.documentElement;
const store={get(k){try{return localStorage[k]}catch(e){}},set(k,v){try{localStorage[k]=v}catch(e){}}};
const LANGS=[['en','English'],['zh','中文'],['es','Español'],['ar','العربية'],['fr','Français'],['bn','বাংলা']];
let lang=LANGS.some(l=>l[0]===store.get('lang'))?store.get('lang'):(navigator.languages||[]).map(l=>l.slice(0,2)).find(c=>LANGS.some(l=>l[0]===c))||'en', io;
const EXTRA=['zh','es','ar','fr'];
const digits=s=>lang==='ar'?s.replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):s;
const t=v=>!v?'':lang==='bn'?BN[v[0]]||v[1]:digits(I18N[v[0]]?.[EXTRA.indexOf(lang)]||v[0]);
const L=s=>t([s,s]);
const ext='target="_blank" rel="noopener"';
const link=(u,label,c='')=>`<a class="btn ${c}" href="${u}" ${u[0]==='#'||u.startsWith('mailto')?'':ext}>${label}</a>`;
const GMAIL=`https://mail.google.com/mail/?view=cm&fs=1&to=${LINKS.email}`;
const projects=()=>PROJECTS.map(([n,type,sum,why,f,tools,u],i)=>`<article class="world w${i}" id="p${i}"><div class="art">${ART[i]}</div><div>
<p class="type">${t(type)}</p><h3>${t(n)}</h3><p class="sum">${t(sum)}</p><p><b>${t(UI.why)}:</b> ${t(why)}</p>
<ul>${f.map(x=>`<li>${t(x)}</li>`).join('')}</ul><p class="type">${L(tools)}</p>${u?link(u,t(u.includes('amar-bangladesh')?UI.play:UI.open),'solid'):''}</div></article>`).join('');
const by=id=>CHAPTERS.find(c=>c.id===id);
const head=(id,title)=>`<section id="${id}"><h2>${t(title)}</h2>`;
const rows=ids=>ids.flatMap(id=>by(id).items);
const node=([h,m,d],inner='',c='')=>`<li class="${c}"><p class="when">${t(m)}</p><h3>${t(h)}</h3><p>${t(d)}</p>${inner}</li>`;
function timeline(){
 const [school,college]=by('roots').items, [uni]=by('learn').items, [job]=by('work').items;
 const intern=`<div class="intern"><p class="tag">${t(UI.during)}</p><p class="when">${t(job[1])}</p><h3>${t(job[0])}</h3><p>${t(job[2])}</p></div>`;
 const [when,title,text]=UI.grad;
 return `<ol class="line">${node(school)}${node(college)}${node(uni,intern,'uni')}${node([title,when,text],'','end')}</ol>`;
}
function render(){
 root.lang=lang;document.title=`${t(UI.name)} | ${L('Portfolio')}`;$('.brand img').alt=L('Home');$('#nav').setAttribute('aria-label',L('Portfolio'));
 root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';
 $('.skip').textContent=t(UI.skip);$('#lang').value=lang;$('#lang').setAttribute('aria-label',t(UI.langName));themeLabel();
 const nav=[['projects',by('projects').nav],['journey',UI.journey],['awards',UI.awards],['skills',by('skills').nav],['contact',UI.say]];
 $('#nav').innerHTML=nav.map(([id,v])=>`<a href="#${id}">${t(v)}</a>`).join('');
 $('#main').innerHTML=`<section class="hero" id="top"><div><p class="who">${t(UI.name)}, ${t(UI.place)}</p><h1>${t(UI.hero)}</h1><p class="sum">${t(UI.sub)}</p>
 ${link('#projects',t(by('projects').nav),'solid')}${link('#contact',t(UI.say))}${link(LINKS.resume,t(UI.resume))}</div>
 <div class="mosaic">${PROJECTS.map((p,i)=>`<a class="tile" href="#p${i}">${ART[i]}<span>${t(p[0])}</span></a>`).join('')}</div></section>`
 +head('projects',by('projects').title)+`<div class="grid">${projects()}</div><p class="more">${t(UI.more)} <a href="${LINKS.github}" ${ext}>GitHub</a>, <a href="${LINKS.linkedin}" ${ext}>LinkedIn</a></p></section>`
 +head('journey',UI.journey)+timeline()+`</section>`
 +head('awards',UI.awards)+`<ul class="awards">${AWARDS.map(([h,d])=>`<li><h3>${t(h)}</h3><p>${t(d)}</p></li>`).join('')}</ul></section>`
 +head('skills',by('skills').title)+`<div class="cols">${rows(['skills','next']).map(([h,,d])=>`<div><h3>${t(h)}</h3><p>${t(d)}</p></div>`).join('')}</div></section>`;
 $('#contact').innerHTML=`<h2>${t(UI.say)}</h2><p>${t(UI.collab)}</p>
 ${link('mailto:'+LINKS.email,t(UI.email),'solid')}${link(GMAIL,t(UI.gmail))}<button class="btn" id="copy">${t(UI.copy)}</button>
 <p class="addr" aria-live="polite">${LINKS.email}</p><p>${t(UI.more)}</p>${link(LINKS.connect,L('Connect'))}${link(LINKS.github,'GitHub')}${link(LINKS.linkedin,'LinkedIn')}${link(LINKS.resume,t(UI.resume))}`;
 $('#copy').onclick=e=>navigator.clipboard?.writeText(LINKS.email).then(()=>e.target.textContent=t(UI.copied),()=>{});
 io?.disconnect();
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)
  document.querySelectorAll('#nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+e.target.id))}),{rootMargin:'-30% 0px -60%'});
 document.querySelectorAll('main section[id],#contact').forEach(s=>io.observe(s));
}
function progress(){$('#bar').style.scale=`${scrollY/Math.max(1,root.scrollHeight-innerHeight)} 1`}
function themeLabel(){const d=root.dataset.theme==='dark';$('#theme').innerHTML=`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">${d?'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>':'<path d="M20 14.5A8.5 8.5 0 119.5 4 7 7 0 0020 14.5z"/>'}</svg>`;
 $('#theme').setAttribute('aria-label',t(d?UI.toLight:UI.toDark))}
$('#theme').onclick=()=>{store.set('theme',root.dataset.theme=root.dataset.theme==='dark'?'light':'dark');themeLabel()};
matchMedia('(prefers-color-scheme:dark)').addEventListener?.('change',e=>{if(!store.get('theme')){root.dataset.theme=e.matches?'dark':'light';themeLabel()}});
$('#lang').innerHTML=LANGS.map(([v,n])=>`<option value="${v}">${n}</option>`).join('');
$('#lang').onchange=e=>{store.set('lang',lang=e.target.value);render()};
addEventListener('scroll',progress,{passive:true});
render();themeLabel();progress();
setTimeout(()=>$('#intro').remove(),1500);
