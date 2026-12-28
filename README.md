# 游戏广告策划台

[在线使用](https://mengpingchen954-ops.github.io/game-ad-studio/)

浏览器端策划工具。网页只发布 public 目录。素材和分镜输入在浏览器内处理。项目目录链接至各自上游仓库。

- 热榜源为 [NewsNow](https://github.com/ourongxing/newsnow) 的抖音、微博、哔哩哔哩公开话题，沿用 [TrendRadar](https://github.com/sansan0/TrendRadar) 选用的数据源。GitHub Actions 每四小时尝试更新。若请求失败，使用标有采集时间的仓库快照。热榜排名不等于广告效果。
- 历史投放样本选自 [slg-material-crawler](https://github.com/729374463c-code/slg-material-crawler/tree/153418e1109dbb5e9bc8c81b83d593b3485aeec2)，仅保留统计字段和平台详情链接，见 [MIT 许可](public/LICENSE-samples.txt)。估算指标分平台展示，不能推算实际转化。
- 脚本是基于模板的草案，需按游戏实际内容修改。未接入第三方付费接口或模型。
- 在站点目录下启动任意静态 HTTP 服务并将 public 设为根目录即可预览。
