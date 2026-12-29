'use strict';
const catalog=[
 ['home','热点与调研','定时更新','从抖音、微博和 B 站热榜筛选话题，带入游戏分镜。','浏览热榜'],
 ['watch','热点与调研','导入分析','导入两期 Meta 广告数据，按广告 ID 找出新增记录。','对比竞品广告'],
 ['ads','热点与调研','历史样本','按渠道、地区和创意标签筛选历史样本，拆解玩法并带入分镜。','筛选样本'],
 ['video','视频分析','本机处理','提取 6 个关键画面，记录钩子、玩法和尾板。','拆解视频'],
 ['script','创意与复盘','模板生成','选择游戏品类和时长，生成三种开场的分镜初稿。','撰写脚本'],
 ['hooklab','创意与复盘','规则分析','粘贴中英文文案，批量识别提问、奖励和紧迫感等角度。','分析文案'],
 ['plan','创意与复盘','模板生成','读取分镜或视频笔记，按开场、主体、尾板制定单变量实验。','制定测试计划'],
 ['inspect','视频分析','本机处理','抽样计算主色、明暗和相邻画面变化，定位值得回看的片段。','分析画面'],
 ['tiktok','热点与调研','导入分析','导入 Top Ads 文件，按品牌筛选，按点赞排序并提取广告文案。','分析 TikTok 数据'],
 ['duo','视频分析','本机处理','并排比较两条视频的前三秒、时长、画面变化和代表帧。','对比两条视频'],
 ['report','创意与复盘','站内生成','汇总已选广告的投放天数、时长和原始链接，下载调研报告。','整理调研报告'],
 ['timeline','视频分析','手动标注','精调播放位置，逐段记录角色动作与结果，导出事件时间线。','标注事件'],
 ['global','热点与调研','定时更新','查看六个市场的 Google 搜索热词，选取话题用于创意草稿。','查看海外热搜']
];
function inside(text,id){const a=el('a',text);a.href='#'+id;return a}
function action(text,fn){const b=el('button',text);b.onclick=fn;return b}
function downloadRows(name,rows){
 const quote=value=>{const s=String(value??'');return '"'+(/^\s*[=+@-]/.test(s)?"'":'')+s.replaceAll('"','""')+'"'};
 download(name+'.csv',rows.map(r=>r.map(quote).join(',')).join('\r\n'),'text/csv;charset=utf-8')
}
function toDraft(topic){
 $('topic').value=String(topic).slice(0,160);refreshPreview();beginDraft()
}
read('projects','projects',projects=>{
 const groups=['全部','热点与调研','视频分析','创意与复盘'];
 const cards=projects.map((p,i)=>{
  const [id,group,tag,desc,cta]=catalog[i],card=el('article'),head=el('div',null,'line'),foot=el('div',null,'line');
  head.append(el('small',p.n+' / '+group),el('span',tag,'mode'));
  const open=inside(cta+' →',id);open.className='launch';const github=link('项目说明 ↗',p.href);github.title=p.name;github.className='source';
  foot.append(open,github);card.append(head,el('h3',p.title),el('p',desc),foot);
  const target=$(id);
  if(target.classList.contains('workspace')){
   const top=el('div',null,'workspaceTop');top.append(inside('← 返回工具库','library'),el('h1',p.title),el('p',desc));
   target.prepend(top)
  }else{const a=inside('← 返回工具库','library');a.className='back';target.append(a)}
  return card
 });
 switcher('groups',groups,i=>{
  const shown=cards.filter((_,j)=>!i||catalog[j][1]===groups[i]);$('projects').replaceChildren(...shown);$('numTools').textContent=shown.length+' 个工具'
 });
});
read('regions','regionList',regions=>{
 function draw(){
  const code=$('region').value,feed=regions[code],target=$('regionList');target.replaceChildren();
  $('regionDate').textContent=feed.time?new Date(feed.time).toLocaleString('zh-CN')+' 获取':'暂无数据';
  feed.items.forEach(([title,traffic],i)=>{
   if(!title.toLowerCase().includes($('regionKey').value.toLowerCase().trim()))return;
   const row=el('div',null,'row');row.append(el('span',String(i+1).padStart(2,'0'),'rank'),link(title,'https://trends.google.com/trends/explore?geo='+code+'&q='+encodeURIComponent(title)),el('small',traffic),action('写分镜',()=>toDraft(title)));target.append(row)
  });
  if(!target.children.length)target.append(el('p','暂无匹配热词。'))
 }
 $('region').onchange=$('regionKey').oninput=draw;draw()
});
const anglesCN={question:'提问',howto:'教程',stat:'数字',offer:'奖励',urgency:'紧迫感',curiosity:'好奇',social:'口碑',emoji:'表情开头',statement:'陈述'};
function labelCopy(t){
 const tags=new Set(classifyHook(t));tags.delete('statement');
 for(const [tag,rule] of Object.entries({question:/？|吗$|怎么|能否/,howto:/如何|方法|教程|教你/,offer:/免费|领取|赠送|福利|奖励/,urgency:/仅剩|只剩|倒计时|限时|最后一次/,curiosity:/没想到|居然|隐藏|秘密|竟然/,social:/万人|都在玩|好评/,stat:/\d+\s*(秒|万|关|次|人|倍)/}))if(rule.test(t))tags.add(tag);
 return tags.size?[...tags].map(k=>anglesCN[k]):['陈述']
}
function analyzeText(){
 const lines=$('copies').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean).slice(0,500),counts={},rows=[['开头','类型']];
 const list=$('hookResults');list.replaceChildren();
 lines.forEach(text=>{
  const labels=labelCopy(text);labels.forEach(k=>counts[k]=(counts[k]||0)+1);
  const row=el('div',null,'row'),body=el('div');body.append(el('div',text),el('small',labels.join(' · ')));row.append(body,action('写分镜',()=>toDraft(text)));list.append(row);rows.push([text,labels.join('、')])
 });
 $('angles').textContent=lines.length?'已处理 '+lines.length+' 条（最多 500 条） · '+Object.entries(counts).map(([k,n])=>k+' '+n).join(' / '):'请先输入文案。';
 $('hookExport').disabled=!lines.length;$('hookExport').onclick=()=>downloadRows('文案分析',rows)
}
$('analyze').onclick=analyzeText;$('hookExample').onclick=()=>{$('copies').value='只剩 3 秒，你能救出小队吗？\nHow to win in 30 seconds\n现在登录免费领取礼包';analyzeText()};
$('copies').oninput=()=>{$('hookExport').disabled=true;$('hookResults').replaceChildren();$('angles').textContent='点击分析文案，更新分类。'};
function csvRows(text){
 const rows=[];let field='',quoted=false,row=[];
 for(let i=0;i<text.length;i++){
  const ch=text[i];
  if(ch==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++}else quoted=!quoted}
  else if(!quoted&&ch===','){row.push(field);field=''}
  else if(!quoted&&ch==='\n'){row.push(field);rows.push(row);field='';row=[]}
  else if(ch!=='\r')field+=ch
 }
 if(quoted)throw Error('CSV 引号未闭合');
 if(field||row.length)rows.push([...row,field]);
 const header=rows.shift()?.map(s=>s.trim())||[];
 return rows.map(values=>Object.fromEntries(header.map((h,i)=>[h,values[i]])))
}
async function importAds(file,tt){
 if(!file)throw Error('请先选择文件。');
 if(file.size>20*1024*1024)throw Error('请使用 20 MB 以内的文件。');
 const text=(await file.text()).trim();let raw;
 try{raw=/\.csv$/i.test(file.name)?csvRows(text):/\.jsonl$/i.test(file.name)?text.split(/\r?\n/).filter(Boolean).map(s=>JSON.parse(s)):JSON.parse(text)}catch{throw Error('文件解析失败，请检查文件格式和编码。')}
 const map=new Map();
 function take(obj){
  if(!obj||typeof obj!=='object')return;
  if(Array.isArray(obj)){obj.forEach(take);return}
  for(const key of ['data','items','materials','ads','results'])if(obj[key]&&typeof obj[key]==='object'){take(obj[key]);return}
  let id=obj.ad_archive_id??obj.ad_library_id??obj.id??obj.ad_id??obj.material_id??obj['广告ID'];
  if(id==null||!String(id).trim())return;
  if(typeof id==='number'&&!Number.isSafeInteger(id))throw Error('长广告 ID 请使用带引号的字符串，避免精度丢失。');
  const brand=obj.brand_name||obj.advertiser_name||obj.page?.name||obj.page_name||obj['广告主']||'—';
  const copy=obj.ad_title||obj.creatives?.[0]?.body||obj.creative_body||obj.body_variants?.[0]||obj.body||obj.text||obj['文案']||'';
  const likes=Number(obj.like??obj.likes??obj['点赞']);
  map.set(String(id),[String(id),String(brand),String(copy),tt?(Number.isFinite(likes)?likes:'—'):String(obj.delivery_start_time||obj.start_date||obj.started_at||'—')])
 }
 take(raw);if(!map.size)throw Error('没有找到广告 ID，请检查字段 id、ad_archive_id 或 material_id。');
 return map
}
function mountImport(tt){
 const panel=tt?$('tiktok'):$('watch'),a=el('article');
 a.innerHTML=tt?'<div class="line"><h2>导入 Top Ads</h2><a href="https://ads.tiktok.com/business/creativecenter/inspiration/topads/pc/en" target="_blank" rel="noopener">TikTok 创意中心 ↗</a></div><p>支持 Apify 导出的 data.materials 或表格，字段包含 id、brand_name、ad_title、like。当前未连接 Apify，需自行取得平台数据。</p>':'<div class="line"><h2>对比两次采集结果</h2><a href="#ads">前往 Meta 搜索 →</a></div><p>支持 MetaAdsCollector 导出文件，以广告 ID 去重。新增仅表示本期首次出现。本站未自动抓取 Meta。</p>';
 function upload(title){const label=el('label',title),input=el('input');input.type='file';input.accept='.json,.jsonl,.csv';label.append(input);a.append(label);return input}
 const prev=tt?null:upload('上期文件（选填）'),now=upload(tt?'广告文件':'本期文件');
 const status=el('p');status.setAttribute('role','status');
 const run=action(tt?'读取并排序':'对比广告',async()=>{
  run.disabled=true;out.hidden=true;status.textContent='正在处理…';
  try{
   const earlier=prev?.files[0]?await importAds(prev.files[0],false):null,bulk=await importAds(now.files[0],tt);
   all=[...bulk.values()].map(r=>[...r,earlier?(earlier.has(r[0])?'两期都有':'新增'):'本期']);
   if(tt)all.sort((a,b)=>(+b[3]||0)-(+a[3]||0));
   status.textContent='去重后 '+all.length+' 条'+(earlier?' · 新增 '+all.filter(r=>r[4]==='新增').length+' 条 · 上期有、本期未出现 '+[...earlier.keys()].filter(k=>!bulk.has(k)).length+' 条':'');
   key.value='';out.hidden=false;draw()
  }catch(e){status.textContent=e.message}finally{run.disabled=false}
 });
 run.className='primary full';a.append(run,status);
 const out=el('article'),bar=el('div',null,'line'),key=el('input'),table=el('div',null,'table'),results=el('table'),info=el('p');
 let all=[],shown=[];out.hidden=true;
 const heads=['广告 ID','品牌','文案',tt?'点赞':'投放起始','记录'];
 key.type='search';key.placeholder='筛选品牌、文案或新增';key.oninput=draw;
 const analyze=action('提取文案分析',()=>{$('copies').value=shown.map(r=>r[2].split('\n')[0]).filter(Boolean).slice(0,500).join('\n');analyzeText();location.hash='hooklab'});
 const save=action('导出结果 ↓',()=>downloadRows(tt?'TikTok广告':'Meta对比',[heads,...shown]));
 bar.append(key,analyze,save);table.append(results);out.append(bar,info,table);panel.append(a,out);
 function draw(){
  shown=all.filter(r=>r.join(' ').toLowerCase().includes(key.value.trim().toLowerCase()));
  save.disabled=!shown.length;analyze.disabled=!shown.some(r=>r[2].trim());
  info.textContent='匹配 '+shown.length+' 条，预览前 100 条，可导出全部匹配记录。';
  results.replaceChildren();[heads,...shown.slice(0,100)].forEach((r,i)=>{const tr=el('tr');r.forEach(value=>tr.append(el(i?'td':'th',value)));results.append(tr)})
 }
}
mountImport(false);mountImport(true);

let draftBrief='';
$('change').addEventListener('change',()=>{$('experiment').value=''});
function loadMaterial(name,a,b,c){
 draftBrief='';$('experiment').value='';$('planText').value='';$('savePlan').disabled=true;$('creative').value=name;$('intro').value=a;$('middle').value=b;$('outro').value=c
}
$('fromNotes').onclick=()=>loadMaterial($('file').files[0]?.name||'',$('hook').value,$('body').value,$('end').value);
$('fromDraft').onclick=()=>{
 const text=$('draft').value.trim();
 const blocks=text.split(/(?:^|\n)(?=\d+–\d+ 秒  \/  |制作备注 · )/);
 const tail=blocks.findIndex(b=>b.includes(' /  尾板'));
 if(tail<2){loadMaterial($('game').value||'分镜草稿','',text,'');return}
 loadMaterial(blocks[0].split(' ｜ ')[0],blocks[1].trim(),blocks.slice(2,tail).join('\n').trim(),blocks[tail].trim().replaceAll('\n',' '));
 const header=blocks[0].trim().split(' ｜ ').slice(1).join(' ｜ ');
 const notes=blocks[tail+1]?.trim().replace('测试建议 · 固定主体与尾板，只替换开场。','后续指标 · ');
 draftBrief=[header,notes].filter(Boolean).join('\n')
};
$('makePlan').onclick=()=>{
 const key=$('change').selectedIndex;
 const labels=['开场钩子','主体玩法','尾板行动'],values=['intro','middle','outro'].map(id=>$(id).value.trim()||'沿用原素材');
 const suggestions=[draftBrief.includes('结果前置')?'改用提问开场，把结果留到反馈段。':'把玩法结果提前到首秒，再切回挑战开始的画面。',values[1].includes('连续录屏')?'保持玩法和时长，只在关键操作上加入局部放大。':'保留玩法和时长，用连续操作替换剪辑跳切。','用“你能完成挑战吗？”替换原行动文案。'];
 $('planText').value=[$('creative').value||'新素材',...(draftBrief?[draftBrief]:[]),'测试变量 · '+labels[key],'','A 版 / 对照',...labels.map((s,i)=>s+' · '+values[i]),'','B 版 / 实验','只调整'+labels[key]+'。'+($('experiment').value.trim()||suggestions[key]),'保持'+labels.filter((_,i)=>i!==key).join('、')+'一致。','','观察指标 · '+['前三秒留存、CTR','完播率、安装转化率','安装转化率、CPI'][key],'固定市场、受众、版位、出价和归因窗口，同期随机分流。样本不足时保留两版。'].join('\n');
 $('savePlan').disabled=false
};
$('planText').oninput=()=>$('savePlan').disabled=!$('planText').value.trim();
$('savePlan').onclick=()=>download('素材测试计划.txt',$('planText').value);
const chosen=new Map();
function collect(sample){chosen.set(sample[6],sample);renderReport()}
function renderReport(){
 const list=$('picked');list.replaceChildren();
 $('reportCount').textContent=chosen.size;
 const rows=[...chosen.values()];$('saveReport').disabled=!rows.length;
 $('reportSize').textContent=rows.length+' 条记录 · '+new Set(rows.map(r=>r[1])).size+' 款游戏';
 const stats=[];
 for(const source of new Set(rows.map(r=>r[0]))){
  const group=rows.filter(r=>r[0]===source);
  const avg=i=>(group.reduce((s,r)=>s+Number(r[i]),0)/group.length).toFixed(1);
  stats.push(source+' 共 '+group.length+' 条，平均投放 '+avg(4)+' 天，平均时长 '+avg(5)+' 秒。')
 }
 $('reportStats').textContent=stats.join(' ')||'请先加入样本。';
 for(const [source,game,medium,num,days,len,url] of rows){
  const tr=el('tr'),td=el('td');td.append(link(game,url));tr.append(td);
  for(const text of [source+' / '+medium,num.toLocaleString()+' 次',days+' 天',len+' 秒'])tr.append(el('td',text));
  const cell=el('td');cell.append(action('移除',()=>{chosen.delete(url);renderReport()}));tr.append(cell);list.append(tr)
 }
 $('report').dispatchEvent(new Event('selectionchange'))
}
renderReport();
$('sampleReport').onclick=()=>read('samples','reportStats',data=>{[data[0],data[10],data.at(-1)].forEach(collect)});
$('saveReport').onclick=()=>download('竞品调研报告.md',['# 游戏广告调研','2026 年 8 月历史样本。按广告链接去重。曝光为平台估值，不能推算收益。',$('reportStats').textContent,'## 分析',$('insights').value||'待补充',...(window.practice?.research()||[]),'## 记录',...[...chosen.values()].map(([s,n,m,x,d,l,u,info])=>'- ['+n+']('+u+') · '+s+' / '+m+' · 曝光估值 '+x+' 次 · '+d+' 天 · '+l+' 秒'+(info?'\n  '+[info.category,info.first+' 至 '+info.last,...Object.entries(info.tags).map(([k,v])=>k+'：'+v.join('、'))].join(' · '):''))].join('\n\n'));
function attachLocal(file,video){
 if(video.src)URL.revokeObjectURL(video.src);
 video.src=URL.createObjectURL(file);video.load()
}
const eventVideo=$('eventVideo');let events=[];
$('eventFile').onchange=()=>{
 const f=$('eventFile').files[0];if(!f)return;
 if(events.length&&!confirm('更换视频将清空当前事件记录，继续吗？')){$('eventFile').value='';return}
 eventVideo.dataset.name=f.name;events=[];drawEvents();attachLocal(f,eventVideo);$('eventMsg').textContent=''
};
eventVideo.onloadeddata=()=>{if(!eventVideo.videoWidth)eventMsg.textContent='没有可解码的视频画面，请使用 H.264 MP4。'};eventVideo.onerror=()=>$('eventMsg').textContent='视频无法解码，请选用浏览器支持的格式。';
eventVideo.ontimeupdate=()=>$('moment').textContent=eventVideo.currentTime.toFixed(2)+' 秒';
function jump(delta){eventVideo.pause();if(eventVideo.readyState)eventVideo.currentTime=Math.min(eventVideo.duration,Math.max(0,eventVideo.currentTime+delta))}
$('prevTime').onclick=()=>jump(-.1);$('nextTime').onclick=()=>jump(.1);
function drawEvents(){
 $('events').replaceChildren();$('exportTime').disabled=!events.length;
 events.sort((a,b)=>a[0]-b[0]).forEach(([time,note],i)=>{
  const r=el('div',null,'row');r.append(action(time.toFixed(2)+' 秒',()=>{eventVideo.pause();eventVideo.currentTime=time}),el('div',note),action('移除',()=>{events.splice(i,1);drawEvents()}));$('events').append(r)
 })
}
$('noteTime').onclick=()=>{
 eventVideo.pause();const text=$('eventDesc').value.trim();
 if(!text||!eventVideo.readyState||!eventVideo.videoWidth){$('eventMsg').textContent='请先打开视频并填写事件描述。';return}
 events.push([eventVideo.currentTime,text]);$('eventDesc').value='';$('eventMsg').textContent='';drawEvents()
};
$('exportTime').onclick=()=>downloadRows('事件时间线',[['文件','秒','可见事件'],...events.map(([t,n])=>[eventVideo.dataset.name,t.toFixed(2),n])]);
function until(video,event){
 return new Promise((ok,no)=>{
  const timer=setTimeout(error,12000);
  function cleanup(){clearTimeout(timer);video.removeEventListener(event,done);video.removeEventListener('error',error)}
  function done(){cleanup();ok()}
  function error(){cleanup();no(Error('解码失败，请改用浏览器支持的 MP4 或 WebM。'))}
  video.addEventListener(event,done);video.addEventListener('error',error)
 })
}
async function scan(file,video,host){
 host.replaceChildren();const progress=el('p','读取视频…');host.append(progress);
 if(video.readyState<2){const ready=until(video,'loadeddata');attachLocal(file,video);await ready;} video.pause();
 if(!video.videoWidth||!video.videoHeight)throw Error('未检测到可解码的视频画面，请使用 H.264 MP4 或 WebM。');const d=video.duration;
 if(!Number.isFinite(d)||d<=0)throw Error('无法读取视频时长');
 const cvs=el('canvas');cvs.width=48;cvs.height=32;const ctx=cvs.getContext('2d',{willReadFrequently:true});
 const box=el('div',null,'film'),frames=[],colors=new Map();
 const times=[...new Set([0,.5,1,1.5,2,2.5,3,...Array.from({length:21},(_,i)=>d*(i+1)/22),Math.max(d-.08,0)].filter(t=>t<d).map(t=>+t.toFixed(3)))].sort((a,b)=>a-b);
 let last=null;
 for(const t of times){
  progress.textContent='正在分析 '+(frames.length+1)+' / '+times.length;const sought=until(video,'seeked');video.currentTime=t;await sought;
  ctx.drawImage(video,0,0,48,32);
  const px=ctx.getImageData(0,0,48,32).data;let diff=0,light=0;
  for(let k=0;k<px.length;k+=4){
   light+=px[k]*.299+px[k+1]*.587+px[k+2]*.114;
   if(last)diff+=Math.abs(px[k]-last[k])+Math.abs(px[k+1]-last[k+1])+Math.abs(px[k+2]-last[k+2]);
   const bin=(px[k]>>5)*64+(px[k+1]>>5)*8+(px[k+2]>>5);colors.set(bin,(colors.get(bin)||0)+1)
  }
  const thumb=el('canvas');thumb.width=Math.min(280,Math.round(210*video.videoWidth/video.videoHeight))||1;thumb.height=Math.max(1,Math.round(thumb.width*video.videoHeight/video.videoWidth));thumb.getContext('2d').drawImage(video,0,0,thumb.width,thumb.height);
  frames.push({t,light:light/1536,diff:diff/(1536*3*255)*100,thumb});last=px
 }
 video.currentTime=0;
 const avg=arr=>arr.reduce((s,x)=>s+x,0)/Math.max(arr.length,1),delta=avg(frames.filter(f=>f.t>0&&f.t<=3).map(f=>f.diff));
 const stats=[d.toFixed(1)+' 秒',Math.round(avg(frames.map(f=>f.light))*100/255)+'% 平均亮度',delta.toFixed(1)+'% 开场变化'];
 progress.textContent=stats.join(' · ');
 const swatches=el('div',null,'swatches');
 [...colors].sort((a,b)=>b[1]-a[1]).slice(0,4).forEach(([bin])=>{
  const hex='#'+[bin>>6,(bin>>3)&7,bin&7].map(n=>(n*32+16).toString(16).padStart(2,'0')).join('');
  const tag=el('span',hex);tag.style.borderColor=hex;swatches.append(tag)
 });
 host.append(swatches,el('h3','代表帧 · 点击回看'),box);
 const jumps=frames.slice(1).sort((a,b)=>b.diff-a.diff).slice(0,4);
 for(const f of [...new Set([frames[0],...jumps,frames.at(-1)])].sort((a,b)=>a.t-b.t)){
  const b=action('',()=>{video.pause();video.currentTime=f.t});b.append(f.thumb,el('small',f.t.toFixed(2)+' 秒'));box.append(b)
 }
 host.append(action('导出画面数据 ↓',()=>downloadRows('画面分析',[['时间（秒）','亮度（0–255）','与上一采样帧差异（%）'],...frames.map(f=>[f.t,f.light.toFixed(2),f.diff.toFixed(2)])])));
 return [file.name,...stats]
}
function videoLab(id,n){
 const panel=$(id),grid=el('div',null,n===2?'pair':''),items=[];
 for(let i=0;i<n;i++){
  const card=el('article'),file=el('input'),video=el('video'),host=el('div');
  file.type='file';file.accept='video/*';file.setAttribute('aria-label','视频 '+(i+1));video.playsInline=true;video.controls=true;video.preload='auto';
  card.append(el('h2',n===2?'视频 '+(i?'B':'A'):'选择视频'),file,video,host);grid.append(card);
  items.push({file,video,host})
 }
 const bar=el('article'),state=el('p');state.setAttribute('role','status');
 const start=action(n===2?'分析并对比':'分析视频',async()=>{
  if(items.some(x=>!x.file.files.length)){state.textContent='请先选好'+(n===2?'两条':'一条')+'视频。';return}
  start.disabled=true;state.textContent='正在本机抽样，请稍候。';
  items.forEach(x=>{x.file.disabled=true;x.video.controls=false;x.host.replaceChildren()});
  try{
   const results=[];
   for(const x of items){results.push(await scan(x.file.files[0],x.video,x.host));x.video.controls=true}
   state.textContent=results.map((r,i)=>(n===2?(i?'B · ':'A · '):'')+r.join(' / ')).join('\n')
  }catch(e){state.textContent=e.message;items.forEach(x=>{if(!x.host.querySelector('.film'))x.host.replaceChildren()})}
  finally{start.disabled=false;items.forEach(x=>{x.file.disabled=false;x.video.controls=true})}
 });
 items.forEach(x=>x.file.onchange=()=>{state.textContent='';x.host.replaceChildren();if(x.file.files[0])attachLocal(x.file.files[0],x.video)});
 start.className='primary';state.style.whiteSpace='pre-line';
 bar.append(start,state,el('small','只在本机计算。开场变化为前 3 秒相邻采样帧的平均 RGB 差值占满量程的比例。代表帧包括首尾及变化较大的画面，仅供人工回看，不代表广告效果。'));
 panel.append(grid,bar)
}
videoLab('inspect',1);videoLab('duo',2);


