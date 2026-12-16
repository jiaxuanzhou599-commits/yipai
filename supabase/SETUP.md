# 一拍记账 · 账号系统设置（Supabase，免费版就够）

全程在网页上点，大约 10 分钟。

1. 打开 https://supabase.com ，用 GitHub 登录 → **New project**
   - Name：`yipai`；Region：选 **Central EU (Frankfurt)** 或 **West EU (Paris)**（离西班牙近）
   - Database password：自己设一个，自己记住，**不用发给 Claude**
2. 左边 **SQL Editor** → New query → 把 `schema.sql` 全部粘进去 → **Run**（看到 Success 就行）
3. 左边 **Authentication**
   - Sign In / Providers → Email：把 **Confirm email** 关掉（注册完直接能用；想要邮箱确认也可以开着）
   - URL Configuration → Site URL 填 `https://jiaxuanzhou599-commits.github.io/yipai/`
4. 左边 **Edge Functions** → Deploy a new function → **Via Editor**
   - 名字填 `ai`，把 `functions/ai/index.ts` 全部粘进去 → Deploy
   - 进这个函数的 Details/Settings，把 **Verify JWT** 关掉（函数自己会检查有没有登录）
   - Edge Functions → **Secrets** → Add：名字 `DEEPSEEK_API_KEY`，值填你的 DeepSeek 密钥（只填在这里，不要发给任何人）
5. 左边 **Project Settings → API Keys**（或首页的 Connect），复制两样发给 Claude：
   - **Project URL**（像 `https://xxxx.supabase.co`）
   - **Publishable key**（`sb_publishable_…`，旧项目叫 anon key）
   这两样本来就是公开放在 App 里的，可以发。**secret / service_role key 不要发。**

## 好友 · 欲望池 · 两人心愿（2026-12-16 新增）

6. **SQL Editor** → New query → 把 `social.sql` 全部粘进去 → **Run**。
   这一步建好友码、好友关系和「给好友看的摘要」三张表。别人只能看到你的昵称、欲望消费卡片（可以单笔隐藏）、和 TA 一起的心愿，看不到你的账本。

## 商家 logo（2026-12-16 新增）

7. **SQL Editor** → New query → 把 `logos.sql` 全部粘进去 → **Run**。（建 logo 缓存表和公开图片桶 `logos`）
8. **Edge Functions** → Deploy a new function → **Via Editor**
   - 名字填 `logo`，把 `functions/logo/index.ts` 全部粘进去 → Deploy
   - 同样把 **Verify JWT** 关掉
   - 不用再加密钥：它用的 `DEEPSEEK_API_KEY` 就是上面第 4 步那个
9. **SQL Editor** → New query → 把 `feedback.sql` 全部粘进去 → **Run**。（「设置 → 反馈与报错」提交的内容存到 `feedback` 表，在 Table Editor 里看）
