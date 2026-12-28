import {readFileSync,writeFileSync} from 'node:fs';
const config=[['douyin','抖音','douyin.com'],['weibo','微博','weibo.com'],['bilibili-hot-search','哔哩哔哩','bilibili.com']];
const path='public/feed.json';
let old=[];
try {old=JSON.parse(readFileSync(path))} catch {}
const feeds=await Promise.all(config.map(async([id,label,domain],i)=>{
  for(let attempt=0;attempt<3;attempt++){
    try {
      const data=process.argv.includes('--local')?JSON.parse(readFileSync('../'+id+'.json')):await (await fetch('https://newsnow.busiyi.world/api/s?id='+id+'&latest',{signal:AbortSignal.timeout(16000)})).json();
      const items=data.items.slice(0,50).map(({title,url},k)=>({title:String(title).slice(0,160),url,rank:k+1})).filter(x=>{
        try {const a=new URL(x.url); return x.title&&a.protocol==='https:'&&(a.hostname===domain||a.hostname.endsWith('.'+domain))}catch{return false}
      });
      if(!items.length||!Number(data.updatedTime))throw Error('Empty data');
      console.log(label,items.length,new Date(data.updatedTime).toISOString());
      return {label,updated:data.updatedTime,items}
    }catch(err){console.warn(id,err.message)}
  }
  return old[i]||{label,updated:0,items:[]}
}));
if(!feeds.some(f=>f.items.length))throw Error('No news data');
writeFileSync(path,JSON.stringify(feeds));
