# 个人主页编辑速查

在仓库根目录打开 Windows PowerShell。首次拉取后用 `bun install` 安装依赖，没有 Bun 时也可用 `npm.cmd install --no-package-lock`。日常预览运行 `npm.cmd run dev -- --host 127.0.0.1`，打开终端显示的 Local 地址，保存文件即可看到更新。按 `Ctrl+C` 停止预览。

## 写一篇博客

新建 `src/content/blog/cache-notes/index.md`，目录名决定文章地址 `/blog/cache-notes`。

```markdown
---
title: "Cache Lab 笔记"
description: "用矩阵转置分析缓存冲突。"
publishDate: "2026-12-17"
draft: true
---

## 为什么会发生冲突？

正文从这里开始。
```

- 前三项必填，标题最多 60 字，摘要最多 160 字。日期换成实际发布日期，可加 `tags: [ICS, Note]`。
- 插图和 `index.md` 放在同一目录，正文写 `![缓存结构](./diagram.png)`。共用图片放在 `public/images/`，引用时写 `/images/文件名.png`。
- `draft: true` 只在开发预览中显示。发布前删掉这一行，文章会自动进入博客列表和 RSS。推送到公开仓库后，草稿源码仍然可见。

**加入首页精选**时，在[首页](src/pages/index.astro)的 `notes` 数组里按展示顺序插入 `'cache-notes'`。再到[翻译文件](src/i18n/index.ts)中为三种语言分别填写标题，例如 `'home.notes.cache-notes': 'Cache Lab'`。需要副标题时再加 `'home.notes.cache-notes.detail': '缓存冲突'`。日期从文章读取。

## 更新个人资料

[翻译文件](src/i18n/index.ts) 里有 `en`、`zh`、`es` 三份词典。改文案时搜索对应的键，三处一起更新。

| 要改的内容 | 编辑位置 |
| --- | --- |
| 署名、站点标题 | [站点配置](src/site.config.ts) 的 `theme.author`、`theme.title`。首页标签页标题另看词典的 `home.title` |
| 院校、个人简介 | 首页用 `home.affiliation`、`home.bio`，About 用 `about.intro1`。同步检查首页的 `meta.description` 和分享图 `public/images/coderdiao.png` |
| 研究方向 | 首页用 `home.research` 和 `home.research.more`，About 用 `about.research.line` 和 `about.research.more` |
| 教育经历、技术栈 | [About](src/pages/about/index.astro) 的 `education` 和 `skills`。教育条目省略 `end` 表示至今，`key` 对应主行文字，`key` 后加 `.detail` 对应第二行 |
| 邮箱、GitHub | 首页和 About 共用 [ProfileLinks.astro](src/components/ProfileLinks.astro)。页脚的 GitHub 链接在 `theme.footer.social` |

## 检查并发布

运行 `npm.cmd run build` 做检查和构建。用 `npm.cmd run preview -- --host 127.0.0.1` 预览构建结果，核对三种语言、文章图片和站内搜索。

以下示例假设当前在 `main`，只发布上面的文章。若添加了插图或改了首页、词典，也要用 `git add -- 文件路径` 暂存对应文件。提交前确认暂存列表里只有要发布的改动。

```powershell
git status --short --branch
git add -- src/content/blog/cache-notes/index.md
git diff --cached --stat
git commit -m "Add Cache Lab notes"
git push origin main
```

推送后在 [GitHub Actions](https://github.com/CDD-2333/CDD-2333.github.io/actions/workflows/deploy.yml) 查看进度。等 `deploy` 成功后打开 [线上主页](https://www.coderdiao.cn/) 核对即可，无需提交 `dist/`。
