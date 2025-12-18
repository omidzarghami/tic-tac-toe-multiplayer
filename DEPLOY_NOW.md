# 🚀 Deploy فوری - گام به گام

## مرحله 1: ساخت Repository روی GitHub (فقط یک بار)

### روش 1: از طریق مرورگر
1. برو به: https://github.com/new
2. Repository name: `tic-tac-toe-multiplayer` (یا هر نام دیگری)
3. Public یا Private انتخاب کن
4. **توجه**: ✅ و ❌ گزینه‌ها را تیک نزن (README, .gitignore, license)
5. روی **"Create repository"** کلیک کن
6. URL را کپی کن (مثلاً: `https://github.com/YOUR_USERNAME/tic-tac-toe-multiplayer.git`)

### روش 2: از طریق GitHub CLI (اگر نصب داری)
```bash
gh repo create tic-tac-toe-multiplayer --public --source=. --remote=origin --push
```

## مرحله 2: Push به GitHub

### روش A: استفاده از Script (پیشنهادی)
بعد از ساخت Repository، این دستور را اجرا کن:
```powershell
.\setup-github.ps1 -RepoUrl "https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
```

### روش B: دستورات دستی
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## مرحله 3: Deploy روی Railway

1. **برو به Railway**: https://railway.app
2. **Login با GitHub** (اگر هنوز نکردی)
3. **"New Project"** → **"Deploy from GitHub repo"**
4. Repository خودت را انتخاب کن
5. Railway خودکار Deploy می‌کند! ⚡

### تنظیمات Railway:
- **Start Command**: `node socket-server.js` (خودکار تشخیص می‌دهد)
- **Variables**: 
  - `ALLOWED_ORIGINS` را اضافه کن (بعداً با URL Vercel تنظیم می‌کنیم)

6. **URL Socket.io Server را کپی کن** (مثلاً: `https://xxx.up.railway.app`)

## مرحله 4: Deploy Next.js روی Vercel

1. **برو به Vercel**: https://vercel.com
2. **"Add New Project"**
3. Repository را انتخاب کن
4. **Environment Variables**:
   - Key: `NEXT_PUBLIC_SOCKET_URL`
   - Value: URL Railway که کپی کردی
5. **Deploy** کن

6. **URL Vercel را کپی کن** (مثلاً: `https://xxx.vercel.app`)

## مرحله 5: تنظیم CORS

1. به Railway برگرد
2. Settings → Variables
3. `ALLOWED_ORIGINS` را به URL Vercel تغییر بده
4. Railway خودکار Restart می‌کند

## ✅ تمام!

بازی Online است! 🎮

---

**نکته**: اگر خطای Authentication داری:
- برای HTTPS: از Personal Access Token استفاده کن
- یا از SSH استفاده کن: `git@github.com:USERNAME/REPO.git`

