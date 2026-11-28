# 清净道论 · 一本就够

在线阅读：https://letsestel.github.io/visuddhimagga/

觉音《清净道论》二十三章的入门解读。这个文件夹就是完整的网站，不需要构建，直接托管即可。

## 文件

| 文件 | 作用 |
|---|---|
| `index.html` | 全书与阅读界面（单页，按章节切换） |
| `404.html` | 与 `index.html` 相同，避免错误链接落到空白页 |
| `manifest.webmanifest`、`icon-*.png`、`apple-touch-icon.png` | 让手机可以“添加到主屏幕” |
| `sw.js` | 第一次打开后缓存全书，没有网络时也能读 |
| `清净道论.pdf`、`清净道论.md` | 离线版本 |
| `.nojekyll` | 让 GitHub Pages 原样发布这些文件 |

## 用 GitHub Pages 托管

1. 在 GitHub 新建一个仓库，把这个文件夹里的所有文件（包括 `.nojekyll`）上传到仓库根目录。
2. 进入仓库的 Settings → Pages，Source 选 “Deploy from a branch”，分支选 `main`，目录选 `/ (root)`，保存。
3. 一两分钟后，网站会出现在 `https://<用户名>.github.io/<仓库名>/`。

注意：

- 免费账号只能从**公开**仓库发布 Pages。仓库设为私有，需要 GitHub Pro 或更高的付费方案。
- 即使仓库是私有的，发布出来的网站本身仍然是**公开**的，任何知道网址的人都能打开。只有 GitHub Enterprise Cloud 支持“只有仓库成员能看”的私密站点。

## 如果网站本身也要私密

可以把仓库保持私有，改用 Cloudflare Pages 连接这个仓库发布，再用 Cloudflare Access（Zero Trust）限制只有指定邮箱能打开。这两项对个人使用有免费额度。

## 更新内容

内容来自同一份书稿，重新生成后，用新的文件覆盖仓库里的旧文件即可。`sw.js` 里的 `CACHE` 版本号（`vism-v1`）在每次更新时改成新的值（例如 `vism-v2`），读者下次打开时就会拿到新版本。
