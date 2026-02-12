# 上传项目到 GitHub 的步骤

## 前提条件

1. 确保已安装 Git
   ```bash
   git --version
   ```

2. 如果没有安装 Git，可以通过以下方式安装：
   - macOS: `brew install git` 或从 https://git-scm.com/ 下载

3. 确保已注册 GitHub 账号

## 步骤 1: 初始化本地 Git 仓库

在终端中，进入项目目录：

```bash
cd "/Volumes/Anya硬盘/vibe coding/线上图书馆"
```

初始化 Git 仓库：

```bash
git init
```

## 步骤 2: 配置 Git（如果还没配置）

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱@example.com"
```

## 步骤 3: 添加文件到 Git

```bash
# 添加所有文件
git add .

# 查看将要提交的文件
git status
```

## 步骤 4: 创建初始提交

```bash
git commit -m "Initial commit: 线上个人图书馆项目"
```

## 步骤 5: 在 GitHub 上创建新仓库

1. 登录 GitHub (https://github.com)
2. 点击右上角的 "+" 号，选择 "New repository"
3. 填写仓库信息：
   - Repository name: `online-library` (或你喜欢的名字)
   - Description: `一个极简的个人图书管理系统`
   - 选择 Public 或 Private
   - **不要**勾选 "Initialize this repository with a README"（因为我们已经有了）
4. 点击 "Create repository"

## 步骤 6: 连接本地仓库到 GitHub

GitHub 创建仓库后会显示命令，复制并执行：

```bash
# 添加远程仓库（将 YOUR_USERNAME 替换为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/online-library.git

# 或者使用 SSH（如果已配置 SSH key）
# git remote add origin git@github.com:YOUR_USERNAME/online-library.git
```

## 步骤 7: 推送代码到 GitHub

```bash
# 推送代码到 main 分支
git branch -M main
git push -u origin main
```

如果提示输入用户名和密码：
- 用户名：你的 GitHub 用户名
- 密码：使用 Personal Access Token（不是 GitHub 密码）
  - 如果还没有 Token，去 GitHub Settings > Developer settings > Personal access tokens > Tokens (classic) 创建

## 步骤 8: 验证上传成功

刷新 GitHub 仓库页面，应该能看到所有文件都已上传。

## 后续更新代码

如果之后修改了代码，使用以下命令更新：

```bash
git add .
git commit -m "描述你的更改"
git push
```

## 常见问题

### 问题 1: 权限被拒绝
- 确保已配置 SSH key 或使用 Personal Access Token

### 问题 2: 文件太大
- 确保 `.gitignore` 已正确配置，排除 `node_modules` 等大文件

### 问题 3: 分支名称
- 如果 GitHub 默认分支是 `master`，使用：`git branch -M master`

## 部署到 GitHub Pages（可选）

如果你想将网站部署到 GitHub Pages：

1. 在项目根目录创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm install
        
      - name: Build
        run: npm run build
        
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

2. 在 GitHub 仓库设置中启用 GitHub Pages
3. 选择 `gh-pages` 分支作为源
