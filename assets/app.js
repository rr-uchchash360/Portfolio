const $=s=>document.querySelector(s), root=document.documentElement;
const store={get(k){try{return localStorage[k]}catch(e){}},set(k,v){try{localStorage[k]=v}catch(e){}}};
let lang=store.get('lang')==='bn'?1:0, io;
const t=v=>v?v[lang]:'';
const ext='target="_blank" rel="noopener"';
const link=(u,label,c='')=>`<a class="btn ${c}" href="${u}" ${u[0]==='#'||u.startsWith('mailto')?'':ext}>${label}</a>`;
const GMAIL=`https://mail.google.com/mail/?view=cm&fs=1&to=${LINKS.email}`;
const projects=()=>PROJECTS.map(([n,type,sum,why,f,tools,u],i)=>`<article class="world w${i}" id="p${i}"><div class="art">${ART[i]}</div><div>
<p class="type">${t(type)}</p><h3>${t(n)}</h3><p class="sum">${t(sum)}</p><p><b>${t(UI.why)}:</b> ${t(why)}</p>
<ul>${f.map(x=>`<li>${t(x)}</li>`).join('')}</ul><p class="type">${tools}</p>${u?link(u,t(u.includes('amar-bangladesh')?UI.play:UI.open),'solid'):''}</div></article>`).join('');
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
 root.lang=lang?'bn':'en';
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
 <p class="addr" aria-live="polite">${LINKS.email}</p><p>${t(UI.more)}</p>${link(LINKS.connect,'Connect')}${link(LINKS.github,'GitHub')}${link(LINKS.linkedin,'LinkedIn')}${link(LINKS.resume,t(UI.resume))}`;
 $('#copy').onclick=e=>navigator.clipboard?.writeText(LINKS.email).then(()=>e.target.textContent=t(UI.copied),()=>{});
 $('#lang').textContent=lang?'EN':'বাং';
 $('#lang').setAttribute('aria-label',lang?'Switch to English':'বাংলায় দেখুন');
 io?.disconnect();
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)
  document.querySelectorAll('#nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+e.target.id))}),{rootMargin:'-30% 0px -60%'});
 document.querySelectorAll('main section[id],#contact').forEach(s=>io.observe(s));
}
function progress(){$('#bar').style.scale=`${scrollY/Math.max(1,root.scrollHeight-innerHeight)} 1`}
function themeLabel(){const d=root.dataset.theme==='dark';$('#theme').textContent=d?'☀':'☾';
 $('#theme').setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme')}
$('#theme').onclick=()=>{store.set('theme',root.dataset.theme=root.dataset.theme==='dark'?'light':'dark');themeLabel()};
matchMedia('(prefers-color-scheme:dark)').addEventListener?.('change',e=>{if(!store.get('theme')){root.dataset.theme=e.matches?'dark':'light';themeLabel()}});
$('#lang').onclick=()=>{lang^=1;store.set('lang',lang?'bn':'en');render()};
addEventListener('scroll',progress,{passive:true});
render();themeLabel();progress();
setTimeout(()=>$('#intro').remove(),1500);
