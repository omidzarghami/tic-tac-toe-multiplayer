# Auto Deploy Script for Tic-Tac-Toe
# Usage: .\deploy-auto.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Tic-Tac-Toe Deploy Assistant" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Git status
Write-Host "Checking Git status..." -ForegroundColor Yellow
$gitStatus = git status --porcelain 2>$null
if ($gitStatus) {
    Write-Host "Uncommitted changes found. Committing..." -ForegroundColor Yellow
    git add .
    git commit -m "Update before deploy" -q
}

# Check branch
$currentBranch = git branch --show-current 2>$null
if ($currentBranch -ne "main") {
    Write-Host "Switching to main branch..." -ForegroundColor Green
    git branch -M main 2>$null
}

# Check remote
$remoteExists = git remote get-url origin 2>$null
if (-not $remoteExists) {
    Write-Host ""
    Write-Host "Please enter your GitHub Repository URL:" -ForegroundColor Cyan
    Write-Host "Example: https://github.com/omidzarghami/tic-tac-toe.git" -ForegroundColor Gray
    $repoUrl = Read-Host "Repository URL"
    
    if ($repoUrl) {
        Write-Host "Adding remote origin..." -ForegroundColor Green
        git remote add origin $repoUrl
        Write-Host ""
        Write-Host "Pushing to GitHub..." -ForegroundColor Green
        git push -u origin main
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host ""
            Write-Host "SUCCESS! Project pushed to GitHub!" -ForegroundColor Green
            Write-Host ""
            Write-Host "========================================" -ForegroundColor Cyan
            Write-Host "Next Steps:" -ForegroundColor Yellow
            Write-Host ""
            Write-Host "1. Go to Railway: https://railway.app" -ForegroundColor Cyan
            Write-Host "2. Login with GitHub" -ForegroundColor Cyan
            Write-Host "3. New Project -> Deploy from GitHub repo" -ForegroundColor Cyan
            Write-Host "4. Select your repository" -ForegroundColor Cyan
            Write-Host "5. Railway will auto-deploy!" -ForegroundColor Cyan
            Write-Host ""
            Write-Host "After Railway deploy, copy the Socket.io server URL" -ForegroundColor Cyan
            Write-Host "Then deploy to Vercel with that URL as NEXT_PUBLIC_SOCKET_URL" -ForegroundColor Cyan
            Write-Host "========================================" -ForegroundColor Cyan
        } else {
            Write-Host ""
            Write-Host "ERROR: Push failed!" -ForegroundColor Red
            Write-Host ""
            Write-Host "Solutions:" -ForegroundColor Yellow
            Write-Host "1. Make sure Repository exists on GitHub" -ForegroundColor Gray
            Write-Host "2. Use Personal Access Token for authentication" -ForegroundColor Gray
            Write-Host "3. Or use SSH: git@github.com:USERNAME/REPO.git" -ForegroundColor Gray
        }
    } else {
        Write-Host "ERROR: No URL provided!" -ForegroundColor Red
    }
} else {
    Write-Host "Remote 'origin' exists: $remoteExists" -ForegroundColor Green
    Write-Host ""
    Write-Host "Pushing to GitHub..." -ForegroundColor Green
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "SUCCESS! Project pushed to GitHub!" -ForegroundColor Green
    } else {
        Write-Host ""
        Write-Host "WARNING: Push failed. May need authentication." -ForegroundColor Yellow
    }
}

Write-Host ""
