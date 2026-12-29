# Frame Atelier · 100 款主题头像框

<p align="center">
  <img src="assets/social-card.jpg" alt="Frame Atelier：100 款主题头像框，透明 PNG、可编辑 SVG 与本地试戴工作室" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/100-主题设计-e6bd72?style=for-the-badge&labelColor=191d30" alt="100 款主题设计">
  <img src="https://img.shields.io/badge/10-灵感系列-83d5bb?style=for-the-badge&labelColor=191d30" alt="10 个灵感系列">
  <img src="https://img.shields.io/badge/PNG-2048×2048-f0eee8?style=for-the-badge&labelColor=191d30" alt="2048 像素透明 PNG">
  <img src="https://img.shields.io/badge/Studio-100%25_Local-9baec5?style=for-the-badge&labelColor=191d30" alt="完全本地合成">
</p>

<p align="center"><strong>一座可搜索、可试戴、可下载的头像框画廊。</strong><br>从星云与园林，到甜品、萌宠与赛博幻想，把一百种灵感戴在头像上。</p>

<p align="center">
  <a href="https://sushuqiong.github.io/frame-atelier-100/"><strong>打开在线画廊与试戴工作室 →</strong></a><br>
  <a href="#中文说明">中文说明</a> · <a href="#english-overview">English</a> · <a href="图片来源.csv">逐款资料</a> · <a href="ASSET-NOTICE.md">权利说明</a>
</p>

> [!IMPORTANT]
> **框体设计、矢量装饰、网站代码与本地合成工具由作者原创**：视觉设计与文档采用 CC BY 4.0，网站代码采用 MIT。头像框内嵌主图的逐款资料与许可核对状态记录于 [图片来源.csv](图片来源.csv)，详见 [ASSET-NOTICE.md](ASSET-NOTICE.md)；本仓库不对这些内嵌图另行授权。动漫与游戏主题为非官方创作，不暗示官方合作。

## 中文说明

### 这不只是一组图片

- **百款策展图鉴**：10 个主题系列，每系列 10 款；支持名称、材质、构图与主题全文搜索。
- **本地试戴工作室**：上传或拖入头像，调整缩放、水平与垂直位置，导出 1024 × 1024 PNG。
- **隐私优先**：所有合成都在浏览器内完成，不上传照片，不需要账号，没有云端存储。
- **完整文件下载**：每款均提供 2048 × 2048 RGBA 透明 PNG 与可编辑 SVG。
- **设计详情**：材质、构图、光线与逐款资料记录集中展示。
- **精致的响应式界面**：深空画廊、主题矩阵、键盘可操作弹窗、手机双列浏览与减少动态效果支持。

### 在线体验

1. 打开 [Frame Atelier 在线画廊](https://sushuqiong.github.io/frame-atelier-100/)。
2. 在「图鉴」中搜索，或按十大主题筛选。
3. 点击「试戴」，上传自己的头像；也可以先用示例底图体验。
4. 调整位置后下载戴框头像，或单独下载透明原框与 SVG。

### 本地运行

无需安装依赖，只需要 Node.js：

```bash
git clone https://github.com/sushuqiong/frame-atelier-100.git
cd frame-atelier-100
npm run dev -- --port 7100
```

浏览器打开 `http://localhost:7100/`。也可以使用任意静态 HTTP 服务器直接托管项目根目录。

### 百款总览

<p align="center">
  <img src="00_总览_100款.jpg" alt="100 款头像框总览" width="82%">
</p>

<details>
<summary><strong>展开查看十大主题与内容</strong></summary>

| 系列 | 编号 | 主题示例 |
|---|---:|---|
| 宇宙与航天 | 001–010 | 土星环飞行、玫瑰星云、月面地出、黑洞吸积盘 |
| 自然与远方 | 011–020 | 武汉樱花列车、北京银杏、蜀南竹海、冰岛极光 |
| 东方与城市 | 021–030 | 故宫角楼初雪、广州塔夜景、敦煌壁画、景德镇青花瓷 |
| 甜品与食物 | 031–040 | 草莓奶油蛋糕、抹茶千层、樱桃可乐、维也纳咖啡拉花 |
| 萌宠与表情 | 041–050 | 柴犬咧嘴笑、熊猫抱竹笋、水豚泡温泉、蓝闪蝶停驻 |
| 赛博与游戏场景 | 051–060 | 霓虹武士铠甲、复古街机、全息镭射蝴蝶、矩阵数字雨夜 |
| 艺术与手工 | 061–070 | 莫奈睡莲池、包豪斯钢管椅、圣家堂彩色玻璃、儿童蜡笔火箭 |
| 节庆与情绪态度 | 071–080 | 春节压岁红包、中秋兔子灯、周末野餐、四叶草 |
| 珠宝与幻想 | 081–090 | 金色王冠、珍珠项链、紫水晶权杖、星空藻井 |
| 动漫与游戏 | 091–100 | 灰原哀、风元素角色装扮、大师剑模型、漫画书墙 |

</details>

### 文件结构

```text
frame-atelier-100/
├── index.html               # 画廊、详情、试戴工作室与主题总览
├── styles.css               # 响应式视觉系统
├── app.js                   # 搜索、筛选、弹窗、Canvas 合成与下载
├── data.js                  # 100 款结构化设计数据
├── PNG透明底/               # 100 张 2048×2048 RGBA PNG
├── SVG矢量/                 # 100 份内嵌图像的 SVG
├── 叠戴预览/                # 100 张 640×640 预览
├── 系列总览/                # 10 张主题矩阵
├── assets/                  # 项目封面、标志与透明网格
├── 图片来源.csv / .json      # 逐款设计资料、来源页与改造方式记录
├── 名称校订表.csv            # 名称校订记录
├── ASSET-NOTICE.md          # 原创范围与权利边界
└── .github/workflows/       # GitHub Pages 自动部署
```

### 设计与数据约定

- 所有头像框为完整方形，四边连续，中央窗口透明。
- PNG 为 2048 × 2048 RGBA；网站中的合成导出为 1024 × 1024。
- SVG 内嵌图像，无需联网加载图片，不含可见主题文字。
- 编号与名称只用于文件检索，不叠加在头像框画面内。
- 原始校验记录：100 PNG、100 SVG、100 预览、10 系列总览；名称核对 100 款，原始报告错误数为 0。详见 [验收报告.txt](验收报告.txt)。

### 许可与引用

- **框体设计、矢量装饰与文档**：CC BY 4.0，转载请注明出处；见 [LICENSE](LICENSE)。
- **网站代码与本地合成工具**：MIT，见 [LICENSE](LICENSE)。
- **内嵌主图**：逐款资料与许可核对状态见 [图片来源.csv](图片来源.csv)、[ASSET-NOTICE.md](ASSET-NOTICE.md) 与 [CREDITS.md](CREDITS.md)；本仓库不对其另行授权。
- 091 使用用户提供的灰原哀参考图；动漫与游戏主题名仅标明主题灵感，相关权利归原权利人，不暗示官方合作。

## English overview

**Frame Atelier** is a curated gallery of 100 square avatar frames across ten themed collections, with a privacy-first browser fitting studio.

- Search and filter all 100 designs.
- Preview materials, composition, lighting and source metadata.
- Upload or drag in an avatar, adjust scale and position, and export a 1024 × 1024 PNG locally.
- Download 2048 × 2048 transparent PNGs and editable SVGs.
- No account, photo upload, backend or external runtime dependency.

Run locally with `npm run dev -- --port 7100`, then open `http://localhost:7100/`.

**Rights:** the frame designs, vector ornaments, documentation and local fitting studio are original work by the author: visual design and docs under CC BY 4.0, website code under MIT. Per-frame records for images embedded in the frames are kept in `图片来源.csv` and `ASSET-NOTICE.md`; this repository does not relicense those embedded images. Fan-themed works are unofficial and imply no affiliation or endorsement.

---

<p align="center">Curated by <a href="https://sushuqiong.github.io/">sushuqiong</a> · Frame Atelier</p>
