# Socket.io Server - راهنمای Deploy

این فایل برای Deploy سرور Socket.io به صورت جداگانه استفاده می‌شود.

## نصب Dependencies

برای Railway/Render، می‌توانید از یکی از این روش‌ها استفاده کنید:

### روش 1: استفاده از package.json اصلی
اگر `socket-server.js` را در root پروژه قرار داده‌اید، dependencies از `package.json` اصلی استفاده می‌شود.

### روش 2: استفاده از socket-server-package.json
اگر می‌خواهید فقط سرور Socket.io را Deploy کنید:

1. `socket-server-package.json` را به `package.json` تغییر نام دهید
2. Dependencies را نصب کنید: `npm install`
3. سرور را اجرا کنید: `node socket-server.js`

## متغیرهای محیطی

- `PORT`: پورت سرور (پیش‌فرض: 3001)
- `ALLOWED_ORIGINS`: URLهای مجاز برای CORS (با کاما جدا شود)
  - مثال: `https://your-app.vercel.app,https://www.your-app.vercel.app`

## تست محلی

```bash
# نصب dependencies
npm install

# اجرای سرور
node socket-server.js
```

سرور روی `http://localhost:3001` اجرا می‌شود.

## Health Check

سرور یک endpoint برای بررسی سلامت دارد:
```
GET /health
```

بازگشت: `{"status":"ok","timestamp":"..."}`

