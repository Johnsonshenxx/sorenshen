# 沈璨 · 个人作品集与扩展经历网站（GitHub Pages）

纯静态网站（HTML / CSS / JS，零构建依赖），用于承接 1 页主简历（腾讯体育 + 字节跳动 TikTok Shop）之外的 4 段产品与供应链实战经历（**小红书、滴滴货运、顺丰航空、海尔日日顺**），以及国家发明专利、SCI 论文、竞赛与教育背景。

## 文件结构

- `index.html`：网站主页面（响应式结构、语义化标签）
- `styles.css`：浅色/深色双主题样式与移动端适配
- `app.js`：主题切换、案例分类筛选、邮箱一键复制
- `.nojekyll`：禁用 GitHub Pages 默认 Jekyll 构建，加快部署速度

## 3 分钟部署到 GitHub Pages

### 方式一：主页域名（推荐，访问地址最简洁：`https://<你的GitHub用户名>.github.io`）

1. 在 GitHub 新建一个公开仓库，名称严格为：`<你的GitHub用户名>.github.io`
2. 在本地终端进入 `portfolio` 目录并推送代码：

```bash
cd "/Users/soren/Desktop/实习、简历/portfolio"
git init
git add .
git commit -m "init: personal portfolio site"
git branch -M main
git remote add origin https://github.com/<你的GitHub用户名>/<你的GitHub用户名>.github.io.git
git push -u origin main
```

3. 打开仓库 **Settings → Pages**，在 **Build and deployment** 中确认 Source 为 `Deploy from a branch`，Branch 选择 `main` / `/ (root)`，保存后等待约 1 分钟即可访问。

### 方式二：项目子路径（访问地址：`https://<你的GitHub用户名>.github.io/portfolio/`）

新建任意名称仓库（例如 `portfolio`），将本目录文件推送至 `main` 分支，在 **Settings → Pages** 开启 `main` 分支根目录部署即可。

## 建议写在 1 页简历上的引流文案

可在简历顶部联系方式旁，或实习经历末尾补充一行：

> **个人作品集（含小红书 / 滴滴 / 顺丰 / 海尔 4 段经历与发明专利详述）：** `https://<你的GitHub用户名>.github.io`
