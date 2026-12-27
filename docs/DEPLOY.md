# 部署、回滚、域名

## 流水线

```
本地改代码
    ↓ git push origin main
GitHub (xinya0liu/andyautoacregas-site)
    ↓ webhook 触发
Vercel 自动构建（~1-2 分钟）
    ↓
www.andyautoacregas.com.au   ← 新版本上线
```

**不需要**手动跑 `vercel --prod` 或在 Vercel 后台点任何按钮。GitHub 集成在
第一次部署时已经建好了。

## 当前状态

- **正式域名**：<https://www.andyautoacregas.com.au>（2026-12-28 核实：由 Vercel 提供服务）
- **不带 www**：`andyautoacregas.com.au` 会 308 跳转到 `www`
- **DNS**：nameserver 是 `ns1.vercel-dns.com` / `ns2.vercel-dns.com`，所有记录在 Vercel 管理
- **Vercel 自带域名**：<https://andyautoacregas-site.vercel.app>
- **Vercel 项目**：`xinyaliuau-8060s-projects/andyautoacregas-site`
- **Dashboard**：<https://vercel.com/xinyaliuau-8060s-projects/andyautoacregas-site>

## 看部署状态

### 命令行

```bash
vercel ls
```

显示最近几次部署。`● Ready` = 成功，`● Error` = 失败。

想看某次部署的详细日志：

```bash
vercel inspect <deployment-url>
vercel logs <deployment-url>
```

### Dashboard

<https://vercel.com/xinyaliuau-8060s-projects/andyautoacregas-site/deployments>

每一行是一次 commit 的部署。点进去能看构建日志。

## 确认线上是最新代码

有时候 `git push` 了但线上好像还是旧的，可能是：

1. **浏览器缓存**：按 Cmd+Shift+R 强刷
2. **部署还没跑完**：`vercel ls` 看最新那行是不是 `Ready`
3. **Vercel 没收到 webhook**（罕见）：`git commit --allow-empty -m "Redeploy"
   && git push` 手动触发

## 回滚

### 回滚到上一个版本（Dashboard）

1. 打开 Vercel Dashboard → Deployments
2. 找到你想回到的那次（Ready 状态）
3. 右边 `...` 菜单 → **Promote to Production**
4. 30 秒内该版本成为新的生产版本

### 回滚（命令行）

```bash
vercel ls                               # 找到想回退到的 deployment URL
vercel promote <那个 URL>
```

### Git 回滚（更彻底）

如果想让整个 `main` 分支回到某次 commit：

```bash
git log --oneline              # 找到那个 commit 的 hash
git revert HEAD                # 撤销最后一次 commit（保留历史）
# 或者
git reset --hard <hash>         # 硬回退（破坏性，要确认）
git push --force origin main    # ⚠️ 强推主分支，上一步 reset 过才用
```

> ⚠️ `--force` 要小心。只在你**确定**没人正在同一分支上工作时用。
> 通常 `git revert` 更安全，它是加一个"撤销 commit"而不是改写历史。

## 域名 `andyautoacregas.com.au`

域名已经从 Netlify 迁到 Vercel，nameserver 也交给了 Vercel，不需要再迁移。

- **改 DNS 记录**：在 Vercel Dashboard → Domains → `andyautoacregas.com.au`。
  在 Netlify 或注册商那里改记录不会生效。
- **SSL 证书**：Vercel 自动签发和续期。
- **不要删**根域名上的 `google-site-verification` TXT 记录，Google Search Console 靠它验证域名。
- 目前没有 MX 记录，也就是说这个域名收不了邮件。以后要开 `@andyautoacregas.com.au`
  邮箱，先在 Vercel 加 MX 记录。

### 验证域名指向

```bash
dig +short NS andyautoacregas.com.au               # ns1.vercel-dns.com. / ns2.vercel-dns.com.
curl -sI https://andyautoacregas.com.au | head -5  # 308，location 是 www，server: Vercel
curl -sI https://www.andyautoacregas.com.au | head -5  # 200，server: Vercel
```

A 记录的 IP 由 Vercel 分配，可能会变，以 nameserver 和 `server: Vercel` 为准。

### 旧的 Netlify 站

域名已不经过 Netlify。原站在 Netlify 后台是否还在运行**尚未确认**（需要登录 Netlify 查看）。
下架前先确认那边没有别的东西在用。

### 代码里的域名

`app/layout.tsx` 和 `lib/schema.ts` 顶部的 `SITE_URL` 已是 `https://andyautoacregas.com.au`。

## 紧急情况

### 生产站打不开 500 / 白屏

1. `vercel ls` 看最新 deployment 状态
2. 如果 Ready 但确实 500：`vercel logs <url>` 看 runtime 日志
3. 应急：在 Dashboard 回滚到上一个 Ready 的 Production deployment（见上文）
4. 回滚完再排查 commit 问题

### 部署一直卡在 Building

通常是依赖安装慢或 Vercel region 故障。

- 等 5 分钟再看
- `vercel logs <building-url>` 看构建日志
- Dashboard 右上角可以 Cancel + Redeploy

### Vercel 账号登录过期

```bash
vercel logout
vercel login
```

浏览器 OAuth 一次就好。

## 环境变量

目前**没有任何环境变量**。整站纯静态，不读取 secrets。

以后如果加（比如要存第三方 API key），命令：

```bash
vercel env add KEY_NAME              # 交互式，会问 Production/Preview/Development
vercel env ls                        # 列出所有
vercel env pull                      # 拉下来生成本地 .env.local
```

## 费用

目前在 Vercel **Hobby 免费层**。限制：
- 100 GB 流量/月（远超一个本地服务生意的访问量）
- 100 小时构建时间/月（每次构建 20-30 秒）
- 无自定义团队（个人账号就行）

一旦超限 Vercel 会邮件提醒，不会直接断服务。这个站不会达到任何上限。
