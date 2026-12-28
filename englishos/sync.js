(()=>{"use strict";
const data=window.EnglishAcademyData;if(!data)return;
const attached=new WeakMap();
function make(tag,cl,txt){const e=document.createElement(tag);if(cl)e.className=cl;if(txt!=null)e.textContent=txt;return e}
function fmt(t){return Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0")}
function mount(a){if(attached.has(a)||!a.matches('audio'))return;
const details=make('details','sync-reader');details.hidden=true;const summary=make('summary','','Acompanhar roteiro sincronizado');const body=make('div','sync-body');const bar=make('div','sync-toolbar');const status=make('span','sync-status','Selecione uma fala para ouvir');status.setAttribute('role','status');const pt=make('button','sync-btn','Ocultar português');pt.type='button';bar.append(status,pt);const list=make('div','sync-list');body.append(bar,list);details.append(summary,body);
let id='',rows=[],current=-1,phase='',hide=false;
function identify(){const m=(a.getAttribute('src')||'').match(/(?:^|\/)(\d\d)\.mp3(?:[?#].*)?$/);return m?.[1]||''}
function updateSource(){const k=identify();if(k===id)return;id=k;const ep=data.episodes[k],times=data.cues[k];list.replaceChildren();rows=[];current=-1;phase='';details.hidden=!ep||!times;
if(!ep||!times)return;
ep.en.forEach((en,i)=>{const row=make('button','sync-line');row.type='button';const who=make('span','sync-who',(i%2?'Gustavo · sua fala':'Colega')+' · '+fmt(times[i].start));const e=make('span','sync-en',en);e.lang='en';const p=make('span','sync-pt',ep.pt[i]);row.append(who,e,p);row.onclick=()=>{a.currentTime=times[i].start;a.play().catch(()=>{});tick(true)};list.append(row);rows.push(row)});status.textContent=k==='01'?'Sincronizado por fala (aproximado)':'Inglês, tradução e repetição sincronizados';
}
function tick(force=false){if(!details.open||!id||!rows.length)return;const t=a.currentTime||0,cs=data.cues[id];let i=0;for(let x=0;x<cs.length;x++){if(t>=cs[x].start)i=x;else break}const c=cs[i];let ph=c.ptStart==null?'Fala '+(i+1):t<c.slowEnd?'Inglês devagar':t<c.ptStart?'Preparar a tradução':t<c.ptEnd?'Tradução':t<c.repeatStart?'Preparar repetição':t<c.repeatEnd?'Inglês natural':'Sua vez de repetir';
if(i!==current||force){rows.forEach((r,j)=>{r.classList.toggle('sync-active',i===j);if(i===j)r.setAttribute('aria-current','true');else r.removeAttribute('aria-current')});if(!a.paused||force){const active=rows[i];list.scrollTop=active.offsetTop-list.clientHeight/2+active.offsetHeight/2}current=i}
if(ph!==phase||force){status.textContent=ph+' · '+(i+1)+'/'+cs.length;rows[i].classList.toggle('sync-portuguese',ph==='Tradução');rows.forEach((r,j)=>{if(j!==i)r.classList.remove('sync-portuguese')});phase=ph}}
pt.onclick=()=>{hide=!hide;list.classList.toggle('sync-hide',hide);pt.textContent=hide?'Mostrar português':'Ocultar português'};
details.addEventListener('toggle',()=>tick(true));a.addEventListener('timeupdate',()=>tick());a.addEventListener('seeked',()=>tick(true));a.addEventListener('loadedmetadata',()=>{updateSource();tick(true)});
new MutationObserver(()=>{updateSource();tick(true)}).observe(a,{attributes:true,attributeFilter:['src']});
attached.set(a,details);a.after(details);updateSource();if(a.hasAttribute('data-sync-open'))details.open=true;
}
function scan(n){if(n.nodeType!==1&&n.nodeType!==9)return;if(n.matches?.('audio'))mount(n);n.querySelectorAll?.('audio').forEach(mount)}
scan(document);new MutationObserver(rs=>rs.forEach(r=>r.addedNodes.forEach(scan))).observe(document.body,{childList:true,subtree:true});
})();
