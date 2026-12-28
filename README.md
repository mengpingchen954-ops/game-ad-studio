# 游戏广告策划台

[在线使用](https://mengpingchen954-ops.github.io/game-ad-studio/)

浏览器端策划工具。网页只发布 public 目录。素材和分镜输入在浏览器内处理。项目目录链接至各自上游仓库。

- 热榜源为 [NewsNow](https://github.com/ourongxing/newsnow) 的抖音、微博、哔哩哔哩公开话题，沿用 [TrendRadar](https://github.com/sansan0/TrendRadar) 选用的数据源。GitHub Actions 每四小时尝试更新。若请求失败，使用标有采集时间的仓库快照。热榜排名不等于广告效果。
- 历史投放样本选自 [slg-material-crawler](https://github.com/729374463c-code/slg-material-crawler/tree/153418e1109dbb5e9bc8c81b83d593b3485aeec2)，仅保留统计字段和平台详情链接，见 [MIT 许可](public/LICENSE-samples.txt)。估算指标分平台展示，不能推算实际转化。
- 脚本是基于模板的草案，需按游戏实际内容修改。未接入第三方付费接口或模型。
- 在站点目录下启动任意静态 HTTP 服务并将 public 设为根目录即可预览。

## 工具库

打开 [工具库](https://mengpingchen954-ops.github.io/game-ad-studio/#library) 即可使用 13 个站内入口。各入口实现可在浏览器或定时构建中处理的功能。上游完整的采集服务、私有数据接口与 AI 模型未部署。
 
- 每 4 小时尝试获取 6 个地区的 [Google Trends 公开热搜](https://trends.google.com/trending)。失败时使用仓库里的快照，页面标明获取时间。
- Meta 对比支持 MetaAdsCollector 导出的 CSV、JSON、JSONL，按广告 ID 去重。TikTok 支持 Top Ads 的 data.materials 或平铺导出。需要自备合法导出的数据。两个入口均只读取本地文件。
- 文案分类改编自 [Meta Ads Scraper](https://github.com/athm793/meta-ads-scraper/blob/737feeed5e86b9821dcf57129668a72b38876ca9/src/lib/hooks.ts)，保留英文分类规则并补充中文规则。见 [许可](public/LICENSE-hooks.txt) 与 [版权声明](public/NOTICE.txt)。
- 视频分析、双片对比基于本地画面抽样，显示色彩、亮度、相邻采样差异及代表帧。事件时间线由用户标注。刷新前请导出需要的内容。
- 在竞品页选择记录，在调研报告页补充结论后可下载 Markdown。分镜或拆解笔记可用于生成 A/B 测试计划。

## 创意指南

从[创意指南](https://mengpingchen954-ops.github.io/game-ad-studio/#guide)开始，按「提炼玩法 → 匹配受众 → 设计镜头 → 测试复盘」选择方向。首页、指南和分镜共用创意设定，生成时才会替换分镜。指南底部可展开六篇微信原文及应用说明。

- 选择玩家动机、创意手法、变现方式和渠道，生成可编辑的 15 秒或 30 秒分镜。示例需要按实际游戏修改，可玩演示仅提供脚本。通过「带入测试计划」导入分镜并选择单一测试变量。
- 投放复盘以第一行为对照。第 7 日活跃人数、观察期内付费人数均为同一安装批次的去重用户数。缺失或尚未完成观察的数据留空。差异为描述性比较，不代表因果或统计显著性。
