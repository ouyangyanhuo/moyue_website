@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "PROJECT=moyue"
set "BRANCH=master"

set "WRANGLER=bunx wrangler@4"
where.exe npx.cmd >nul 2>&1 && set "WRANGLER=npx.cmd --yes wrangler@4"
if not exist "node_modules\astro\bin\astro.mjs" (
    where.exe bun.exe >nul 2>&1
    if errorlevel 1 (
        call npm.cmd install --no-package-lock || goto failed
    ) else (
        call bun install --frozen-lockfile || goto failed
    )
)

echo Building Moyue...
where.exe node.exe >nul 2>&1
if errorlevel 1 (
    call bun run build || goto failed
) else (
    node node_modules\astro\bin\astro.mjs build || goto failed
)

echo Deploying dist to Cloudflare Pages [%PROJECT% / %BRANCH%]...
call %WRANGLER% pages deploy dist --project-name="%PROJECT%" --branch="%BRANCH%" || goto failed
echo Upload complete. Check the deployment URL above.
pause
exit /b 0

:failed
echo Deployment failed. See the error above.
pause
exit /b 1
