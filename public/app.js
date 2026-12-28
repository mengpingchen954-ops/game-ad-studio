'use strict';
const $=id=>document.getElementById(id);
const el=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
const link=(txt,url)=>{const a=el('a',txt);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
function download(name,value,type='text/plain;charset=utf-8'){
 const a=el('a');a.href=URL.createObjectURL(new Blob(['\ufeff',value],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function switcher(id,labels,cb){
 const root=$(id);
 labels.forEach((label,i)=>{const b=el('button',label);b.onclick=()=>{[...root.children].forEach(t=>{t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',t===b)});cb(i)};root.append(b)});
 root.firstChild.click()
}
function route(){
 const tab=document.querySelector('section[id="'+(['ads','script','video','metrics','library','watch','tiktok','hooklab','plan','inspect','duo','report','timeline','global'].includes(location.hash.slice(1))?location.hash.slice(1):'home')+'"]');
 document.querySelectorAll('section').forEach(s=>s.hidden=s!==tab);
 document.querySelectorAll('nav a').forEach(a=>{a.classList.toggle('active',a.hash==='#'+(tab.classList.contains('workspace')?'library':tab.id));if(a.classList.contains('active')){document.title=a.textContent+' · 游戏广告策划台';a.parentElement.scrollLeft=a.offsetLeft-a.parentElement.offsetLeft-14}});
 document.querySelectorAll('video').forEach(video=>{if(!tab.contains(video))video.pause()});window.scrollTo(0,0)
}
window.onhashchange=route;route();
async function read(file,id,cb){
 try{const r=await fetch(file+'.json');if(!r.ok)throw Error(r.status);cb(await r.json())}
 catch(e){console.error(e);$(id).textContent='数据暂时无法读取，请刷新页面重试。'}
}
read('feed','topics',feeds=>{
 let current;
 function show(){
  const list=$('topics');list.replaceChildren();
  const q=$('keyword').value.toLowerCase().trim();
  const f=feeds[current];$('stamp').textContent=f.updated?new Date(f.updated).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})+' 更新':'暂无快照';
  f.items.filter(x=>x.title.toLowerCase().includes(q)).forEach(x=>{
   const row=el('div',null,'row'),pick=el('button','＋ 选用');
   pick.onclick=()=>{
    $('idea').value=x.title;list.querySelectorAll('button').forEach(b=>{b.textContent='＋ 选用';b.classList.remove('active')});pick.className='active';pick.textContent='已选用';
    if(innerWidth<=740)document.querySelector('.idea').scrollIntoView({behavior:'smooth'})
   };
   row.append(el('span',String(x.rank).padStart(2,'0'),'rank'),link(x.title,x.url),pick);list.append(row)
  });
  if(!list.children.length)list.append(el('p','没有匹配话题，可以切换平台或手动输入灵感。'))
 }
 switcher('platforms',feeds.map(f=>f.label),i=>{current=i;show()});$('keyword').oninput=show;
 $('idea').oninput=show;
});

read('samples','samples',data=>{
 let source;const platforms=['ADXray','广大大'];
 function show(){
  const q=$('filter').value.trim().toLowerCase(),k=+$('sort').value;
  const rows=data.filter(r=>r[0]===source&&(r[1]+' '+r[2]).toLowerCase().includes(q)).sort((a,b)=>(k===5?1:-1)*(a[k]-b[k]));
  $('exportSamples').disabled=!rows.length;
  $('exportSamples').onclick=()=>downloadRows('竞品样本', [['平台','游戏','媒体','曝光估值（次）','投放天数','时长（秒）','详情'],...rows]);
  $('count').textContent=rows.length+' 条记录';$('samples').replaceChildren();
  rows.forEach(([,product,media,num,days,len,url])=>{const tr=el('tr');for(const text of [product,media,num.toLocaleString('zh-CN')+' 次',days+' 天',Math.round(len)+' 秒'])tr.append(el('td',text));
  const td=el('td');td.append(link('平台详情 ↗',url));tr.append(td);const addCase=el('button','加入报告');addCase.onclick=()=>{collect([source,product,media,num,days,len,url]);addCase.textContent='已加入'};td.append(' ',addCase);$('samples').append(tr)})
 }
 switcher('sources',platforms,i=>{source=platforms[i];show()});$('filter').oninput=show;$('sort').onchange=show
});
$('meta').onsubmit=e=>{e.preventDefault();const q=$('brand').value.trim();if(q)window.open('https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&search_type=keyword_unordered&q='+encodeURIComponent(q),'_blank','noopener,noreferrer')};
const genres={
 '休闲益智':['合并两件道具，搭桥通关','出口就在对岸，最后一步该怎么走？','一块木板还差半格，角色在断桥前急停','桥接通的一刻，角色冲过终点','用手指指示可交互的两件道具，保留一步试错'],
 '策略经营':['合理分配资源，扩建营地','最后一份木材，修城墙还是升仓库？','城门告急，库存只够一次建造','镜头拉远，从一间小屋看到完整营地','并排展示两个选项的成本，点选其一，跟拍施工和资源变化'],
 '角色扮演':['调整队伍站位，打断首领技能','同一支队伍，换个站位能赢吗？','首领开始蓄力，前排血量接近耗尽','慢放打断瞬间，镜头回到开战前','展示队伍调整，跟拍一次释放技能的时机'],
 '塔防卡牌':['合成防御塔，守住最后一波','只剩一个空位，你会放哪张牌？','最后一波敌人穿过防线，终点只剩一格','俯拍整条路线，定格在清场瞬间','高亮可用位置，展示放置和攻击范围的变化'],
 '模拟养成':['升级店铺，提高出餐速度','队伍排到街角，先升级哪台机器？','订单堆满柜台，顾客开始离开','忙乱小店变成整齐的流水线','从瓶颈处切入，点选升级，观察顾客等待时间的变化'],
 '自定义':['展示一次真实操作和对应反馈','只剩一次操作，你会怎么选？','展示失败前一秒，突出目标与障碍','先展示成功时的画面，再回到初始状态','近景跟随操作，显示输入和反馈的对应关系']
};
for(const key of Object.keys(genres))for(const id of ['genre','category'])$(id).append(new Option(key,key));
let version=0;
function generate(){
 const [base,q,r,t,action]=genres[$('category').value],feature=$('benefit').value.trim(),topic=$('topic').value.trim(),game=$('game').value.trim()||'你的游戏',d=+$('duration').value;
 const hooks=feature?['突出「'+feature+'」中的决定性选择。字幕：你会先做哪一步？','先展示「'+feature+'」操作失误的一刻，停在结果揭晓前。','用一秒展示「'+feature+'」成功后的变化，再倒回操作前。']:[q,r,t];
 const steps=[game+' ｜ '+d+' 秒竖屏广告 · '+['选择题','危机','结果前置'][version],topic?'灵感：'+topic:'创意方向：'+(feature||base),'','0–3 秒  /  开场',hooks[version],topic?'把「'+topic+'」中可迁移的情绪或动作放进首镜，用游戏内场景表现。':'保持单一视觉焦点，首屏展示主要目标。','',d===15?'3–9 秒  /  操作':'3–14 秒  /  操作','实机演示「'+(feature||base)+'」。'+(feature?'从初始状态开始，跟随手指，完整展示一次关键输入':action)+'。'];
 if(d===30)steps.push('','14–21 秒  /  对照','同一局面再试一次，只改变一个操作，对照两次结果。');
 steps.push('',d===15?'9–13 秒  /  反馈':'21–27 秒  /  反馈','对照操作前后的真实画面，停留一秒，让玩家看清变化。','',d===15?'13–15 秒  /  尾板':'27–30 秒  /  尾板',game+' · 换你来试试。','', '测试建议：保持玩法段和尾板一致，只替换前三秒。');
 $('draft').value=steps.join('\n')
}
$('start').onclick=()=>{for(const [a,b] of [['topic','idea'],['category','genre'],['benefit','feature']])$(a).value=$(b).value;$('variants').firstChild.click();location.hash='script'};
switcher('variants',['选择题','危机','先看结果'],i=>{version=i;generate()});
$('generate').onclick=generate;$('save').onclick=()=>download('游戏广告分镜.txt',$('draft').value);
const v=$('player');let mediaURL;
const lock=x=>{$('frames').disabled=$('capture').disabled=x};
$('file').onchange=()=>{
 const f=$('file').files[0];if(!f)return;lock(true);$('gallery').replaceChildren();$('state').textContent='正在读取…';
 if(mediaURL)URL.revokeObjectURL(mediaURL);mediaURL=URL.createObjectURL(f);v.src=mediaURL;
};
v.onloadeddata=()=>{if(!v.videoWidth||!v.videoHeight){lock(true);$('state').textContent='未检测到可解码的视频画面，请使用 H.264 MP4 或 WebM。';return}lock(false);$('state').textContent='视频长度 '+v.duration.toFixed(1)+' 秒'};
v.onerror=()=>{lock(true);$('state').textContent='无法解码，请尝试 H.264 MP4 视频。'};
function imageFrame(){
 const c=el('canvas'),scale=Math.min(1,1600/Math.max(v.videoWidth,v.videoHeight));c.width=v.videoWidth*scale;c.height=v.videoHeight*scale;c.getContext('2d').drawImage(v,0,0,c.width,c.height);
 const time=v.currentTime.toFixed(2),a=el('a'),img=el('img');a.href=img.src=c.toDataURL('image/jpeg',.92);a.download='frame-'+time+'.jpg';a.append(img,el('small',time+' 秒 ↓'));return a
}
$('capture').onclick=()=>imageFrame().click();
function seek(t){return new Promise((resolve,reject)=>{
 const finish=()=>{clearTimeout(timer);v.removeEventListener('seeked',finish);resolve()};
 const timer=setTimeout(()=>{v.removeEventListener('seeked',finish);reject(Error('timeout'))},8000);
 v.addEventListener('seeked',finish);v.currentTime=t
})}
$('frames').onclick=async()=>{
 const before=v.currentTime,d=v.duration;lock(true);v.pause();v.controls=false;$('file').disabled=true;$('gallery').replaceChildren();$('state').textContent='正在抽帧…';
 try{
  for(const t of (d>6?[0,1,3,d*.55,d*.8,d-.12]:[0,.16,.33,.5,.7,.9].map(f=>d*f))){await seek(t);$('gallery').append(imageFrame())}
  await seek(before);$('state').textContent='已提取 6 帧'
 }catch{$('state').textContent='抽帧中断，可拖动进度条后保存当前帧。'}
 finally{v.controls=true;lock(false);$('file').disabled=false}
};
$('notes').onclick=()=>download('视频拆解.txt',[$('file').files[0]?.name||'拆解笔记','开场钩子',$('hook').value,'玩法与反馈',$('body').value,'结尾与测试',$('end').value].join('\n\n'));
let index=0;
function compare(){
 const scores=[];
 for(const tr of $('tests').children){
  const [name,a,b,c,d]=tr.querySelectorAll('input'),valid=x=>x.value!==''&&x.validity.valid;
  const rate=(x,y,k=1)=>valid(x)&&valid(y)&&+y.value>0?x.value*k/y.value:null;
  const results=[rate(b,a,100),rate(c,b,100),rate(d,c)];
  results.forEach((n,i)=>tr.cells[i+5].textContent=n===null?'—':n.toFixed(2)+(i===2?'':'%'));
  if(results[2]!==null)scores.push([name.value,results[2]])
 }
 scores.sort((a,b)=>a[1]-b[1]);
 $('summary').textContent=scores.length>1?'最低 CPI · '+scores.filter(s=>s[1]===scores[0][1]).map(s=>s[0]).join('、')+'（'+scores[0][1].toFixed(2)+'）':'填写至少两组消耗和安装数，比较单次安装成本。'
}
function add(){
 const tr=el('tr');index++;
 ['素材名称','曝光','点击','安装','消耗'].forEach((label,i)=>{const input=el('input');input.setAttribute('aria-label',label+index);if(i){input.type='number';input.min=0;input.step=i===4?'any':'1'}else input.value='素材 '+index;input.oninput=compare;const td=el('td');td.append(input);tr.append(td)});
 for(let i=0;i<3;i++)tr.append(el('td'));
 const td=el('td'),b=el('button','移除');b.onclick=()=>{tr.remove();compare()};td.append(b);tr.append(td);$('tests').append(tr);compare()
}
$('add').onclick=add;add();add();
$('csv').onclick=()=>{
 const csv=[...$('compare').rows].map(tr=>[...tr.cells].slice(0,8).map(td=>{
 let val=td.querySelector('input')?.value??td.textContent;if(/^\s*[=@+\-]/.test(val))val="'"+val;
 return '"'+val.replaceAll('"','""')+'"'
 }).join(',')).join('\r\n');download('素材复盘.csv',csv,'text/csv;charset=utf-8')
};

