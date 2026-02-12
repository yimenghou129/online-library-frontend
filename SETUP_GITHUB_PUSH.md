# 让 Cursor / 终端自动推送到 GitHub（一次性配置）

当前在 Cursor 里执行 `git push` 会失败，因为需要你的 GitHub 身份验证。按下面**任选一种方式**做**一次**配置，之后我就可以帮你自动执行「提交并推送」到 GitHub。

---

## 方式一：用 Personal Access Token 配置远程地址（推荐）

1. **在 GitHub 生成 Token**
   - 打开：https://github.com/settings/tokens
   - 点击 **Generate new token** → **Generate new token (classic)**
   - Note 填：`cursor-push`（或任意名字）
   - 勾选 **repo**
   - 生成后**复制 Token**（只显示一次，格式类似 `ghp_xxxx`）

2. **在终端里执行（只做一次）**
   - 把下面命令里的 `你的Token` 换成你刚复制的 Token，再执行：

   ```bash
   cd "/Volumes/Anya硬盘/vibe coding/线上图书馆"
   git remote set-url origin https://yimenghou129@你的Token@github.com/yimenghou129/online-library-frontend.git
   ```

   **注意**：Token 不要发给别人，也不要贴到聊天里，只在你自己电脑的终端里输入即可。

3. **验证**
   - 在终端执行：`git push origin main`
   - 若不再提示输入用户名/密码且推送成功，说明配置正确。

之后在 Cursor 里让我「提交并推送到 GitHub」时，我执行的 `git push` 就会用这个地址，一般就能自动成功。

---

## 方式二：用 SSH 密钥（适合习惯用 SSH 的人）

1. **生成并添加 SSH 密钥到 GitHub**
   - 若从没配置过：在终端执行 `ssh-keygen -t ed25519 -C "你的邮箱"`，一路回车。
   - 把公钥（`~/.ssh/id_ed25519.pub` 内容）添加到 GitHub：  
     https://github.com/settings/keys → **New SSH key**。

2. **把远程改为 SSH 地址**
   ```bash
   cd "/Volumes/Anya硬盘/vibe coding/线上图书馆"
   git remote set-url origin git@github.com:yimenghou129/online-library-frontend.git
   ```

3. **测试**
   ```bash
   ssh -T git@github.com
   git push origin main
   ```

若你本机 SSH 已配置好，之后在 Cursor 里让我执行 `git push` 时，也有机会自动成功（取决于当前环境是否能用你的 SSH）。

---

## 方式三：用 GitHub Desktop 推送（不配置命令行的方式）

不配置上面两种也可以：

1. 我照常帮你在项目里 **`git add` + `git commit`**（提交到本地）。
2. 你打开 **GitHub Desktop**，选中这个仓库，点 **Push origin** 推到 GitHub。

这样「提交」自动、「推送」你点一下，也算半自动。

---

## 安全说明

- **方式一**：Token 会写在仓库的 `.git/config` 里，仅限你本机、不要提交到 Git、不要分享该文件。
- Token 权限只给 **repo** 即可，用完后可在 GitHub 设置里撤销或重生成。

配置好其中一种方式后，直接对我说「把更新提交并推送到 GitHub」或「在 GitHub 里更新一下」，我就会按你的习惯执行提交，并在可能的情况下执行 `git push`。
