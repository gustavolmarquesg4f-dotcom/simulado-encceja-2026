(()=>{'use strict';
const $=id=>document.getElementById(id);
const START=new Date('2026-12-23T00:00:00-03:00');
function dayNo(){const now=new Date();return Math.max(1,Math.floor((now-START)/86400000)+1)}
function plan(){
  const d=dayNo();
  if(d<=4)return{phase:'FASE 1 · SOBREVIVÊNCIA PROFISSIONAL',title:'Falar sem travar',focus:'Apresentação, função, projeto, pedir repetição e confirmar entendimento.',scenario:'Apresente-se, explique seu papel e responda perguntas curtas sobre seu trabalho.'};
  if(d<=8)return{phase:'FASE 2 · REUNIÕES',title:'Participar de reunião',focus:'Status, progresso, blockers, prazos, dependências e próximos passos.',scenario:'Faça um status update completo e responda perguntas sobre prazo e bloqueios.'};
  if(d<=12)return{phase:'FASE 3 · PROJETO',title:'Conduzir situações difíceis',focus:'Riscos, decisões, escopo, discordância educada e negociação de prazo.',scenario:'Explique um risco, proponha uma ação e negocie um próximo passo.'};
  return{phase:'FASE 4 · SIMULAÇÃO REAL',title:'Trabalhar em inglês',focus:'Reuniões completas, perguntas inesperadas e respostas sem roteiro.',scenario:'Simulação de reunião internacional de 30 minutos, sem roteiro fixo.'};
}
function css(){if($('intensive28css'))return;const s=document.createElement('style');s.id='intensive28css';s.textContent=`
.intensive-home{max-width:1050px;margin:0 auto;padding:2px}.intensive-hero{background:#fff;border:1px solid #e4eae7;border-radius:26px;padding:30px;box-shadow:0 18px 55px rgba(24,52,43,.08)}.intensive-kicker{font-size:.72rem;letter-spacing:.12em;font-weight:900;color:#176b57}.intensive-hero h2{font-size:clamp(2rem,5vw,3.35rem);line-height:1.02;letter-spacing:-.045em;margin:10px 0 12px}.intensive-hero p{color:#66736e;font-size:1rem;line-height:1.55;max-width:760px}.intensive-total{display:inline-flex;gap:8px;align-items:center;margin-top:10px;padding:8px 11px;border-radius:999px;background:#e8f4ef;color:#176b57;font-weight:900;font-size:.78rem}.intensive-blocks{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px}.intensive-block{background:#fff;border:1px solid #e4eae7;border-radius:18px;padding:17px}.intensive-block strong{display:block;font-size:1.05rem;margin-bottom:5px}.intensive-block span{color:#176b57;font-weight:900;font-size:.76rem}.intensive-block p{margin:7px 0 0;color:#66736e;font-size:.83rem;line-height:1.45}.intensive-focus{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.intensive-card{background:#fff;border:1px solid #e4eae7;border-radius:18px;padding:19px}.intensive-card h3{margin:5px 0 8px}.intensive-card p{margin:0;color:#66736e;line-height:1.5}.intensive-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:17px}.intensive-actions button{min-height:50px;border-radius:14px;padding:0 18px;font:inherit;font-weight:900}.intensive-primary{border:0;background:#176b57;color:#fff}.intensive-secondary{border:1px solid #dce5e1;background:#fff;color:#15211d}.intensive-rule{margin-top:12px;padding:14px 16px;border-radius:15px;background:#f4f8f6;color:#42514c;font-size:.87rem;line-height:1.5}
@media(max-width:820px){.intensive-home{padding:12px}.intensive-hero{padding:22px 18px;border-radius:22px}.intensive-hero h2{font-size:2rem}.intensive-blocks{grid-template-columns:1fr 1fr}.intensive-focus{grid-template-columns:1fr}}
@media(max-width:420px){.intensive-blocks{grid-template-columns:1fr}}
`;document.head.appendChild(s)}
function render(){
 const root=$('coachHome');if(!root)return;
 const p=plan(),d=dayNo();
 root.dataset.intensive='28';
 root.innerHTML=`<div class="intensive-home">
 <section class="intensive-hero">
  <div class="intensive-kicker">PLANO INTENSIVO · DIA ${d} · ${p.phase}</div>
  <h2>${p.title}</h2>
  <p>Objetivo imediato: chegar ao projeto internacional de janeiro conseguindo entender o contexto, responder, pedir esclarecimento e conduzir conversas profissionais sem ficar paralisado.</p>
  <div class="intensive-total">3 HORAS HOJE · FOCO EM FALA E ESCUTA</div>
  <div class="intensive-actions"><button class="intensive-primary" id="intensiveStart">Começar com o Daniel</button><button class="intensive-secondary" id="intensivePractice">Treino complementar</button></div>
 </section>
 <section class="intensive-blocks">
  <article class="intensive-block"><span>45 MIN</span><strong>Escuta + shadowing</strong><p>Ouvir inglês profissional, repetir em voz alta e copiar ritmo e entonação. Nada de estudo passivo.</p></article>
  <article class="intensive-block"><span>60 MIN</span><strong>Daniel ao vivo</strong><p>Conversa guiada. Você responde de verdade; Daniel corrige apenas o que mais atrapalha sua comunicação.</p></article>
  <article class="intensive-block"><span>45 MIN</span><strong>Simulação de reunião</strong><p>Status, prazo, risco, blocker, decisão, dependência e perguntas inesperadas.</p></article>
  <article class="intensive-block"><span>30 MIN</span><strong>Fixação</strong><p>Revisar erros do dia, frases de sobrevivência e gravar um resumo de 2–5 minutos sem ler.</p></article>
 </section>
 <section class="intensive-focus">
  <article class="intensive-card"><div class="intensive-kicker">FOCO DE HOJE</div><h3>${p.focus}</h3><p>${p.scenario}</p></article>
  <article class="intensive-card"><div class="intensive-kicker">REGRA ATÉ JANEIRO</div><h3>Comunicação antes de perfeição</h3><p>Você não vai parar para procurar a frase perfeita. Vai usar inglês simples, confirmar entendimento e manter a conversa andando.</p></article>
 </section>
 <div class="intensive-rule"><b>Frases obrigatórias:</b> Could you say that again more slowly? · Let me make sure I understood. · From my side... · The main risk is... · We are waiting on... · I’ll check and get back to you. · Can we confirm the next steps?</div>
 </div>`;
 $('intensiveStart').onclick=()=>{document.getElementById('graceLiveNav')?.click();setTimeout(()=>window.GraceDialogueCoach?.start?.(),300)};
 $('intensivePractice').onclick=()=>document.getElementById('guidedPathNav')?.click();
}
function init(){css();let n=0;const t=setInterval(()=>{const r=$('coachHome');if(r&&r.classList.contains('active')&&r.dataset.intensive!=='28')render();if(++n>240)clearInterval(t)},500);document.addEventListener('click',()=>setTimeout(()=>{const r=$('coachHome');if(r?.classList.contains('active'))render()},80),true)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();