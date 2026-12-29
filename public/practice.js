'use strict';
const practiceKit=(()=>{
 const pages={methods:'逐篇索引',experience:'体验提炼',audience:'动机雷达',design:'镜头设计',growth:'获客与召回',diagnose:'投放诊断'};
 const tabs=Object.keys(pages);
 const root=$('methods');
 const choose=(id,label,items,zero='未选择')=>`<label>${label}<select id="${id}">${zero===null?'':'<option value="">'+zero+'</option>'}${items.map((item,i)=>'<option value="'+i+'">'+(Array.isArray(item)?item[0]:item)+'</option>').join('')}</select></label>`;
 const field=(id,label,hint='',type='text',attrs='')=>`<label>${label}<input type="${type}" id="${id}" placeholder="${hint}" maxlength="150" ${attrs}></label>`;
 const num=(id,label,hint='',attrs='')=>field(id,label,hint,'number','min="0" step="any" '+attrs);
 const val=id=>$(id).value.trim(), opt=id=>val(id)===''?'':$(id).selectedOptions[0].textContent;
 const pick=(id,items)=>val(id)===''?null:items[+val(id)];
 const note=(k,v)=>v?k+' · '+v:'';
 const checks=(id,labels)=>`<div class="tasks" id="${id}">${labels.map(t=>'<label><input type="checkbox">'+t+'</label>').join('')}</div>`;
 const checked=id=>[...$(id).querySelectorAll('label')].map(l=>(l.firstChild.checked?'☑ ':'☐ ')+l.textContent).join('\n');
 const set=(id,t)=>$(id).textContent=t;
 const lines=a=>a.filter(Boolean).join('\n');

 const bundle=new Set();
 const saved=()=>[...bundle].map(i=>handbook[i]);
 const sourceNames=inspirations.map(x=>x[0]);
 root.innerHTML=`<div class="line practiceHead"><h1>创意方法库</h1><div class="actions"><button id="exportBrief">导出策划案 ↓</button><button class="primary" id="runBrief">生成分镜 →</button></div></div>
 <div class="practiceTabs">${tabs.map(key=>'<a href="#'+key+'">'+pages[key]+'</a>').join('')}</div>
 <div id="inUse" hidden></div>
 ${tabs.map(key=>'<div id="pane-'+key+'" class="pane" hidden></div>').join('')}`;
 const pane=id=>$('pane-'+id);
 set('entryCount',handbook.length+' 条');
 const titles=['四部曲与四大调','五大获客策略与十种趋势','创意组合与分段诊断','流量质量与转化路径','体验符号与包装坐标','玩家动机与变现模式'];
 pane('methods').innerHTML=`<article class="directory"><div class="line"><h2>按文章查方法</h2><small>6 篇原文 · ${handbook.length} 条实践笔记</small></div>
 <div id="books">${sourceNames.map((n,i)=>`<button><small>0${i+1}　${n}</small><strong>${titles[i]}</strong><span>${handbook.filter(x=>x.source===i+1).length} 条</span></button>`).join('')}</div>
 <div class="line"><input type="search" id="findMethod" aria-label="搜索方法" placeholder="搜方法、例子或关键词"><button id="allMethods">全部文章</button><button id="mine">已选方案</button><small id="hitCount" role="status"></small></div></article>
 <div class="split"><article id="methodList"></article><aside class="indexAside"><article><h3>本篇目录</h3><div id="toc"></div></article><article><h3>怎样使用</h3><p>选择方法加入策划案，或直接打开工具填写。每页共用当前设定，生成分镜会替换已有草稿。</p><button id="exportList">导出当前清单 ↓</button></article></aside></div>`;
 let book=1,visible=[];
 function routePractice(){
  const page=location.hash.slice(1);
  if(!pages[page])return;
  tabs.forEach(k=>pane(k).hidden=k!==page);
  root.querySelectorAll('.practiceTabs a').forEach(a=>a.classList.toggle('current',a.hash===location.hash));
  document.title=pages[page]+' · 创意方法库';
 }
 window.addEventListener('hashchange',routePractice);
 function updateCount(){
  set('mine','已选方案 '+bundle.size);
  $('inUse').hidden=!bundle.size;
  $('inUse').replaceChildren(el('b','已加入策划案'));
  for(const i of bundle){
   const b=action(handbook[i].title+' ×',()=>{bundle.delete(i);updateCount();showMethods();preview()});
   b.setAttribute('aria-label','移除'+handbook[i].title);$('inUse').append(b)
  }
 }
 function showMethods(){
  const q=val('findMethod').toLowerCase();
  [...$('books').children].forEach((b,i)=>b.setAttribute('aria-pressed',book===i+1));
  $('mine').setAttribute('aria-pressed',book===-1);
  $('allMethods').setAttribute('aria-pressed',book===0);
  const list=$('methodList'),toc=$('toc');
  list.replaceChildren();toc.replaceChildren();
  visible=[];let src=0,group='';
  handbook.forEach((r,i)=>{
   if(book===-1?!bundle.has(i):book&&r.source!==book)return;
   if(q&&![r.group,r.title,r.how,r.example,sourceNames[r.source-1],titles[r.source-1]].join(' ').toLowerCase().includes(q))return;
   visible.push(r);
   if(src!==r.source){
    src=r.source;
    const [author,title,,slug]=inspirations[src-1];
    list.append(link('0'+src+'　'+author+' · '+title+' ↗','https://mp.weixin.qq.com/s/'+slug));
    toc.append(el('small',author))
   }
   if(group!==r.group){
    group=r.group;
    const head=el('h3',group);
    list.append(head);toc.append(action(group,()=>head.scrollIntoView({block:'start'})))
   }
   const item=el('div',null,'lesson'),bar=el('div',null,'actions');
   const pin=action(bundle.has(i)?'已加入 ✓':'＋ 加入方案',()=>{
    if(bundle.has(i))bundle.delete(i);else bundle.add(i);
    updateCount();pin.textContent=bundle.has(i)?'已加入 ✓':'＋ 加入方案';
    pin.setAttribute('aria-pressed',bundle.has(i));
    preview();if(book===-1)showMethods()
   });
   pin.setAttribute('aria-pressed',bundle.has(i));
   const open=action((r.control?'套用到':'打开')+(pages[r.page]||'测试计划')+' →',()=>{

    if(r.control){
     if(r.control==='treatment')$('treatment').selectedIndex=r.i;
     else $(r.control).value=String(r.i);
     if(r.control==='drive')$('motive').selectedIndex=Math.floor(r.i/2);
     refreshPreview();refreshTools()
    }
    if(r.page==='plan'){$('experiment').value=r.example;$('change').selectedIndex=1}
    location.hash=r.page;
    if(r.page!=='plan'){
     const ctx=$('context-'+r.page);ctx.hidden=false;
     ctx.replaceChildren(el('b',r.title),el('p',r.how+'　'+r.example),action('← 返回原条目',()=>{location.hash='methods';window.addEventListener('hashchange',()=>$('lesson-'+i)?.scrollIntoView({block:'center'}),{once:true})}),action('收起',()=>ctx.hidden=true))
    }
   });
   item.id='lesson-'+i;bar.append(pin,open);item.append(el('strong',r.title),el('p',r.how),el('small','示例 · '+r.example),bar);list.append(item)
  });
  if(!visible.length)list.append(el('p',book===-1?'还没有选中匹配的方法。点击「全部文章」后添加。':'没有匹配条目，试试「动机」「留存」「文案」。'));
  set('hitCount',visible.length+' 条');$('exportList').disabled=!visible.length
 }
 function changeBook(n){book=n;$('findMethod').value='';showMethods()}
 [...$('books').children].forEach((b,i)=>b.onclick=()=>changeBook(i+1));
 [...$('sourcesList').children].forEach((b,i)=>{b.append(action('查看本篇方法 →',()=>{changeBook(i+1);location.hash='methods'}))});
 $('allMethods').onclick=()=>changeBook(0);$('mine').onclick=()=>changeBook(-1);
 $('findMethod').oninput=()=>{if(book>0)book=0;showMethods()};
 function listText(rows){
  let prev=0,group='';
  const out=[];
  for(const r of rows){
   if(r.source!==prev){
    prev=r.source;
    const [source,title,,slug]=inspirations[prev-1];
    out.push('## 0'+prev+'　'+source+'\n\n['+title+'](https://mp.weixin.qq.com/s/'+slug+')');
   }
   if(group!==r.group){group=r.group;out.push('### '+group)}
   out.push('**'+r.title+'**　'+r.how+'\n\n示例 · '+r.example+'\n\n[打开'+(pages[r.page]||'测试计划')+' →](https://mengpingchen954-ops.github.io/game-ad-studio/#'+r.page+')')
  }
  return out.join('\n\n')
 }
 $('exportList').onclick=()=>download('游戏广告方法清单.md','# 游戏广告创意方法清单 · '+visible.length+' 条\n\n按文章整理的方法与本站改写示例。历史数字仅供参考。\n\n'+listText(visible));
 updateCount();showMethods();

 // 体验提炼
 pane('experience').innerHTML=`<div class="split"><div>
 <article><h2>把真实体验变成首镜</h2><p>先玩一局，记下初玩、重复和最难忘的三个时刻。选一处转成可以认出来的动作或声音。</p>
 ${field('fresh','新 · 初次印象','第一次点击就搭好一段桥')}
 ${field('often','常 · 高频操作','反复合并木板，调整落点')}
 ${field('peak','峰 · 巅峰体验','最后半格搭上，车队全部过桥')}
 <div class="fields">${choose('momentPick','首镜取材',['新','常','峰'],'首个已填时刻')}${choose('joy','乐趣来源',joys)}</div>
 ${choose('speed','反馈速度',speeds,'沿用游戏品类')}
 <p id="speedInfo" class="hint"></p>
 ${field('symbol','传播符号','桥板落下时的一声咔嗒') }
 ${field('association','想让人联想到什么？','最后一块拼图刚好严丝合缝')}
 ${field('proof','实机证据与出现位置','新手关 02，拖动安装的原始录屏')}
 </article>
 <article><h2>验证吸引力来自哪里</h2><p>横向记录素材现象，纵向提出可能原因。每次只验证造型、已有认知或游戏体验中的一个。</p>
 ${field('observed','竞品现象','多条广告都用了变形机械')}
 ${field('hypothesis','吸引力假设','玩家期待操作后的形态变化')}
 ${field('alternative','另一种解释','可能只是熟悉该角色')}
 ${field('oneChange','只改变一个条件','保留玩法，只改自有角色外形')}
 <button class="full" id="tryHypothesis">带入 A/B 测试 →</button></article></div>
 <aside><article><h2>视觉与玩法坐标</h2><p>以真实画面和操作为原点。移动滑块检查包装与真实产品的距离。</p>
 <div class="plot"><span>视觉包装 ↑</span><i id="spot"></i><small>实机</small><b>玩法偏离 →</b></div>
 <label>玩法偏离 <output id="dx"></output><input id="deviation" type="range" min="0" max="4" value="0"></label>
 <label>视觉包装 <output id="dy"></output><input id="visual" type="range" min="0" max="4" value="0"></label>
 <div class="note" id="warning"></div><small>刻度是本站的自检示意。仅改变镜头与特效属于表现强化。虚构规则、用其他游戏画面或未授权 IP 都会让用户产生错误预期。</small></article>
 <article><h3>三种表现路径</h3>${choose('bridge','如何引入',['视觉增强','快反馈带入慢循环','拍玩家反应'])}<p id="bridgeInfo"></p><a href="#audience">下一步 · 给动机评分 →</a></article></aside></div>`;
 const paths=['沿用真实规则和画面风格，局部放大关键动作。','从游戏内的即时收获切入，交代背后的等待与经营。','先拍玩家等待结果的表情，反打操作，再接真实反应。'];
 function experience(){
  const x=+val('deviation'),y=+val('visual');
  $('spot').style.left=x*25+'%';$('spot').style.bottom=y*25+'%';
  set('dx',['一致','裁短步骤','次要模式','改动规则','虚构玩法'][x]);
  set('dy',['原画','局部强调','重排与特效','重绘或 3D','CG 演示'][y]);
  set('warning',(x>=3?'还原真实操作和结果，移除虚构规则后再投放。':x===2?'说明支线模式的入口、频次和解锁条件。':x?'保留必要条件，避免把等待剪成即时奖励。':'对照首局，确认能重复广告动作。')+(y>=3?' 标注非实机片段并补上实机对照。':' 核对可读性和素材授权。'));
  const speed=pick('speed',speeds),fun=pick('joy',joys);
  set('speedInfo',lines([speed?speed[1]+speed[2]:pace[$('category').value],fun&&fun[1]]));
  set('bridgeInfo',pick('bridge',paths)||'从产品里挑有代表性的瞬间。不要用另一种玩法替代它。')
 }
 $('tryHypothesis').onclick=()=>{
  $('creative').value=$('game').value||val('observed')||'体验假设';$('change').selectedIndex=1;
  $('experiment').value=lines([val('oneChange')||'固定操作，仅换角色造型。',note('假设',val('hypothesis')),note('备选解释',val('alternative'))]);
  location.hash='plan'
 };


 // 动机评分
 pane('audience').innerHTML=`<div class="split"><div><article>
 <div class="line"><h2>玩家动机评分</h2><button id="fillRadar">填入空白示例</button></div>
 <p>每个方向按出现频率和重要性给 0–5 分，0 表示没有。本站取两者均值作为排序参考。竞品列填同口径综合分，留空表示未知。</p>
 <div class="fields">${field('coreLoop','核心机制','收集、合并、解锁') }${field('sideLoop','非核心机制','每日挑战、装饰') }
 ${field('rival','竞品或同类基准','填入自己的对照对象') }${field('rivalFeature','对应机制与策略','同一市场的可比素材')}</div>
 <div class="table"><table id="rating"><thead><tr><th>动机 / 行为</th><th>频率</th><th>重要</th><th>均分</th><th>竞品</th></tr></thead>
 <tbody>${drives.map(([n],i)=>`<tr><td><small>${motives[Math.floor(i/2)].name}</small> ${n}</td>${['频率','重要性','平均分','竞品'].map((k,j)=>j===2?'<td>—</td>':`<td><input type="number" aria-label="${n+k}" min="0" max="5" step="0.5"></td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <button id="downloadRadar">导出动机对照 CSV ↓</button></article></div>
 <aside><article><h2>十二维动机雷达</h2>
 <svg id="radarChart" viewBox="0 0 360 316" role="img" aria-label="动机评分对照"></svg>
 <div class="line"><small>🟢 本作均分　🟠 竞品参考</small><small>满分 5</small></div>
 <p id="radarTip"></p>
 ${choose('drive','分镜主诉求',drives,'按指南的六类动机')}
 <p id="driveTip"></p><button id="applyTop" class="full">采用最高分方向</button></article>
 <article><h3>商业化结构</h3>
 ${choose('revenue','变现方式',models.map(m=>m.name),null)}
 <label id="ratioWrap">广告收入占比（%）<input type="number" min="0" max="100" step="any" placeholder="未确定可留空" id="adRatio"></label>
 <strong id="ratioLabel"></strong><p id="focusRevenue"></p>
 <a href="#design">下一步 · 设计镜头 →</a></article></aside></div>`;
 const scoreRows=[...$('rating').tBodies[0].rows];
 function scores(){
  return scoreRows.map((tr,i)=>{
   const [f,w,r]=[...tr.querySelectorAll('input')].map(input=>input.value===''||!input.validity.valid?null:+input.value);
   const mean=f!==null&&w!==null?(f+w)/2:null;
   tr.cells[3].textContent=mean??'—';
   return {i,f,w,r,mean}
  })
 }
 function ranking(){
  const data=scores(),top=data.filter(x=>x.mean>0).sort((a,b)=>b.mean-a.mean);
  const at=(i,d)=>[180+Math.sin(i*Math.PI/6)*d,157-Math.cos(i*Math.PI/6)*d];
  const points=d=>data.map(({i})=>at(i,d).join(',')).join(' ');
  let svg=[1,2,3,4,5].map(n=>`<polygon points="${points(22*n)}" fill="none" stroke="#d5e1dc"/>`).join('');
  data.forEach(({i})=>{
   const [x,y]=at(i,110),[tx,ty]=at(i,138);
   svg+=`<line x1="180" y1="157" x2="${x}" y2="${y}" stroke="#d5e1dc"/><text x="${tx}" y="${ty+4}" font-size="11.5" text-anchor="middle" fill="#284339">${drives[i][0]}</text>`
  });
  for(const [key,color] of [['mean','#1e7970'],['r','#f36637']]){
   const valid=data.filter(a=>a[key]!==null);
   if(valid.length===12)svg+=`<polygon points="${valid.map(a=>at(a.i,a[key]*22).join(',')).join(' ')}" fill="${color}" fill-opacity=".12" stroke="${color}" stroke-width="2"/>`;
   for(const a of valid){
    const [x,y]=at(a.i,a[key]*22);
    svg+=`<circle cx="${x}" cy="${y}" r="3" fill="${color}"/>`
   }
  }
  $('radarChart').innerHTML=svg;
  $('applyTop').disabled=!top.length;
  const invalid=$('rating').querySelector('input:invalid');
  set('radarTip',invalid?'请填 0–5 分，步长为 0.5。无效项不参与排序。':top.length?'优先测试　'+top.slice(0,3).map(a=>drives[a.i][0]+' '+a.mean).join(' ／ ')+'。分数越高可安排越多版本，同分按表格顺序。':'先评分或填入示例。单列数据完整后才连接成面，空白轴不会被当成零分。');
  const d=pick('drive',drives);set('driveTip',d?d[1]+' 口播备选「'+d[2]+'」':'手动选择或采用评分建议。');
  $('revenue').selectedIndex=$('model').selectedIndex;
  const k=$('model').selectedIndex,share=k===0?+val('adRatio'):k===1?100:0;
  $('ratioWrap').hidden=k!==0;
  if(k===0&&(!val('adRatio')||!$('adRatio').validity.valid)){set('ratioLabel','混合变现 · 比例待确认');set('focusRevenue','对照短局参与和内购成长，按实际收入占比评估。');return}
  set('ratioLabel','IAA '+share+'%　／　IAP '+Number((100-share).toFixed(4))+'%');
  set('focusRevenue',share>50?'优先测短局完成与重复互动，结合广告收入判断。':share<50?'突出可持续的成长与付费价值，结合复付和收入判断。':'同时验证短局乐趣与长期付费价值。')
 }
 $('fillRadar').onclick=()=>{
  const demo=[[1,2,2],[4,4,3],[1,2,1],[0,0,1],[5,5,4],[2,3,3],[5,4,4],[3,3,3],[1,1,1],[0,1,1],[2,2,3],[4,3,4]];
  scoreRows.forEach((tr,i)=>[...tr.querySelectorAll('input')].forEach((x,j)=>{if(!x.value)x.value=demo[i][j]}));
  $('fillRadar').textContent='已补入演示分数';ranking()
 };
 $('applyTop').onclick=()=>{
  $('drive').value=String(scores().filter(a=>a.mean>0).sort((a,b)=>b.mean-a.mean)[0].i);
  $('drive').dispatchEvent(new Event('input',{bubbles:true}))
 };
 $('downloadRadar').onclick=()=>downloadRows('动机对照',[['动机','细分','频率','重要性','均分',val('rival')||'竞品'],...scores().map(a=>[motives[Math.floor(a.i/2)].name,drives[a.i][0],a.f,a.w,a.mean,a.r])]);

 // 镜头设计
 const forms=['CG 演示','实机展示','真人解说','剧情短片'];
 const formatInfo=['明确标注演示画面，紧接真实操作对照。','只跟随一次真实输入，保留原始反馈。','先给一句判断，再切到同局录屏验证。','用一轮冲突和解决带出游戏。'];
 const goals=['强激活','强付费'];
 const angles=['经典重制','人气与社群','掉落与概率','画面品质'];
 const claims=['用授权前后画面对照保留的经典机制。','给出榜单或参与人数的来源及统计时间。','展示获取条件和官方概率，不承诺必得。','同一场景展示远景、近景与实机细节。'];
 const formats=['静态图片','2D 视频','3D 视频','视频 + 可玩尾板','UGC + 实录'];
 const formatTips=['做一张主视觉和一个真实行动入口，先查版位是否接受静态图。','在实机平面上放大关键动作，不改操作路径。','用空间关系表现操作，非实机演示要标识。','先用引导手势，再让玩家独立尝试并得到即时反馈，需另制可玩原型。','将授权的真人开头接到已验证的玩法片，配当地口语字幕。'];
 const stages4=['展开剧情','制造矛盾','提供解法','引导行动'];
 pane('design').innerHTML=`<div class="split"><div><article>
 <h2>元素、色彩、构图、文案</h2><p>用同一个卖点统一画面和文字。模板中的方括号留给实际数据，发布前要核对或改写。</p>
 <div class="fields">${choose('element','主元素',elements)}${choose('palette','色彩',palettes)}</div>
 <div id="swatch"></div>
 <div class="fields">${choose('layout','构图与特效',layouts)}${choose('copyLine','文案方向',copyLines)}</div>
 <p class="hint" id="templateTip"></p>
 ${field('customLine','改写后的文案','可从下方按钮载入模板')}
 <button class="deeper" id="pasteCopy">填入文案模板</button>
 <div class="fields">${field('font','品牌字体 / 标识','统一字形、标志与留白') }${field('effects','光效与细节','接触阴影、命中火花、压低高光')}</div>
 <details><summary>版位与画面审核</summary>${checks('reviewArt',['原画、人物、IP 与音乐已授权','比例、安全区、浮层数量与面积符合当前版位规范','掉落数量与重复奖励展示符合当前规则','高光不过曝，原速、静音、缩小看均可读','承诺、概率和价格有实机或活动依据'])}</details>
 </article><article><h2>五类创意要素组合</h2>
 <p>先给观众一个容易懂的情境，再给核心玩家一个值得研究的选择。搭配表现形式、剧情、游戏元素、营销手法和声音。</p>
 <div class="fields">${choose('filmForm','表现形式',forms)}${choose('fileFormat','素材格式',formats)}
 ${choose('trend','表现手法',trendNames,null)}${choose('strategy','转化诉求',goals)}
 ${field('light','轻度元素 / 福利条件','日常情境或真实可领的福利') }${field('hard','硬核元素 / 付费价值','技能搭配、资源取舍或真实付费条件')}
 ${choose('marketing','营销手法',angles)}${field('evidence','卖点依据','版本、测试数据与区间')}
 ${field('actor','演员与身份','下班回家的店长') }${field('dialogue','人物台词','这回我来安排！')}
 ${field('rhythm','剧情节奏','急停、反转、回看') }${field('voice','配音风格','克制讲解、惊喜反应')}
 ${field('music','BGM 风格','轻快拨弦') }${field('beat','音乐变化','决策前停一拍')}
 ${field('sound','音效特点','完成动作时响一声') }${field('cta','尾板行动 CTA','开始解谜')}</div></article>
 <article><div class="line"><h2>剧情四步</h2><button id="plotDemo">按当前玩法补空白</button></div>
 ${stages4.map((k,i)=>field('plot'+i,'0'+(i+1)+'　'+k,['用一句话介绍当下处境','目标受到什么阻碍','玩家用哪一步解决','写明福利条件或下载动作'][i])).join('')}</article></div>
 <aside class="live"><article><div class="line"><h2>拍摄指引</h2><a href="#guide" data-guide>返回指南</a></div>
 <div id="shoot"></div><div class="note" id="fit"></div>
 <button class="primary full" id="applyShoot">生成分镜 →</button><a class="deeper" href="#growth">继续配置市场和渠道 →</a>
 </article></aside></div>`;
 $('pasteCopy').onclick=()=>{$('customLine').value=pick('copyLine',copyLines)?.[2]||'';refreshTools()};
 $('plotDemo').onclick=()=>{
  const {skill,hooks,motive}=concept();
  [val('dialogue')||hooks[0],$('benefit').value.trim()?'尝试「'+skill+'」时，第一步受阻。':hooks[1],'实机展示「'+skill+'」如何解决问题。',val('cta')||motive.cta].forEach((t,i)=>{if(!val('plot'+i))$('plot'+i).value=t});
  refreshTools()
 };
 function direction(){
  const e=pick('element',elements),p=pick('palette',palettes),l=pick('layout',layouts),c=pick('copyLine',copyLines);
  const {treatment:t}=concept();
  return [
   note('手法',t.name+' · '+t.example),note('主元素',e&&e[0]+' · '+e[1]),note('色彩',p&&p[1]),note('构图',l&&l[1]),
   note('文案',val('customLine')||c?.[2]),note('形式',pick('filmForm',formatInfo)),note('格式',pick('fileFormat',formatTips)),
   note('营销',pick('marketing',claims)),note('证据',val('evidence')),
   note('目标',pick('strategy',['先展示低门槛和福利，主体接题材与核心操作。','先给策略或战斗，后段交代付费条件和价值。'])),
   note('品牌',val('font')),note('光效',val('effects')),note('演员',val('actor')),note('台词',val('dialogue')),note('节奏',val('rhythm')),
   note('音轨',[val('voice'),val('music'),val('beat'),val('sound')].filter(Boolean).join(' → '))
  ].filter(Boolean)
 }
 function drawDesign(){
  const p=pick('palette',palettes),c=pick('copyLine',copyLines);
  $('trend').selectedIndex=$('treatment').selectedIndex;
  $('swatch').replaceChildren();
  if(p)for(const color of p[3].split(' ')){
   const block=el('span',color);block.style.borderColor=color;$('swatch').append(block)
  }
  $('pasteCopy').disabled=!c;set('templateTip',c?c[1]+' '+c[2]:'选择文案方向可预览句式。');
  $('shoot').replaceChildren(...direction().map(row=>el('p',row)));
  const {channel}=concept();
  set('fit',lines([channel.cue,trendNotes[$('treatment').selectedIndex],
   (val('fileFormat')==='3'||$('treatment').selectedIndex===4)&&$('channel').selectedIndex===1?'付费社交先测演示版，可玩结束页另测支持互动的视频网络。':'',
   val('fileFormat')==='0'?'静态稿使用主视觉和文案，分镜另作视频备选。':'',
   !val('customLine')&&c?.[2].includes('[')?'请替换文案里的占位信息。':'']))
 }


 const media=['Google Ads','Meta / Facebook','Instagram Reels','TikTok','Unity Ads','ironSource','Mintegral','Telegram 小程序','腾讯视频','腾讯新闻 / 浏览器'];
 const mediaChannels=[1,1,0,0,2,2,2,1,0,1];
 const mediaTips=['按搜索意图对齐玩法词、广告和商店标题。','按信息流比例裁切，分开验证新客和召回。','竖屏首帧表现动作，重排字幕和右侧安全区。','先测实机，再加本地玩家反应或达人口播。','在游戏内视频版位测试真实操作与互动尾板。','按广告位区分激励与插屏，分开看后续留存。','分别验证视频和可玩版的完成与激活。','按当地语言、表情、注册和支付习惯测试小程序全路径。','核对当前视频资源人群，先测高光片段和角色特写。','按资讯语境选择策略决策和资源对照，核对版位用户画像。'];
 const goalNames=['曝光扩量','安装激活','注册','首充','复付','召回'];
 pane('growth').innerHTML=`<div class="split"><div>
 <article><h2>画像、渠道与预算</h2><p>比较同一市场的可比版位，先验证付费和留存假设。金额用同一币种。</p>
 <div class="fields">${field('market','地区 / 语言','巴西 · 葡萄牙语') }${field('persona','核心用户画像','兴趣、年龄段、付费意愿') }${field('excludedPlayers','排除人群','例如，已安装本游戏的玩家')}
 ${field('occasion','生活场景','通勤时单手玩一局')}${field('sessionTime','一局时长与门槛','单局约 3 分钟，单指操作')}
 ${choose('media','投放平台',media)}${choose('target','投放目标',goalNames)}
 ${num('budget','测试预算','总额') }${num('days','投放天数','3')}
 ${num('versions','素材版本数','2') }${field('windowDays','归因与观察周期','点击归因 7 天，次日核对')}</div>
 <p class="note" id="allocation"></p>
 <h3>转化追踪与支付路径</h3>
 ${checks('eventsAudit',['曝光、点击和下载可按渠道区分','安装与首次激活已去重','注册、首充和复付事件已验证回传','支付方式匹配市场，失败重试与回跳已测试','回流与拉新分开统计，检查第 7 日留存'])}
 </article><article><h2>行为分群与创意匹配</h2><p>填入已获授权的汇总观察或外部模型输出。记录预测、推荐内容和实际表现，本站只生成规则建议。</p>
 <div class="fields">${field('clickPath','点击路径','点击角色后查看图鉴') }${field('sessionLen','会话特征','频繁短局，少量长局')}
 ${field('activeHours','活跃时段','当地 18–20 点') }${choose('preference','偏好内容',['解谜','收集','竞争','成长','装饰','协作'])}
 ${field('predicted','预测兴趣 / 留存风险','短局用户第 7 日留存可能偏低') }${field('actual','后验结果','对照组与推荐组留存差异')}
 ${field('localized','本地主文案','按当地用语写出一个动词') }${field('emoji','平台适用的表情','例如 🧩')}</div>
 </article>
 <article><h2>商店页 ASO</h2>
 <div class="fields">${field('appTitle','游戏名 / 标题','清晰的品牌名') }${field('keywordASO','品类词与副标题','合并解谜，建造跨海大桥')}
 ${field('appIcon','图标识别点','主角与一块木板') }${field('firstScreen','首图与后续截图','首图还原搭桥，后续展示解锁')}
 ${field('featuresASO','功能与下载理由','用顿号分隔各项功能') }${field('reviewPlan','评论与反馈','通关后邀请真实评价，不诱导好评')}</div>
 ${checks('storeAudit',['关键词自然，描述按要点列出','首图呼应广告，品牌元素一致','母语复核标题、截图、币种和字体长度','评分入口符合平台规范，差评问题已复测'])}
 </article>
 <article><h2>流失分群与重定向</h2>
 <div class="fields">${field('idle','未活跃时长','7–14 天') }${field('quit','退出阶段 / 上次进度','卡在第 5 关')}
 ${field('returnGift','回归新内容或福利','第 5 关新增提示') }${field('deadline','资格、期限与领取条件','请按运营规则核对')}
 ${choose('retarget','召回方式',['授权推送','社交媒体再营销','分组对照'])}${field('returnLink','目标页与频率上限','返回关卡页，每周 1 次')}</div>
 <p>仅使用授权触达渠道，排除已回流人群。保留同类未触达组，分开复盘回流和后续活跃。</p></article></div>
 <aside class="live"><article><h2>投放方案预览</h2><div id="growthPreview"></div><button class="full" id="exportGrowth">下载投放方案 ↓</button>
 <a class="deeper" href="#diagnose">复盘留存与转化 →</a></article></aside></div>`;
 const valList=ids=>ids.map(val).filter(Boolean).join(' · ');
 function campaign(){
  const bid=pick('target',['先测动态出价，比较覆盖与 CPM。','按安装或激活目标测试转化出价。','按有效注册出价，核对去重。','优化首充事件，跟踪后续复付。','优化复付事件，观察回收。','分组测回流成本与增量。']);
  const [sum,days,variants]=['budget','days','versions'].map(id=>+val(id));
  const daily=sum>0&&Number.isInteger(days)&&days>0&&Number.isInteger(variants)&&variants>0?(sum/days/variants).toFixed(2):null;
  const alloc=daily?'预算 '+sum+'，'+days+' 天，'+variants+' 版，每版每天约 '+daily+'。':'填写正数预算、整数天数和版本数，按等额分配测算。';
  set('allocation',alloc+(days&&days<3?' 原图建议分析至少 3 天，另查样本量。':''));
  const segment=valList(['idle','quit']),offer=valList(['returnGift','deadline']);
  const rec=pick('preference',['先给可解的难题','放大图鉴最后一个空位','给出名次和分差','展示成长前后','展示同一空间的两种风格','展示互补分工']);
  const name=val('appTitle')||val('game');
  return [
   note('市场与玩家',valList(['market','persona','occasion','sessionTime'])),note('排除人群',val('excludedPlayers')),
   note(opt('media'),pick('media',mediaTips)),note(opt('target'),bid),
   daily&&alloc,note('归因周期',val('windowDays')),
   note('行为',valList(['clickPath','sessionLen','activeHours'])),note('预测',val('predicted')),note('推荐',rec&&rec+'，与原版同期测试。'),note('验证',val('actual')),
   note('本地文案',valList(['emoji','localized'])),
   note('商店标题',[name,val('keywordASO')].filter(Boolean).join(' · ')),note('图标与截图',valList(['appIcon','firstScreen'])),
   val('featuresASO')&&'功能亮点\n• '+val('featuresASO').split('、').join('\n• '),note('评价',val('reviewPlan')),
   note('召回人群',segment),note('触达', [opt('retarget'),val('activeHours'),val('returnLink')].filter(Boolean).join(' · ')),
   (segment||offer||opt('retarget'))&&'召回文案 · '+(val('quit')?'还记得上次的挑战吗？':'准备再试一局吗？')+(offer||'回来继续未完成的挑战。')+'　'+(val('cta')||'继续游戏')
  ].filter(Boolean)
 }
 function refreshTools(){
  experience();ranking();drawDesign();
  const list=campaign();
  $('growthPreview').replaceChildren(...(list.length?list:['填写市场、平台或召回人群，预览渠道建议、商店文案和回流方案。']).map(t=>el('p',t)));
  preview()
 }
 const driveData=()=>pick('drive',drives);
 function preview(){
  if(val('drive')!==''&&Math.floor(+val('drive')/2)!==$('motive').selectedIndex)$('drive').value='';
  $('trend').selectedIndex=$('treatment').selectedIndex;
  if($('revenue').selectedIndex!==$('model').selectedIndex)ranking();
  if(val('media')!==''&&mediaChannels[+val('media')]!==$('channel').selectedIndex)$('media').value='';
  const summary=[driveData()?.[0],firstMoment(),opt('speed'),opt('element'),opt('copyLine'),opt('strategy'),opt('media'),bundle.size&&bundle.size+' 条方法'].filter(Boolean).join(' / ');
  set('activeSettings',summary?'已配置 · '+summary:'');
  let detail=$('previewDetails');if(!detail){detail=el('p');detail.id='previewDetails';$('previewText').append(detail)}
  detail.textContent=summary
 }
 const firstMoment=()=>val('momentPick')===''?val('fresh')||val('often')||val('peak'):val(['fresh','often','peak'][+val('momentPick')]);
 function amend(steps){
  const drive=driveData(),first=firstMoment(),paid=val('strategy')==='1';
  const insert=(k,extra)=>{const idx=steps.findIndex(s=>s.endsWith(' /  '+k));if(idx>0)steps.splice(idx+2,0,...extra.filter(Boolean))};
  if(drive)steps[steps.findIndex(s=>s.startsWith('口播备选'))]='口播备选：「'+drive[2]+'」';
  const hook=paid?'先让核心玩家看到关键决策及资源约束。':val('light');
  const txt=val('customLine')||pick('copyLine',copyLines)?.[2];
  insert('开场',[note('情境',steps.some(t=>val('plot0')&&t.includes(val('plot0')))?'':val('plot0')),note('首镜',first),note('符号',val('symbol')),note('玩家诉求',drive&&drive[0]+' · '+drive[1]),note('切入',hook),note('台词',val('dialogue')),note('本地字幕',valList(['emoji','localized']))]);
  insert('操作',[note('冲突',val('plot1')),note('解法',val('plot2')),pick('element',elements)?.[1],pick('layout',layouts)?.[1],!paid&&note('核心规则',val('hard')),pick('bridge',paths),pick('filmForm',formatInfo)]);
  insert('反馈',[note('画面文案',txt),note('机制证据',val('proof')),pick('joy',joys)?.[1],pick('speed',['保留输入到反馈的真实速度。','展示一轮完整结果，再交代下一步。','同视角对照长期进展，标明时间跨度。']),pick('marketing',claims),paid&&note('价值与条件',val('hard'))]);
  const end=val('plot3')||val('cta');
  if(end)steps[steps.findIndex(s=>s.endsWith(' /  尾板'))+1]=(val('game')||'你的游戏')+' · '+end;
  insert('尾板',[paid&&note('福利条件',val('light')),note('互动与交付',pick('fileFormat',formatTips))]);
  const extras=[note('核心与支线',valList(['coreLoop','sideLoop'])),note('体验联想',val('association')),note('投放目标',opt('target')),note('调色',pick('palette',palettes)?.[1]),note('受众与市场',valList(['market','persona','occasion'])),note('排除人群',val('excludedPlayers')),note('声音与节奏',valList(['voice','music','beat','sound','rhythm'])),note('演员 / 品牌 / 光效',valList(['actor','font','effects'])),note('渠道',pick('media',mediaTips)),note('变现参考',$('ratioLabel').textContent+' · '+$('focusRevenue').textContent),note('拍摄依据',val('evidence'))];
  if(+val('deviation')||+val('visual'))extras.push($('warning').textContent);
  steps.push(...extras.filter(Boolean),...saved().map(s=>'选用方法 · '+s.title+' — '+s.how))
 }
 function research(){
  return [note('竞品',valList(['rival','rivalFeature'])),note('现象',val('observed')),note('解释',val('hypothesis')),note('另一种可能',val('alternative')),note('验证',val('oneChange'))].filter(Boolean)
 }
 function auditText(){
  return ['## 验收清单',checked('reviewArt'),checked('eventsAudit'),checked('storeAudit')].join('\n')
 }
 function brief(){
  const {skill,model}=concept();
  return ['# '+(val('game')||'游戏广告')+' · 策划案',lines([note('主题',val('topic')),skill,model.name,'素材标签 · '+assetTags()]),
   '## 体验提炼',lines(['fresh','often','peak','symbol','association','proof','coreLoop','sideLoop'].map((id,i)=>note(['新','常','峰','符号','联想','证据','核心','非核心'][i],val(id)))),
   lines([opt('joy'),opt('speed'),opt('bridge'),$('speedInfo').textContent, $('bridgeInfo').textContent]),
   '玩法偏离 '+$('dx').textContent+' / 视觉包装 '+$('dy').textContent+' · '+$('warning').textContent,
   ...research(),'## 玩家动机',lines([opt('drive'),$('ratioLabel').textContent,$('focusRevenue').textContent,...scores().filter(a=>a.mean!==null||a.r!==null).map(a=>drives[a.i][0]+' · 本作 '+(a.mean??'—')+' / 竞品 '+(a.r??'—'))]),
   '## 镜头设计',lines([...direction(),note('轻度元素',val('light')),note('硬核元素',val('hard')),note('尾板',val('cta')),...stages4.map((k,i)=>note(k,val('plot'+i)))]),
   '## 获客与召回',lines(campaign()),auditText(),window.adReview?.report(),bundle.size?'## 选用方法与出处':'',listText(saved())].filter(Boolean).join('\n\n')
 }
 $('exportBrief').onclick=()=>download('游戏广告策划案.md',brief());
 $('exportGrowth').onclick=()=>download('获客与召回.txt',lines([...campaign(),checked('eventsAudit'),checked('storeAudit')]));
 $('runBrief').onclick=$('applyShoot').onclick=()=>{refreshTools();beginDraft()};
 function connect(){
  for(const key of tabs.slice(1)){
   const ctx=el('div',null,'note context');ctx.id='context-'+key;ctx.hidden=true;pane(key).prepend(ctx)
  }
  for(const [guide,growth] of [['guidePersona','persona'],['guideExclude','excludedPlayers']]){
   $(guide).addEventListener('input',()=>{$(growth).value=$(guide).value});
   $(growth).addEventListener('input',()=>{$(guide).value=$(growth).value;refreshPreview()})
  }
  root.addEventListener('input',e=>{
   const id=e.target.id;
   if(id==='drive'&&val(id)!=='')$('motive').selectedIndex=Math.floor(+val(id)/2);
   if(id==='revenue')$('model').selectedIndex=+val(id);
   if(id==='trend')$('treatment').selectedIndex=+val(id);
   if(id==='media'&&val(id)!=='')$('channel').selectedIndex=[1,1,0,0,2,2,2,1,0,1][+val(id)];
   if(['drive','revenue','trend','media'].includes(id))refreshPreview();
   if(!e.target.closest('#pane-methods,#pane-diagnose'))refreshTools()
  });
  window.addEventListener('hashchange',()=>{if(pages[location.hash.slice(1)])refreshTools()});
  window.practice={preview,amend,research};
  routePractice();refreshTools()
 }
 return {connect,pane,choose,num,field,val,opt,lines,set}
})();
