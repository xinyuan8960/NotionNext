# 蛋挞窝运维手册

## 新文章发布后：把图片迁到 R2

### 为什么要做

- Notion 的图片链接几小时后过期。页面久没人访问时，第一位访客会看到坏图。
- iPhone、无人机导出的 HEIC 图片只有 Safari 能显示，Chrome、Edge、Firefox 都不行。

脚本把图片转成 WebP（最长边 2000px，去掉拍摄位置等信息）传到 R2，再把「Notion 图片 ID → R2 地址」写进 `themes/dantawow/notion-images.json`。页面显示时按这份对照表替换。Notion 里的内容不会被改动，表里没有的图片照旧走 Notion。

脚本放在 `themes/dantawow/.tools/`。不要移到外层目录：`themes/` 下的普通文件都会被打进网页包，会导致部署失败。`.tools` 是隐藏目录，在访达里按 `Cmd + Shift + .` 才能看到。

### 什么时候跑

- 发布了带图片的新文章
- 给旧文章加了图，或换了图、换了封面

没有图片的文章不用跑。

### 准备（只需一次）

- 用 Mac 运行。HEIC 转换依赖 macOS 自带的 `sips`。
- 仓库根目录的 `.env.local` 里要有 `R2_ACCOUNT_ID`、`R2_ACCESS_KEY_ID`、`R2_SECRET_ACCESS_KEY`、`R2_BUCKET_NAME`、`R2_PUBLIC_BASE_URL`。这个文件不要提交。

### 步骤

1. 在 Notion 把文章设为已发布，打开 <https://www.dantawow.com>，确认文章能看到。首次出现可能要等一两分钟，刷新两次。
2. 在仓库根目录试运行，看看会处理哪些图片。关键词是文章标题里的任意一段：

   ```bash
   node themes/dantawow/.tools/migrate-notion-images.js 黄石 --dry-run
   ```

3. 确认无误后正式运行：

   ```bash
   node themes/dantawow/.tools/migrate-notion-images.js 黄石
   ```

   文章里的子页面（例如相册）会一起检查。不写关键词就检查全部文章。已经迁过的图片会自动跳过，可以放心重复跑。

4. 最后一行应显示「失败 0 项」。
5. 提交对照表并推送：

   ```bash
   git add themes/dantawow/notion-images.json
   git commit -m "Migrate images for new post"
   git push
   ```

6. 等 Vercel 部署完成，用 **Chrome** 打开文章，从头翻到尾确认图片都在。不要只用 Safari 检查，它能显示 HEIC，看不出问题。

### 参数

| 参数 | 作用 |
| --- | --- |
| `关键词` 或 `/article/…` | 只处理标题包含关键词的文章，或指定路径的页面 |
| `--dry-run` | 只下载和试转，不上传，不写对照表 |
| `--site=网址` | 从哪个站点读取文章，默认正式站。读 Vercel 预览站需要 `.env.local` 里有 `VERCEL_AUTOMATION_BYPASS_SECRET` |

### 出问题时

| 现象 | 处理 |
| --- | --- |
| 没有匹配的页面 | 文章还没出现在站点上，回到第 1 步；或检查关键词 |
| 下载失败 HTTP 403 / 419 | 链接过期。脚本会自动重取一次，仍失败就等一分钟再跑 |
| 缺少 `R2_…` 变量 | 检查 `.env.local` |
| 某张图部署后不对 | 从 `notion-images.json` 删掉那一行再推送，会立刻恢复为 Notion 原图 |

R2 上的旧图不会自动删除。删除前先确认地址已不在 `notion-images.json` 里。

## 照片墙

照片墙读取 Notion Config 里 `DANTAWOW_GALLERY` 指向的页面，页面里放一个数据库。增删、改文案、换顺序都在 Notion 里做，不用重新部署。

| 列名 | 类型 | 说明 |
| --- | --- | --- |
| 画面描述 | 标题 | 图片的替代文字；文案留空时也显示在照片下方 |
| 图片URL | URL | `https://` 开头的图片地址，用 `https://img.dantawow.com/…`。不要用 Notion 里上传的图片，链接会过期 |
| 文案 | 文本 | 照片下方的一句话，留空则显示画面描述 |
| 排序 | 数字 | 小的在前，留空排最后 |
| 是否上墙 | 复选框 | 勾选才显示 |

- `DANTAWOW_GALLERY` 填页面链接的纯文本，不要粘贴成页面提及。
- 数据库的第一个视图不要加筛选。
- 没有配置、读取失败或没有可用照片时，显示 `themes/dantawow/gallery.json`。

## 在 Notion Config 改了 `LINK` 之后

- `sitemap.xml` 会随页面更新自动换成新域名。
- `robots.txt` 和 RSS（`/rss/feed.xml`、`/rss/atom.xml`、`/rss/feed.json`）只在构建时生成，**必须重新部署**才会更新。
- 部署后打开这几个地址，确认里面都是新域名。

## 上线前待办

- [x] `LINK` 改为 `https://www.dantawow.com`
- [x] `BLOG_FAVICON` 改为 `/dantawow-favicon.svg`（图标文件随改版一起上线，部署 Production 后正式站才会显示）
- [x] 照片墙 5 张照片定稿（保留相机水印）
- [x] 照片文案改在 Notion 填写，兜底文案已同步
- [ ] 填写收藏区文案
- [x] Credit Risk Modeling、如何写好 Prompt 两篇保持「学习分享」分类
- [ ] 用真 iPhone 确认火焰声
- [ ] 以上完成并确认后部署 Production，再复查正式站的 robots 和 RSS 域名

## 以后再做

- 技术博客专页：直接使用「学习分享」分类页（`/category/学习分享`），新文章选这个分类就会自动收录。名称和入口待定
