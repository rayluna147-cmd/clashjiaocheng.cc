@echo off
chcp 65001 >nul
echo Clash 教程网 IndexNow Dry-Run 检查...
node scripts\indexnow\submit-indexnow.mjs --dry-run %*
pause
