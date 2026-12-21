@echo off
rem Keeps wiltrif-pages running: restarts it within 5 seconds if it stops (scheduled task WiltrifPages-Server).
rem Installed on HomeServer as C:\Sites\wiltrif-pages-data\run-server.cmd.
:loop
"C:\Sites\wiltrif-pages-data\wiltrif-pages.exe" -site C:\inetpub\riftwise.gg -stats C:\inetpub\wwwroot\wiltrif\stats -public https://riftwise.gg/ -addr 127.0.0.1:8093 -logs C:\Sites\wiltrif-pages-data\logs
timeout /t 5 /nobreak >nul
goto loop
