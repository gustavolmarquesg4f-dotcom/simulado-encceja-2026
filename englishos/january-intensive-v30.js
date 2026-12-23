(()=>{'use strict';
const $=id=>document.getElementById(id);
const START=new Date('2026-12-23T00:00:00-03:00');
const DAYS=[
 {title:'Apresentação profissional',focus:'Quem você é, seu papel, experiência e como trabalha.',loora:'Roleplay: first meeting with an international team.',shadow:'project manager introduction / kickoff meeting English',script:[
  ["Hi, I’m Gustavo. I work with IT project management and agile teams.","Oi, eu sou o Gustavo. Trabalho com gestão de projetos de TI e times ágeis."],
  ["I have more than seventeen years of experience in technology.","Tenho mais de dezessete anos de experiência em tecnologia."],
  ["My role is to coordinate people, priorities, risks and delivery.","Meu papel é coordenar pessoas, prioridades, riscos e entregas."],
  ["I work closely with technical teams, clients and leadership.","Trabalho de perto com times técnicos, clientes e liderança."],
  ["My main goal is to keep the project moving and make decisions clear.","Meu principal objetivo é manter o projeto avançando e deixar as decisões claras."],
  ["If something is unclear, I prefer to confirm before moving forward.","Se algo não estiver claro, prefiro confirmar antes de avançar."]
 ]},
 {title:'Status de projeto',focus:'Progresso, entregas, pendências e próximos passos.',loora:'Roleplay: give a project status update.',shadow:'project status meeting / daily standup English',script:[
  ["Let me give you a quick status update.","Deixe-me dar uma atualização rápida do status."],
  ["The team completed the main activities planned for this week.","O time concluiu as principais atividades planejadas para esta semana."],
  ["We still have two items in progress.","Ainda temos dois itens em andamento."],
  ["There is one dependency that may affect the timeline.","Há uma dependência que pode afetar o cronograma."],
  ["At this point, we are still on track.","Neste momento, ainda estamos dentro do planejado."],
  ["The next step is to validate the delivery with the client.","O próximo passo é validar a entrega com o cliente."]
 ]},
 {title:'Blockers e dependências',focus:'Explicar impedimentos e pedir ajuda.',loora:'Roleplay: explain a blocker and ask for support.',shadow:'blocker dependency standup meeting English',script:[
  ["We have one blocker that needs attention.","Temos um impedimento que precisa de atenção."],
  ["The team is waiting for access from another area.","O time está aguardando acesso de outra área."],
  ["Without this access, we cannot complete the next step.","Sem esse acesso, não conseguimos concluir o próximo passo."],
  ["The impact is mainly on the schedule.","O impacto é principalmente no cronograma."],
  ["Could you help us escalate this dependency?","Você poderia nos ajudar a escalar essa dependência?"],
  ["Once we get the access, the team can move forward.","Assim que recebermos o acesso, o time poderá avançar."]
 ]},
 {title:'Prazo e estimativa',focus:'Datas, atraso, estimativa e renegociação.',loora:'Roleplay: negotiate a deadline with a client.',shadow:'deadline negotiation project meeting English',script:[
  ["Based on the current situation, we need to review the deadline.","Com base na situação atual, precisamos revisar o prazo."],
  ["The original estimate did not include this dependency.","A estimativa original não incluía essa dependência."],
  ["I want to avoid committing to a date we cannot meet.","Quero evitar assumir uma data que não conseguiremos cumprir."],
  ["The team needs two more days to finish the work safely.","O time precisa de mais dois dias para concluir o trabalho com segurança."],
  ["Can we align on a new target date?","Podemos alinhar uma nova data-alvo?"],
  ["I will confirm the final estimate after the technical review.","Vou confirmar a estimativa final após a revisão técnica."]
 ]},
 {title:'Pedir esclarecimento',focus:'Pedir repetição, confirmar entendimento e reformular.',loora:'Roleplay: clarification in a fast business meeting.',shadow:'asking for clarification business English',script:[
  ["Could you say that again more slowly, please?","Você poderia dizer isso novamente mais devagar, por favor?"],
  ["Let me make sure I understood.","Deixe-me confirmar se entendi."],
  ["Are you saying that this is the top priority?","Você está dizendo que esta é a prioridade principal?"],
  ["Could you clarify what you mean by that?","Você poderia esclarecer o que quer dizer com isso?"],
  ["So the deadline remains the same, correct?","Então o prazo continua o mesmo, correto?"],
  ["Thanks. That is clear now.","Obrigado. Agora ficou claro."]
 ]},
 {title:'Participar de reunião',focus:'Entrar na conversa e responder com segurança.',loora:'Roleplay: participate actively in a team meeting.',shadow:'business meeting phrases interrupt politely',script:[
  ["I’d like to add one point here.","Eu gostaria de acrescentar um ponto aqui."],
  ["From my side, the main concern is the timeline.","Da minha parte, a principal preocupação é o cronograma."],
  ["I agree with the direction, but we need to check the dependency.","Concordo com a direção, mas precisamos verificar a dependência."],
  ["Can I ask one question before we move on?","Posso fazer uma pergunta antes de avançarmos?"],
  ["That makes sense to me.","Isso faz sentido para mim."],
  ["Can we confirm the next steps before we finish?","Podemos confirmar os próximos passos antes de terminar?"]
 ]},
 {title:'Riscos e problemas',focus:'Impacto, mitigação e ação.',loora:'Roleplay: present a project risk and mitigation plan.',shadow:'project risk review meeting English',script:[
  ["The main risk is related to the integration.","O principal risco está relacionado à integração."],
  ["If it happens, it may delay the delivery.","Se acontecer, poderá atrasar a entrega."],
  ["The probability is moderate, but the impact is high.","A probabilidade é moderada, mas o impacto é alto."],
  ["Our mitigation plan is to test the integration earlier.","Nosso plano de mitigação é testar a integração mais cedo."],
  ["We also need a clear owner for this action.","Também precisamos de um responsável claro por essa ação."],
  ["I will track this risk and bring an update tomorrow.","Vou acompanhar esse risco e trazer uma atualização amanhã."]
 ]},
 {title:'Decisão e trade-off',focus:'Opções, recomendação e consequências.',loora:'Roleplay: recommend an option and defend your decision.',shadow:'decision making meeting English',script:[
  ["We have two possible options.","Temos duas opções possíveis."],
  ["Option one is faster, but it has more technical risk.","A opção um é mais rápida, mas tem mais risco técnico."],
  ["Option two takes longer, but it is more stable.","A opção dois leva mais tempo, mas é mais estável."],
  ["My recommendation is option two.","Minha recomendação é a opção dois."],
  ["It gives us more predictability for the delivery.","Ela nos dá mais previsibilidade para a entrega."],
  ["Are we comfortable moving forward with this option?","Estamos confortáveis em seguir com essa opção?"]
 ]},
 {title:'Escopo e prioridade',focus:'O que entra, o que sai e o que vem primeiro.',loora:'Roleplay: discuss scope and priorities with stakeholders.',shadow:'project scope priority meeting',script:[
  ["We need to confirm what is included in the current scope.","Precisamos confirmar o que está incluído no escopo atual."],
  ["This new request was not part of the original plan.","Esta nova solicitação não fazia parte do plano original."],
  ["If we include it now, another item may need to move.","Se incluirmos isso agora, outro item talvez precise ser movido."],
  ["Which item has the highest priority for the client?","Qual item tem a maior prioridade para o cliente?"],
  ["Let’s agree on the priority before changing the plan.","Vamos concordar com a prioridade antes de mudar o plano."],
  ["I will update the roadmap after this decision.","Vou atualizar o roadmap após essa decisão."]
 ]},
 {title:'Cliente e alinhamento',focus:'Expectativa, compromisso e follow-up.',loora:'Roleplay: client alignment meeting.',shadow:'client project meeting English',script:[
  ["I want to make sure our expectations are aligned.","Quero garantir que nossas expectativas estejam alinhadas."],
  ["This is what the team can deliver in the current timeframe.","Isto é o que o time consegue entregar no prazo atual."],
  ["There are still some assumptions we need to validate.","Ainda há algumas premissas que precisamos validar."],
  ["I will send a summary after the meeting.","Vou enviar um resumo após a reunião."],
  ["Please let me know if I missed anything important.","Por favor, me avise se eu tiver deixado passar algo importante."],
  ["We can review the progress again in the next meeting.","Podemos revisar o progresso novamente na próxima reunião."]
 ]},
 {title:'Kickoff internacional',focus:'Objetivo, papéis, plano, riscos e governança.',loora:'Roleplay: lead a project kickoff meeting.',shadow:'project kickoff meeting full example',script:[
  ["Thanks everyone for joining the kickoff.","Obrigado a todos por participarem do kickoff."],
  ["The goal today is to align scope, roles and next steps.","O objetivo de hoje é alinhar escopo, papéis e próximos passos."],
  ["I will coordinate the project and the main communication flow.","Vou coordenar o projeto e o fluxo principal de comunicação."],
  ["We will track progress, risks and dependencies every week.","Vamos acompanhar progresso, riscos e dependências toda semana."],
  ["Please raise blockers as early as possible.","Por favor, sinalizem impedimentos o mais cedo possível."],
  ["Before we finish, let’s confirm owners and deadlines.","Antes de terminarmos, vamos confirmar responsáveis e prazos."]
 ]},
 {title:'Simulação completa',focus:'Falar sem roteiro em uma reunião inteira.',loora:'Custom roleplay: 30-minute international project meeting.',shadow:'full project management meeting English',script:[
  ["Good morning. Let’s start with the current project status.","Bom dia. Vamos começar com o status atual do projeto."],
  ["Overall, the team is progressing as expected.","No geral, o time está avançando conforme esperado."],
  ["We have one risk and one dependency to discuss today.","Temos um risco e uma dependência para discutir hoje."],
  ["I’d like to hear the technical team’s view before we decide.","Gostaria de ouvir a visão do time técnico antes de decidirmos."],
  ["Based on this information, I recommend that we adjust the plan.","Com base nessas informações, recomendo que ajustemos o plano."],
  ["Let’s finish by confirming the next steps and owners.","Vamos terminar confirmando os próximos passos e responsáveis."]
 ]}
];
function dayNo(){return Math.max(1,Math.floor((new Date()-START)/86400000)+1)}
function today(){const n=dayNo();return DAYS[(n-1)%DAYS.length]}
function storageKey(){return 'englishos-intensive-v30-'+dayNo()}
function done(){try{return JSON.parse(localStorage.getItem(storageKey())||'[]')}catch{return[]}}
function save(v){localStorage.setItem(storageKey(),JSON.stringify(v))}
function css(){if($('intensive30css'))return;const s=document.createElement('style');s.id='intensive30css';s.textContent=`
.intensive-home{max-width:1080px;margin:0 auto;padding:4px}.intensive-hero,.intensive-card,.intensive-block,.reading-card{background:#fff;border:1px solid #e4eae7;box-shadow:0 14px 45px rgba(24,52,43,.06)}.intensive-hero{border-radius:26px;padding:28px}.intensive-kicker{font-size:.72rem;letter-spacing:.12em;font-weight:900;color:#176b57}.intensive-hero h2{font-size:clamp(2rem,5vw,3.2rem);line-height:1.02;letter-spacing:-.045em;margin:9px 0}.intensive-hero p{color:#66736e;line-height:1.55;max-width:800px}.intensive-total{display:inline-flex;margin-top:9px;padding:8px 11px;border-radius:999px;background:#e8f4ef;color:#176b57;font-weight:900;font-size:.78rem}.intensive-progress{height:9px;background:#edf2ef;border-radius:99px;overflow:hidden;margin-top:15px}.intensive-progress>i{display:block;height:100%;background:#176b57;width:0;transition:.2s}.intensive-blocks{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:14px}.intensive-block{border-radius:19px;padding:19px}.intensive-block.is-done{opacity:.62}.intensive-block .time{font-size:.76rem;font-weight:900;color:#176b57}.intensive-block h3{font-size:1.08rem;margin:6px 0}.intensive-block p{color:#66736e;font-size:.9rem;line-height:1.5;margin:5px 0}.intensive-tool{font-size:.78rem!important;color:#42514c!important;font-weight:800}.intensive-check{margin-top:12px;min-height:40px;border-radius:11px;border:1px solid #dce5e1;background:#f8faf9;padding:0 12px;font-weight:850;color:#26352f}.intensive-check.done{background:#e8f4ef;color:#176b57;border-color:#cbe4da}.reading-card{border-radius:20px;padding:20px;margin-top:12px}.reading-card h3{margin:6px 0 5px}.reading-instructions{color:#66736e;line-height:1.5;margin:0 0 13px}.reading-line{padding:12px 0;border-top:1px solid #edf1ef}.reading-line:first-of-type{border-top:0}.reading-en{font-size:1.04rem;font-weight:800;line-height:1.4}.reading-pt{font-size:.86rem;color:#718079;margin-top:4px}.reading-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px}.reading-actions button,.intensive-actions button{min-height:45px;border-radius:12px;padding:0 15px;font:inherit;font-weight:900}.intensive-primary{border:0;background:#176b57;color:#fff}.intensive-secondary{border:1px solid #dce5e1;background:#fff;color:#15211d}.hide-pt .reading-pt{display:none}.intensive-focus{display:grid;grid-template-columns:1.2fr .8fr;gap:12px;margin-top:12px}.intensive-card{border-radius:19px;padding:20px}.intensive-card h3{margin:5px 0 8px}.intensive-card p{margin:0;color:#66736e;line-height:1.5}.intensive-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}.intensive-rule{margin-top:12px;padding:14px 16px;border-radius:15px;background:#f4f8f6;color:#42514c;font-size:.88rem;line-height:1.55}.intensive-mini{font-size:.78rem;color:#83908b;margin-top:8px}
@media(max-width:760px){.intensive-home{padding:10px}.intensive-hero{padding:22px 18px}.intensive-blocks,.intensive-focus{grid-template-columns:1fr}.intensive-hero h2{font-size:2rem}}
`;document.head.appendChild(s)}
function render(){
 const root=$('coachHome');if(!root)return;
 const d=dayNo(),p=today(),completed=done(),lines=p.script.map(x=>`<div class="reading-line"><div class="reading-en">${x[0]}</div><div class="reading-pt">${x[1]}</div></div>`).join('');
 root.dataset.intensive='30';
 root.innerHTML=`<div class="intensive-home">
 <section class="intensive-hero"><div class="intensive-kicker">PROJETO INTERNACIONAL · DIA ${d}</div><h2>${p.title}</h2><p><b>Foco:</b> ${p.focus}</p><div class="intensive-total">3 HORAS · TODOS OS DIAS ATÉ JANEIRO</div><div class="intensive-progress"><i id="intensiveBar"></i></div><div class="intensive-mini" id="intensiveProgressText"></div></section>
 <section class="intensive-blocks">
  <article class="intensive-block" data-b="0"><div class="time">45 MIN · YOUTUBE / PODCAST</div><h3>1. Ouvido e shadowing</h3><p>Busque: <b>${p.shadow}</b>. Legenda em inglês. Pause e repita copiando ritmo e entonação.</p><button class="intensive-check" data-check="0"></button></article>
  <article class="intensive-block" data-b="1"><div class="time">45 MIN · ROTEIRO + LEITURA EM VOZ ALTA</div><h3>2. Roteiro do cargo</h3><p><b>15 min:</b> leia o roteiro abaixo em voz alta. <b>15 min:</b> esconda o português e leia de novo. <b>15 min:</b> feche o texto e explique o mesmo assunto com suas palavras.</p><button class="intensive-check" data-check="1"></button></article>
  <article class="intensive-block" data-b="2"><div class="time">60 MIN · LOORA</div><h3>3. Fala intensiva</h3><p>${p.loora}</p><p>Primeira rodada pode usar o roteiro. Segunda rodada só consulte se travar. Terceira rodada: sem ler.</p><button class="intensive-check" data-check="2"></button></article>
  <article class="intensive-block" data-b="3"><div class="time">30 MIN · REVISÃO ATIVA</div><h3>4. Fixação</h3><p>Pegue 5–10 erros/frases do Loora, crie exemplos seus e fale em voz alta. Termine com 2–5 minutos sem ler.</p><button class="intensive-check" data-check="3"></button></article>
 </section>
 <section class="reading-card" id="readingCard"><div class="intensive-kicker">ROTEIRO DE HOJE · LEIA, REPITA, DEPOIS FALE SEM LER</div><h3>${p.title}</h3><p class="reading-instructions">Não tente decorar palavras soltas. Decore <b>blocos de frase</b> que você realmente usará numa reunião. Isso acelera sua resposta automática.</p>${lines}<div class="reading-actions"><button class="intensive-secondary" id="togglePt">Esconder português</button><button class="intensive-primary" id="startRetell">Agora fale sem ler</button></div></section>
 <section class="intensive-focus"><article class="intensive-card"><div class="intensive-kicker">META DO DIA</div><h3>Falar sobre ${p.title}</h3><p>No fim das 3 horas, sustente 2–5 minutos sobre o tema e responda perguntas de continuação.</p></article><article class="intensive-card"><div class="intensive-kicker">DANIEL + LOORA</div><h3>Cada um com uma função</h3><p>O EnglishOS organiza o conteúdo real do seu trabalho e seus roteiros. O Loora faz a parte pesada de fala, pronúncia e fluência.</p></article></section>
 <div class="intensive-rule"><b>Frases de sobrevivência:</b> Could you say that again more slowly? · Let me make sure I understood. · From my side... · The main risk is... · We are waiting on... · I’ll check and get back to you. · Can we confirm the next steps?</div>
 </div>`;
 function refresh(){const a=done();document.querySelectorAll('[data-check]').forEach(b=>{const i=Number(b.dataset.check),ok=a.includes(i);b.textContent=ok?'✓ Concluído':'Marcar como concluído';b.classList.toggle('done',ok);b.closest('.intensive-block')?.classList.toggle('is-done',ok)});const pct=Math.round(a.length/4*100);$('intensiveBar').style.width=pct+'%';$('intensiveProgressText').textContent=a.length+'/4 blocos concluídos · '+pct+'% do treino de hoje'}
 document.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.check),a=done(),n=a.includes(i)?a.filter(x=>x!==i):[...a,i];save(n);refresh()});
 $('togglePt').onclick=()=>{const card=$('readingCard');card.classList.toggle('hide-pt');$('togglePt').textContent=card.classList.contains('hide-pt')?'Mostrar português':'Esconder português'};
 $('startRetell').onclick=()=>{document.querySelectorAll('.reading-line').forEach(x=>x.style.display='none');$('startRetell').textContent='Texto escondido — fale agora';};
 refresh();
}
function init(){css();let n=0;const t=setInterval(()=>{const r=$('coachHome');if(r&&r.classList.contains('active')&&r.dataset.intensive!=='30')render();if(++n>240)clearInterval(t)},500);document.addEventListener('click',()=>setTimeout(()=>{const r=$('coachHome');if(r?.classList.contains('active')&&r.dataset.intensive!=='30')render()},80),true)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();