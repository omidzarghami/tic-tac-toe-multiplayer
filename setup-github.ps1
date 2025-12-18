# Script برای Push به GitHub
# استفاده: .\setup-github.ps1 -RepoUrl "https://github.com/username/repo.git"

param(
    [Parameter(Mandatory=$true)]
    [string]$RepoUrl
)

Write-Host "🚀 آماده‌سازی Push به GitHub..." -ForegroundColor Cyan

# بررسی اینکه آیا remote وجود دارد
$remoteExists = git remote get-url origin 2>$null
if ($remoteExists) {
    Write-Host "⚠️  Remote 'origin' از قبل وجود دارد. حذف می‌شود..." -ForegroundColor Yellow
    git remote remove origin
}

# اضافه کردن remote
Write-Host "➕ اضافه کردن remote origin..." -ForegroundColor Green
git remote add origin $RepoUrl

# تغییر branch به main
Write-Host "🔄 تغییر branch به main..." -ForegroundColor Green
git branch -M main

# Push به GitHub
Write-Host "📤 Push کردن به GitHub..." -ForegroundColor Green
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ موفق! پروژه به GitHub Push شد!" -ForegroundColor Green
    Write-Host "🔗 Repository: $RepoUrl" -ForegroundColor Cyan
} else {
    Write-Host "❌ خطا در Push. لطفاً بررسی کن:" -ForegroundColor Red
    Write-Host "   1. آیا Repository روی GitHub ساخته شده است؟" -ForegroundColor Yellow
    Write-Host "   2. آیا دسترسی به Repository داری؟" -ForegroundColor Yellow
    Write-Host "   3. آیا از Authentication استفاده کرده‌ای؟" -ForegroundColor Yellow
}

