@echo off
title LocalHub Tunisie - Launcher
echo =================================================================
echo   LocalHub Tunisie - Demarrage Rapide pour la Soutenance
echo =================================================================
echo.
echo 1. Lancement des 7 Microservices + API Gateway (:8080)...
start "LocalHub - Microservices Backend (:8080)" cmd /k "npm run dev:all"

echo Patientez 3 secondes...
timeout /t 3 /nobreak >nul

echo 2. Lancement du Frontend React Vite (:5173)...
start "LocalHub - Frontend React (:5173)" cmd /k "npm run dev:frontend"

echo.
echo =================================================================
echo   Les 2 terminaux sont ouverts :
echo   - Backend : http://localhost:8080/health
echo   - Frontend : http://localhost:5173
echo =================================================================
echo Appuyez sur une touche pour fermer ce lanceur (les serveurs restent actifs).
pause >nul
