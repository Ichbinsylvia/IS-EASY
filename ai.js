'use strict';
/* ---------- AI 批改 + 錯題重練 (OpenAI-compatible API, key stays on this phone) ---------- */
const AIK='is-ai-v1';
const AI_PRE={
  openrouter:{name:'OpenRouter 免費 ✅',base:'https://openrouter.ai/api/v1',model:'',keyUrl:'https://openrouter.ai/keys',note:'完全免費:用 Google 帳戶登入 OpenRouter → Keys → Create Key,唔使俾卡。app 會自動揀一個免費模型 (名尾有 :free)。限制:每日大約 50 次,有時會慢少少。'},
  gemini:{name:'Google Gemini 免費',base:'https://generativelanguage.googleapis.com/v1beta/openai',model:'gemini-flash-latest',keyUrl:'https://aistudio.google.com/apikey',note:'免費:用 Google 帳戶喺 AI Studio 拎 key。注意:Google 唔支援香港地區,喺香港直接用可能會顯示 location not supported。'},
  deepseek:{name:'DeepSeek (付費)',base:'https://api.deepseek.com',model:'deepseek-chat',keyUrl:'https://platform.deepseek.com/api_keys',note:'要先喺 platform.deepseek.com 自己增值(預付),每次批改大約 HK$0.01,從預付餘額扣;冇餘額就用唔到,唔會自動扣卡。'}
};
let AI={p:'openrouter',key:'',model:'',keys:{}};
try{const r=localStorage.getItem(AIK);if(r)AI=Object.assign(AI,JSON.parse(r));}catch(e){}
const aiSave=()=>{try{localStorage.setItem(AIK,JSON.stringify(AI));}catch(e){}};
const aiOn=()=>!!AI.key;
S.wrong=S.wrong||{};S.drill=S.drill||null;S.dans=S.dans||{};

async function pickFree(){
  const r=await fetch('https://openrouter.ai/api/v1/models');const j=await r.json();
  const ids=(j.data||[]).map(m=>m.id).filter(id=>id.endsWith(':free'));
  const pref=['deepseek/deepseek-chat','deepseek','qwen','meta-llama','google/gemma','mistral'];
  for(const p of pref){const f=ids.find(id=>id.startsWith(p)&&!/vision|vl|coder|r1-distill/i.test(id));if(f)return f;}
  if(!ids.length)throw new Error('OpenRouter 暫時冇免費模型');return ids[0];
}
async function aiChat(sys,user,_retry){
  const P=AI_PRE[AI.p]||AI_PRE.openrouter;
  if(AI.p==='openrouter'&&!AI.model){AI.model=await pickFree();aiSave();}
  if(!AI.key)throw new Error('未設定 API key:去「我的」→ AI 批改設定');
  if(!navigator.onLine)throw new Error('AI 批改要上網,而家係離線');
  const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),60000);
  let r;
  try{r=await fetch(P.base+'/chat/completions',{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+AI.key},
    body:JSON.stringify({model:AI.model||P.model,temperature:0.3,...(_retry?{}:{response_format:{type:'json_object'}}),messages:[{role:'system',content:sys},{role:'user',content:user}]})});}
  catch(e){clearTimeout(to);throw new Error(e.name==='AbortError'?'AI 太耐冇回應,再試一次':'連唔到 AI 伺服器:'+e.message);}
  clearTimeout(to);
  if(!r.ok){let t='';try{t=(await r.json()).error.message;}catch(e){}
    if(!_retry&&(r.status===400||r.status===404)){if(AI.p==='openrouter'){AI.model='';aiSave();}return aiChat(sys,user,true);}
    if(/location/i.test(t))throw new Error('呢個 AI 唔支援你所在地區,請轉用 OpenRouter 免費');
    throw new Error(r.status===401?'API key 唔啱':r.status===402?'帳戶冇餘額 (DeepSeek 要先增值;或者轉用 OpenRouter 免費)':r.status===429?'太多請求,等一陣再試':'AI 錯誤 '+r.status+' '+t);}
  const j=await r.json();let c=(j.choices&&j.choices[0].message.content)||'';
  c=c.replace(/^```(json)?/,'').replace(/```$/,'').trim();
  const i=c.indexOf('{'),k=c.lastIndexOf('}');
  return JSON.parse(c.slice(i,k+1));
}
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();

const GRADE_SYS=`You are a strict but kind examiner for the CityU course CB2500/GE2263 Information Management (closed-book long questions). Grade the student's answer against the question and the reference answer. Marking: give marks for correct course terms/keywords, correct definitions, applying the concept to the scenario, and examples. Plain English mistakes do not lose marks unless meaning is unclear. Reply ONLY JSON:
{"score":number,"max":number,"hit":["keywords/points the student got"],"miss":["important keywords/points missing"],"feedback_zh":"2-4 short sentences in Traditional Chinese (Cantonese style ok) telling what is good and what to add","better_en":"an improved full-mark version of the student's answer in simple English, keeping the student's ideas, max 180 words"}`;

async function aiGrade(o){
  const u=`Question (${o.marks} marks): ${o.q}\n${o.ctx?'Scenario: '+o.ctx+'\n':''}Reference answer: ${strip(o.model)}\n\nStudent answer:\n${o.ans||'(blank)'}`;
  const r=await aiChat(GRADE_SYS,u);r.max=r.max||o.marks;r.score=Math.max(0,Math.min(r.max,+r.score||0));
  const wk=o.wk||('q'+Math.abs([...o.q].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)));
  if(r.score/r.max<0.6)S.wrong[wk]={q:o.q,ctx:o.ctx||'',model:strip(o.model),marks:o.marks,topic:o.topic||'',score:r.score,ts:Date.now()};
  else if(S.wrong[wk])delete S.wrong[wk];
  save();return r;
}
function gradeHTML(r){
  const pct=r.score/r.max,col=pct>=.75?'var(--good,#14966b)':pct>=.5?'#d18a00':'var(--heart,#e0245e)';
  return '<div class="model" style="border:1.5px solid '+col+'"><p class="big" style="margin:0;color:'+col+'">'+r.score+' / '+r.max+(pct<.6?' · 已加入錯題':'')+'</p>'+
   (r.feedback_zh?'<p class="zh" style="color:var(--ink)">'+esc(r.feedback_zh)+'</p>':'')+
   (r.hit&&r.hit.length?'<p class="zh">✅ 寫中:'+r.hit.map(esc).join('、')+'</p>':'')+
   (r.miss&&r.miss.length?'<p class="zh">❌ 漏咗:<b>'+r.miss.map(esc).join('、')+'</b></p>':'')+
   (r.better_en?'<p class="zh" style="margin-bottom:2px">✍️ 改進版(背呢個):</p><p class="en">'+esc(r.better_en)+'</p>':'')+'</div>';
}
/* button helper: <button data-ai="key"> ; reg[key]={get:()=>({q,ctx,model,marks,ans,topic,wk}), out:'#id'} */
const AIREG={};
function aiBtn(key,o){AIREG[key]=o;return '<button class="reveal" data-ai="'+key+'">🤖 AI 批改</button><div id="ai-'+key+'"></div>';}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-ai]');if(!b)return;
  e.stopPropagation();const key=b.dataset.ai,o=AIREG[key];if(!o)return;
  const out=document.getElementById('ai-'+key);
  if(!aiOn()){out.innerHTML='<div class="model zh">未設定 AI。去 <b>我的 → AI 批改設定</b> 貼上 API key(只會存喺你部手機)。</div>';return;}
  const x=o.get();if(!x.ans||x.ans.trim().length<5){out.innerHTML='<div class="model zh">先寫答案,再按 AI 批改。</div>';return;}
  b.disabled=true;b.textContent='🤖 批改緊…(約 10–30 秒)';out.innerHTML='';
  try{const r=await aiGrade(x);out.innerHTML=gradeHTML(r);}
  catch(err){out.innerHTML='<div class="model zh">⚠️ '+esc(err.message)+'</div>';}
  b.disabled=false;b.textContent='🤖 再批改一次';
},true);

/* ---------- settings (in 我的) ---------- */
function aiSettingsHTML(){
  const P=AI_PRE[AI.p]||AI_PRE.openrouter;
  return '<h2 style="margin-top:20px">🤖 AI 批改設定</h2><p class="zh">用你自己嘅 API key,AI 會根據參考答案幫你改長題、記低錯題、出新題。Key 只存喺呢部手機,唔會上傳去其他地方。要上網先用到。</p>'+
  '<div class="row">'+Object.entries(AI_PRE).map(([k,v])=>'<button class="chip" aria-pressed="'+(AI.p===k)+'" data-aip="'+k+'">'+esc(v.name)+'</button>').join('')+'</div>'+
  '<p class="zh">'+P.note+' 取 key:<a href="'+P.keyUrl+'" target="_blank" rel="noopener">'+P.keyUrl.replace('https://','')+'</a></p>'+
  '<input id="aikey" type="password" autocomplete="off" placeholder="貼上 API key" value="'+esc(AI.key)+'" style="width:100%;font-size:16px;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)">'+
  '<div class="row"><button class="btn pri" id="aisave">儲存</button><button class="btn" id="aitest">測試連線</button>'+(AI.key?'<button class="btn" id="aidel">刪除 key</button>':'')+'</div><div id="aimsg" class="zh"></div>';
}
function aiSettingsBind(){
  document.querySelectorAll('[data-aip]').forEach(b=>b.onclick=()=>{AI.keys=AI.keys||{};AI.keys[AI.p]=AI.key;AI.p=b.dataset.aip;AI.key=AI.keys[AI.p]||'';AI.model='';aiSave();render();});
  const s=$('#aisave');if(s)s.onclick=()=>{AI.key=$('#aikey').value.trim();aiSave();$('#aimsg').textContent='已儲存 ✅';};
  const d=$('#aidel');if(d)d.onclick=()=>{AI.key='';aiSave();render();};
  const t=$('#aitest');if(t)t.onclick=async()=>{AI.key=$('#aikey').value.trim();aiSave();$('#aimsg').textContent='測試緊…';
    try{const r=await aiChat('Reply only JSON {"ok":true}','ping');$('#aimsg').textContent=r.ok?'連線成功 ✅ 可以用 AI 批改'+(AI.model?'(模型:'+AI.model+')':''):'有回應,但格式怪:'+JSON.stringify(r);}
    catch(e){$('#aimsg').textContent='⚠️ '+e.message;}};
}

/* ---------- 錯題重練 ---------- */
const GEN_SYS=`You write exam practice questions for the CityU course CB2500/GE2263 Information Management (closed-book, 4 long questions x 25 marks, scenario-based: definitions, benefits & risks, recommendation). Use ONLY concepts from this course. Reply ONLY JSON:
{"items":[{"topic":"course concept","ctx":"2-3 sentence realistic Hong Kong business scenario","q":"one exam sub-question","marks":number(4-10),"model":"full-mark model answer in simple English with key course terms, 80-160 words","keywords":["key terms"]}]}`;
function wrongList(){return Object.entries(S.wrong).sort((a,b)=>b[1].ts-a[1].ts);}
async function aiNewSet(n){
  const w=wrongList().slice(0,6).map(([k,x])=>'- '+x.q+(x.topic?' [topic: '+x.topic+']':''));
  const concepts=POSTS.filter(p=>p.type==='def').map(p=>p.d.en).join('; ');
  const u=(w.length?'The student got these questions WRONG. Write '+n+' NEW questions that test the SAME concepts and question types, but with different companies/scenarios and different wording:\n'+w.join('\n'):'Write '+n+' varied questions covering the most examinable topics (Weeks 5-6, 7-8, 9, 11).')+'\n\nCourse concepts: '+concepts;
  const r=await aiChat(GEN_SYS,u);return (r.items||[]).slice(0,n);
}
function offlineSet(n){
  const out=[];const ws=wrongList();
  for(let i=0;i<n;i++){
    let ci=Math.floor(Math.random()*CARDS.length);
    if(ws.length){const t=(ws[i%ws.length][1].topic||ws[i%ws.length][1].q).toLowerCase();const f=CARDS.findIndex(c=>t.includes(c.en.toLowerCase()));if(f>=0)ci=f;}
    const c=CARDS[ci],F=FIRMS[Math.floor(Math.random()*FIRMS.length)],q=QT[Math.floor(Math.random()*QT.length)](c);
    out.push({topic:c.en,ctx:'',q:q.q.replace('{F}',F),marks:q.m,model:c.en+' is defined as '+lc(c.def)+' Benefits: '+c.B.map(x=>x[2]).join(' ')+' Risks: '+c.R.map(x=>x[2]).join(' ')+' Recommendation: '+c.rec,keywords:[]});
  }
  return out;
}
function drillHTML(){
  const ws=wrongList();
  let h='<div class="page"><p class="zh">AI 批改低過 60% 嘅題目會自動記低喺度。撳「🔄 出新題」,AI 會根據你錯過嘅概念同題型,用新公司、新問法再出題,可以不斷刷。</p>'+
   '<div class="row"><button class="btn pri" id="drnew">🔄 出新題(3 條)</button>'+(ws.length?'<button class="btn" id="drclr">清除錯題紀錄</button>':'')+'</div><div id="drmsg" class="zh"></div>'+
   (aiOn()?'':'<p class="zh">⚠️ 未設定 AI:出題會用離線題庫,冇 AI 批改。去「我的」設定。</p>')+
   '<h3 style="margin:14px 0 4px">❌ 錯題本 · '+ws.length+' 條</h3>'+(ws.length?'':'<p class="zh">暫時冇錯題。</p>')+
   ws.slice(0,20).map(([k,x])=>'<details class="model"><summary class="en">'+esc(x.q)+' <span class="zh">('+x.score+'/'+x.marks+')</span></summary>'+(x.ctx?'<p class="zh">'+esc(x.ctx)+'</p>':'')+'<p class="en">'+esc(x.model)+'</p></details>').join('')+'</div>';
  if(S.drill&&S.drill.items){
    S.drill.items.forEach((it,i)=>{const k='dr'+S.drill.id+'-'+i;
      h+=piece(null,'<p class="zh">'+esc(it.topic||'')+'</p>'+(it.ctx?'<div class="box en">'+esc(it.ctx)+'</div>':'')+'<p class="en">'+esc(it.q)+' <b>('+it.marks+' marks)</b></p><textarea data-dans="'+k+'" aria-label="答案">'+esc(S.dans[k]||'')+'</textarea>'+
       aiBtn(k,{get:()=>({q:it.q,ctx:it.ctx,model:it.model,marks:it.marks,topic:it.topic,ans:S.dans[k]||'',wk:k})})+
       (V.open[k]?'<div class="model en">'+esc(it.model)+'</div>':'<button class="reveal" data-open="'+k+'">看參考答案</button>'),{t:'新題 '+(i+1),last:true});});
  }
  return h;
}
function drillBind(){
  document.querySelectorAll('[data-dans]').forEach(t=>t.oninput=()=>{S.dans[t.dataset.dans]=t.value;save();});
  const c=$('#drclr');if(c)c.onclick=()=>{S.wrong={};save();render();};
  const n=$('#drnew');if(n)n.onclick=async()=>{n.disabled=true;n.textContent='出題中…(約 20–40 秒)';
    let items;try{items=aiOn()?await aiNewSet(3):offlineSet(3);}
    catch(e){$('#drmsg').textContent='⚠️ '+e.message+' → 改用離線題庫';items=offlineSet(3);}
    S.drill={id:Date.now().toString(36),items};S.dans={};save();render();window.scrollTo(0,0);};
}
