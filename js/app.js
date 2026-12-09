(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const VID='f2hQD7dil2s'; /* 한국어 더빙판. 영어 원본: -hc8B8WA8MA (구간 동일) */
const fmt=t=>{const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0')};
/* timestamps */
$$('a.ts').forEach(a=>{const t=+a.dataset.t,v=a.dataset.v||VID;a.href=`https://youtu.be/${v}?t=${t}`;a.target='_blank';a.title=a.dataset.v?'추가 발표 영상(영어)의 이 지점 보기':'한국어 더빙 영상의 이 지점 보기';if(!a.textContent.trim())a.textContent=fmt(t);});
/* code copy */
$$('.code').forEach(c=>{if(!c.querySelector('.fname'))c.classList.add('nofile');const b=document.createElement('button');b.className='copy';b.textContent='복사';b.onclick=()=>{navigator.clipboard.writeText(c.querySelector('pre').innerText).then(()=>{b.textContent='복사됨';setTimeout(()=>b.textContent='복사',1200)})};c.appendChild(b);});
/* lightbox */
const lb=$('#lightbox');
$$('figure.shot img').forEach(img=>img.onclick=()=>{$('img',lb).src=img.src;$('p',lb).textContent=img.closest('figure').querySelector('figcaption').innerText;lb.classList.add('show')});
lb.onclick=()=>lb.classList.remove('show');
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('show')});

/* ===== navigation ===== */
const chs=$$('section.ch'), toc=$('#toc');
const store={get(){try{return JSON.parse(localStorage.getItem('ccCourseVisited')||'[]')}catch(e){return []}},set(v){try{localStorage.setItem('ccCourseVisited',JSON.stringify(v))}catch(e){}}};
const visited=new Set(store.get());
chs.forEach((c,i)=>{const li=document.createElement('li');li.innerHTML=`<a href="#ch${i}"><span class="n">${i}</span><span>${c.dataset.title}<small>${c.dataset.sub}</small></span></a>`;toc.appendChild(li);});
/* ===== 난이도 표시와 수준 선택 ===== */
function lvCls(l){return {'입문':'lv-1','입문~중급':'lv-2','중급':'lv-3','중급~고급':'lv-4','고급':'lv-5','전체':'lv-0'}[l]||'lv-0';}
const btoc=$('#bodyToc');
if(btoc){chs.forEach((c,i)=>{const a=document.createElement('a');a.href='#ch'+i;if(i===chs.length-1)a.className='new';a.innerHTML=`<span class="n">${i}</span><span>${c.dataset.title}<small>${c.dataset.sub}</small></span>`+(c.dataset.level?`<em class="lv ${lvCls(c.dataset.level)}">${c.dataset.level}</em>`:'');btoc.appendChild(a);});
  btoc.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();show(+a.getAttribute('href').slice(3));});}
const inits={};
let cur=-1;
function show(i){
  i=Math.max(0,Math.min(chs.length-1,i)); if(i===cur)return; cur=i;
  chs.forEach((c,j)=>c.classList.toggle('show',j===i));
  $$('#toc a').forEach((a,j)=>{a.classList.toggle('active',j===i);a.classList.toggle('done',visited.has(j)&&j!==i)});
  visited.add(i);store.set([...visited]);
  $('#topbar i').style.width=((i+1)/chs.length*100)+'%';
  $('#prevBtn').style.visibility=i===0?'hidden':'visible';
  $('#nextBtn').textContent=i===chs.length-1?'처음으로':'다음 장: '+(chs[i+1]?chs[i+1].dataset.title:'');
  window.scrollTo({top:0});
  try{history.replaceState(null,'','#ch'+i);}catch(e){}
  $('#nav').classList.remove('open');
  if(inits[i]&&!inits[i].done){inits[i].done=true;inits[i]();}
  document.title=chs[i].dataset.title+' | Claude Code 완전 정복';
}
$('#prevBtn').onclick=()=>show(cur-1);
$('#nextBtn').onclick=()=>show(cur===chs.length-1?0:cur+1);
toc.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();show(+a.getAttribute('href').slice(3));});
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1);});
function goAnchor(id){const el=document.getElementById(id);if(!el)return false;const sec=el.closest('section.ch');if(!sec)return false;const i=chs.indexOf(sec);if(i<0)return false;if(i!==cur)show(i);let d=el.closest('details');while(d){d.open=true;d=d.parentElement&&d.parentElement.closest('details');}requestAnimationFrame(()=>el.scrollIntoView({behavior:'smooth',block:'start'}));return true;}
window.addEventListener('hashchange',()=>{const m=location.hash.match(/^#ch(\d+)$/);if(m)show(+m[1]);else if(location.hash.length>1)goAnchor(decodeURIComponent(location.hash.slice(1)));});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.closest('#toc')||a.closest('#bodyToc'))return;const h=a.getAttribute('href');if(/^#ch\d+$/.test(h)||h.length<2)return;if(goAnchor(h.slice(1))){e.preventDefault();$('#nav').classList.remove('open');}});
$('#menuBtn').onclick=()=>$('#nav').classList.toggle('open');
$$('[data-goto]').forEach(b=>b.onclick=()=>show(+b.dataset.goto));
const lastLi=$$('#toc a')[chs.length-1];if(lastLi){lastLi.querySelector('.n').style.borderColor='#7b5cc4';lastLi.querySelector('.n').style.color='#7b5cc4';}

/* ===== quiz ===== */
let answered=0,correct=0;
$$('.quiz').forEach((q,qi)=>{
  const opts=q.dataset.o.split('|'),ans=+q.dataset.a;
  q.innerHTML=`<span class="qtag">확인 문제</span><div class="q">${q.dataset.q}</div>`+opts.map((o,i)=>`<label><input type="radio" name="q${qi}" value="${i}">${o}</label>`).join('')+`<div class="fb">${q.dataset.e}</div>`;
  let done=false;
  $$('input',q).forEach(inp=>inp.onchange=()=>{
    if(done)return;done=true;const v=+inp.value;answered++;if(v===ans)correct++;
    $$('label',q).forEach((l,i)=>{if(i===ans)l.classList.add('right');else if(i===v)l.classList.add('wrong');$('input',l).disabled=true;});
    $('.fb',q).classList.add('show');$('#score').textContent=correct+' / '+answered;
  });
});

/* ===== CH0: agentic loop ===== */
const LP={user:[14,50],model:[50,17],harness:[84,50],result:[50,84],final:[14,14]};
const loopSteps=[
 {n:'user',m:['u','user: 대시보드에 버튼 추가해줘'],e:'<b>사용자</b>가 프롬프트를 입력합니다. Claude Code는 이것을 시스템 프롬프트, CLAUDE.md, 스킬 목록과 함께 <b>조립</b>해서 모델에 보냅니다.'},
 {n:'model',m:['a','assistant: [도구 호출] Read("app/dashboard/page.tsx")'],e:'<b>모델</b>은 직접 파일을 열 수 없어요. 대신 "이 파일을 읽어줘"라는 <b>도구 호출</b>을 응답으로 보냅니다.'},
 {n:'harness',m:null,e:'<b>Claude Code(하네스)</b>가 내 컴퓨터에서 실제로 파일을 읽습니다. 권한 확인과 훅(6장)이 이 지점에서 동작해요.'},
 {n:'result',m:['t','tool_result: (page.tsx 내용 180줄)'],e:'도구 결과가 <b>messages 배열에 추가</b>됩니다. 오른쪽 목록이 길어지는 것 보이시죠? 이게 컨텍스트입니다.'},
 {n:'model',m:['a','assistant: [도구 호출] Edit("page.tsx", 버튼 추가)'],e:'모델이 결과를 보고 다음 행동을 결정: 이번엔 <b>Edit</b> 도구 호출.'},
 {n:'harness',m:null,e:'하네스가 파일을 수정합니다. (PostToolUse 훅이 있다면 여기서 타입 체크가 자동 실행!)'},
 {n:'result',m:['t','tool_result: 수정 완료'],e:'수정 결과도 messages에 추가됩니다.'},
 {n:'model',m:null,e:'모델이 판단: "더 이상 도구가 필요 없다."'},
 {n:'final',m:['f','assistant: 대시보드에 버튼을 추가했어요!'],e:'도구 호출 없이 <b>텍스트로만 답하면 루프가 끝납니다</b>. 한 번의 요청 안에서 모델과 하네스가 여러 번 왕복했어요.'}
];
let lpI=0,lpTimer=null;
function lpRender(i){
  const s=loopSteps[i];$$('.lnode').forEach(n=>n.classList.remove('on'));$('#ln-'+s.n).classList.add('on');
  const d=$('#loopDot');d.style.opacity=1;d.style.left=LP[s.n][0]+'%';d.style.top=LP[s.n][1]+'%';clearTimeout(d._t);d._t=setTimeout(()=>d.style.opacity=0,760);
  if(s.m){const m=document.createElement('div');m.className='msg '+s.m[0];m.textContent=s.m[1];$('#loopMsgs').appendChild(m);}
  const ex=$('#loopExplain');ex.innerHTML=`<b>${i+1}/${loopSteps.length}</b> · `+s.e;ex.classList.add('flash');setTimeout(()=>ex.classList.remove('flash'),400);
}
function lpReset(){clearInterval(lpTimer);lpTimer=null;lpI=0;$('#loopMsgs').innerHTML='<div class="msg" style="background:#f3f1ea">system: 시스템 프롬프트 + CLAUDE.md + 스킬 목록</div>';$$('.lnode').forEach(n=>n.classList.remove('on'));const d=$('#loopDot');d.style.left='14%';d.style.top='50%';d.style.opacity=0;$('#loopPlay').textContent='재생';}
function lpStep(){if(lpI>=loopSteps.length){lpReset();}lpRender(lpI++);if(lpI>=loopSteps.length){clearInterval(lpTimer);lpTimer=null;$('#loopPlay').textContent='다시 재생';}}
$('#loopPlay').onclick=()=>{if(lpTimer){clearInterval(lpTimer);lpTimer=null;$('#loopPlay').textContent='재생';return;}if(lpI>=loopSteps.length)lpReset();lpStep();lpTimer=setInterval(lpStep,2300);$('#loopPlay').textContent='일시정지';};
$('#loopStep').onclick=()=>{clearInterval(lpTimer);lpTimer=null;$('#loopPlay').textContent='재생';lpStep();};
$('#loopReset').onclick=lpReset;lpReset();

/* ===== CH1: CLAUDE.md compare ===== */
$('#mdPlay').onclick=async()=>{
  const A=$('#noMdChips'),B=$('#mdChips');A.innerHTML='';B.innerHTML='';
  const a=['Glob("**/dashboard*")','Read(package.json)','Grep("Dashboard")','Read(app/layout.tsx)','Read(app/dashboard/page.tsx)','Grep("useStore")','Read(lib/store.ts)','Read(components/Card.tsx)','Edit(page.tsx)'];
  const b=['Read(app/dashboard/page.tsx)','Edit(page.tsx)'];
  for(let i=0;i<a.length;i++){await sleep(330);const c=document.createElement('span');c.className='chip'+(i<a.length-1?' noise':'');c.textContent=a[i];A.appendChild(c);$('#noMdCount').textContent='도구 호출 '+(i+1)+'회';
    if(i<b.length){const d=document.createElement('span');d.className='chip';d.textContent=b[i];B.appendChild(d);$('#mdCount').textContent='도구 호출 '+(i+1)+'회';}}
  const r=document.createElement('span');r.className='chip r';r.textContent='완료';B.appendChild(r);
};
$$('[data-run]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.run, map=k==='root'?{user:'load',root:'load',web:'lazy',api:'lazy'}:{user:'load',root:'load',web:'load',api:''};
  $$('#mdTree .row').forEach(r=>{r.classList.remove('load','lazy');const st=map[r.dataset.k];if(st)r.classList.add(st);r.querySelector('.tag').textContent=st==='load'?'로드됨':st==='lazy'?'필요 시':'해당 없음';});
  $('#mdTreeExplain').innerHTML=k==='root'?'루트에서 실행: 전역 설정 + 루트 CLAUDE.md가 적용됩니다. 하위 프로젝트 파일은 Claude가 그 폴더의 파일을 다룰 때 추가로 읽힙니다(보충).':'apps/web에서 실행: 위로 올라가며 상위 폴더의 CLAUDE.md까지 모두 적용되고, 웹앱 전용 규칙이 더해집니다. 옆 프로젝트(api)의 규칙은 섞이지 않아요.';
});

/* ===== CH2: context sim ===== */
const CTXC={sys:['System prompt','#8c897f',6.1],tools:['System tools','#6a9bcc',9.1],skills:['Skills','#c9a227',0.9],md:['CLAUDE.md','#b85c3c',0],msgs:['Messages','#788c5d',5.5]};
let ctx;const ZOOM=200;
function ctxReset(){ctx={sys:6.1,tools:9.1,skills:0.9,md:0,msgs:5.5};}
function ctxRender(){
  const bar=$('#ctxBar');if(!bar.children.length){Object.keys(CTXC).forEach(k=>{const d=document.createElement('div');d.dataset.k=k;d.style.background=CTXC[k][1];bar.appendChild(d)});$('#ctxLegend').innerHTML=Object.keys(CTXC).map(k=>`<span><i style="background:${CTXC[k][1]}"></i>${CTXC[k][0]}</span>`).join('');}
  let tot=0;Object.keys(CTXC).forEach(k=>{tot+=ctx[k];const d=$(`[data-k="${k}"]`,bar);d.style.width=(ctx[k]/ZOOM*100)+'%';d.textContent=ctx[k]>=25?CTXC[k][0]+' '+ctx[k].toFixed(1)+'k':ctx[k]>=10?ctx[k].toFixed(0)+'k':'';});
  $('#ctxNum').textContent=tot.toFixed(1)+'k';$('#ctxPct').textContent=(tot/1000*100).toFixed(1)+'%';
}
const ctxMsg={md:'CLAUDE.md는 <b>매 요청마다 통째로</b> 들어갑니다. 모델이 쓰지도 않는 내용이라면 순수한 낭비예요.',skills:'스킬은 <b>이름과 설명만</b> 들어가서 20개를 설치해도 조금만 늘어납니다. (점진적 공개, 4장)',read:'메인 대화에서 파일을 직접 많이 읽으면 도구 결과가 전부 <b>Messages</b>에 쌓입니다. 원래 작업과 무관한 내용이 많아질수록 모델의 집중력도 떨어져요.',sub:'서브에이전트는 별도 컨텍스트에서 파일을 읽고 <b>요약 결과만</b> 돌려줍니다. 메인 컨텍스트는 거의 늘지 않아요. (단, 서브에이전트 자체는 토큰을 따로 씁니다, 8장)'};
$$('[data-ctx]').forEach(b=>b.onclick=()=>{const k=b.dataset.ctx;if(k==='reset'){ctxReset();$('#ctxExplain').textContent='초기 상태(영상 속 /context 수치)로 돌아왔습니다.';}else{if(k==='md')ctx.md+=15;if(k==='skills')ctx.skills+=2;if(k==='read')ctx.msgs+=60;if(k==='sub')ctx.msgs+=1;$('#ctxExplain').innerHTML=ctxMsg[k];}
  const tot=Object.values(ctx).reduce((a,b)=>a+b,0);if(tot>ZOOM){$('#ctxExplain').innerHTML+=' <b style="color:#c0544a">확대 화면(200k)을 넘었습니다. 초기화해 보세요.</b>';}
  ctxRender();});
ctxReset();ctxRender();

/* ===== CH3: ring ===== */
inits[3]=()=>{const steps=$$('#ring .step');const tx=['목표를 보여줍니다: "이 디자인처럼 만들어줘" + 스크린샷. Claude가 스스로 비교할 정답지가 생깁니다.','Plan Mode에서 Claude가 계획을 세웁니다. 코드는 아직 한 줄도 쓰지 않아요.','나는 리뷰어이자 PM. "이 계획이 내가 생각한 것과 맞나?" 아니라면 계속 대화하며 수정합니다.','합의된 계획대로 Claude가 구현합니다.','처음 준 이미지, 테스트와 결과를 비교합니다. 다르면 2단계로 돌아가 다시 돕니다.'];let i=0;setInterval(()=>{steps.forEach((s,j)=>s.classList.toggle('on',j===i));$('#ringExplain').innerHTML=`<b>${i+1}단계</b> · `+tx[i];i=(i+1)%steps.length;},2200);};

/* ===== CH4: skills disclosure + switches ===== */
const skStages=[
 ()=>{$('#skPrompt').innerHTML='<span class="lbl">system prompt ...</span><div class="blk">시스템 프롬프트 + 도구 설명</div>';$$('.skcard').forEach(c=>c.classList.remove('hit'));return '프롬프트에는 처음에 시스템 프롬프트와 도구 설명만 있습니다.';},
 ()=>{['code-reviewer: src 코드를 리뷰하고 버그를 보고','deploy: staging 또는 production에 배포','qa-check: 변경 후 주요 화면 동작 점검'].forEach((t,i)=>{const b=document.createElement('div');b.className='blk sk';b.style.animationDelay=(i*.25)+'s';b.style.animationFillMode='both';b.innerHTML='<span class="lbl">skill (이름 + 설명만)</span>'+t;$('#skPrompt').appendChild(b)});return '세션이 시작되면 각 스킬의 <b>이름과 설명만</b> 들어갑니다. 수백 줄짜리 본문은 아직 들어가지 않아요. 그래서 /context에서 Skills가 887토큰 정도로 작았던 것!';},
 ()=>{const b=document.createElement('div');b.className='blk';b.style.background='#2d3a4a';b.innerHTML='<span class="lbl">user</span>방금 고친 코드 한번 리뷰해줘';$('#skPrompt').appendChild(b);return '사용자가 "코드 리뷰해줘"라고 요청합니다. (또는 /code-reviewer 로 직접 실행)';},
 ()=>{$('#sk1').classList.add('hit');return '모델이 <b>description</b>을 보고 판단합니다: "code-reviewer 스킬이 이 요청에 맞는다!" 그래서 description이 가장 중요해요.';},
 ()=>{const b=document.createElement('div');b.className='blk body';b.innerHTML='<span class="lbl">skill body 로드됨: code-reviewer</span>1. src/ 전체 스캔<br>2. 버그, 보안 이슈, 죽은 코드 분류<br>3. 심각도 순으로 보고 ...';$('#skPrompt').appendChild(b);return '이제서야 <b>해당 스킬의 본문만</b> 프롬프트에 들어옵니다. deploy와 qa-check 본문은 여전히 0토큰!';}
];
let skI=0;function skStep(){if(skI>=skStages.length){skI=0;}$('#skExplain').innerHTML=`<b>${skI+1}/${skStages.length}</b> · `+skStages[skI]();skI++;$('#skNext').textContent=skI>=skStages.length?'처음부터':'다음 단계';}
$('#skNext').onclick=skStep;$('#skReset').onclick=()=>{skI=0;skStep();};skStep();
function swRender(){const dmi=$('#swDMI').checked,ui=$('#swUI').checked;const set=(el,ok,y,n)=>{el.className=ok?'yes':'no';el.querySelector('b').textContent=ok?y:n;};
  set($('#vUser'),!ui,'가능','불가');set($('#vModel'),!dmi,'가능','불가');set($('#vCtx'),!dmi,'포함','제외');}
$('#swDMI').onchange=swRender;$('#swUI').onchange=swRender;swRender();

/* ===== CH5: @ mention ===== */
async function typeTerm(el,lines,speed=380){el.innerHTML='';for(const l of lines){await sleep(speed);const d=document.createElement('div');d.innerHTML=l;d.style.animation='pop .3s';el.appendChild(d);}}
$('#atPlay').onclick=()=>{
  typeTerm($('#atA'),['<span class="dim"># @ 없이</span>','<span class="pr">&gt;</span> utils.ts에 calc 함수 추가해줘','<span class="warn">● Glob("**/utils.ts")</span>','<span class="warn">● Read(src/lib/utils.ts)</span>','● Edit(src/lib/utils.ts)','<span class="dim">도구 호출 3회</span>']);
  typeTerm($('#atB'),['<span class="dim"># @ 멘션 사용</span>','<span class="pr">&gt;</span> <span class="ok">@src/lib/utils.ts</span> 에 calc 함수 추가해줘','<span class="dim">(파일 내용이 프롬프트에 이미 첨부됨)</span>','● Edit(src/lib/utils.ts)','<span class="ok">도구 호출 1회</span>']);
};

/* ===== CH6: hooks ===== */
const hkInfo=[
 ['SessionStart','Claude Code를 열 때 실행. 예: 최신 이슈 목록을 불러와 컨텍스트에 넣기','$ claude\n<span class="dim">[hook] SessionStart 실행</span>'],
 ['UserPromptSubmit','프롬프트를 입력하고 엔터를 누를 때. 예: 프롬프트 검사, 추가 정보 주입','<span class="pr">&gt;</span> Button 컴포넌트 색상 바꿔줘'],
 ['PreToolUse','모델이 도구 호출을 보낸 뒤, 실행 <b>직전</b>. 위험한 명령을 여기서 차단할 수 있어요.','● Edit(components/Button.tsx)\n<span class="dim">[hook] PreToolUse: 보호 파일 아님 → 허용</span>'],
 ['PermissionRequest','권한 확인창이 뜰 때. 사용자가 거부한 경우 등도 다룰 수 있음','<span class="warn">? Button.tsx를 수정할까요? (y/n)</span> y'],
 ['PostToolUse','도구가 <b>성공한 후</b>. 영상 데모의 핵심: 파일을 고치면 자동으로 타입 체크!','<span class="dim">[hook] PostToolUse (matcher: Edit|Write)</span>\n$ bun run typecheck\n<span class="ok">✓ 타입 오류 없음</span>'],
 ['SubagentStart/Stop','서브에이전트가 시작하거나 끝날 때','<span class="dim">(이번 시나리오에선 서브에이전트 없음)</span>'],
 ['Stop','Claude가 응답을 마쳤을 때. 예: 완료 알림 보내기','● 버튼 색상을 변경했어요.\n<span class="dim">[hook] Stop → 데스크톱 알림</span>'],
 ['PreCompact','대화가 길어져 자동 요약(compact)하기 직전','<span class="dim">(컨텍스트가 가득 차면 발생)</span>'],
 ['SessionEnd','세션이 끝날 때. 예: 로그 정리','$ exit\n<span class="dim">[hook] SessionEnd</span>']
];
function hkShow(i,append){$$('.hk').forEach((h,j)=>{h.classList.toggle('on',j===i);h.classList.toggle('fire',j===i&&(i===4||i===2))});
  $('#hkExplain').innerHTML=`<b>${hkInfo[i][0]}</b><br>`+hkInfo[i][1];
  const t=$('#hkTerm');const d=document.createElement('div');d.innerHTML=hkInfo[i][2].replace(/\n/g,'<br>');d.style.animation='pop .3s';if(!append)t.innerHTML='';t.appendChild(d);}
$$('.hk').forEach(h=>h.onclick=()=>hkShow(+h.dataset.i,false));
let hkRun=false;$('#hkPlay').onclick=async()=>{if(hkRun)return;hkRun=true;$('#hkTerm').innerHTML='';for(const i of [0,1,2,3,4,6]){hkShow(i,true);await sleep(2100);}hkRun=false;};

/* ===== CH8: subagent sim ===== */
const saNoise=['Read(app/page.tsx)','Read(lib/store.ts)','Grep("TODO")','Read(api/issues/route.ts)','Read(api/columns/route.ts)','Glob("**/*.tsx")','Read(components/Board.tsx)','Read(components/Card.tsx)','Bash(bun run lint)','Read(lib/types.ts)'];
function saReset(){['#saMainChips','#saSubChips'].forEach(s=>$(s).innerHTML='');$('#saSub').className='pane sub';$('#saSubN').textContent='대기';
  const u=document.createElement('span');u.className='chip u';u.textContent='user: 버튼 추가해줘';$('#saMainChips').appendChild(u);
  const a=document.createElement('span');a.className='chip';a.textContent='Edit(page.tsx)';$('#saMainChips').appendChild(a);saCount();}
function saCount(){const n=$('#saMainChips').children.length,m=$('#saSubChips').children.length;$('#saMainN').textContent=n+' 항목';const col=p=>p<35?'#788c5d':p<70?'#c9a227':'#c0544a';const pm=Math.min(100,n*7),ps=Math.min(100,m*7);$('#saMainBar').style.width=pm+'%';$('#saMainBar').style.background=col(pm);$('#saSubBar').style.width=ps+'%';$('#saSubBar').style.background=col(ps);}
let saBusy=false;
$('#saDirect').onclick=async()=>{if(saBusy)return;saBusy=true;saReset();$('#saExplain').innerHTML='메인 대화에서 직접 리뷰: 리뷰에 필요한 <b>모든 도구 호출과 결과</b>가 메인 컨텍스트에 쌓입니다. 원래 작업("버튼 추가")과 무관한 내용이 가득해져요.';
  for(const t of saNoise){await sleep(260);const c=document.createElement('span');c.className='chip noise';c.textContent=t;$('#saMainChips').appendChild(c);saCount();}
  const r=document.createElement('span');r.className='chip';r.textContent='리뷰 결과 (긴 텍스트)';$('#saMainChips').appendChild(r);saCount();saBusy=false;};
$('#saDelegate').onclick=async()=>{if(saBusy)return;saBusy=true;saReset();$('#saSub').classList.add('active');$('#saSubN').textContent='실행 중 (별도 컨텍스트)';
  $('#saExplain').innerHTML='메인이 <b>Agent 도구 호출</b>로 code-reviewer를 띄웁니다. 서브에이전트는 자기 컨텍스트에서 파일을 읽어요. 메인 쪽은 변화가 없습니다.';
  for(const t of saNoise){await sleep(260);const c=document.createElement('span');c.className='chip noise';c.textContent=t;$('#saSubChips').appendChild(c);saCount();}
  await sleep(500);$('#saSub').classList.remove('active');$('#saSub').classList.add('done');$('#saSubN').textContent='완료 → 결과만 전달';
  const r=document.createElement('span');r.className='chip r';r.textContent='리뷰 요약: 버그 2, 개선 3';$('#saMainChips').appendChild(r);saCount();
  $('#saExplain').innerHTML='완료! 메인 대화에는 <b>요약 결과 한 줄</b>만 추가되었습니다. 메인 컨텍스트 막대를 A와 비교해 보세요. (대신 서브에이전트가 쓴 토큰은 별도로 청구됩니다)';saBusy=false;};
$('#saReset').onclick=()=>{if(!saBusy){saReset();$('#saExplain').textContent='초기화되었습니다.';}};saReset();

/* ===== CH9: team chat ===== */
inits[9]=()=>{
  const tasks=['이슈 모델에 담당자 필드 추가','담당자 선택 UI 디자인','API 라우트 구현','UI 컴포넌트 구현','코드 리뷰 및 수정'];
  $('#taskList').innerHTML=tasks.map(t=>`<div><span class="bx">✓</span><span>${t}</span></div>`).join('');
  const chat=[['팀 리드','작업 목록 5개를 만들었어요. 각자 맡아주세요.','pr',null],['구현 담당','담당자 필드 추가 완료. API 시작합니다.','ok',0],['디자인 담당','담당자 아바타 UI 시안 공유할게요.','ok',1],['리뷰 담당','구현 담당이 API 끝내길 기다리는 중...','warn',null],['구현 담당','API 완료! 리뷰 담당님 확인 부탁해요.','ok',2],['디자인 담당','컴포넌트 구현 완료.','ok',3],['리뷰 담당','타입 오류 1건 수정 요청 → 반영 확인. 승인!','ok',4],['팀 리드','작업 목록이 모두 완료되어 팀을 종료합니다.','pr',null]];
  const el=$('#teamChat');
  async function run(){for(;;){el.innerHTML='';$$('#taskList div').forEach(d=>d.classList.remove('ck'));
    for(const [w,m,c,tk] of chat){await sleep(1500);const d=document.createElement('div');d.innerHTML=`<span class="${c}">[${w}]</span> ${m}`;d.style.animation='pop .3s';el.appendChild(d);if(el.children.length>6)el.removeChild(el.firstChild);if(tk!==null)$$('#taskList div')[tk].classList.add('ck');}
    await sleep(3000);}}
  run();
};

/* ===== CH11: picker ===== */
const picks=['<b>CLAUDE.md</b> (1장). 반복 설명은 안내서에. 단, 길어질수록 매번 컨텍스트를 차지하니 200줄 이하로. 특정 폴더에만 해당하면 <code class="i">.claude/rules/</code>의 경로별 규칙.','<b>Skills</b> (4장). skill-creator로 만들고 description을 정확하게. 사람이 결정해야 하면 disable-model-invocation.','<b>Hooks</b> (6장). PreToolUse로 차단, PostToolUse로 린트와 타입 체크. 모델의 판단과 무관하게 항상 실행.','<b>Subagents</b> (8장) 또는 스킬의 <code class="i">context: fork</code>. 결과만 메인으로 돌아옵니다. 가벼운 모델 지정 잊지 말기. 지금까지의 대화 맥락이 필요한 곁가지 일이면 <code class="i">/subtask</code>(fork, 캐시 공유로 더 저렴). 짧은 질문은 <code class="i">/btw</code>.','<b>Plugins</b> (7장). 스킬, 훅, 에이전트, MCP를 plugin.json과 함께 묶어 배포.','<b>Agent Teams</b> (9장). 먼저 <code class="i">CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1</code>로 켜고 "N명의 에이전트 팀으로 해줘". 토큰이 많이 드니 정말 필요할 때만, 공유 작업 목록을 꼭 검토하고 TaskCompleted 훅으로 품질 게이트 설정.','<b>Plan Mode + 검증 루프</b> (3장). <code class="i">/plan</code>으로 계획을 먼저 합의하고 이미지나 테스트 같은 정답지를 주세요. AskUserQuestion 인터뷰(10장)도 추천. 지시가 오래됐다면 <code class="i">/doctor prompt-audit</code>.','<b>자율 운영 세팅</b> (11장). 최신 모델과 auto 모드로 시작하고, 확인 지점(테스트, exit 2로 끝나는 훅, CI)을 먼저 만든 뒤 클라우드 세션에서 돌려 보세요. 여러 세션은 Projects(공개 베타)로.','<b>deny 규칙</b> (11장). 기준은 "한 번 잘못하면 되돌릴 수 있나?". 되돌릴 수 없으면 규칙으로 막고, 실행 중 닿는 곳까지 막으려면 샌드박스나 클라우드 세션을 쓰세요.'];
$$('#pickBtns .btn').forEach(b=>b.onclick=()=>{$$('#pickBtns .btn').forEach(x=>x.classList.remove('primary'));b.classList.add('primary');const o=$('#pickOut');o.innerHTML='추천: '+picks[+b.dataset.p];o.classList.add('flash');setTimeout(()=>o.classList.remove('flash'),400);});

/* ===== CH0: 주석 링크 ===== */
$$('a.fnref').forEach(a=>a.onclick=e=>{e.preventDefault();const t=$('#'+a.dataset.fn);if(t){if(t.tagName==='DETAILS')t.open=true;t.scrollIntoView({behavior:'smooth',block:'center'});t.classList.add('flash');setTimeout(()=>t.classList.remove('flash'),1200);}});

/* ===== CH0: 정신 모델 모션 그래픽 ===== */
(function(){
  const probs=[
    {seq:['c','m'],r:'모델은 <b>컨텍스트에 있는 것만</b> 보고 행동을 고른다 → 그 규칙이 컨텍스트에 없다 → <b>CLAUDE.md</b>에 넣자 (1장)'},
    {seq:['t','c'],r:'도구 결과가 계속 쌓여 <b>컨텍스트가 붐빈다</b> → <code class="i">/context</code>로 확인하고, 곁가지 일은 <b>서브에이전트</b>에게 (2장, 8장)'},
    {seq:['m','t'],r:'파일을 찾느라 <b>도구 호출이 많다</b> → <b>@파일</b>로 바로 첨부하거나 CLAUDE.md에 폴더 구조를 적자 (1장, 5장)'}
  ];
  let run=0;
  $$('#mmBtns .btn').forEach(b=>b.onclick=async()=>{
    const my=++run;$$('#mmBtns .btn').forEach(x=>x.classList.toggle('primary',x===b));
    const p=probs[+b.dataset.m],chips=$$('#mmChips span'),nodes=$$('.mm-node');
    nodes.forEach(n=>n.classList.remove('on','hit'));chips.forEach(c=>c.classList.remove('on'));
    $('#mmL').textContent='어떤 명령을 써야 하지...?';$('#mmR').textContent='지도에서 원인을 따라가는 중...';
    for(let i=0;i<5;i++){if(my!==run)return;chips.forEach(c=>c.classList.remove('on'));chips[Math.floor(Math.random()*chips.length)].classList.add('on');await sleep(380);}
    chips.forEach(c=>c.classList.remove('on'));
    $('#mmL').innerHTML='명령어는 아는데, <b>이 상황에 무엇을 써야 할지</b> 몰라 이것저것 눌러 봅니다.';
    for(const k of ['p','c','m','t']){if(my!==run)return;nodes.forEach(n=>n.classList.toggle('on',n.dataset.k===k));await sleep(330);}
    nodes.forEach(n=>{n.classList.remove('on');n.classList.toggle('hit',p.seq.includes(n.dataset.k));});
    $('#mmR').innerHTML=p.r;
  });
})();

/* ===== CH11: 5가지 일이 옮겨 가는 모션 그래픽 ===== */
(function(){
  const rows=[
    ['방향 잡기',[[1,'Opus 5.5']],'모델이 의도와 코드베이스를 더 잘 이해해서, 중간에 바로잡을 일이 크게 줄었어요.'],
    ['명령마다 승인',[[2,'auto 모드']],'auto 모드의 분류기가 안전한 명령은 허용하고, 확신이 없으면 막아요.'],
    ['거절하기',[[2,'deny 규칙'],[3,'샌드박스·클라우드']],'되돌릴 수 없는 일은 deny 규칙(하네스)으로, 실행 중 닿는 곳은 샌드박스나 클라우드(환경)로 막아요.'],
    ['완료 확인',[[2,'테스트·훅·CI']],'통과/실패가 나오는 확인 지점이 대신 확인하고, 실패하면 Claude가 고치러 돌아가요.'],
    ['세션 시작',[[1,'Claude 오케스트레이터']],'메인 세션이 일을 나누고 스레드를 직접 시작해요. 나는 메인 하나와만 대화합니다.']
  ];
  const box=$('#mvRows');if(!box)return;
  box.innerHTML=rows.map(([job,dest])=>`<div class="mv-row"><span class="mv-job">${job}</span><div class="mv-track">${dest.map(()=>`<span class="mv-chip">나</span>`).join('')}</div></div>`).join('');
  const rowEls=$$('.mv-row',box);
  function before(){rowEls.forEach((r)=>{r.classList.remove('done');$$('.mv-chip',r).forEach((c,i)=>{c.style.left=(1+i*1.5)+'%';c.textContent='나';c.className='mv-chip';});});}
  let run=0;
  async function after(){
    const my=++run;before();await sleep(500);
    for(let i=0;i<rows.length;i++){
      if(my!==run)return;const [job,dest,txt]=rows[i];
      $$('.mv-chip',rowEls[i]).forEach((c,j)=>{const [lane,label]=dest[j];c.style.left=(lane*25+1)+'%';c.textContent=label;c.className='mv-chip l'+lane;});
      rowEls[i].classList.add('done');
      const o=$('#mvOut');o.innerHTML=`<b>${job}</b>: ${txt}`;o.classList.add('flash');setTimeout(()=>o.classList.remove('flash'),400);
      await sleep(1900);
    }
    if(my===run)$('#mvOut').innerHTML='<b>정리</b>: 예전 모범 사례는 사라지지 않았습니다. 모델, 하네스, 환경으로 <b>옮겨 갔을</b> 뿐이에요. 사람은 첫 세션을 시작하고 나온 결과를 검토합니다.';
  }
  before();
  $('#mvBefore').onclick=()=>{run++;before();$('#mvBefore').classList.add('primary');$('#mvAfter').classList.remove('primary');$('#mvOut').innerHTML='2026년 초: 5가지 일을 모두 <b>내가</b> 직접 했습니다. 세션 하나에도 계속 붙어 있어야 했죠.';};
  $('#mvAfter').onclick=()=>{$('#mvAfter').classList.add('primary');$('#mvBefore').classList.remove('primary');after();};
  inits[11]=()=>{setTimeout(()=>$('#mvAfter').click(),700);};
})();

/* ===== CH11: 안전장치 통과 모션 그래픽 ===== */
(function(){
  const S=[
    {cmd:'Bash(npm test)',steps:[['pass','deny 규칙: 걸리는 규칙이 없어 통과'],['pass','분류기: 테스트 실행은 안전한 명령이라 허용'],['pass','vitest가 내 테스트를 실행'],['pass','샌드박스: 프로젝트 안 파일만 읽고 써서 문제없음']],end:'완료. 사람은 한 번도 승인 버튼을 누르지 않았어요.'},
    {cmd:'Read(./.env)  또는  Bash(cat .env)',steps:[['block','deny 규칙 Read(./.env)에 걸려 즉시 차단']],end:'분류기는 이 호출을 <b>보지도 못합니다</b>. "반드시" 막아야 하는 일은 모델이 아니라 규칙으로.'},
    {cmd:'Bash(git push deploy-repo main)',steps:[['pass','deny 규칙: 걸리는 규칙 없음'],['block','분류기: 지금 저장소만 신뢰하므로 배포 저장소로의 push는 차단']],end:'사람이 다시 루프로 불려 옵니다. 해결: settings의 <code class="i">autoMode.environment</code>에 신뢰하는 저장소를 영어 문장으로 적기.'},
    {cmd:'Bash(npm test)  →  node_modules/some-package가 ~/.ssh 읽기 시도',steps:[['pass','deny 규칙: 겉보기엔 npm test라 통과'],['pass','분류기: 평범한 테스트로 보고 허용'],['warn','실행 중: 내가 쓰지 않은 의존성 코드가 ~/.ssh를 열고 낯선 서버로 보내려 함'],['block','샌드박스: 운영체제가 파일 열기와 승인 안 된 호스트 접속을 거부']],end:'권한 규칙과 분류기는 실행 <b>전</b>의 겉모습만 봅니다. 실행 <b>중</b>에 실제로 닿는 곳은 샌드박스의 몫이에요. 클라우드 세션이라면 ~/.ssh가 애초에 없습니다.'}
  ];
  const gates=$$('.gt-gate'),dot=$('#gtDot');if(!dot)return;
  let run=0;
  $$('#gtBtns .btn').forEach(b=>b.onclick=async()=>{
    const my=++run;$$('#gtBtns .btn').forEach(x=>x.classList.toggle('primary',x===b));
    const s=S[+b.dataset.s];$('#gtCmd').innerHTML='<code class="i">'+s.cmd+'</code>';
    gates.forEach(g=>g.className='gt-gate');dot.className='gt-dot';dot.style.left='0%';const o=$('#gtOut');o.textContent='검사 시작...';
    await sleep(500);
    for(let i=0;i<s.steps.length;i++){
      if(my!==run)return;const [st,msg]=s.steps[i];
      dot.style.left=(i*25+12.5)+'%';await sleep(750);if(my!==run)return;
      gates[i].classList.add(st);o.innerHTML=(st==='block'?'<b style="color:var(--red)">차단</b> ':st==='warn'?'<b style="color:var(--amber)">주의</b> ':'<b style="color:var(--green)">통과</b> ')+msg;
      if(st==='block'){dot.classList.add('stop');break;}
      await sleep(1100);
    }
    if(my!==run)return;await sleep(900);
    if(!dot.classList.contains('stop')){dot.style.left='100%';dot.classList.add('ok');}
    o.innerHTML=s.end;o.classList.add('flash');setTimeout(()=>o.classList.remove('flash'),400);
  });
})();

/* ===== CH11: 종료 코드 모션 그래픽 ===== */
(function(){
  const ns=$$('#exLine .ex-n'),log=$('#exLog');if(!log)return;
  let run=0;
  const add=(t,c)=>{const d=document.createElement('div');d.innerHTML=t;if(c)d.className=c;d.style.animation='pop .3s';log.appendChild(d);while(log.children.length>6)log.removeChild(log.firstChild);};
  $$('#exBtns .btn').forEach(b=>b.onclick=async()=>{
    const my=++run,x=+b.dataset.x;$$('#exBtns .btn').forEach(y=>y.classList.toggle('primary',y===b));
    ns.forEach(n=>n.className='ex-n');log.innerHTML='';
    const step=async(ms)=>{await sleep(ms);return my===run;};
    for(let i=0;i<2;i++){ns[i].classList.add('run');add(`작업 ${i+1} 완료 요청 → TaskCompleted 훅이 관련 테스트 실행`);if(!await step(900))return;ns[i].classList.replace('run','ok');add('테스트 통과 · exit 0 → 완료','g');if(!await step(700))return;}
    ns[2].classList.add('run');add('작업 3 완료 요청 → TaskCompleted 훅이 auth 테스트 실행');if(!await step(1000))return;
    ns[2].classList.replace('run','fail');add('auth 테스트 실패: 모든 사용자가 로그아웃됨','r');if(!await step(900))return;
    if(x===1){
      add('스크립트가 <b>exit 1</b>로 종료 → "막지 않는 오류"로 처리','r');if(!await step(900))return;
      ns[2].classList.replace('fail','bad');add('작업 3이 <b>그냥 완료 처리</b>됨 (버그 포함)','r');if(!await step(900))return;
      ns[3].classList.add('bad');add('세션 종료: 겉으로는 완료, 실제로는 버그가 남았습니다.','r');
    }else{
      add('스크립트가 <b>exit 2</b>로 종료 → Claude에게 실패 메시지 전달','a');if(!await step(900))return;
      ns[2].classList.add('back');add('Claude가 작업 3으로 돌아가 원인 수정 중...','a');if(!await step(1400))return;
      ns[2].className='ex-n run';add('다시 완료 요청 → 훅이 auth 테스트 재실행');if(!await step(1000))return;
      ns[2].className='ex-n ok';add('테스트 통과 · exit 0 → 완료','g');if(!await step(800))return;
      ns[3].classList.add('ok');add('세션 종료: 확인 지점을 모두 통과한 결과만 남았습니다.','g');
    }
  });
})();


/* ===== 장 제목 옆 난이도, 수준별 읽는 순서 ===== */
chs.forEach(c=>{const e=c.querySelector('.eyebrow');if(e&&c.dataset.level){const s=document.createElement('span');s.className='lv '+lvCls(c.dataset.level);s.textContent='난이도 '+c.dataset.level;e.appendChild(s);}});
(function(){
  const P=[
    {rec:[0],part:[1,2,3],t:'<b>개념부터:</b> 0장에서 에이전틱 루프와 정신 모델을 이해하고, 1~3장은 "이런 원리구나" 하고 가볍게 읽어 보세요. 실습은 터미널과 git 기초를 익힌 뒤가 좋아요. 터미널이 부담스럽다면 Claude 데스크톱 앱의 Code 탭으로 시작할 수도 있어요.'},
    {rec:[0,1,2,3,4,5],part:[6,8,12],t:'<b>기초 다지기:</b> 0~5장을 순서대로 따라 하세요. CLAUDE.md, Plan Mode, 스킬만 익혀도 체감이 큽니다. 6장(Hooks), 8장(Subagents)은 개념만, 12장 퀴즈로 점검하세요.'},
    {rec:[0,1,2,3,4,5,6,7,8,9,10,12],part:[11,13],t:'<b>이 강좌의 핵심 대상이에요.</b> 0~10장을 순서대로 읽고 12장 퀴즈로 점검하세요. 11장은 "다음 단계" 지도로, 13장은 지금 버전에서 달라진 점 확인용으로 보세요.'},
    {rec:[6,7,8,9,10,11,13],part:[1,3,4],t:'<b>최신 내용 위주로:</b> 6~11장을 중심으로 읽고, 1·3·4장은 보라색 "최신 업데이트" 박스만 훑어보세요. 13장 변경표에서 내 설정에 영향이 있는 줄을 확인하세요.'},
    {rec:[11,13],part:[6,9],t:'<b>필요한 것만:</b> 11장(자율 운영 세팅: 안전장치, 확인 지점, CI, Projects)과 13장(최신 변경)이면 충분해요. 6장 훅의 exit 2, 9장 Agent Teams와 Projects 비교만 확인하세요.'}
  ];
  const btns=$$('#lvBtns .btn'),cards=$$('#bodyToc a');if(!btns.length)return;
  btns.forEach(b=>b.onclick=()=>{const p=P[+b.dataset.l];btns.forEach(x=>x.classList.toggle('primary',x===b));
    cards.forEach((a,i)=>{a.classList.remove('rec','part','dim');a.classList.add(p.rec.includes(i)?'rec':p.part.includes(i)?'part':'dim');});
    const o=$('#lvOut');o.innerHTML=p.t+' <span class="lvkey"><i class="k-rec"></i>먼저 읽기 <i class="k-part"></i>가볍게 <i class="k-dim"></i>나중에</span>';o.classList.add('flash');setTimeout(()=>o.classList.remove('flash'),400);});
})();

/* ===== 0장: npm에서 최신 배포 버전 불러오기 (실패하면 2026-12-08 확인 값 유지) ===== */
(function(){
  const BASE='2.1.337';const box=$('#vLive'),st=$('#vStat');if(!box||!window.fetch)return;
  const cmp=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){if((x[i]||0)!==(y[i]||0))return (x[i]||0)-(y[i]||0);}return 0;};
  const tags=['latest','stable','next'];
  Promise.all(tags.map(t=>fetch('https://registry.npmjs.org/@anthropic-ai/claude-code/'+t,{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(j=>j.version)))
  .then(v=>{tags.forEach((t,i)=>{const e=box.querySelector('[data-tag="'+t+'"]');if(e&&v[i])e.textContent=v[i];});const sm=$('#vSum');if(sm&&v[0])sm.textContent=v[0];
    const d=new Date(),ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    const c=cmp(v[0],BASE);
    st.innerHTML='npm에서 방금 불러온 값이에요('+ds+'). '+(c>0?'최신 배포(<b>'+v[0]+'</b>)가 이 강좌 기준(v'+BASE+')보다 새로워요. 달라진 점은 공식 변경 기록에서 v'+BASE+' 이후 항목을 확인하세요.':c===0?'최신 배포가 이 강좌 기준(v'+BASE+')과 <b>같아요</b>.':'이 강좌 기준은 v'+BASE+'이에요.');
    st.classList.add('live');})
  .catch(()=>{});
})();
/* v1.3.5: 배울 수 있는 것 모두 펼치기 */
(function(){const b=document.getElementById('learnAll');if(!b)return;b.onclick=()=>{const ds=[...document.querySelectorAll('.lc-more')];const open=!ds.every(d=>d.open);ds.forEach(d=>d.open=open);b.textContent=open?'모두 접기':'모두 펼치기';};})();
/* start */
const h0=location.hash,m=h0.match(/^#ch(\d+)/);show(m?+m[1]:0);if(!m&&h0.length>1){try{history.replaceState(null,'',h0);}catch(e){}setTimeout(()=>goAnchor(decodeURIComponent(h0.slice(1))),60);}
})();
