# LocalHub Tunisie - PowerShell Launcher
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "  🚀 LocalHub Tunisie - Démarrage Rapide pour la Soutenance" -ForegroundColor Yellow
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "1. Démarrage des 7 Microservices + API Gateway (:8080)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev:all"

Start-Sleep -Seconds 3

Write-Host "2. Démarrage du Frontend React Vite (:5173)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev:frontend"

Write-Host ""
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "  ✅ Microservices & Frontend démarrés dans des terminaux dédiés !" -ForegroundColor Green
Write-Host "  🌐 Frontend : http://localhost:5173" -ForegroundColor White
Write-Host "  📡 Santé Passerelle : http://localhost:8080/health" -ForegroundColor White
Write-Host "=================================================================" -ForegroundColor Cyan
