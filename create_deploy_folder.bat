@echo off
echo Creating AnimeStream deployment folder...

REM Create the deployment folder on Desktop
mkdir "%USERPROFILE%\Desktop\animestream-deploy"
mkdir "%USERPROFILE%\Desktop\animestream-deploy\src"
mkdir "%USERPROFILE%\Desktop\animestream-deploy\src\components"
mkdir "%USERPROFILE%\Desktop\animestream-deploy\src\pages"
mkdir "%USERPROFILE%\Desktop\animestream-deploy\src\contexts"
mkdir "%USERPROFILE%\Desktop\animestream-deploy\src\hooks"
mkdir "%USERPROFILE%\Desktop\animestream-deploy\src\services"
mkdir "%USERPROFILE%\Desktop\animestream-deploy\public"

echo Folders created successfully!
echo.
echo Now copy these files manually:
echo.
echo FROM: C:\Users\DARIN GAME\Desktop\project
echo TO: %USERPROFILE%\Desktop\animestream-deploy
echo.
echo Copy these files:
echo - index.html
echo - package.json
echo - package-lock.json
echo - vite.config.ts
echo - tsconfig.json
echo - tailwind.config.js
echo - postcss.config.js
echo.
echo Copy src folder contents to the new src folder
echo.
echo Press any key to open both folders...
pause

REM Open both folders
explorer "C:\Users\DARIN GAME\Desktop\project"
explorer "%USERPROFILE%\Desktop\animestream-deploy"

echo Done! Now you can copy files between the folders.
