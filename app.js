'use strict';
const KEY='is-app-v1';
let S={cards:{},bm:{},lq:{},ans:{},cn:{},mock:{}};
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r));}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const COLORS={w1:'#2b5ce6',w2:'#0e8fa8',w3:'#d18a00',w4:'#6d4c41',w5:'#e64a2b',w6:'#c2185b',w7:'#8a3fd1',w8:'#5e35b1',w9:'#14966b',w10:'#455a64',w11:'#e65100',w12:'#0277bd',w13:'#2e7d32',tr:'#ad1457',ds:'#37474f'};
const UMAP={W5:'w5',W7:'w7',W8:'w8',W9:'w9',W10:'w10',W11:'w11',W12:'w12',W13:'w13'};
const VIDEOS={tr:'videos/tr.mp4',w1:'videos/w1.mp4',w10:'videos/w10.mp4',w11:'videos/w11.mp4',w12:'videos/w12.mp4',w13:'videos/w13.mp4',w2:'videos/w2.mp4',w3:'videos/w3.mp4',w4:'videos/w4.mp4',w5:'videos/w5.mp4',w6:'videos/w6.mp4',w7:'videos/w7.mp4',w8:'videos/w8.mp4',w9:'videos/w9.mp4'};
const IMG={'w11-5':[17,19],'w11-6':[20,21],'l-w11-1':[29,31],'l-w11-4':[37],'l-w11-5':[39],'w1-1':['sl/W1_p64.jpg'],'w2-1':['sl/W2_p20.jpg'],'w3-2':['sl/W3_p20.jpg','sl/W3_p21.jpg'],'l-w3-0':['sl/W3_p9.jpg'],'l-w3-2':['sl/W3_p20.jpg','sl/W3_p21.jpg'],'w4-3':['sl/W4_p11.jpg'],'w4-4':['sl/W4_p32.jpg','sl/W4_p36.jpg'],'w5-3':['sl/W5-6_p35.jpg'],'w5-4':['sl/W5-6_p36.jpg'],'w5-6':['sl/W5-6_p41.jpg'],'w5-7':['sl/W5-6_p43.jpg','sl/W5-6_p44.jpg'],'w5-8':['sl/W5-6_p45.jpg','sl/W5-6_p46.jpg'],'w6-1':['sl/W5-6_p59.jpg'],'l-w6-1':['sl/W5-6_p66.jpg'],'l-w7-0':['sl/W7-8_p32.jpg'],'w8-1':['sl/W7-8_p61.jpg'],'l-w8-0':['sl/W7-8_p57.jpg'],'l-w8-3':['sl/W7-8_p63.jpg'],'w9-1':['sl/W9_p20.jpg'],'w9-3':['sl/W9_p41.jpg'],'w9-4':['sl/W9_p51.jpg','sl/W9_p52.jpg'],'l-w9-0':['sl/W9_p33.jpg'],'l-w9-1':['sl/W9_p32.jpg'],'w10-2':['sl/W10_p23.jpg'],'w10-3':['sl/W10_p26.jpg'],'l-w10-0':['sl/W10_p8.jpg'],'l-w10-3':['sl/W10_p37.jpg','sl/W10_p41.jpg'],'w12-5':['sl/W12_p23.jpg'],'w12-6':['sl/W12_p30.jpg','sl/W12_p31.jpg'],'l-w12-0':['sl/W12_p13.jpg','sl/W12_p14.jpg'],'l-w12-1':['sl/W12_p35.jpg'],'w13-4':['sl/W13_p9.jpg']};
const MN=new Set(["ds-0", "ds-1", "ds-2", "ds-3", "ds-4", "l-ds-0", "l-ds-1", "l-ds-2", "l-tr-0", "l-tr-1", "l-tr-2", "l-tr-3", "l-tr-4", "l-w1-0", "l-w1-1", "l-w10-0", "l-w10-1", "l-w10-2", "l-w10-3", "l-w10-4", "l-w11-0", "l-w11-1", "l-w11-2", "l-w11-3", "l-w11-4", "l-w11-5", "l-w12-0", "l-w12-1", "l-w13-0", "l-w2-0", "l-w2-1", "l-w3-0", "l-w3-1", "l-w3-2", "l-w3-3", "l-w4-0", "l-w5-0", "l-w5-1", "l-w5-2", "l-w5-3", "l-w5-4", "l-w6-0", "l-w6-1", "l-w7-0", "l-w7-1", "l-w7-2", "l-w7-3", "l-w8-0", "l-w8-1", "l-w8-2", "l-w8-3", "l-w9-0", "l-w9-1", "l-w9-2", "l-w9-3", "l-w9-4", "tr-0", "tr-1", "tr-2", "tr-3", "tr-4", "w1-0", "w1-1", "w1-2", "w1-3", "w1-4", "w1-5", "w1-6", "w1-7", "w10-0", "w10-1", "w10-2", "w10-3", "w10-4", "w10-5", "w11-0", "w11-1", "w11-2", "w11-3", "w11-4", "w11-5", "w11-6", "w11-7", "w11-8", "w12-0", "w12-1", "w12-2", "w12-3", "w12-4", "w12-5", "w12-6", "w12-7", "w12-8", "w13-0", "w13-1", "w13-2", "w13-3", "w13-4", "w13-5", "w13-6", "w2-0", "w2-1", "w2-2", "w2-3", "w2-4", "w3-0", "w3-1", "w3-2", "w3-3", "w4-0", "w4-1", "w4-2", "w4-3", "w4-4", "w4-5", "w5-0", "w5-1", "w5-2", "w5-3", "w5-4", "w5-5", "w5-6", "w5-7", "w5-8", "w5-9", "w6-0", "w6-1", "w6-2", "w6-3", "w7-0", "w7-1", "w7-2", "w7-3", "w7-4", "w7-5", "w8-0", "w8-1", "w8-2", "w8-3", "w8-4", "w8-5", "w8-6", "w9-0", "w9-1", "w9-2", "w9-3", "w9-4", "w9-5", "w9-6", "w9-7", "w9-8", "w9-9"]);
function imgs(id,u){const a=(MN.has(id)?['mn/'+id+'.jpg']:[]).concat(IMG[id]||[]);if(!a.length)return '';return '<div class="gal'+(a.length>1?' multi':'')+'">'+a.map(n=>{const p=typeof n=='string'?'img/'+n:'img/'+u.id+'/s'+n+'.jpg';const isM=typeof n=='string'&&n.startsWith('mn/');const pg=isM?'':typeof n=='string'?n.split('_p')[1].replace('.jpg',''):n;const lb=isM?'圖像記憶卡':'講義第 '+pg+' 頁';return '<button class="gimg" data-img="'+p+'" aria-label="放大'+lb+'"><img src="'+p+'" alt="'+lb+'" loading="lazy"></button>'}).join('')+'</div><div class="zh" style="font-size:12px">'+(a.length>1?'圖像記憶 → 向左滑睇講義':'圖像記憶')+' · 點圖放大</div>';}
const V={nav:'home',tab:'all',ch:'all',cloze:{},open:{},q:'',mq:0,cnDeck:null,ci:0,st:0,g:null,gs:false};
const ICON={
 heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.2-8.6C1.3 8.4 3 5 6.4 5c2 0 3.3 1.1 4.1 2.3h3C14.3 6.1 15.6 5 17.6 5 21 5 22.7 8.4 21.2 11.4 19 15.6 12 20 12 20z"/></svg>',
 bm:'<svg viewBox="0 0 24 24"><path d="M6 3.5h12v17l-6-4.2-6 4.2z"/></svg>',
 cm:'<svg viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.3 7.6L3.5 20.5l1.4-4.6A8.5 8.5 0 1 1 20.5 11.5z"/></svg>',
 eye:'<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 home:'<svg viewBox="0 0 24 24"><path d="M3.5 10.5 12 3.5l8.5 7V20a.5.5 0 0 1-.5.5h-5v-6h-6v6H4a.5.5 0 0 1-.5-.5z"/></svg>',
 search:'<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
 play:'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/></svg>',
 pen:'<svg viewBox="0 0 24 24"><path d="M4 20h4L19.5 8.5a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/></svg>',
 me:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.3-6.5 8-6.5s7 2 8 6.5"/></svg>'};
function kwHTML(d,cloze){return esc(d).replace(/\{\{(.+?)\}\}/g,(m,k)=>cloze?'<button class="blank" data-k="'+k+'">?</button>':'<span class="kw">'+k+'</span>');}
const lc=s=>s.charAt(0).toLowerCase()+s.slice(1);
/* ---------- build posts ---------- */
function buildPosts(){
  const P=[];
  P.push({id:'lens',u:null,type:'lens'});
  U.forEach(u=>{
    if(VIDEOS[u.id])P.push({id:'v-'+u.id,u,type:'video'});
    P.push({id:'s-'+u.id,u,type:'sum'});
    u.defs.forEach((d,i)=>P.push({id:u.id+'-'+i,u,type:'def',d,i}));
    u.lists.forEach((l,i)=>P.push({id:'l-'+u.id+'-'+i,u,type:'list',l,i}));
    u.figs.forEach((f,i)=>P.push({id:'f-'+u.id+'-'+i,u,type:'fig',f}));
    CARDS.forEach((c,i)=>{if(UMAP[c.u]===u.id)P.push({id:'c-'+i,u,type:'card',c,i});});
    READS.forEach((r,i)=>{if(r.u===u.id)P.push({id:'r-'+i,u,type:'read',r});});
    u.lq.forEach((q,i)=>P.push({id:'q-'+u.id+'-'+i,u,type:'lq',q,i}));
  });
  return P;
}
const POSTS=buildPosts();
function isAgain(p){if(p.type==='def')return S.cards[p.id]===0||S.bm[p.id];if(p.type==='lq')return S.lq[p.u.id+'-'+p.i]===0||S.bm[p.id];return !!S.bm[p.id];}
function filtered(){
  let a=POSTS;
  if(V.ch!=='all')a=a.filter(p=>p.u&&p.u.id===V.ch||(!p.u&&V.ch==='all'));
  if(V.tab==='pri')a=a.filter(p=>p.u&&p.u.pri);
  if(V.tab==='again')a=a.filter(isAgain);
  if(V.tab==='lq')a=a.filter(p=>p.type==='lq');
  return a;
}
/* ---------- render pieces ---------- */
function avatar(u,thread){const c=u?COLORS[u.id]:'#000';const l=u?(u.id==='ds'?'討論':u.id==='tr'?'閱讀':u.tab.split(' ')[0].replace('–','-')):'IS';return '<div class="av"><div class="ava" style="background:'+c+'">'+esc(l.length>4?l.slice(0,4):l)+'</div>'+(thread?'<div class="thread"></div>':'')+'</div>';}
function handle(u){return u?esc(u.tab.replace(/\s+/g,'')):'舉一反三';}
function meta(u,t){return '<div class="meta"><b>'+handle(u)+'</b>'+(u&&u.pri?'<span class="pri">重點</span>':'')+'<span class="t">'+esc(t||'')+'</span></div>';}
function act(kind,id,on,label,count){return '<button class="act '+kind+(on?' on':'')+'" data-act="'+kind+'" data-id="'+id+'" aria-pressed="'+(on?'true':'false')+'">'+ICON[kind]+(label?'<span class="lab">'+label+'</span>':'')+'</button>';}
function piece(u,inner,opts){opts=opts||{};return '<article class="post'+(opts.last?' last':'')+'">'+avatar(u,!opts.last)+'<div>'+meta(u,opts.t)+'<div class="body">'+inner+'</div>'+(opts.actions||'')+'</div></article>';}
function rPost(p){
  const u=p.u;
  if(p.type==='lens'){
    const rows=['錢','快','準','客','控','人'].map(l=>'<tr><td><b>'+l+'</b><br><span class="zh">'+LENS[l].en+'</span></td><td>'+LENS[l].b.map(esc).join('<br>')+'</td><td>'+LENS[l].r.map(esc).join('<br>')+'</td></tr>').join('');
    return piece(null,'<p><b>考「其中一個概念的好處和壞處」點算?</b>用六角度逐個問:<b>錢 快 準 客 控 人</b>。想到 2 好 2 壞,通常已經有 8 分。</p><div class="box"><table class="t"><tr><th>角度</th><th>好處句式</th><th>壞處句式</th></tr>'+rows+'</table></div><p class="zh">句子裡的 … 換成題目的公司就可以用。置頂帖,背到倒背如流。</p>',{t:'置頂',last:true,actions:'<div class="actions">'+act('bm',p.id,S.bm[p.id],'要再看')+'</div>'});}
  if(p.type==='video')return piece(u,'<p>📺 本章卡通講解(廣東話 · 約 5 分鐘)。全部概念 + 考試必寫字眼。</p><div class="media"><video src="'+VIDEOS[u.id]+'" controls playsinline preload="metadata"></video></div>',{t:'影片',last:true,actions:'<div class="actions">'+act('bm',p.id,S.bm[p.id],'要再看')+'</div>'});
  if(p.type==='sum')return piece(u,'<p><b>'+esc(u.t)+'</b></p><ol>'+u.sum.map(x=>'<li>'+x+'</li>').join('')+'</ol>',{t:u.wk,last:true});
  if(p.type==='def'){
    const d=p.d,x=EX[p.id]||[d.say||'','','',''];const cz=!!V.cloze[p.id];
    const acts='<div class="actions">'+act('heart',p.id,S.cards[p.id]===1,'記得了')+act('cm',p.id,false,'寫答案')+act('bm',p.id,S.cards[p.id]===0||S.bm[p.id],'要再看')+act('eye',p.id,cz,cz?'顯示字眼':'遮字眼')+'</div>';
    let h=piece(u,'<span class="lbl">'+esc(d.zh)+'</span><div class="term en">'+esc(d.en)+'</div><p class="en">'+kwHTML(d.d,cz)+'</p>'+imgs(p.id,u),{t:u.wk,actions:acts});
    h+=piece(u,'<span class="lbl">中文大白話</span><p>'+x[0]+'</p>',{t:''});
    if(x[1])h+=piece(u,'<span class="lbl">生活比喻</span><p>'+x[1]+(d.hook?'<br><span class="zh">記憶鉤:'+d.hook+'</span>':'')+'</p>',{t:''});
    h+=piece(u,(x[2]?'<span class="lbl">課堂例子</span><p>'+x[2]+'</p>':'')+'<span class="lbl">長題怎樣考</span><p>'+(x[3]||'')+'</p>',{t:'',last:true});
    return h;}
  if(p.type==='list'){
    const l=p.l,hid=(V.hide||{})[p.id],lx=LX[u.id+'-'+p.i]||[];
    const inner='<span class="lbl">要背的清單 · '+l.items.length+' 點</span><p><b>'+esc(l.zh)+'</b>'+(l.hook?'<br><span class="zh">記法:'+l.hook+'</span>':'')+'</p><span class="lbl">① 先睇圖:有邊 '+l.items.length+' 點?</span>'+imgs(p.id,u)+(!hid?'<span class="lbl">② 逐點認識</span><div class="box"><ol>'+l.items.map((it,i)=>'<li><span class="en">'+it+'</span>'+(lx[i]?'<div class="zh">'+lx[i]+'</div>':'')+'</li>').join('')+'</ol></div><button class="reveal" data-hide="'+p.id+'">③ 記住咗,遮住默寫</button>':'<span class="lbl">③ 默寫</span><p class="zh">望住上面張圖,用英文講 / 寫出 '+l.items.length+' 點,再打開對答案。</p><button class="reveal" data-open="'+p.id+'">看答案</button>');
    return piece(u,inner,{t:u.wk,last:true,actions:'<div class="actions">'+act('bm',p.id,S.bm[p.id],'要再看')+'</div>'});}
  if(p.type==='fig')return piece(u,'<span class="lbl">必記圖</span><p><b>'+esc(p.f.cap)+'</b></p><div class="box">'+p.f.h+'</div>',{t:u.wk,last:true,actions:'<div class="actions">'+act('bm',p.id,S.bm[p.id],'要再看')+'</div>'});
  if(p.type==='card'){
    const c=p.c,o=V.open[p.id];
    let inner='<span class="lbl">舉一反三 · 好處和壞處</span><p><b>'+esc(c.n)+'</b> <span class="en zh">'+esc(c.en)+'</span></p><p class="en">'+esc(c.def)+'</p>';
    if(!o)inner+='<p class="zh">先用「錢 快 準 客 控 人」想 2 好 2 壞,再打開。</p><button class="reveal" data-open="'+p.id+'">看好處和壞處</button>';
    else inner+='<div class="box"><b>好處</b><ul>'+c.B.map(x=>'<li>['+x[0]+'] '+x[1]+'<br><span class="en">'+esc(x[2])+'</span></li>').join('')+'</ul><b>壞處</b><ul>'+c.R.map(x=>'<li>['+x[0]+'] '+x[1]+'<br><span class="en">'+esc(x[2])+'</span></li>').join('')+'</ul><b>例子</b><p class="en">'+esc(c.ex)+'</p><b>建議</b><p class="en">'+esc(c.rec)+'</p></div>';
    return piece(u,inner,{t:c.u,last:true,actions:'<div class="actions">'+act('bm',p.id,S.bm[p.id],'要再看')+'</div>'});}
  if(p.type==='read'){const r=p.r;return piece(u,'<span class="lbl">閱讀材料重點 · '+esc(r.wk)+'</span><p><b class="en">'+esc(r.t)+'</b><br><span class="zh">'+esc(r.src)+'</span></p><ul>'+r.pts.map(x=>'<li>'+x+'</li>').join('')+'</ul><div class="box"><span class="lbl">考試怎樣用</span><br>'+r.exam+'</div><p class="zh" style="margin-top:6px">重點是我用自己的話寫的摘要,不是原文。<a href="'+esc(r.url)+'" target="_blank" rel="noopener">原文連結</a></p>',{t:'閱讀',last:true,actions:'<div class="actions">'+act('bm',p.id,S.bm[p.id],'要再看')+'</div>'});}
  if(p.type==='lq'){
    const k=u.id+'-'+p.i,st=S.lq[k];
    const acts='<div class="actions">'+act('cm',p.id,!!S.ans[k],S.ans[k]?'改答案':'寫答案')+act('heart',p.id,st===1,'寫到了')+act('bm',p.id,st===0||S.bm[p.id],'要再練')+'</div>';
    return piece(u,'<span class="lbl">長題練習 · '+p.q.m+' marks</span><p class="en">'+esc(p.q.q)+'</p><p class="zh">用「立、定、連、例」寫,約 '+p.q.m+' 分鐘。按「寫答案」。</p>',{t:u.wk,last:true,actions:acts});}
  return '';
}
/* ---------- screens ---------- */
const TABS=[['all','全部'],['pri','重點範圍'],['again','要再看'],['lq','長題練習'],['cn','中→英'],['lib','閱讀']];
function renderHeader(){
  const show=V.nav==='home';
  $('#tabs').style.display=show?'flex':'none';$('#chips').style.display=show&&V.tab!=='cn'?'flex':'none';
  $('#tabs').innerHTML=TABS.map(([k,l])=>'<button class="tab" role="tab" aria-selected="'+(V.tab===k)+'" data-tab="'+k+'">'+l+'</button>').join('');
  $('#chips').innerHTML='<button class="chip" aria-pressed="'+(V.ch==='all')+'" data-ch="all">全部章節</button>'+U.map(u=>'<button class="chip" aria-pressed="'+(V.ch===u.id)+'" data-ch="'+u.id+'">'+esc(u.tab)+'</button>').join('');
  const navs=[['home','首頁',ICON.home],['search','搜尋',ICON.search],['video','影片',ICON.play],['practice','練習',ICON.pen],['me','我的',ICON.me]];
  $('#nav').innerHTML=navs.map(([k,l,i])=>'<button class="nb" data-nav="'+k+'" aria-current="'+(V.nav===k)+'">'+i+l+'</button>').join('');
}
function render(){renderHeader();({home,search,video,practice,me})[V.nav]();}
function feed(list,emptyMsg){
  if(!list.length)return '<div class="empty">'+(emptyMsg||'這裡未有內容。')+'</div>';
  return list.map(rPost).join('');
}
function home(){
  if(V.tab==='cn'){cn();return;}
  if(V.tab==='lib'){lib();return;}
  const msg={again:'未有「要再看」的帖。按帖子下面的書籤,或者在定義帖按「要再看」。',lq:'這個章節沒有長題。'}[V.tab];
  $('#main').innerHTML=feed(filtered(),msg);
}
function search(){
  $('#main').innerHTML='<div class="page"><input type="search" id="q" placeholder="搜尋概念,例如 cloud、外判、ETL" value="'+esc(V.q)+'" aria-label="搜尋"></div><div id="res"></div>';
  const run=()=>{const q=V.q.trim().toLowerCase();if(!q){$('#res').innerHTML='<div class="empty">輸入中文或英文關鍵字。</div>';return;}
    const hit=POSTS.filter(p=>JSON.stringify([p.d,p.l,p.c,p.q,p.r,p.f&&p.f.cap,p.u&&p.type==='sum'&&p.u.sum]).toLowerCase().includes(q)||(p.type==='def'&&JSON.stringify(EX[p.id]||'').toLowerCase().includes(q)));
    $('#res').innerHTML=feed(hit,'找不到「'+esc(V.q)+'」。');};
  const i=$('#q');i.oninput=()=>{V.q=i.value;run();};run();
}
function video(){
  let h='<div class="page"><h2>章節講解影片</h2><p class="zh">每章一條廣東話卡通講解,直向全螢幕。加到主畫面後可以離線播放。</p></div>';
  h+=U.map(u=>VIDEOS[u.id]?rPost({id:'v-'+u.id,u,type:'video'}):piece(u,'<p><b>'+esc(u.t)+'</b></p><p class="zh">影片製作中。</p>',{t:u.wk,last:true})).join('');
  $('#main').innerHTML=h;
}
function practice(){
  const sub=V.psub||'mock';
  let h='<div class="tabs" style="position:sticky;top:calc(52px + env(safe-area-inset-top));background:var(--bg);z-index:5">'+[['mock','模擬卷'],['drill','錯題重練'],['gen','抽題機']].map(([k,l])=>'<button class="tab" aria-selected="'+(sub===k)+'" data-psub="'+k+'">'+l+'</button>').join('')+'</div>';
  if(sub==='mock'){
    const q=MOCK[V.mq];
    h+='<div class="page"><p class="zh">4 條按期末格式寫的練習題(情境虛構),每條 25 分,限時 30 分鐘:按右上角計時器開始。</p><div class="row" style="margin-top:0">'+MOCK.map((m,i)=>'<button class="chip" aria-pressed="'+(V.mq===i)+'" data-mq="'+i+'">Q'+(i+1)+'</button>').join('')+'</div></div>';
    h+=piece(null,'<p><b>'+esc(q.t)+'</b> · 25 marks</p><div class="box en">'+esc(q.art)+'</div>',{t:'模擬卷',last:true});
    q.sub.forEach((s,i)=>{const k='m'+V.mq+'-'+i;h+=piece(null,'<p class="en">'+esc(s.q)+' <b>('+s.m+' marks)</b></p><textarea data-mans="'+k+'" aria-label="答案">'+esc(S.mock[k]||'')+'</textarea>'+(typeof aiBtn=='function'?aiBtn(k,{get:()=>({q:s.q,ctx:q.art,model:s.a,marks:s.m,topic:q.t,ans:S.mock[k]||'',wk:k})}):'')+(V.open[k]?'<div class="model en">'+s.a+'</div>':'<button class="reveal" data-open="'+k+'">看參考答案</button>'),{t:'分題 '+'abcd'[i],last:true});});
  }else if(sub==='drill'){h+=drillHTML();
  }else{
    h+='<div class="page"><p class="zh">隨機抽一個概念、一間公司、一種問法。先用六角度寫,再對答案骨架。</p><button class="btn pri" id="roll">抽一題</button></div>';
    if(V.g){const c=CARDS[V.g.c],F=FIRMS[V.g.f],q=QT[V.g.t](c);
      h+=piece(null,'<p class="en">'+esc(q.q.replace('{F}',F))+' <b>('+q.m+' marks)</b></p><p class="zh">'+q.how+'</p><textarea id="gta" aria-label="答案"></textarea>'+(typeof aiBtn=='function'?aiBtn('gen',{get:()=>({q:q.q.replace('{F}',F),model:c.en+' is defined as '+lc(c.def)+' Benefits: '+c.B.map(x=>x[2]).join(' ')+' Risks: '+c.R.map(x=>x[2]).join(' ')+' Recommendation: '+c.rec,marks:q.m,topic:c.en,ans:($('#gta')||{}).value||''})}):'')+(V.gs?'<div class="model en"><p><b>Definition.</b> '+esc(c.en)+' is defined as '+esc(lc(c.def))+'</p><p><b>Benefits:</b></p><ol>'+c.B.map(x=>'<li>'+esc(x[2])+'</li>').join('')+'</ol><p><b>Risks:</b></p><ol>'+c.R.map(x=>'<li>'+esc(x[2])+'</li>').join('')+'</ol><p><b>Recommendation.</b> '+esc(c.rec)+'</p><p class="zh">把例子換成 '+esc(F)+' 的情境。</p></div>':'<button class="reveal" id="gshow">看答案骨架</button>'),{t:'抽題機',last:true});}
  }
  $('#main').innerHTML=h;
  document.querySelectorAll('[data-psub]').forEach(b=>b.onclick=()=>{V.psub=b.dataset.psub;render();});
  document.querySelectorAll('[data-mq]').forEach(b=>b.onclick=()=>{V.mq=+b.dataset.mq;render();window.scrollTo(0,0);});
  document.querySelectorAll('[data-mans]').forEach(t=>t.oninput=()=>{S.mock[t.dataset.mans]=t.value;save();});
  const r=$('#roll');if(r)r.onclick=()=>{V.g={c:Math.floor(Math.random()*CARDS.length),t:Math.floor(Math.random()*QT.length),f:Math.floor(Math.random()*FIRMS.length)};V.gs=false;render();};
  if(sub==='drill')drillBind();
  const g=$('#gshow');if(g)g.onclick=()=>{const t=$('#gta').value;V.gs=true;render();$('#gta').value=t;};
}
const FIRMS=['a traditional Hong Kong bank','a cosmetics retail chain','an online shoe store','a travel agency with offices in Asia','a logistics company','a university library','a hospital','a fast-food chain'];
const QT=[c=>({q:`Explain TWO benefits and TWO risks of ${c.en} for {F}.`,m:8,how:'4 點 × 2 分:每點 = 角度 + 解釋 + 例子。'}),c=>({q:`Should {F} adopt ${c.en}? Justify your answer.`,m:6,how:'立場 → 定義 → 2 個理由 → 1 個風險 + 對策 → 結論。'}),c=>({q:`Define ${c.en}. Discuss FOUR risks of ${c.en} and suggest how {F} can reduce each.`,m:10,how:'定義 2 分;每個風險 + 對策 2 分。'}),c=>({q:`As a business consultant, recommend whether {F} should use ${c.en}. Evaluate the benefits and risks.`,m:10,how:'建議題:一定要有立場和結論。'})];
function me(){
  const defs=POSTS.filter(p=>p.type==='def');
  let h='<div class="page"><h2>我的進度</h2><p class="zh">進度存在這部手機上,離線也會記住。</p>';
  U.forEach(u=>{const d=defs.filter(p=>p.u===u),ok=d.filter(p=>S.cards[p.id]===1).length,lq=u.lq.filter((q,i)=>S.lq[u.id+'-'+i]===1).length;
    h+='<div class="stat"><div><b>'+esc(u.tab)+'</b> '+(u.pri?'<span class="meta"><span class="pri">重點</span></span>':'')+'<div class="zh">'+esc(u.t)+'</div><div class="bar"><i style="width:'+(d.length?ok/d.length*100:0)+'%"></i></div></div><div class="zh" style="text-align:right">定義 '+ok+'/'+d.length+'<br>長題 '+lq+'/'+u.lq.length+'</div></div>';});
  h+='<h2 style="margin-top:20px">考試資料</h2><ul class="zh" style="color:var(--ink)"><li>Closed book,2 小時,4 條長題 × 25 分。</li><li>題型:情境、定義、好處和風險、建議。</li><li>答題公式:立場 → 定義 → 連結 → 例子。</li><li>見到複數名詞(solutions)至少寫兩點;1 分約 1 分鐘;不要留白。</li><li>考試日期以 AIMS 為準。</li></ul>';
  h+='<h2 style="margin-top:20px">🔠 字體大小</h2><p class="zh">調整內容嘅字體大小(頂部「Aa」掣都可以快速切換)。</p><div class="row"><button class="btn" id="fminus">A−</button><span class="big" id="fval" style="align-self:center;min-width:70px;text-align:center">'+Math.round(FS[fsI]*100)+'%</span><button class="btn" id="fplus">A+</button></div>';
  h+=(typeof aiSettingsHTML=='function'?aiSettingsHTML():'')+'<div class="row"><button class="btn" id="reset">清除所有進度</button></div><p class="zh" style="margin-top:16px">© 2026 Sylvia Cheung. All rights reserved.</p></div>';
  $('#main').innerHTML=h;
  $('#fminus').onclick=()=>setFont(fsI-1);$('#fplus').onclick=()=>setFont(fsI+1);
  if(typeof aiSettingsBind=='function')aiSettingsBind();
  $('#reset').onclick=()=>openSheet('<h3>確定清除所有進度?</h3><p class="zh">記得了、要再看、你寫的答案都會刪除,不能復原。</p><div class="row"><button class="btn" data-close>取消</button><button class="btn pri" id="doreset">清除</button></div>',()=>{$('#doreset').onclick=()=>{S={cards:{},bm:{},lq:{},ans:{},cn:{},mock:{},wrong:{},drill:null,dans:{}};save();closeSheet();render();};});
}
/* 中→英 */
function cnPool(f){const p=[];
  CARDS.forEach((c,i)=>{c.B.forEach((it,j)=>p.push({k:'cb'+i+'-'+j,zh:c.n+' 的好處:'+it[1],en:it[2],tag:c.n}));c.R.forEach((it,j)=>p.push({k:'cr'+i+'-'+j,zh:c.n+' 的壞處:'+it[1],en:it[2],tag:c.n}));});
  ['錢','快','準','客','控','人'].forEach(l=>{LENS[l].b.forEach((s,j)=>p.push({k:'lb'+l+j,zh:'萬用好處句('+l+')',en:s,tag:'句式'}));LENS[l].r.forEach((s,j)=>p.push({k:'lr'+l+j,zh:'萬用壞處句('+l+')',en:s,tag:'句式'}));});
  [['我建議……因為……','I recommend … because …'],['X 的定義是……','X is defined as …'],['這與……有關,因為……','This is related to … because …'],['例如,[公司] 可以……','For example, [company] can …'],['然而,其中一個風險是……','However, one of the risks is …'],['因此,我建議……並配合……','Therefore, I recommend … together with …'],['好處大於風險','The benefits outweigh the risks.'],['為了減低這個風險,公司應該……','To reduce this risk, the company should …']].forEach((x,j)=>p.push({k:'ph'+j,zh:x[0],en:x[1],tag:'連接句'}));
  return f==='again'?p.filter(x=>S.cn[x.k]===0):f==='phr'?p.filter(x=>x.tag==='句式'||x.tag==='連接句'):p;}
const hintOf=en=>esc(en).replace(/[A-Za-z][A-Za-z'’-]*/g,w=>w[0]+'_'.repeat(Math.min(w.length-1,6)));
function cn(){
  if(!V.cnDeck){
    $('#main').innerHTML='<div class="page"><h2>中→英:考場不再忘字</h2><p>看中文,<b>先說出聲或寫出英文</b>,再看答案。想不起來先按「提示」,只顯示每個字的頭一個字母。每組 20 句,每天 10 分鐘。</p><div class="row"><button class="btn pri" data-pool="phr">萬用句式和連接句</button><button class="btn" data-pool="all">全部好處/壞處句</button><button class="btn" data-pool="again">只練要再看</button></div></div>';
    document.querySelectorAll('[data-pool]').forEach(b=>b.onclick=()=>{V.cnDeck=cnPool(b.dataset.pool).sort(()=>Math.random()-.5).slice(0,20);V.ci=0;V.st=0;cn();});return;}
  const d=V.cnDeck;
  if(!d.length||V.ci>=d.length){$('#main').innerHTML='<div class="page"><p class="big">'+(d.length?'這組 '+d.length+' 句完成了。':'沒有要再看的句子。')+'</p><button class="btn pri" id="cnb">再來一組</button></div>';$('#cnb').onclick=()=>{V.cnDeck=null;cn();};return;}
  const x=d[V.ci];
  let h='<div class="page"><div class="zh">第 '+(V.ci+1)+' / '+d.length+' · '+esc(x.tag)+'</div><div class="bar"><i style="width:'+((V.ci+1)/d.length*100)+'%"></i></div><p class="big">'+esc(x.zh)+'</p>';
  if(V.st>=1)h+='<div class="model en">'+hintOf(x.en)+'</div>';
  if(V.st>=2)h+='<div class="model en" style="border:1.5px solid var(--good)">'+esc(x.en)+'</div>';
  h+=V.st<2?'<div class="row"><button class="btn" id="cnh"'+(V.st>=1?' disabled':'')+'>提示</button><button class="btn pri" id="cns">看答案</button></div>':'<div class="row"><button class="btn" id="cnn">要再看</button><button class="btn pri" id="cny">說得出</button></div>';
  $('#main').innerHTML=h+'</div>';
  const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f;};
  on('cnh',()=>{V.st=1;cn();});on('cns',()=>{V.st=2;cn();});
  on('cny',()=>{S.cn[x.k]=1;save();V.ci++;V.st=0;cn();});on('cnn',()=>{S.cn[x.k]=0;save();V.ci++;V.st=0;cn();});
}
/* ---------- sheet ---------- */
function openSheet(html,after){$('#sheet').innerHTML='<div class="sheetbg" id="sbg"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>'+html+'</div></div>';$('#sbg').onclick=e=>{if(e.target.id==='sbg')closeSheet();};document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeSheet);if(after)after();}
function closeSheet(){$('#sheet').innerHTML='';}
function writeSheet(p){
  if(p.type==='def'){
    const k='d-'+p.id;
    openSheet('<h3>'+esc(p.d.zh)+' · '+esc(p.d.en)+'</h3><p class="zh">不看答案,用英文寫出定義,盡量寫到黃色字眼。</p><textarea id="wa">'+esc(S.ans[k]||'')+'</textarea><div id="wm"></div><div class="row"><button class="btn" data-close>關閉</button><button class="btn pri" id="wshow">對答案</button></div>',()=>{
      $('#wa').oninput=()=>{S.ans[k]=$('#wa').value;save();};
      $('#wshow').onclick=()=>{const txt=($('#wa').value||'').toLowerCase();const kws=[...p.d.d.matchAll(/\{\{(.+?)\}\}/g)].map(m=>m[1]);const hit=kws.filter(w=>txt.includes(w.toLowerCase()));
        $('#wm').innerHTML='<div class="model en">'+kwHTML(p.d.d,false)+'<p class="zh">你寫中了 '+hit.length+' / '+kws.length+' 個字眼'+(hit.length<kws.length?':漏了 '+kws.filter(w=>!hit.includes(w)).map(esc).join('、'):',全中!')+'</p></div>';};});
  }else if(p.type==='lq'){
    const k=p.u.id+'-'+p.i;
    openSheet('<h3>長題 · '+p.q.m+' marks</h3><p class="en">'+esc(p.q.q)+'</p><textarea id="wa" placeholder="立場 → 定義 → 連結 → 例子">'+esc(S.ans[k]||'')+'</textarea>'+(typeof aiBtn=='function'?aiBtn('lq-'+k,{get:()=>({q:p.q.q,model:p.q.a,marks:p.q.m,topic:p.u.t,ans:S.ans[k]||'',wk:'lq-'+k})}):'')+'<div id="wm"></div><div class="row"><button class="btn" data-close>關閉</button><button class="btn pri" id="wshow">看參考答案</button></div>',()=>{
      $('#wa').oninput=()=>{S.ans[k]=$('#wa').value;save();};
      $('#wshow').onclick=()=>{$('#wm').innerHTML='<div class="model en">'+p.q.a+(p.q.tip?'<p class="zh">'+p.q.tip+'</p>':'')+'</div><div class="row"><button class="btn" id="lq0">要再練</button><button class="btn pri" id="lq1">我寫到主要字眼了</button></div>';
        $('#lq0').onclick=()=>{S.lq[k]=0;save();closeSheet();render();};$('#lq1').onclick=()=>{S.lq[k]=1;save();closeSheet();render();};};});
  }
}
/* ---------- events (delegated) ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.tab){V.tab=b.dataset.tab;V.cnDeck=null;render();window.scrollTo(0,0);return;}
  if(b.dataset.ch){V.ch=b.dataset.ch;render();window.scrollTo(0,0);b.scrollIntoView&&0;return;}
  if(b.dataset.nav){V.nav=b.dataset.nav;render();window.scrollTo(0,0);return;}
  if(b.dataset.hide){(V.hide=V.hide||{})[b.dataset.hide]=1;keep(render);return;}
  if(b.dataset.open){V.open[b.dataset.open]=1;if(V.hide)delete V.hide[b.dataset.open];keep(render);return;}
  if(b.dataset.img){openSheet('<img src="'+b.dataset.img+'" alt="講義投影片" style="width:100%;border-radius:10px;display:block"><div class="row"><button class="btn" data-close>關閉</button></div>');return;}
  if(b.classList.contains('blank')){b.textContent=b.dataset.k;b.classList.add('open');return;}
  if(b.dataset.act){
    const id=b.dataset.id,p=POSTS.find(x=>x.id===id),k=b.dataset.act;
    if(k==='heart'){if(p.type==='def')S.cards[id]=S.cards[id]===1?undefined:1;if(p.type==='lq'){const q=p.u.id+'-'+p.i;S.lq[q]=S.lq[q]===1?undefined:1;}save();keep(render);}
    else if(k==='bm'){if(p.type==='def'){S.cards[id]=S.cards[id]===0?undefined:0;}else if(p.type==='lq'){const q=p.u.id+'-'+p.i;S.lq[q]=S.lq[q]===0?undefined:0;}else S.bm[id]=!S.bm[id];save();keep(render);}
    else if(k==='eye'){V.cloze[id]=!V.cloze[id];keep(render);}
    else if(k==='cm')writeSheet(p);
  }
});
function keep(f){const y=window.scrollY;f();window.scrollTo(0,y);}
/* ---------- timer ---------- */
let T=null,left=1500;
const tdraw=()=>{$('#timer').textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');};
$('#timer').onclick=()=>{if(T){clearInterval(T);T=null;left=1500;tdraw();}else{T=setInterval(()=>{left--;if(left<=0){clearInterval(T);T=null;left=1500;$('#timer').textContent='休息 5 分鐘';return;}tdraw();},1000);}};
render();
if('serviceWorker' in navigator){try{const had=!!navigator.serviceWorker.controller;let done=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done){done=true;location.reload();}});navigator.serviceWorker.register('sw.js').then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update();});}).catch(()=>{});}catch(e){}}

/* 閱讀材料 */
function lib(){
  const dom=u=>{try{return new URL(u).hostname.replace('www.','')}catch(e){return ''}};
  const sumFor=l=>READS.find(r=>dom(r.url)&&dom(r.url)===dom(l.url)&&(l.url.split('/').slice(3,5).join('/')===r.url.split('/').slice(3,5).join('/')));
  let h='<div class="page"><h2>閱讀材料</h2><p class="zh">課堂討論 (Week 2–9) 用過嘅全部文章、影片同網站。撳「打開」會喺新分頁開原文(要上網)。有 📝 嘅係我寫咗重點摘要,喺主頁 feed 都搵到。連結唔完整嘅,會改為用 Google 搜尋標題。</p></div>';
  let wk='';
  LIB.forEach((l,i)=>{
    if(l.wk!==wk){wk=l.wk;h+='<div class="page" style="padding-bottom:0"><h3 style="margin:8px 0 0">'+esc(wk)+'</h3></div>';}
    const s=sumFor(l);
    h+=piece(null,'<span class="lbl">'+esc(l.sec)+'</span><p class="en"><b>'+esc(l.t)+'</b></p>'+(s?'<details class="model"><summary class="zh">📝 重點摘要</summary><ul>'+s.pts.map(x=>'<li>'+x+'</li>').join('')+'</ul><p class="zh">考試點用:'+s.exam+'</p></details>':'')+'<div class="row" style="margin-top:6px"><a class="btn" href="'+esc(l.url)+'" target="_blank" rel="noopener">'+(l.trunc?'🔎 搜尋原文':'🔗 打開原文')+'</a><span class="zh" style="align-self:center">'+esc(dom(l.url))+'</span></div>',{t:'閱讀',last:true});
  });
  $('#main').innerHTML=h;
}

/* 字體大小 */
const FS=[0.85,1,1.15,1.3,1.5];
let fsI=1;try{const v=+localStorage.getItem('is-font');if(v>=0&&v<FS.length)fsI=v;}catch(e){}
function applyFont(){['#main','#sheet'].forEach(q=>{const e=document.querySelector(q);if(e)e.style.zoom=FS[fsI];});const v=document.getElementById('fval');if(v)v.textContent=Math.round(FS[fsI]*100)+'%';}
function setFont(i){fsI=Math.max(0,Math.min(FS.length-1,i));try{localStorage.setItem('is-font',fsI);}catch(e){}applyFont();}
applyFont();
document.getElementById('fontbtn').onclick=()=>setFont(fsI===FS.length-1?0:fsI+1);
