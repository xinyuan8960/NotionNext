# 蛋挞窝 NotionNext 数据结构地图

> 本文作为后续 DantaWow 主题工作的数据契约基线。未经确认，不修改 NotionNext 核心数据层或页面路由。
>
> 代码基线：`dantawow-preview` 分支 `f6179da1`。Notion 字段名来自公开根页面当前可见的数据库视图；不记录页面 ID、密钥或文章正文。此地图描述代码路径，不代表 Preview 已通过真实数据回归。

## 1. 总览：Notion 到页面

```text
NOTION_PAGE_ID / API_BASE_URL
  -> lib/db/notion/getNotionAPI.js
  -> fetchNotionPageBlocks()
  -> lib/db/SiteDataApi.js: convertNotionToSiteData()
       -> collection schema + page rows
       -> getPageProperties() / adjustPageProperties()
       -> siteInfo / notice / menus / categoryOptions / tagOptions / latestPosts
  -> pages/* getStaticProps / getStaticPaths
  -> page props
  -> pages/_app.js: GlobalContextProvider + SEO + theme LayoutBase
  -> themes/<theme>/Layout*
```

- `NOTION_PAGE_ID` 指向站点的 Notion 根数据库页面；`API_BASE_URL` 由 `blog.config.js` 读取，默认使用 Notion API 地址。
- `getPageProperties()` 按数据库 schema 读取字段类型，再用 `BLOG.NOTION_PROPERTY_NAME` 把可配置的列名归一为代码字段名。
- `fetchGlobalAllData()` 将数据库解析为 `allPages`、站点信息、公告、菜单和分类/标签选项。首页、分类页、归档和搜索页再按路由生成页面 props。
- 文章路由由 `resolvePostProps()` 查找 slug；需要时按 UUID 再取页面，并读取 Notion block map。最终由公共 `NotionPage` / `react-notion-x` 渲染正文。
- `_app.js` 将页面 props 同时传给 SEO、全局上下文和主题基础布局。主题可直接消费 props，也可从 `useGlobal()` / `siteConfig()` 读取。

主要实现：

- [blog.config.js](../../blog.config.js)、[conf/notion.config.js](../../conf/notion.config.js)
- [getNotionAPI.js](../../lib/db/notion/getNotionAPI.js)、[getPageProperties.js](../../lib/db/notion/getPageProperties.js)
- [SiteDataApi.js](../../lib/db/SiteDataApi.js)、[getNotionConfig.js](../../lib/db/notion/getNotionConfig.js)
- [pages/index.js](../../pages/index.js)、[pages/_app.js](../../pages/_app.js)、[lib/config.js](../../lib/config.js)

## 2. 根页面、数据库字段和数据含义

### 2.1 根页面与站点元信息

公开根页面当前可见的站点名、描述、图标属于数据库/根页面元信息，不是每篇文章的 `title` 字段。代码中的 `getSiteInfo()` 读取：

| 站点信息 | 数据来源与转换 | 旧主题 `simple` 的位置 | `dantawow` 的位置 |
| --- | --- | --- | --- |
| 站名 | Notion collection 的 `name` → `siteInfo.title`；Notion Config `TITLE` 可覆盖。 | 顶栏显示 `AUTHOR` 配置；SEO 使用 `TITLE` / `siteInfo.title`。 | 顶栏、页脚和主题标题按 Notion Config `TITLE` → `siteInfo.title` 读取；默认占位名或缺省时最后回退为“蛋挞窝”。 |
| 描述/副标题 | collection 的 `description` → `siteInfo.description`；Notion Config `DESCRIPTION` 可覆盖。 | 顶栏显示 `DESCRIPTION`；首页 SEO 使用站点描述。 | Hero 定位语优先读取 Notion Config `DANTAWOW_TAGLINE`，再读取 Notion Config `DESCRIPTION` / `siteInfo.description`，最后回退主题配置。 |
| 头像/图标 | collection 的 `icon` → `siteInfo.icon`；缺省时使用 `NOTION_CONFIG.AVATAR` 或 `/avatar.svg`。Notion emoji 图标会回退到默认头像。 | 顶栏头像使用 `siteInfo.icon`。 | 不消费 Notion 头像，使用主题内联蛋挞 SVG 标记。 |
| 站点封面 | collection `cover` → 根数据库页 `page_cover` → `HOME_BANNER_IMAGE` / 默认图。 | 用作 SEO/分享图及部分主题组件背景。 | SEO 仍可使用；DantaWow 首页 Hero 使用独立的主题图片配置，不自动使用 `siteInfo.pageCover`。 |
| 站点 URL | Notion Config `LINK` 优先，否则 `BLOG.LINK`。 | SEO、社交和链接组件使用。 | 仍由全局 SEO 消费；主题首页链接是站内固定路径。 |

普通配置的读取大致为：Notion `Config` 页面中的配置项 → 兼容的根页面信息 → 主题传入配置 → `blog.config.js`。`THEME` 等服务端特殊配置通过传入的 `NOTION_CONFIG`、默认值和 `BLOG` 处理。主题最终选择还可能被 URL `?theme=` 覆盖；`blog.config.js` 的代码默认主题是 `simple`，环境变量 `NEXT_PUBLIC_THEME` 优先于该默认值。

Notion Config 的读取路径：

1. 在根数据库页面中查找 `type` 为 `CONFIG` / `Config` / `config` 的页面。
2. 读取该页面内嵌的配置表。
3. 识别 `启用` / `Enable`、`配置名` / `Name`、`配置值` / `Value` 列；启用的配置进入 `NOTION_CONFIG`。配置值可解析为 JSON，`INLINE_CONFIG` 会展开合并。

实现见 [getNotionConfig.js](../../lib/db/notion/getNotionConfig.js)、[lib/config.js](../../lib/config.js) 和 [SiteDataApi.js](../../lib/db/SiteDataApi.js)。

### 2.2 文章数据库的可见属性

当前公开 Notion 表格视图可见列为 `type`、`title`、`summary`、`status`、`category`、`tags`、`slug`、`date`、`password`、`icon`、`comment`。代码还兼容可选 `ext` 字段；它不在当前可见列清单中。列名可以由 `NEXT_PUBLIC_NOTION_PROPERTY_*` 配置覆盖。

| Notion 字段 | 代码中的数据形状/规则 | `simple` 的渲染位置 | `dantawow` 的消费情况 |
| --- | --- | --- | --- |
| `type` | 映射为 `Post`、`Page`、`Notice`、`Menu`、`SubMenu` 等；决定页面用途。 | 控制文章、单页、公告、菜单的列表和路由行为。 | 依赖核心路由；主题不显示类型值。 |
| `title` | 页面标题；菜单项也以标题作为名称。 | 列表标题、文章标题、菜单文案。 | 列表标题、文章标题；导航不读取 Notion 菜单。 |
| `summary` | 摘要文本。 | 列表摘要和 SEO 描述。 | 文章列表摘要；详情页正文仍由 Notion blocks 渲染。 |
| `status` | 代码识别 `Published`、`Invisible`；列表/计数主要按 `Published` 过滤。 | 决定列表、归档、搜索是否展示。 | 首页和分类文章列表由核心 props 筛选；主题本身不重做状态判断。 |
| `category` | 单选字段归一为字符串；分类选项来自数据库 schema，并按已发布文章计数。 | 列表、文章信息、分类索引和分类链接。 | 文章列表及详情页显示分类；首页入口从 `categoryOptions` 动态读取名称和文章数。 |
| `tags` | 多选字段归一为字符串数组，并生成带颜色的 `tagItems`。 | 列表、文章信息、标签索引和搜索。 | 标签索引消费 `tagOptions`；首页/文章列表不显示文章标签。 |
| `slug` | 结合 `POST_URL_PREFIX` 等规则生成 `href`；Page、Post 和菜单均可用。 | 文章、单页和菜单链接。 | 列表链接优先用核心生成的 `href`；关于页需要数据库中存在对应 Page。 |
| `date` | 转换为日期对象，并生成 `publishDate`、`publishDay`、`lastEditedDay`。 | 列表、文章信息、归档分组。 | 文章列表显示日期；详情页没有日期元信息；归档页把分组结果展平成列表。 |
| `password` | 标准化为密码摘要，由核心页面提供 `lock` 和 `validPassword`。 | `ArticleLock` 提供密码输入与解锁。 | 只显示“需要密码”的文字，没有输入/提交组件；加密文章无法在主题界面完成解锁。 |
| `icon` | 数据库属性文本，可用于自定义菜单图标。另有页面格式生成的 `pageIcon`，二者不是同一字段。 | 自定义导航/菜单可用 `icon`；文章标题图标用 `pageIcon`。 | 不显示数据库图标或 `pageIcon`，品牌标记固定为蛋挞 SVG。 |
| `comment` | 归一为字符串；值为 `Hide` 时公共评论组件隐藏。 | 文章页的公共 `Comment` 组件读取。 | 仍使用公共 `Comment`，因此该字段仍有效。 |
| `ext`（可选） | JSON 字符串解析为对象，保留在文章摘要 props。 | 主题可按需读取；`simple` 常规文章展示不依赖它。 | 当前主题没有读取 `ext`。 |
| 页面封面/页面图标 | 来自 Notion 页面格式 `page_cover` / `page_icon`，不是上述数据库列；生成 `pageCoverThumbnail` / `pageIcon`。 | 列表封面可由配置开关显示；SEO 和标题图标使用对应值。 | 文章卡片不使用 Notion 封面；图片展柜走 `gallery.json` 和主题 Hero 配置。 |
| 正文内容 | 页面 block map，不是 `summary` 或额外属性。 | `NotionPage` 渲染文章和单页正文。 | 同样使用公共 `NotionPage`，数据契约未改变。 |

字段提取和路径生成见 [getPageProperties.js](../../lib/db/notion/getPageProperties.js)；列表/文章 props 见 [SiteDataApi.js](../../lib/db/SiteDataApi.js)。

## 3. 站点级内容到主题的路径

| 内容 | Notion 来源 | 核心 props/代码路径 | `simple` | `dantawow` |
| --- | --- | --- | --- | --- |
| 公告 | `type=Notice` 且已发布的数据库页面及其正文 blocks。 | `SiteDataApi.getNotice()` → `props.notice` → `_app`/布局。 | 侧栏 `Announcement` 用 `NotionPage` 展示。 | 不展示 `notice`。 |
| Notion 页面导航 | 已发布 `type=Page` 页面，使用标题、slug、href。 | `getCustomNav()` → `props.customNav`。 | 合并到基础导航菜单。 | 不消费 `customNav`。 |
| 自定义菜单 | 已发布 `type=Menu` / `SubMenu` 页面；子项附着到前一个 Menu。 | `getCustomMenu()` → `props.customMenu`。 | `CUSTOM_MENU` 开启时自定义菜单替换内置菜单。 | 顶栏固定为“文章 / 关于 / 小红书”。 |
| 关于页 | 文章数据库中的 `type=Page` 页面；应使用 `slug=about`（需确认真实记录，建议状态为 Published）。 | `/about` → `pages/[prefix]/index.js` → `resolvePostProps()` → `post.blockMap`。 | `LayoutSlug` + `NotionPage`。 | 同一 `LayoutSlug` + `NotionPage`；“关于”导航链接硬编码。 |
| 首页文章 | 已发布 `type=Post` 页面。 | `pages/index.js` 设置 `props.posts`、`props.latestPosts`。 | `LayoutIndex` 复用文章列表。 | `posts.slice(0, 3)` 标为精选文章；最新区取前 5 篇。没有单独的精选字段。 |
| 分类/标签 | 文章数据库的 select options 和每篇文章的值。 | `categoryOptions` / `tagOptions`，分类页和标签页按原值过滤。 | 分类、标签列表和文章链接来自 props。 | 分类首页/标签索引及首页分类入口均消费 options。 |

`siteInfo`、`notice`、`customNav`、`customMenu`、`categoryOptions`、`tagOptions` 等由 `fetchGlobalAllData()` 返回。`pages/index.js`、分类/归档/搜索页将相应子集放入页面 props；`GlobalContextProvider` 同时提供全局字段。关于页不是主题内置数据，而是文章数据库中的普通 Notion Page。

## 4. `simple` 与 `dantawow` 对照

这里以仓库默认主题 `simple` 作为“旧主题”基线；若正式站过去实际使用了其他主题，应以该主题替换此对照。

| 区域 | `simple`（旧主题基线） | `dantawow`（当前主题） | 差异/待处理 |
| --- | --- | --- | --- |
| 基础布局 | `LayoutBase` 使用传入的全局站点 props；顶部、导航、右侧栏、页脚及主题配置组件化。 | 自建 `SiteFrame`、固定 Header/Footer 和配色。 | 共用 `_app`、SEO、全局状态；不改变 Notion 数据契约。 |
| 站名/副标题/头像 | Header 使用 `AUTHOR`、`SIMPLE_LOGO_DESCRIPTION`、`siteInfo.icon` 和 `siteInfo.description`。 | 站名优先读取 Notion Config `TITLE`、再读 `siteInfo.title`；Hero 定位语优先读 `DANTAWOW_TAGLINE`，缺省时依次回退描述和主题配置；头像仍使用内联蛋挞图标。 | 头像不消费 Notion 图标；站名和定位语由 Notion 数据驱动。 |
| 菜单 | `customMenu` / `customNav`，另有搜索、归档、分类、标签等配置菜单。 | 固定显示文章、关于、小红书。 | Notion 菜单、公告没有接入新主题导航/布局。 |
| 首页 | 展示核心 `posts` 列表和通用文章卡片。 | Hero → Notion `categoryOptions` 分类入口 → 代表作照片 → 收藏占位区 → 照片墙 → 前 3 篇“精选文章” → 最新 5 篇。 | 收藏文案固定；精选文章只是按当前顺序取前三篇，不是 Notion 筛选出的精选集。顺序与最初展柜规划略有差异。 |
| 文章卡片 | 可显示封面、图标、作者、日期、分类、标签、摘要/正文预览。 | 显示分类、日期、标题和摘要；不显示文章封面、作者、标签。 | 主数据链接和摘要继续使用标准 props；卡片信息密度下降。 |
| 文章详情 | ArticleInfo 显示日期、作者、分类、标签和更新时间；正文、分享、评论；密码页有输入组件。 | 显示分类、标题、Notion 正文、分享和评论；缺日期/标签元信息；密码页只有提示文字。 | `LayoutSlug` 的密码解锁 UI 是明确功能缺口。 |
| 分类/标签 | 页面标题和文章列表反映当前筛选分类/标签。 | 索引页消费 `categoryOptions` / `tagOptions`；首页分类入口也消费 `categoryOptions`；分类列表页标题固定为“文章”。 | 分类页数据由核心过滤；Notion 分类改名后首页入口跟随选项变化。 |
| 归档/搜索 | 归档按年月分组；搜索使用通用列表、搜索高亮或 Algolia。 | 归档页把 `archivePosts` 展平；搜索复用简化文章列表。 | 新主题没有保留月份分组和旧搜索结果强调等 UI。 |
| 公告/侧栏 | 侧栏可显示公告、目录、广告等。 | 无公告/侧栏展示。 | `notice` props 未消费。 |
| 图像 | 使用文章 Notion 封面及正文图片。 | Hero 由 `NEXT_PUBLIC_DANTAWOW_HERO_IMAGE_*` 配置；照片墙读取 Notion Config `DANTAWOW_GALLERY` 指向的数据库，读不到时用 `gallery.json`。 | 照片墙图片不是从 Notion 文章字段自动读取，字段见运维手册。 |
| 404 / favicon | 使用主题通用 404 和全局 favicon 配置。 | 404 是内联蛋挞 SVG 图标；主题固定引用 `/dantawow-favicon.svg`。 | 当前是图标点缀，不是独立蛋挞照片；`SEO` 仍会输出全局 favicon 配置。 |
| 暗色 / SEO | 共享全局暗色和 SEO。 | CSS 使用独立浅/深色变量；SEO仍由公共组件处理。 | `SiteFrame` 另设 title/favicon，需在真实页面检查与公共 SEO Head 是否冲突。 |

主要主题文件：[themes/simple/index.js](../../themes/simple/index.js)、[themes/simple/components/BlogItem.js](../../themes/simple/components/BlogItem.js)、[themes/simple/components/ArticleInfo.js](../../themes/simple/components/ArticleInfo.js)、[themes/dantawow/index.js](../../themes/dantawow/index.js)、[HouseHero.js](../../themes/dantawow/HouseHero.js)。

## 5. 剩余工作与是否走偏

### 5.1 Notion 读取和文章/分类连接

- **核心路由已复用**：文章 `href`、单篇 block map、`NotionPage`、SEO、RSS/sitemap 都走现有 NotionNext 数据路径，不需要新字段。
- **Preview 真实读取未确认**：`API_BASE_URL` 已被用户改为 All Environments，但该设置生效后的 Preview 重部署及 `/`、文章页、分类页状态码尚未完成验证。此前重部署尝试被 Vercel 身份验证阻断，因此不能据此声称 403 已修复。
- **关于页记录待确认**：新主题链接固定为 `/about`；Notion 中应有 `type=Page`、slug 为 `about` 的页面，否则会 404。建议设为 Published；核心也保留 Invisible 页面用于直接 slug 路由。
- **分类值尚未同步**：本次只读的公开 Notion 表仍显示旧分类值“光与影相 / 心情随笔 / 游荡世界 / 学习分享”；首页入口现在读取 `categoryOptions`，会随当前 Notion 选项变化。`middleware.ts` 中已有 301：`光与影相 → 摄影`、`心情随笔 → 随笔`、`游荡世界 → 游记`、`学习分享 → 随笔`。301 不会修改数据库数据；完成 Notion options 和文章值迁移后，才可验证新分类页有内容。
- **数据层成功路径已恢复**：按确认，`lib/db/SiteDataApi.js` 的成功/缓存返回恢复生产处理（`handleDataBeforeReturn(deepClone(data))`、`deepClone(cachedData)`），移除成功路径的默认值合并和数组规整；空集合兜底仍用于失败数据。Preview 的真实 Notion 读取仍需在新部署上验证；数据整形本身不能解释请求阶段的 `loadPageChunk` 403。

### 5.2 图片管线与热点

- 处理脚本已实现并有 README：相册长边 2000px、文章图 1200px、WebP 质量 80、单张小于 600 KiB；输出不保留 EXIF（含 GPS）。R2 密钥只要求本地变量：`R2_ACCOUNT_ID`、`R2_ACCESS_KEY_ID`、`R2_SECRET_ACCESS_KEY`，不应提交。
- 当前 [gallery.json](../../themes/dantawow/gallery.json) 为空；因此正式首页没有精选照片。图片脚本已存在不等于五张测试图已经处理或上传。
- 本地预览 route `/dantawow-preview` 和配套 Hero API 只在 `NODE_ENV=development` 可用；它不是 Vercel 真实 Preview 的数据验证路径。
- `HouseHero` 依赖 `NEXT_PUBLIC_DANTAWOW_HERO_IMAGE_DESKTOP` / `MOBILE`（或通用 Hero 变量）。没有这些部署配置时显示未连接图片提示。热点坐标在 `house-hotspots.json` 中按桌面/移动端分别以百分比固定；必须用最终两张小屋插画做实际点位回归。
- 图片目录脚本会递归处理所选目录；当前测试目录含手绘小屋参考图，不能把整个目录当作照片集合上传。应先准备只包含精选照片的目录。
- 文章插图 URL 需由脚本输出后人工插入 Notion 正文；它不会自动改写文章 blocks。

### 5.3 UI 尚未完成的内容

- 首屏骨架已存在，但 `gallery.json` 为空、Hero 依赖部署变量；收藏区还是示例占位文案。
- 首页分类入口已改为消费 Notion `categoryOptions`，名称和计数跟随数据库选项及已发布文章。
- “精选文章”目前是 `posts.slice(0, 3)`，没有代表作标记或确定的筛选契约。
- 文章详情缺少发布日期/标签元信息，且密码文章没有可操作的解锁输入。
- 归档没有保留旧主题按年月分组的表现；公告、Notion 菜单及文章列表中的标签/封面也未接入。
- 暗色、移动端热点、SEO Head/favicons 需要在真实部署中验证；当前结构梳理本身不构成这些回归测试。

### 5.4 核心边界与登记

当前分支除 `themes/dantawow/` 外，还包含 `lib/db/SiteDataApi.js`、`middleware.ts`、`pages/category/[category]/index.js`、本地预览页面/API、脚本、依赖和示例环境变量等改动。分类 301 是之前明确要求，且已有根目录 [PATCHES.md](../../PATCHES.md) 记录；空数据保护也已登记。

后续应区分：

1. **主题内工作**：只改 `themes/dantawow/`，继续消费现有 props。
2. **必要核心工作**：必须先说明原因、影响、回归项并等用户确认；确认后同步登记根目录 `PATCHES.md`。
3. **待用户判断的既有范围**：图片脚本和本地预览入口属于主题目录外的增量；`pages/api/dantawow-preview-hero.js` 尚未出现在当前 PATCHES 登记表中。不得在本地图确认前擅自扩大这些改动。

## 6. 后续验收顺序

1. 确认 Notion `Config` 中没有和 `NEXT_PUBLIC_THEME=dantawow` 冲突的 `THEME`；完成 Preview 重新部署后先验证根页面读取及一篇真实文章。
2. 确认 `about` 页面 slug、Notion 分类选项/文章值已同步，再验证旧分类 301 和新分类文章列表。
3. 确认图片样本目录仅含照片；dry-run 核对尺寸/体积后才上传 R2；配置桌面/移动 Hero URL 并人工校准热点。
4. 在以上数据准备完成后验证首页各展柜区、文章页、`/about`、`/archive`、分类页、搜索、RSS 和 404；记录每条路由的 HTTP 状态码，并检查暗色、移动端、SEO meta 与 sitemap。
5. 对核心成功路径、密码解锁、公告/菜单等是否补回主题功能，先由用户确认优先级和允许修改范围。

在这些验收完成前，不能把主题标记为“真实数据回归完成”。
