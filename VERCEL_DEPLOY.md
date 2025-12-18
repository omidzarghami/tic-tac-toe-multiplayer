# راهنمای سریع Deploy روی Vercel

## مرحله 1: Deploy Socket.io Server

### روی Railway (پیشنهادی - رایگان):

1. برو به [railway.app](https://railway.app)
2. ثبت‌نام کن و یک پروژه جدید بساز
3. "New" → "GitHub Repo" را انتخاب کن
4. Repository خودت را انتخاب کن
5. در تنظیمات:
   - **Root Directory**: `/` (یا اگر فولدر جداگانه ساختید، مسیر آن)
   - **Start Command**: `node socket-server.js`
6. متغیرهای محیطی اضافه کن:
   - `PORT` = `3001`
   - `ALLOWED_ORIGINS` = URL پروژه Vercel (بعد از deploy می‌آید)
7. URL سرور را کپی کن (مثلاً: `https://your-app.up.railway.app`)

### روی Render (گزینه دیگر - رایگان):

1. برو به [render.com](https://render.com)
2. ثبت‌نام کن
3. "New" → "Web Service"
4. Repository را متصل کن
5. تنظیمات:
   - **Build Command**: `npm install` (یا اگر package.json جدا دارید)
   - **Start Command**: `node socket-server.js`
   - **Environment**: Node
6. متغیرهای محیطی اضافه کن:
   - `PORT`
   - `ALLOWED_ORIGINS`
7. URL سرور را کپی کن

## مرحله 2: Deploy Next.js روی Vercel

### روش ساده (از طریق GitHub):

1. **Push پروژه به GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy روی Vercel**:
   - برو به [vercel.com](https://vercel.com)
   - ثبت‌نام/ورود کن
   - "Add New Project" → Repository را انتخاب کن
   - Framework Preset: **Next.js** (خودکار تشخیص می‌دهد)
   - در بخش **Environment Variables**:
     - Key: `NEXT_PUBLIC_SOCKET_URL`
     - Value: URL سرور Socket.io که از Railway/Render کپی کردی
   - "Deploy" را کلیک کن

3. **بعد از Deploy**:
   - URL پروژه Vercel را کپی کن
   - برو به تنظیمات Socket.io Server روی Railway/Render
   - متغیر `ALLOWED_ORIGINS` را به URL Vercel تغییر بده
   - سرور Socket.io را Restart کن

## تست

1. پروژه Vercel را باز کن
2. یک Room بساز
3. Console مرورگر را باز کن (F12)
4. بررسی کن که:
   - Socket.io وصل شده باشد
   - هیچ خطای CORS نباشد

## نکات مهم

- ✅ `NEXT_PUBLIC_SOCKET_URL` باید در Vercel تنظیم شود
- ✅ `ALLOWED_ORIGINS` باید شامل URL Vercel باشد
- ✅ هر دو سرور باید HTTPS داشته باشند
- ✅ بعد از تغییر `ALLOWED_ORIGINS`، Socket.io Server را Restart کن

## ساختار فایل‌های Deploy

```
project/
├── socket-server.js          ← Deploy روی Railway/Render
├── socket-server-package.json
├── app/                      ← Deploy روی Vercel
├── components/
├── package.json              ← برای Vercel
└── vercel.json
```

## Troubleshooting

**خطا: Cannot connect to Socket.io**
→ بررسی کن که `NEXT_PUBLIC_SOCKET_URL` در Vercel تنظیم شده باشد

**خطا: CORS Error**
→ بررسی کن که `ALLOWED_ORIGINS` شامل URL Vercel باشد و سرور را Restart کن

**خطا: 404 در Socket.io**
→ بررسی کن که سرور Socket.io روی Railway/Render در حال اجرا باشد

