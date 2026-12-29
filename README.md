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

展开指南顶部的 DMP、CMP 与 DSP 示例，可查看人群筛选、素材版本管理和广告投放的分工。「匹配受众」与「获客与召回」共用目标和排除人群。「设计镜头」可给素材组命名，标签会随创意设定更新。生成分镜后点击「带入测试计划」，可保留当时的人群与素材设定。搭桥案例为虚构数据，本站不连接广告账户。

- 选择玩家动机、创意手法、变现方式和渠道，生成可编辑的 15 秒或 30 秒分镜。示例需要按实际游戏修改，可玩演示仅提供脚本。通过「带入测试计划」导入分镜并选择单一测试变量。
- 投放复盘以第一行为对照。第 7 日活跃人数、观察期内付费人数均为同一安装批次的去重用户数。缺失或尚未完成观察的数据留空。差异为描述性比较，不代表因果或统计显著性。

## 六篇文章的实践方法

[逐篇索引](https://mengpingchen954-ops.github.io/game-ad-studio/#methods)按原文和图表整理了 125 条可检索笔记。数量按本站拆分的条目计，同一方法可能在不同原文中有不同侧重。每条可加入方案、查看来源或打开工具。勾选方法后可导出 Markdown，策划案会带上勾选的条目和对应来源。操作在浏览器中完成，刷新前请先导出。

| 文章来源 | 条目 | 应用位置 |
| --- | ---: | --- |
| GameLook | 38 | 四步流程与竞价、12 类元素、3 组色彩、6 类构图与特效、12 种文案 |
| 星空出海 | 28 | 受众场景、渠道、创意测试、商店页、再营销、十种手法 |
| 游戏鱼塘 | 18 | 轻重元素与目标、制作流程、五类组合、剧情四步、分段诊断 |
| PropellerAds | 7 | 行为分群、推荐与本地化、转化回传、出价、支付与长期价值 |
| UA出海研习社 | 15 | 五类乐趣、三种速度、新常峰、符号、竞争假设与包装坐标 |
| DennisLook | 19 | 十二项动机、变现结构、竞品比对、流量来源与创意形式 |

- [体验提炼](https://mengpingchen954-ops.github.io/game-ad-studio/#experience)和[动机雷达](https://mengpingchen954-ops.github.io/game-ad-studio/#audience)中的坐标、0–5 分均值及示例分数是本站操作化方案，不能作为行业基准。
- [镜头设计](https://mengpingchen954-ops.github.io/game-ad-studio/#design)与[获客与召回](https://mengpingchen954-ops.github.io/game-ad-studio/#growth)输出待核实的创意和计划。原文中的虚假玩法、诱导和视觉包装以偏离检查、真实玩法改写和素材授权核对呈现。本站不发送推送、不实际出价或向平台回传事件，行为分析不调用预测服务。
- [投放诊断](https://mengpingchen954-ops.github.io/game-ad-studio/#diagnose)使用手填或从素材对比复制的同一批次数据。收入要同时填写广告和内购两项，已知为零可填 0。ROI 只扣录入的投放和制作费用。观察期收入不能外推为终身价值。
- 回归测试需要 Node、Playwright 和 Chromium。运行 node test-methods.cjs 检查本地站点，命令后附上站点根地址可验证线上版本。使用 Edge 时将环境变量 BROWSER_CHANNEL 设为 msedge。

## 竞品调研

[进入素材列表](https://mengpingchen954-ops.github.io/game-ad-studio/#ads)。默认显示 2026 年 8 月广大大历史样本（5 款游戏、100 条广告），也可以切换到 ADXray 的 27 条记录。点击渠道名称可筛选，再点一次取消。主要渠道按筛选结果中覆盖的记录数显示前四名，一条多渠道记录可分别计入多个渠道。中位数按广告记录计算。CSV 覆盖筛选后的所有页。

- 广大大样本从[原始数据文件](https://github.com/729374463c-code/slg-material-crawler/blob/153418e1109dbb5e9bc8c81b83d593b3485aeec2/src/data/sevenGameResearch.ts)按广告 ID 匹配，核对名称、渠道、曝光估值、天数和时长后补充品类、题材、地区、语言、首次和最后发现日期（UTC）及六类标签。标签只供参考。单个地区筛选仅表示记录覆盖该市场，曝光仍是整条记录的估值。ADXray 缺少相应信息时隐藏这些筛选项。
- 点击「拆解」可查看原平台链接和标签。分镜灵感由本地规则生成，带入时仅更新灵感主题，已有分镜需主动重新生成才会改变。报告可导出含标签的 Markdown。选择和编辑内容只在当前页面保留。
- 没有接入实时广告数据。广告视频、缩略图、原始文案和登录信息均不随站点发布。
