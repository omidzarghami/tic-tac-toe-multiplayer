# راهنمای کامل Deploy روی Railway - گام به گام

## مرحله 1: آماده‌سازی Git Repository

```bash
# Initialize Git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Tic Tac Toe Multiplayer"

# اضافه کردن Remote (بعد از ساخت Repository روی GitHub)
git remote add origin YOUR_GITHUB_REPO_URL
git branch -M main
git push -u origin main
```

## مرحله 2: ساخت Repository روی GitHub

1. به [github.com](https://github.com) برو
2. روی **"New"** کلیک کن
3. نام Repository را وارد کن (مثلاً: `tic-tac-toe-multiplayer`)
4. **Public** یا **Private** انتخاب کن
5. روی **"Create repository"** کلیک کن
6. دستورات نشان داده شده را اجرا کن (یا از مرحله 1 استفاده کن)

## مرحله 3: Deploy Socket.io Server روی Railway

### مرحله 3.1: ثبت‌نام و ساخت پروژه

1. به [railway.app](https://railway.app) برو
2. روی **"Login"** کلیک کن
3. با **GitHub** وارد شو (این کار Railway را به GitHub متصل می‌کند)
4. بعد از ورود، روی **"New Project"** کلیک کن
5. **"Deploy from GitHub repo"** را انتخاب کن

### مرحله 3.2: انتخاب Repository

1. Repository خودت را پیدا کن و انتخاب کن
2. Railway به صورت خودکار پروژه را تشخیص می‌دهد

### مرحله 3.3: تنظیمات Deployment

1. در صفحه Settings، بخش **"Root Directory"** را بررسی کن:
   - اگر همه چیز در root است، خالی بگذار
   - اگر در فولدر جداگانه است، مسیر را مشخص کن

2. در بخش **"Start Command"**، این را وارد کن:
   ```
   node socket-server.js
   ```

3. در بخش **"Variables"** (Environment Variables)، این متغیرها را اضافه کن:
   - `PORT` = `3001` (یا Railway خودش تنظیم می‌کند)
   - `ALLOWED_ORIGINS` = بعداً اضافه می‌کنیم (بعد از Deploy Vercel)

### مرحله 3.4: Deploy

1. Railway به صورت خودکار شروع به Build می‌کند
2. بعد از Build موفق، سرور روی یک URL مثل `https://your-app.up.railway.app` در دسترس است
3. این URL را کپی کن - این آدرس Socket.io Server شماست! 🔥

### مرحله 3.5: تست Socket.io Server

1. به URL سرور برو + `/health`
   - مثلاً: `https://your-app.up.railway.app/health`
2. باید این را ببینی:
   ```json
   {"status":"ok","timestamp":"..."}
   ```

## مرحله 4: Deploy Next.js روی Vercel

### مرحله 4.1: ساخت پروژه در Vercel

1. به [vercel.com](https://vercel.com) برو
2. با **GitHub** وارد شو
3. روی **"Add New Project"** کلیک کن
4. Repository خودت را انتخاب کن

### مرحله 4.2: تنظیمات Vercel

1. **Framework Preset**: Next.js (خودکار تشخیص داده می‌شود)
2. **Root Directory**: `/` (خالی بگذار)
3. در بخش **Environment Variables**:
   - Key: `NEXT_PUBLIC_SOCKET_URL`
   - Value: URL سرور Railway که کپی کردی (مثلاً: `https://your-app.up.railway.app`)
4. روی **"Deploy"** کلیک کن

### مرحله 4.3: دریافت URL Vercel

1. بعد از Deploy موفق، یک URL مثل `https://your-app.vercel.app` دریافت می‌کنی
2. این URL را کپی کن

## مرحله 5: تنظیم CORS در Railway

1. به پروژه Railway برگرد
2. به بخش **Variables** برو
3. متغیر `ALLOWED_ORIGINS` را پیدا کن یا اضافه کن
4. مقدار را به URL Vercel تغییر بده:
   ```
   https://your-app.vercel.app
   ```
   یا اگر چند domain داری:
   ```
   https://your-app.vercel.app,https://www.your-app.vercel.app
   ```
5. Railway به صورت خودکار سرور را Restart می‌کند

## مرحله 6: تست کامل

1. به URL Vercel برو (مثلاً: `https://your-app.vercel.app`)
2. یک Room بساز
3. Console مرورگر را باز کن (F12)
4. بررسی کن که:
   - Socket.io وصل شده باشد (در Console ببین: "Connected to server")
   - هیچ خطای CORS نباشد
   - بازی به درستی کار کند

## Troubleshooting

### مشکل: Socket.io وصل نمی‌شود
✅ بررسی کن که `NEXT_PUBLIC_SOCKET_URL` در Vercel درست تنظیم شده باشد

### مشکل: CORS Error
✅ بررسی کن که `ALLOWED_ORIGINS` در Railway شامل URL Vercel باشد
✅ بعد از تغییر `ALLOWED_ORIGINS`، چند ثانیه صبر کن تا Railway Restart شود

### مشکل: 404 در Socket.io
✅ بررسی کن که Railway در حال اجرا باشد
✅ به `/health` endpoint برو و بررسی کن که سرور در حال اجرا است

## هزینه

- ✅ Railway: **رایگان** (با محدودیت ماهانه)
- ✅ Vercel: **رایگان** (برای پروژه‌های شخصی)

## لینک‌های مفید

- Railway Dashboard: https://railway.app/dashboard
- Vercel Dashboard: https://vercel.com/dashboard
- Railway Docs: https://docs.railway.app

