# Flight Recovery Application Starter

Write-Host "🚀 Starting Flight Recovery System..." -ForegroundColor Cyan

# Start Backend API
Write-Host "📦 Starting Backend API (FastAPI)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "python api.py" -WindowStyle Normal

# Start Mobile App (Expo)
Write-Host "📱 Starting Mobile App (Expo)..." -ForegroundColor Green
Set-Location mobile_app
npm run start
