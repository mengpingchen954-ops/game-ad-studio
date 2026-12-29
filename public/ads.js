'use strict';
read('samples','count',data=>{
 const fields=['视频主题','开头钩子','核心玩法','美术风格','营销卖点','结尾引导'];
 const quick=[...document.querySelectorAll('.adQuick button')];
 const platforms=['广大大','ADXray'],size=12,dialog=$('adDetail');
 const media=r=>r[2].split(' · ');
 const tags=(r,key)=>r[7]?.tags[key]||[];
 const active=id=>$(id).getAttribute('aria-pressed')==='true';
 let pool,rows,page,detailed;
 $('toggleAds').onclick=()=>{
  const open=$('adOptions').classList.toggle('expanded');
  $('toggleAds').setAttribute('aria-expanded',open)
 };
 function idea(r){
  const hook=tags(r,'开头钩子')[0],play=tags(r,'核心玩法').filter(x=>x!=='无法判断').join('、');
  const opening=hook&&hook!=='无独立hook'?'用「'+hook+'」开场。':'首屏展示本关目标。';
  const scenes=[
   [/合成|合并/,'定格两件可合成的道具，拖动其中一件。镜头不切，让玩家看清合成前后同一关卡的变化。'],
   [/塔防|布阵|部署/,'先拍漏怪的一刻。回到同一波，只换一个防守位置，用相同视角对比结果。'],
   [/卡牌|回合/,'停在出牌前，展示剩余费用和敌方意图。选一张牌，跟拍结算，再回看另一种选择。'],
   [/进化|养成|成长/,'先拍一次失败，展示升级需要的资源与实际消耗。用同一关复测，标明剪辑省略的时间。'],
   [/驾驶|竞速|飞行|跑酷|探索/,'以远处的地标为目标，连续跟拍一次转向或移动，靠近目标时拉远显示走过的路线。'],
   [/战斗|技能|挑战|打击/,'定格敌人的攻击前摇，让观众判断出手时机。跟拍一次操作，慢放命中或闪避的瞬间。'],
   [/剧情|对话/,'停在一个真实选项上，展示角色的即时回应，再用一个镜头交代选择的后果。'],
   [/资源|建造/,'只保留两种资源用途，先让观众选。展示一次建造和库存变化，注明真实等待时间。']
  ];
  const shot=scenes.find(([re])=>re.test(play))?.[1]||'给出一次选择，跟拍玩家操作，用同一机位对比操作前后的变化。';
  return opening+(play?'围绕「'+play+'」：':'')+shot
 }
 function options(id,label,values){
  $(id).replaceChildren(new Option('全部'+label,''),...[...new Set(values)].sort((a,b)=>a.localeCompare(b,'zh-CN')).map(v=>new Option(v,v)))
 }
 function reset(){
  $('filter').value='';
  for(const s of document.querySelectorAll('.adFields select,#sort'))s.selectedIndex=0;
  quick.forEach(b=>b.setAttribute('aria-pressed','false'));
  filter()
 }
 function matchesLength(n){
  switch($('adLength').value){
   case '15':return n<=15;
   case '30':return n>15&&n<=30;
   case '60':return n>30&&n<=60;
   case 'long':return n>60;
   default:return true
  }
 }
 function filter(){
  const q=$('filter').value.trim().toLowerCase().split(/\s+/),key=$('sort').value;
  const game=$('adGame').value,channel=$('adMedia').value,region=$('adRegion').value,hook=$('adHook').value;
  rows=pool.filter(r=>{
   const info=r[7];
   const text=[r[1],r[2],info?.category,info?.theme,info?.language,info?.regions,...Object.values(info?.tags||{})].join(' ').toLowerCase();
   return (!game||game===r[1])&&(!channel||media(r).includes(channel))&&(!region||info.regions.includes(region))&&
    (!hook||tags(r,'开头钩子').includes(hook))&&matchesLength(r[5])&&r[4]>=+$('adDays').value&&
    (!active('adMillion')||r[3]>=1e6)&&(!active('adLong')||r[4]>=90&&r[5]<=30)&&
    (!active('adTagged')||tags(r,'核心玩法').some(x=>x!=='无法判断'))&&(!active('inReport')||chosen.has(r[6]))&&q.every(word=>text.includes(word))
  });
  rows.sort((a,b)=>key==='first'||key==='last'?b[7][key].localeCompare(a[7][key]):key==='5'?a[5]-b[5]:b[key]-a[key]);
  const num=[...document.querySelectorAll('.adFields select')].filter(s=>s.value).length+quick.filter(b=>active(b.id)).length;
  $('toggleAds').textContent=num?'筛选 '+num:'筛选';
  page=0;render()
 }
 function insights(){
  const host=$('adInsights');host.replaceChildren();host.hidden=!rows.length;
  if(!rows.length)return;
  const counts=new Map();
  for(const name of rows.flatMap(media))counts.set(name,(counts.get(name)||0)+1);
  const top=[...counts].sort((a,b)=>b[1]-a[1]).slice(0,4);
  host.append(el('b',detailed?'主要渠道':'主要渠道（可重复）'));
  for(const [name,n] of top){
   const b=action(name+'  '+n+' 条',()=>{$('adMedia').value=$('adMedia').value===name?'':name;filter()});
   b.style.setProperty('--share',100*n/rows.length+'%');
   b.setAttribute('aria-pressed',$('adMedia').value===name);host.append(b)
  }
  const days=rows.map(r=>r[4]).sort((a,b)=>a-b),mid=Math.floor(days.length/2);
  host.append(el('small','投放中位数 '+(days.length%2?days[mid]:(days[mid-1]+days[mid])/2)+' 天'))
 }
 function reportButton(b,r){
  const saved=chosen.has(r[6]);
  b.textContent=saved?'已加入 ✓':'加入报告';b.disabled=saved;
  b.onclick=()=>{collect(r);reportButton(b,r)}
 }
 function render(){
  const list=$('samples'),n=rows.length;
  $('count').textContent=n+' 条 · '+new Set(rows.map(r=>r[1])).size+' 款游戏';
  $('exportSamples').disabled=!n;$('adEmpty').hidden=!!n;
  $('adPrev').disabled=!page;$('adNext').disabled=(page+1)*size>=n;
  $('adPage').textContent=n?'第 '+(page+1)+' / '+Math.ceil(n/size)+' 页':'';
  list.replaceChildren();insights();
  rows.slice(page*size,(page+1)*size).forEach((r,i)=>{
   const tr=el('tr'),product=el('td'),labels=el('td'),ops=el('td');
   const open=()=>detail(page*size+i);
   const name=action(r[1],open);name.className='adName';
   product.append(name,el('small',detailed?r[2]:'覆盖 '+media(r).length+' 个渠道'));
   if(detailed){
    const summary=[tags(r,'视频主题')[0],tags(r,'核心玩法')[0],tags(r,'开头钩子')[0]].filter(Boolean);
    for(const tag of [...new Set(summary)].slice(0,2))labels.append(el('span',tag,'mode'));
    if(!labels.children.length)labels.append(el('small',r[7].category))
   }else labels.textContent=media(r).slice(0,2).join('、')+(media(r).length>2?' 等':'');
   const add=el('button');reportButton(add,r);
   ops.append(action('拆解',open),add);
   tr.append(product,labels,el('td',r[3].toLocaleString('zh-CN')),el('td',r[4]+' 天'),el('td',+r[5].toFixed(1)+' 秒'),ops);
   list.append(tr)
  })
 }
 function detail(i){
  const r=rows[i],[source,game,channel,views,days,len,url,info]=r;
  $('adNumber').textContent=source+'  ·  '+(i+1)+' / '+rows.length;
  $('adTitle').textContent=game;
  const facts=$('adFacts');facts.replaceChildren();
  function fact(k,v){facts.append(el('b',k),el('span',v||'未标注'))}
  fact('渠道',channel);
  fact('投放记录',views.toLocaleString('zh-CN')+' 次曝光估值 · 投放 '+days+' 天 · 视频 '+len+' 秒');
  if(info){
   fact('首次 / 最后发现',info.first+' 至 '+info.last+'（UTC）');
   fact('地区与语言',info.regions.join('、')+' · '+info.language);
   fact('品类与题材',info.category+' · '+info.theme);
   fields.forEach(k=>fact(k,tags(r,k).join('、')))
  }
  facts.append(el('b','原始素材'),link('去 '+source+' 查看 ↗（可能需登录）',url));
  const prompt=idea(r);
  $('adPrompt').textContent=prompt;
  $('useAd').onclick=()=>{
   if($('topic').value.trim()&&$('topic').value!==prompt&&!confirm('替换当前灵感主题？已写好的分镜会保留。'))return;
   $('topic').value=prompt;refreshPreview();dialog.close();location.hash='script'
  };
  reportButton($('saveDetail'),r);
  $('prevDetail').disabled=i===0;$('nextDetail').disabled=i===rows.length-1;
  $('prevDetail').onclick=()=>detail(i-1);$('nextDetail').onclick=()=>detail(i+1);
  if(!dialog.open)dialog.showModal();dialog.scrollTop=0
 }
 $('adClose').onclick=()=>dialog.close();
 window.addEventListener('hashchange',()=>dialog.close());
 $('exportSamples').onclick=()=>{
  const header=['平台','游戏','媒体','曝光估值（次）','投放天数','时长（秒）','详情'];
  if(detailed)header.push('品类','题材','国家或地区','语言','首次发现 UTC','最后发现 UTC',...fields);
  downloadRows('竞品样本',[header,...rows.map(r=>{
   const info=r[7];
   return info?[...r.slice(0,7),info.category,info.theme,info.regions.join('、'),info.language,info.first,info.last,...fields.map(k=>tags(r,k).join('、'))]:r
  })])
 };
 $('resetAds').onclick=$('clearEmpty').onclick=reset;
 $('filter').oninput=filter;
 for(const s of document.querySelectorAll('.adFields select,#sort'))s.onchange=filter;
 for(const b of quick)b.onclick=()=>{b.setAttribute('aria-pressed',!active(b.id));filter()};
 function move(delta){page+=delta;render();document.querySelector('.adResults').scrollIntoView()}
 $('adPrev').onclick=()=>move(-1);$('adNext').onclick=()=>move(1);
 $('report').addEventListener('selectionchange',()=>active('inReport')?filter():render());
 switcher('sources',platforms,i=>{
  pool=data.filter(r=>r[0]===platforms[i]);detailed=i===0;
  $('tagHeader').textContent=detailed?'创意标签':'投放渠道';
  options('adGame','游戏',pool.map(r=>r[1]));
  options('adMedia','渠道',pool.flatMap(media));
  options('adRegion','地区',pool.flatMap(r=>r[7]?.regions||[]));
  options('adHook','钩子',pool.flatMap(r=>tags(r,'开头钩子')));
  for(const id of ['adHook','adRegion'])$(id).parentElement.hidden=!detailed;
  $('adTagged').hidden=!detailed;
  for(const opt of [...$('sort').options].slice(3))opt.hidden=opt.disabled=!detailed;
  reset()
 })
});
