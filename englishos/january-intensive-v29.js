(()=>{'use strict';
const $=id=>document.getElementById(id);
const START=new Date('2026-12-23T00:00:00-03:00');
const DAYS=[
 {title:'Apresentação profissional',focus:'Quem você é, seu papel, experiência e como trabalha.',loora:'Roleplay: first meeting with an international team.',shadow:'Busque: project manager introduction / kickoff meeting English.'},
 {title:'Status de projeto',focus:'Progresso, entregas, pendências e próximos passos.',loora:'Roleplay: give a project status update.',shadow:'Busque: project status meeting / daily standup English.'},
 {title:'Blockers e dependências',focus:'Explicar o que está impedindo avanço e de quem você depende.',loora:'Roleplay: explain a blocker and ask for support.',shadow:'Busque: blocker dependency standup meeting.'},
 {title:'Prazo e estimativa',focus:'Datas, atraso, estimativa, compromisso e renegociação.',loora:'Roleplay: negotiate a deadline with a client.',shadow:'Busque: deadline negotiation project meeting.'},
 {title:'Pedir esclarecimento',focus:'Não entendeu? Peça repetição, confirme entendimento e reformule.',loora:'Roleplay: clarification in a fast business meeting.',shadow:'Busque: asking for clarification business English.'},
 {title:'Participar de reunião',focus:'Entrar na conversa, interromper com educação e responder perguntas.',loora:'Roleplay: participate actively in a team meeting.',shadow:'Busque: business meeting phrases interrupt politely.'},
 {title:'Riscos e problemas',focus:'Explicar impacto, probabilidade, mitigação e dono da ação.',loora:'Roleplay: present a project risk and mitigation plan.',shadow:'Busque: project risk review meeting English.'},
 {title:'Decisão e trade-off',focus:'Apresentar opções, recomendar caminho e explicar consequências.',loora:'Roleplay: recommend an option and defend your decision.',shadow:'Busque: decision making meeting English.'},
 {title:'Escopo e prioridade',focus:'O que entra, o que fica fora e o que precisa vir primeiro.',loora:'Roleplay: discuss scope and priorities with stakeholders.',shadow:'Busque: project scope priority meeting.'},
 {title:'Cliente e alinhamento',focus:'Expectativa, compromisso, follow-up e mensagens profissionais.',loora:'Roleplay: client alignment meeting.',shadow:'Busque: client project meeting English.'},
 {title:'Kickoff internacional',focus:'Objetivo, papéis, plano, riscos, governança e próximos passos.',loora:'Roleplay: lead a project kickoff meeting.',shadow:'Busque: project kickoff meeting full example.'},
 {title:'Simulação completa',focus:'Reunião inteira sem roteiro: apresentação, status, risco, decisão e fechamento.',loora:'Custom roleplay: 30-minute international project meeting.',shadow:'Busque: full project management meeting English.'}
];
function dayNo(){return Math.max(1,Math.floor((new Date()-START)/86400000)+1)}
function today(){const n=dayNo();return DAYS[(n-1)%DAYS.length]}
function key(){return 'englishos-intensive-v29-'+dayNo()}
function done(){try{return JSON.parse(localStorage.getItem(key())||'[]')}catch{return[]}}
function save(a){localStorage.setItem(key(),JSON.stringify(a))}
function css(){if($('intensive29css'))return;const s=document.createElement('style');s.id='intensive29css';s.textContent=`
.intensive-home{max-width:1080px;margin:0 auto;padding:4px}.intensive-hero,.intensive-card,.intensive-block{background:#fff;border:1px solid #e4eae7;box-shadow:0 14px 45px rgba(24,52,43,.06)}.intensive-hero{border-radius:26px;padding:28px}.intensive-kicker{font-size:.72rem;letter-spacing:.12em;font-weight:900;color:#176b57}.intensive-hero h2{font-size:clamp(2rem,5vw,3.2rem);line-height:1.02;letter-spacing:-.045em;margin:9px 0}.intensive-hero p{color:#66736e;line-height:1.55;max-width:800px}.intensive-total{display:inline-flex;margin-top:9px;padding:8px 11px;border-radius:999px;background:#e8f4ef;color:#176b57;font-weight:900;font-size:.78rem}.intensive-progress{height:9px;background:#edf2ef;border-radius:99px;overflow:hidden;margin-top:15px}.intensive-progress>i{display:block;height:100%;background:#176b57;width:0;transition:.2s}.intensive-blocks{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:14px}.intensive-block{border-radius:19px;padding:19px;position:relative}.intensive-block.is-done{opacity:.62}.intensive-block .time{font-size:.76rem;font-weight:900;color:#176b57}.intensive-block h3{font-size:1.08rem;margin:6px 0}.intensive-block p{color:#66736e;font-size:.9rem;line-height:1.5;margin:5px 0}.intensive-tool{font-size:.78rem!important;color:#42514c!important;font-weight:800}.intensive-check{margin-top:12px;min-height:40px;border-radius:11px;border:1px solid #dce5e1;background:#f8faf9;padding:0 12px;font-weight:850;color:#26352f}.intensive-check.done{background:#e8f4ef;color:#176b57;border-color:#cbe4da}.intensive-focus{display:grid;grid-template-columns:1.2fr .8fr;gap:12px;margin-top:12px}.intensive-card{border-radius:19px;padding:20px}.intensive-card h3{margin:5px 0 8px}.intensive-card p{margin:0;color:#66736e;line-height:1.5}.intensive-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}.intensive-actions button{min-height:48px;border-radius:13px;padding:0 17px;font:inherit;font-weight:900}.intensive-primary{border:0;background:#176b57;color:#fff}.intensive-secondary{border:1px solid #dce5e1;background:#fff;color:#15211d}.intensive-rule{margin-top:12px;padding:14px 16px;border-radius:15px;background:#f4f8f6;color:#42514c;font-size:.88rem;line-height:1.55}.intensive-mini{font-size:.78rem;color:#83908b;margin-top:8px}
@media(max-width:760px){.intensive-home{padding:10px}.intensive-hero{padding:22px 18px}.intensive-blocks,.intensive-focus{grid-template-columns:1fr}.intensive-hero h2{font-size:2rem}}
`;document.head.appendChild(s)}
function render(){
 const root=$('coachHome');if(!root)return;
 const d=dayNo(),p=today(),completed=done();
 root.dataset.intensive='29';
 root.innerHTML=`<div class="intensive-home">
 <section class="intensive-hero">
  <div class="intensive-kicker">PROJETO INTERNACIONAL · DIA ${d}</div>
  <h2>${p.title}</h2>
  <p><b>Foco:</b> ${p.focus}</p>
  <div class="intensive-total">3 HORAS · TODOS OS DIAS ATÉ JANEIRO</div>
  <div class="intensive-progress"><i id="intensiveBar"></i></div>
  <div class="intensive-mini" id="intensiveProgressText"></div>
  <div class="intensive-actions"><button class="intensive-primary" id="intensiveDaniel">Treinar roteiro com Daniel</button><button class="intensive-secondary" id="intensivePractice">Abrir treino do EnglishOS</button></div>
 </section>
 <section class="intensive-blocks">
  <article class="intensive-block" data-b="0"><div class="time">45 MIN · YOUTUBE / PODCAST</div><h3>1. Ouvido e shadowing</h3><p>${p.shadow}</p><p>Legenda em inglês. Pause e repita em voz alta copiando ritmo, ligação e entonação. Não assista passivamente.</p><button class="intensive-check" data-check="0"></button></article>
  <article class="intensive-block" data-b="1"><div class="time">45 MIN · ENGLISHOS + NOTAS</div><h3>2. Roteiro do cargo</h3><p>Escreva e refine respostas que você realmente vai usar: apresentação, status, bloqueios, prazo, risco, decisão e dúvidas.</p><p class="intensive-tool">Hoje: ${p.focus}</p><button class="intensive-check" data-check="1"></button></article>
  <article class="intensive-block" data-b="2"><div class="time">60 MIN · LOORA</div><h3>3. Fala intensiva</h3><p>${p.loora}</p><p>Treine sem ler. Refazer a mesma situação 2–3 vezes é melhor que trocar de assunto toda hora. Foque no feedback de pronúncia e fluência.</p><button class="intensive-check" data-check="2"></button></article>
  <article class="intensive-block" data-b="3"><div class="time">30 MIN · LOORA + NOTAS</div><h3>4. Revisão ativa</h3><p>Pegue 5–10 erros/frases da sessão. Reescreva em frases suas, fale cada uma várias vezes e termine com um resumo de 2 minutos sem ler.</p><button class="intensive-check" data-check="3"></button></article>
 </section>
 <section class="intensive-focus">
  <article class="intensive-card"><div class="intensive-kicker">META DO DIA</div><h3>Sair conseguindo falar sobre: ${p.title}</h3><p>No fim das 3 horas você deve conseguir responder por 2–5 minutos sem roteiro e sobreviver a perguntas de continuação.</p></article>
  <article class="intensive-card"><div class="intensive-kicker">COMO USAR DANIEL + LOORA</div><h3>Não são concorrentes</h3><p>Daniel prepara o conteúdo real do seu cargo e simula seu projeto. Loora trabalha repetição, pronúncia e fluência. Os erros do Loora voltam para o seu roteiro do dia seguinte.</p></article>
 </section>
 <div class="intensive-rule"><b>Frases de sobrevivência:</b> Could you say that again more slowly? · Let me make sure I understood. · From my side... · The main risk is... · We are waiting on... · I’ll check and get back to you. · Can we confirm the next steps?</div>
 </div>`;
 function refresh(){const a=done();document.querySelectorAll('[data-check]').forEach(b=>{const i=Number(b.dataset.check),ok=a.includes(i);b.textContent=ok?'✓ Concluído':'Marcar como concluído';b.classList.toggle('done',ok);b.closest('.intensive-block')?.classList.toggle('is-done',ok)});const pct=Math.round(a.length/4*100);$('intensiveBar').style.width=pct+'%';$('intensiveProgressText').textContent=a.length+'/4 blocos concluídos · '+pct+'% do treino de hoje'}
 document.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.check),a=done(),n=a.includes(i)?a.filter(x=>x!==i):[...a,i];save(n);refresh()});
 $('intensiveDaniel').onclick=()=>{document.getElementById('graceLiveNav')?.click();setTimeout(()=>window.GraceDialogueCoach?.start?.(),350)};
 $('intensivePractice').onclick=()=>document.getElementById('guidedPathNav')?.click();
 refresh();
}
function init(){css();let n=0;const t=setInterval(()=>{const r=$('coachHome');if(r&&r.classList.contains('active')&&r.dataset.intensive!=='29')render();if(++n>240)clearInterval(t)},500);document.addEventListener('click',()=>setTimeout(()=>{const r=$('coachHome');if(r?.classList.contains('active')&&r.dataset.intensive!=='29')render()},80),true)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();