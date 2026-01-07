@echo off
cd /d "%~dp0"
echo 正在启动 EnviroScan Dynamics 网站...
echo.
echo 请在浏览器中打开: http://localhost:4173
echo.
echo 按 Ctrl+C 可以停止服务器
echo.
npm run preview
pause
