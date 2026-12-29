'use strict';
const inspirations = [
 ['GameLook','爆量高转化率不是梦！游戏广告创意的四部曲和四大调','卖点提炼、画像与资源适配、创意设计、优化，以及四项画面检查。','hCt9D54L2MIeFZuY8LRufQ'],
 ['星空出海','爆肝整理！休闲手游推广秘籍，10 大创意趋势 + 5 大核心策略全公开！','十种创意手法和五项获客检查。小游戏示例改用产品内可复现的任务。','tiwXka-a_dmk423w8xJDPg'],
 ['游戏鱼塘','游戏广告创意拆解','从轻松的情境进入核心操作，用冲突、解法和行动引导串起剧情。','FWig0Ksj3EjhefFqe6QOFA'],
 ['PropellerAds 广告网络','游戏广告宣传活动优化指南','按目标跟踪转化路径，结合第 7 日留存和付费表现复盘。','NbLN_8YKLOq66X6Bqdl09g'],
 ['UA出海研习社','“创意为先”-游戏广告创意思考！！','按游戏反馈速度安排镜头，核对画面包装与真实体验。','CgUa9YOHp46N2yH08eW-hw'],
 ['DennisLook','海外创意总监经验之谈，教你手游广告创意的设计思路！','拆解六类动机，再结合变现方式和投放渠道选择广告形式。','1SsA6fqo7hGGlk88AqJYwg']
];
for(const [source,title,usage,slug] of inspirations){
 const item=el('div');
 item.append(el('small',source),link(title+' ↗','https://mp.weixin.qq.com/s/'+slug),el('p',usage));
 $('sourcesList').append(item)
}

const motives = [
 {name:'逃避现实',desc:'寻求刺激或解决问题',cue:'让观众在惊险的一瞬或一个谜题里暂时忘掉日常。',line:'差一点！你看出办法了吗？',payoff:'揭开谜底或重放化险为夷的瞬间，保留游戏原声。',cta:'来，挑战一局。',icon:'M3 12c6 0 6-8 12-8h6c0 10-5 16-12 16a6 6 0 0 1-6-8ZM3 21l13-12'},
 {name:'社交',desc:'想合作，也想赢过朋友',cue:'让两个人对同一步操作给出不同判断。',line:'我和朋友选得完全不一样。',payoff:'重放关键一手，切到朋友看到结果的反应。',cta:'换你和朋友比一比。',icon:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 20a8 6 0 0 1 16 0M17 4a4 4 0 0 1 0 8m1 3q4 1 4 5'},
 {name:'精通',desc:'练会技巧，挑战更好成绩',cue:'停在决定成败的那一步，让玩家先猜解法。',line:'差的就是这一步。',payoff:'慢放决定成败的操作，用箭头标出时机或位置。',cta:'这一关，你能一次过吗？',icon:'M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4L22 2m-5 5V3m0 4h4'},
 {name:'管理',desc:'权衡投入，优化资源分配',cue:'把有限的资源和目标放在同一画面里。',line:'这点资源，怎么用才够？',payoff:'并排显示投入与收益，圈出省下的时间、步数或资源。',cta:'来试试你的分配方案。',icon:'M3 7l9-4 9 4-9 4-9-4Zm0 5 9 4 9-4M3 17l9 4 9-4'},
 {name:'表达',desc:'做出自己的风格与选择',cue:'同一个目标，给出两种有个人风格的做法。',line:'这次，我想按自己的方式来。',payoff:'定格玩家做出的选择，展示它怎样改变最终画面。',cta:'来玩出你的风格。',icon:'M12 3a9 9 0 1 0 0 18c5 0-3-7 4-7s6-11-4-11ZM7 12h.1M10 8h.1M15 8h.1'},
 {name:'探索',desc:'发现新区域或收集线索',cue:'首镜只露出一点线索，实机操作后再揭晓。',line:'刚才那个细节，你发现了吗？',payoff:'把开头的线索与操作后的变化放在一起，揭开答案。',cta:'下一个发现，留给你。',icon:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-5-4-2.5 5.5L8 16l2.5-5.5Z'}
];
const treatments = [
 {name:'实机直拍',desc:'连续呈现一次完整操作',open:'实机近景，画面只留操作目标。',body:'用连续录屏交代规则，手指移开后再出现结果字幕。',example:'合并两块短板，木桥刚好碰到对岸。'},
 {name:'单步挑战',desc:'截取真实关卡的一小段',open:'框出本关仅需解决的一个小目标。',body:'裁掉无关界面，保留真实操作条件，停半拍再揭晓解法。',example:'截取一局消除的最后一步，让观众先找出能引发连锁的那一格。'},
 {name:'失败重试',desc:'让观众看出失误在哪里',open:'定格在一次失误将要发生的位置。',body:'短暂回放错误，再从同一局面示范正确的一步。',example:'守塔时漏掉拐角，重试只换一个塔位，看清覆盖范围的变化。'},
 {name:'本地达人',desc:'用当地说法解释难点',open:'授权出镜者用当地口语说出挑战，实机画面同步出现。',body:'保留解说者的一次判断，切全屏实机验证，核对术语和字幕。',example:'请本地玩家用日常说法解释为什么先升仓库，再切到库存变化。'},
 {name:'可玩演示',desc:'让观众预判下一步操作',open:'放大可操作位置，先展示一次手势。',body:'做一次引导再让出操作区。视频版用录屏示范，互动版另做可操作原型。',example:'给出一个拖动示范，第二次留出思考时间。视频里不放假按钮。'},
 {name:'场景穿越',desc:'现实动作接游戏内操作',open:'从现实里的相同手势匹配剪辑到游戏界面。',body:'对齐两次动作的方向和落点，过渡后连续播放实机。',example:'现实中把书放上架，落下时切进游戏里的货架整理。'},
 {name:'玩家口播',desc:'UGC 风格，第一人称实录',open:'口播先说判断，下方同步给出游戏局面。',body:'让出镜者边玩边说选择理由，留下一次真实的即时反应。',example:'「我一直以为要先升灶台。」画面切到排队最久的取餐口。'},
 {name:'分类配对',desc:'突出规律、空位和缺口',open:'俯拍排列关系，高亮一个缺口。',body:'追踪物件挪动的路线，展示匹配后腾出的空间。仅用于有对应机制的游戏。',example:'货架留两个相似物件，转动视角才看见第三个。'},
 {name:'幽默剧情',desc:'用角色冲突引出解法',open:'演员自信下判断，画面立即出现意外。',body:'给一次反应特写，用实机操作解决冲突，结尾呼应开头的台词。',example:'店长夸口绝不排队，镜头一转队尾已到街角，实机展示怎样分流。'},
 {name:'动作高光',desc:'用险情与速度制造张力',open:'贴近危险点，保留一次临界动作的原声。',body:'跟随移动方向切镜，关键操作按真实速度完整播放。',example:'赛车出弯时贴近护栏，镜头跟住方向变化，拉远交代超车结果。'}
];
const models = [
 {name:'混合变现',cue:'先表现一局的乐趣，再呈现能持续投入的成长目标。',metric:'分别观察第 7 日留存率和付费率，按实际收入结构评估回收。'},
 {name:'广告变现 IAA',cue:'完整展示短局反馈，留下下一局的挑战。',metric:'观察第 7 日留存率，另查人均局数与广告收入。'},
 {name:'内购 IAP',cue:'突出长期养成或策略深度，标清付费条件，避免暗示免费获得。',metric:'观察同周期付费率，并核对每位付费用户成本和回收。'}
];
const channels = [
 {name:'短视频信息流',cue:'竖屏首帧直接进动作，字幕避开底部和右侧按钮。'},
 {name:'社交信息流',cue:'首屏用当地口语写清目标，静音也能读懂，主体留在安全区。'},
 {name:'应用内广告',cue:'保留完整玩法循环，尾板衔接商店首图，按版位核实互动支持。'}
];
const pace = {
 '休闲益智':'即时反馈 · 让移动和合成连在一起，看清结果再切镜。',
 '策略经营':'长期积累 · 同视角对照建设前后，标注真实耗时或加速剪辑。',
 '角色扮演':'阶段成长 · 先看一次战斗，再回放站位或技能造成的差异。',
 '塔防卡牌':'阶段反馈 · 让一波进攻完整经过防区，保留塔位与路线。',
 '模拟养成':'长期积累 · 对比升级前后的等待时间，标清进度跨度。',
 '自定义':'即时反馈保留完整动作，阶段反馈展示一轮结果，长期成长用同视角对照。'
};
const genresList=Object.keys(genres).map(name=>({name,desc:genres[name][0]}));
const formOptions={category:genresList,motive:motives,treatment:treatments,model:models,channel:channels};
for(const [id,options] of Object.entries(formOptions)){
 for(const opt of options) $(id).append(new Option(opt.name,opt.name))
}
for(const [from,to] of [['category','genre'],['model','guideModel'],['channel','guideChannel']]){
 for(const opt of $(from).options) $(to).add(opt.cloneNode(true))
}
const selected=id=>formOptions[id][$(id).selectedIndex];
function picker(root,id){
 formOptions[id].forEach(({name,desc,icon},i)=>{
  const btn=el('button');
  if(icon) btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icon+'"/></svg>';
  const title=el('span',name);
  if(root!=='homeMotives')title.append(el('small',desc));
  btn.append(title);
  btn.onclick=()=>{$(id).selectedIndex=i;refreshPreview()};
  $(root).append(btn)
 })
}
picker('homeMotives','motive');
picker('types','category');
picker('why','motive');
picker('treatments','treatment');

const mirrors={category:['genre'],model:['guideModel'],channel:['guideChannel'],topic:['guideTopic','idea'],benefit:['guideFeature','feature']};
for(const [field,ids] of Object.entries(mirrors)){
 for(const id of ids) $(id).addEventListener('input',()=>{
  $(field).value=$(id).value;
  refreshPreview()
 })
}
for(const id of [...Object.keys(formOptions),'benefit','topic','assetGroup','guidePersona','guideExclude'])$(id).addEventListener('input',refreshPreview);
function concept(){
 const [base,q,r,t,action]=genres[$('category').value];
 const feature=$('benefit').value.trim(),skill=feature||base;
 const motive=selected('motive'),treatment=selected('treatment'),model=selected('model'),channel=selected('channel');
 const hooks=feature?['「'+skill+'」你会先做哪一步？','展示「'+skill+'」中最容易出错的一步。','先看「'+skill+'」完成后的画面，倒回操作前。']:[q,r,t];
 return {skill,motive,treatment,model,channel,hooks,action:feature?'从初始状态开始，跟随一次关键输入，保持操作位置可见':action}
}
function assetTags(){
 return [$('assetGroup').value.trim(),$('category').value,$('motive').value,$('treatment').value,$('channel').value,$('duration').value+' 秒'].filter(Boolean).join(' / ')
}
$('duration').addEventListener('input',refreshPreview);
function refreshPreview(){
 for(const [field,ids] of Object.entries(mirrors)){
  for(const id of ids)if($(id).value!==$(field).value)$(id).value=$(field).value
 }
 for(const [root,id] of [['homeMotives','motive'],['why','motive'],['types','category'],['treatments','treatment']]){
  [...$(root).children].forEach((b,i)=>b.setAttribute('aria-pressed',i===$(id).selectedIndex))
 }
 const {skill,motive,treatment,model,channel,hooks}=concept();
 $('homeCue').textContent=motive.cue;
 $('guideFeature').placeholder=genres[$('category').value][0];
 $('pacing').textContent=pace[$('category').value];
 $('example').textContent=treatment.example;
 $('modelCue').textContent=model.cue;
 $('channelCue').textContent=channel.cue;
 $('measureCue').textContent=model.name+' · '+model.metric;
 const audience=[$('guidePersona').value.trim(),$('guideExclude').value.trim()&&'排除'+$('guideExclude').value.trim()].filter(Boolean).join(' · ');
 $('assetTags').textContent=assetTags();
 $('testPair').textContent=(audience||'在「匹配受众」填写目标人群')+' ｜ '+assetTags();
 const preview=$('previewText');
 preview.replaceChildren(el('b',motive.name+'  /  '+treatment.name,'mode'),el('h3',skill));
 for(const [k,v] of [['0–3 秒 · 开场',treatment.open+hooks[0]],...(audience?[['人群设定',audience]]:[]),['玩家动机',motive.cue],['操作反馈',motive.payoff],['投放设定',channel.name+' · '+model.name]]){
  preview.append(el('small',k),el('p',v))
 }
 window.practice?.preview();
}
$('motive').selectedIndex=2;
refreshPreview();
$('jumpPreview').onclick=()=>{
 const preview=document.querySelector('.preview');
 preview.focus({preventScroll:true});
 preview.scrollIntoView({block:'start'})
};
const stages=['提炼玩法','匹配受众','设计镜头','测试复盘'];
function showStage(step){
 [...$('stages').children].forEach((btn,i)=>btn.setAttribute('aria-pressed',i===step));
 [...$('stageBody').children].forEach((panel,i)=>panel.hidden=i!==step);
 $('stepBar').firstElementChild.textContent='创意四部曲 · '+(step+1)+' / 4';
 $('nextStep').textContent=step===3?'回到第一步 ↺':'下一步 · '+stages[step+1]+' →';
 $('nextStep').onclick=()=>{
  showStage((step+1)%4);
  $('workbook').scrollIntoView({block:'start'});
  $('stages').children[(step+1)%4].focus({preventScroll:true})
 }
}
stages.forEach((name,i)=>{
 const btn=el('button',name);
 btn.prepend(el('span','0'+(i+1)));
 btn.onclick=()=>showStage(i);
 $('stages').append(btn)
});
showStage(0);
document.querySelectorAll('[data-step]').forEach(a=>a.onclick=()=>showStage(+a.dataset.step));
document.querySelector('nav a[href="#guide"]').addEventListener('click',()=>showStage(0));

let version=0;
function generate(){
 const {skill,motive,treatment,model,channel,hooks,action}=concept();
 const topic=$('topic').value.trim(),game=$('game').value.trim()||'你的游戏',d=+$('duration').value;
 const steps=[
  game+' ｜ '+d+' 秒广告 · '+['选择题','危机','结果前置'][version],
  skill+' · '+model.name,'素材标签 · '+assetTags()];
 if(topic)steps.push('灵感：'+topic.replace(/\s+/g,' '));
 steps.push('','0–3 秒  /  开场',treatment.open+hooks[version]+(/[。？！]$/.test(hooks[version])?'':'。'),'口播备选：「'+motive.line+'」');
 if(topic)steps.push('提取「'+topic.replace(/\s+/g,' ')+'」里的一个动作或情绪，用游戏内场景重现。');
 steps.push('',d===15?'3–9 秒  /  操作':'3–14 秒  /  操作','实机演示「'+skill+'」。'+action+'。',treatment.body);
 if(d===30)steps.push('','14–21 秒  /  对照','同一局面再试一次，只改变一个操作。'+motive.cue);
 steps.push('',d===15?'9–13 秒  /  反馈':'21–27 秒  /  反馈',motive.payoff,model.cue,
  '',d===15?'13–15 秒  /  尾板':'27–30 秒  /  尾板',game+' · '+motive.cta,
  '','制作备注 · '+channel.cue,'测试建议 · 固定主体与尾板，只替换开场。'+model.metric);
 if(window.practice)window.practice.amend(steps);
 $('draft').value=steps.join('\n');
 $('draft').scrollTop=0
}
function beginDraft(){
 $('variants').firstChild.click();
 location.hash='script'
}
$('start').onclick=$('useGuide').onclick=beginDraft;
switcher('variants',['选择题','危机','先看结果'],i=>{version=i;generate()});
$('generate').onclick=generate;
$('save').onclick=()=>download('游戏广告分镜.txt',$('draft').value);
$('draftPlan').onclick=()=>$('fromDraft').click();
