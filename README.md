# 线上单身互选局 · Quiet Match Gallery

面向年轻人的「深夜文艺书店 / 匿名展览馆」风格移动端优先（Mobile-First）在线互选原型。

- **在线访问**：https://match.patchouliknowledge-lab.com
- **核心视图**：
  - `安静展厅`：匿名档案浏览、毛玻璃遮罩开关、MBTI/标签筛选、保密心动券投递
  - `存一张卡`：无压力引导式填卡入场、随机文艺代号与照片氛围遮罩
  - `秘密信箱`：暗恋雷达、心动券撤回重选、开奖揭晓与 AI 破冰锦囊

## 部署架构

静态单文件原型托管于本仓库 `main` 分支（`index.html`），由 Cloudflare Worker（`quiet-match-gallery`）通过边缘缓存代理并绑定独立二级域名 `match.patchouliknowledge-lab.com`。推送更新到 `main` 分支后约 60 秒自动生效。
