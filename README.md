# 史志康的学术主页

主页由静态 HTML、CSS 和 JavaScript 组成。双击仓库根目录的 `index.html` 即可在浏览器预览。默认显示英文，首次访问时配色随系统设置。右上角可切换语言和配色，浏览器允许本地存储时会记住选择。

## 维护个人资料

用文本编辑器打开 `data/site-data.js`。文件开头有中英双语说明。保存后刷新网页即可看到修改。

- **姓名与简介**　编辑 `profile.name`、`role`、`affiliation` 和 `bio` 等字段。双语文本写在 `en` 和 `zh` 中。简介可用 `**文字**` 加粗，用 `\n\n` 分段。
- **头像**　将照片放入 `assets/avatar/`（目录不存在时可新建），将 `profile.avatar` 设为 `"assets/avatar/photo.jpg"`。路径相对于首页，请保留实际文件扩展名和大小写。留空或图片加载失败时会显示 ZS 立体场景图。
- **联系方式**　在 `profile.links.googleScholar`、`orcid`、`twitter` 填入完整个人主页地址。简历放在例如 `assets/cv.pdf`，再将 `profile.links.cvPdf` 改为对应路径。空字符串会隐藏相应按钮。
- **研究方向**　编辑 `interests` 中的双语标题和一句话介绍。`route`、`layers` 和 `graph` 分别对应导航路线、图层和节点图标。
- **论文**　将新预览图放入 `assets/papers/`，复制 `publications` 中的一条记录并插入数组开头。按论文原文填写标题和作者顺序，更新年份、arXiv 编号、双语投稿状态、摘要、链接及唯一的 `citationKey`。BibTeX 根据记录生成。本人姓名自动加粗并加下划线；`role` 可省略。筛选器自动收集所有论文的 `tags`。
- **论文视频**　将 `links.video` 设为 `assets/videos/` 下的 `.mp4` 或 `.webm` 路径，即可在页内弹窗播放。分享 `/#video=shi2026memx` 可直接打开 Mem-X 播放器，其他论文使用各自的 `citationKey`。外部视频页面（如 INHerit-SG 的 `#teaser-video`）作为普通链接打开。
- **教育、动态与可选栏目**　维护 `education` 和 `news`，按时间从新到旧排列。可在 `honors`、`services` 中加入含 `date` 和双语 `title` 的记录，格式见数据文件顶部。数组为空时对应栏目自动隐藏。

## 检查与发布

可直接在本地打开两个论文缩略图、展开 BibTeX、切换语言和主题。若安装了 Node.js，还可在仓库根目录执行语法检查。

```sh
node --check data/site-data.js
node --check scripts/main.js
```

1. 将首页、数据、样式、脚本、图片、视频及根目录的 `.nojekyll` 一起提交并推送到 `Zhikang-Shi/zhikang-shi.github.io` 的 `main` 分支。
2. 在 GitHub 仓库的 **Settings → Pages** 中，将 **Source** 设为 **Deploy from a branch**，选择 **main** 和 **/(root)**，点击 **Save**。[GitHub 官方发布说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. 等待仓库 **Actions** 中的 Pages 部署完成，然后访问[个人主页](https://zhikang-shi.github.io)。以后将更新推送到同一分支即可重新部署。
