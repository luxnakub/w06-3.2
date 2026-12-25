@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==== w06 : API ระบบใบลานักศึกษา (Next.js + MySQL) ====

set MYSQL=C:\xampp\mysql\bin\mysql.exe
if not exist "%MYSQL%" (
  echo [!] ไม่พบ XAMPP ที่ C:\xampp  ข้ามขั้นตอนสร้างตาราง
  goto install
)

echo [1/3] สร้างตาราง leave_requests ในฐานข้อมูล ws_db ...
"%MYSQL%" -uroot --default-character-set=utf8mb4 -e "CREATE DATABASE IF NOT EXISTS ws_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
if errorlevel 1 (
  echo [!] เชื่อมต่อ MySQL ไม่ได้ ให้กด Start ที่ MySQL ใน XAMPP Control Panel แล้วรันไฟล์นี้ใหม่
  pause
  exit /b 1
)
"%MYSQL%" -uroot --default-character-set=utf8mb4 ws_db < "database\leave_requests.sql"
echo      พร้อมใช้งาน

:install
echo [2/3] ติดตั้งแพ็กเกจ ...
call npm install
if errorlevel 1 (
  echo [!] ติดตั้งแพ็กเกจไม่สำเร็จ
  pause
  exit /b 1
)

echo [3/3] เปิดเซิร์ฟเวอร์ที่ http://localhost:3000  (ปิดหน้าต่างนี้เพื่อหยุด)
start "" cmd /c "timeout /t 8 >nul & start http://localhost:3000"
call npm run dev
pause
