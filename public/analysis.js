'use strict';
window.adReview=(()=>{
 const {pane,choose,num,field,val,opt,lines,set}=practiceKit;
 const host=pane('diagnose');
 const groups=[
  ['播放与早期点击','各播放节点均填达到该节点的累计播放次数。首次播放为分母，点击时间占比以全部点击为分母。',[
   ['starts','起播'],['watch3','3 秒播放'],['watch10','10 秒播放'],['watch50','播放至 50%'],['watch75','播放至 75%'],['finish','完播'],['click5','前 5 秒点击'],['click10','前 10 秒点击']]],
  ['安装与转化','只比较同一点击归因批次的去重人数。注册非必经时可留空。',[
   ['imps','曝光'],['taps','点击'],['downloads','下载'],['inst','安装'],['opened','激活'],['signed','注册'],['paid','首付人数'],['spend','投放消耗']]],
  ['用户质量与收入','同一安装批次、同一观察期，复付人数为至少付费两次的人数。未知或观察未结束请留空。',[
   ['day7','第 7 日活跃'],['again','重复互动人数'],['repay','复付人数'],['iaaRevenue','广告收入'],['iapRevenue','内购收入'],['production','制作成本']]],
  ['召回对照','两组按相同时间和分群统计。投放组和未触达对照组都填符合条件的人数，再填回流人数。',[
   ['reach','召回组规模'],['returned','召回组回流'],['hold','对照组规模'],['organic','对照组回流'],['reCost','召回消耗'],['reRevenue','召回组收入']]]
 ];
 const money=new Set(['spend','iaaRevenue','iapRevenue','production','reCost','reRevenue','cpc','cpa']);
 host.innerHTML=`<div class="split"><div><article>
 <div class="line"><h2>素材分段与转化漏斗</h2><a href="#metrics">回到素材对比 →</a></div>
 <p>可从复盘表复制基础数据，或直接在此录入。每份诊断对应一条素材，切换前请先下载。</p>
 <div class="line"><select id="metricRow" aria-label="从复盘表选择素材"></select><button id="loadMetric">复制基础数据</button></div>
 <div class="fields">${field('reviewTitle','素材名称','例如，开场 A') }${num('lengthSec','片长（秒）','例如 15')}</div>
 ${groups.map(([title,desc,cols])=>`<h3>${title}</h3><p>${desc}</p><div class="metricGrid">${cols.map(([id,label])=>field(id,label,'—','number','min="0" step="'+(money.has(id)?'any':'1')+'"')).join('')}</div>`).join('')}
 </article>
 <article><h2>竞价推演</h2><p>点击出价 × eCTR × 1000，或转化出价 × eCTR × eCVR × 1000。输入百分数，如 2 表示 2%。仅作情景计算。</p>
 <div class="fields">${num('cpc','CPC 出价') }${num('cpa','目标转化出价') }${num('ectr','预估点击率 %','','max="100"') }${num('ecvr','预估点击后转化率 %','','max="100"')}</div>
 <div class="note" id="bidResult"></div></article>
 <article><h2>下一轮怎么改</h2><p>选择本轮问题，生成针对一个变量的测试。原图建议先看至少 3 天数据，具体取决于样本量和归因成熟度。</p>
 ${choose('problem','要验证的环节',['首帧与 3 秒','5–10 秒吸引力','中段剧情','75% 卖点匹配','完播与节奏','激活意愿','调整付费卖点','增加硬核机制','付费号召','留存和复付'],null)}
 <div class="note" id="proposal"></div>
 ${field('evidenceNote','数据结论与待验证假设','哪一群玩家，哪一段变化最大？')}
 ${field('ownerNote','产品、运营、投放确认','版本与机制、活动条件、版位和归因口径')}
 <button class="primary full" id="diagPlan">带入 A/B 测试 →</button></article></div>
 <aside class="live"><article><div class="line"><h2>诊断结果</h2><button id="saveDiagnosis">下载报告 ↓</button></div>
 <p>保留空值，不把缺失值当作 0。分段差异仅用于定位待检查的镜头。</p>
 <div id="funnel" aria-live="polite"></div></article></aside></div>`;
 const ids=groups.flatMap(g=>g[2].map(c=>c[0])).concat(['lengthSec','cpc','cpa','ectr','ecvr']);
 function refreshNames(){
  const old=val('metricRow');
  $('metricRow').replaceChildren(...[...$('tests').children].map(tr=>new Option(tr.querySelector('input').value||'未命名',tr.querySelector('input').getAttribute('aria-label'))));
  if([...$('metricRow').options].some(o=>o.value===old))$('metricRow').value=old;
  $('loadMetric').disabled=!$('metricRow').options.length
 }
 new MutationObserver(refreshNames).observe($('tests'),{childList:true});
 $('tests').addEventListener('input',refreshNames);refreshNames();
 $('loadMetric').onclick=()=>{
  const inputs=$('tests').children[$('metricRow').selectedIndex].querySelectorAll('input');
  const mapping=['reviewTitle','imps','taps','inst','spend','day7','paid'];
  if(ids.some(id=>val(id))&&!confirm('切换素材会清空这份诊断的手填数据，是否继续？'))return;
  for(const id of ids.concat(['evidenceNote','ownerNote']))$(id).value='';
  mapping.forEach((key,i)=>$(key).value=inputs[i].value);refresh()
 };
 const fixes=[
  [0,'先展示决定结果的第一帧，保留后面的操作。','3 秒播放率、CTR'],
  [0,'首句换成熟悉的场景或声音，在第 5 秒前给出一次清晰反馈。','前 5 秒点击占比、10 秒播放率'],
  [1,'把同一冲突提前到片长一半以前，保留结局。','50% 播放率'],
  [1,'在片长四分之三前给出一次操作收益对照。','75% 播放率、安装率'],
  [1,'剪短重复操作，保留关键输入和结果。','完播率、CTR'],
  [1,'排除下载故障后，用真实首局替换宣传场景。','安装后激活率'],
  [1,'参考同类素材，把展示重点改成可持续的成长选择。','激活后付费率'],
  [1,'给同一场战斗增加一次技能组合的取舍说明。','激活后付费率、每位付费用户成本'],
  [2,'仅在尾板说清可选购买的实际价值、价格和条件。','付费率、复付率'],
  [1,'把承诺的长期收益换成真实的下一阶段目标和达成条件。','第 7 日留存率、复付率']
 ];
 const fmt=n=>n===null||!Number.isFinite(n)?'—':n.toFixed(2);
 function refresh(){
  const data=Object.fromEntries(ids.map(id=>[id,val(id)&&$(id).validity.valid?+val(id):null]));
  const {starts,watch3,watch10,watch50,watch75,finish,click5,click10,imps,taps,downloads,inst,opened,signed,paid,spend,day7,again,repay,iaaRevenue,iapRevenue,production,reach,returned,hold,organic,reCost,reRevenue,lengthSec,cpc,cpa,ectr,ecvr}=data;
  const box=$('funnel');box.replaceChildren();
  const invalid=ids.filter(id=>!$(id).validity.valid);
  const checks=[];
  const ordered=a=>a.filter(x=>x!==null).every((x,i,arr)=>!i||x<=arr[i-1]);
  const watched=[[0,starts],[3,watch3],[10,watch10],[lengthSec*.5,watch50],[lengthSec*.75,watch75],[lengthSec,finish]];
  if(invalid.length)checks.push('请检查数字范围、整数人数和百分数。');
  if(!ordered([starts,watch3,watch10,finish])||!ordered([starts,watch50,watch75,finish])||
    (lengthSec&&(!ordered(watched.sort((a,b)=>a[0]-b[0]).map(x=>x[1]))||watched.some(([t,v])=>t>lengthSec&&v>0))))checks.push('播放数应按时间递减或持平，且不能超出片长。');
  if(!ordered([imps,taps,downloads,inst,opened,signed])||!ordered([inst,opened,paid,repay])||!ordered([inst,day7])||!ordered([inst,again])||!ordered([taps,click10,click5]))checks.push('请核对漏斗人数、重复互动和累计点击的统计口径。');
  if(!ordered([reach,returned])||!ordered([hold,organic]))checks.push('回流人数不能多于组内人数。');
  const bid1=cpc!==null&&ectr!==null?cpc*ectr*10:null,bid2=[cpa,ectr,ecvr].includes(null)?null:cpa*ectr*ecvr/10;
  set('bidResult','CPC 预估 eCPM　'+fmt(bid1)+'\n'+'oCPM 预估 eCPM　'+fmt(bid2));
  const fix=fixes[+val('problem')];set('proposal',fix[1]+' 观察 '+fix[2]+'。');
  if(checks.length){box.append(el('p',checks.join(' '),'error'));return}
  const div=(a,b)=>a!==null&&b>0?a/b:null;
  function result(k,n,unit='',bar=false){
   if(n===null||!Number.isFinite(n))return;
   const row=el('div',null,'measure'),str=fmt(n)+unit;
   row.append(el('span',k),el('b',str));
   if(bar){const line=el('i');line.style.width=Math.min(n,100)+'%';row.append(line)}
   box.append(row)
  }
  const pct=(k,x,y,bar=false)=>{const v=div(x,y);if(v!==null)result(k,100*v,'%',bar)};
  const parts=[['3 秒 · 开场',watch3,0],['10 秒 · 创意',watch10,1],['50% · 剧情',watch50,2],['75% · 卖点',watch75,3],['完播 · 节奏',finish,4]];
  const times=[3,10,lengthSec*.5,lengthSec*.75,lengthSec];
  const checkpoints=lengthSec?[...parts].sort((a,b)=>times[a[2]]-times[b[2]]):parts;
  for(const [k,n] of checkpoints)pct(k,n,starts,true);
  if(lengthSec&&starts>0){
   let last=starts,prev='起播',worst=0,cue='';
   for(const [k,n,index] of checkpoints){
    if(n===null)continue;
    if(last-n>worst){worst=last-n;cue=prev+' → '+k+' 减少 '+worst+' 次。区间长短不同，请回看对应镜头。'+fixes[index][1]}
    last=n;prev=k
   }
   if(cue)box.append(el('p',cue,'note'))
  }
  pct('前 5 秒点击占比',click5,taps);pct('前 10 秒点击占比',click10,taps);
  pct('CTR',taps,imps);pct('点击到下载',downloads,taps);pct('下载到安装',inst,downloads);
  pct('点击到安装',inst,taps);pct('安装到激活',opened,inst);pct('激活到注册',signed,opened);pct('激活后付费率',paid,opened);
  pct('安装后付费率',paid,inst);pct('第 7 日留存率',day7,inst);pct('重复互动率 / 安装',again,inst);pct('复付率 / 首付',repay,paid);
  result('每次安装成本',div(spend,inst));result('每位付费用户成本',div(spend,paid));
  if(iaaRevenue!==null&&iapRevenue!==null){
   const revenue=iaaRevenue+iapRevenue;
   result('观察期每安装收入',div(revenue,inst));pct('ROAS · 收入 / 投放',revenue,spend);
   if(production!==null&&spend!==null)pct('ROI · 扣制作与投放费',revenue-production-spend,production+spend)
  }else if(iaaRevenue!==null||iapRevenue!==null)box.append(el('p','收入需两项都填，确认没有该项收入时填 0。'));
  pct('回流率',returned,reach);pct('对照组回流率',organic,hold);
  result('每次回流成本',div(reCost,returned));pct('召回组 ROAS',reRevenue,reCost);
  if(div(returned,reach)!==null&&div(organic,hold)!==null)result('回流率差',100*(returned/reach-organic/hold),' 个百分点');
  if(!box.children.length)box.append(el('p','填一组有效分子和分母即可查看结果。'))
 }
 $('diagPlan').onclick=()=>{
  const [k,change,kpi]=fixes[+val('problem')];
  $('change').selectedIndex=k;$('creative').value=val('reviewTitle')||val('game')||'素材复盘';
  $('experiment').value=change+' 观察 '+kpi+'。'+val('evidenceNote');location.hash='plan'
 };
 function report(){
  return lines(['## 投放诊断 · '+val('reviewTitle'),...ids.filter(id=>val(id)).map(id=>$(id).parentElement.textContent+' '+val(id)),
   ...[...$('funnel').children].map(x=>x.className==='measure'?x.firstChild.textContent+' '+x.children[1].textContent:x.textContent),
   $('bidResult').textContent,'下一轮 · '+opt('problem'),$('proposal').textContent,val('evidenceNote'),val('ownerNote')])
 }
 $('saveDiagnosis').onclick=()=>download('素材诊断.md',report());
 host.addEventListener('input',refresh);refresh();
 return {report}
})();
practiceKit.connect();

(function videoReview(){
 const video=$('player');
 let active;
 function jump(point){
  video.pause();video.currentTime=point[0];active=point;
  $('cueHint').textContent=point[0].toFixed(2)+' 秒 · '+point[2];
  [...$('cuePoints').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===point[1]))
 }
 video.addEventListener('loadstart',()=>{$('milestones').hidden=true;active=null});
 video.addEventListener('loadeddata',()=>{
  const d=video.duration;
  if(!Number.isFinite(d)||!video.videoWidth)return;
  const points=[[0,'首帧','第一眼能否看清目标？','hook'],[3,'3 秒','视觉焦点和第一个动作是什么？','hook'],
   [5,'5 秒','观众是否已经知道怎么玩？','hook'],[10,'10 秒','是否出现一次有吸引力的结果？','body'],
   [d/2,'50%','矛盾是否推动操作？','body'],[d*.75,'75%','核心卖点兑现了吗？','body'],
   [Math.max(0,d-.1),'尾板','行动和商店页能否接上？','end']];
  $('cuePoints').replaceChildren();
  points.filter(q=>q[0]<d).sort((a,b)=>a[0]-b[0]).forEach(q=>$('cuePoints').append(action(q[1],()=>jump(q))));
  $('milestones').hidden=false;$('cueHint').textContent='选择节点暂停回看。';
  $('logCue').disabled=true
 });
 $('cuePoints').addEventListener('click',()=>$('logCue').disabled=false);
 $('logCue').onclick=()=>{
  const key=active[3],input=$(key);
  input.value=[input.value,active[1]+'（'+active[0].toFixed(2)+' 秒）'+($('cueNote').value.trim()||active[2])].filter(Boolean).join('\n');
  $('cueNote').value='';$('cueHint').textContent='已记入'+{hook:'开场钩子',body:'玩法与反馈',end:'结尾行动'}[key]+'。'
 }
})();
