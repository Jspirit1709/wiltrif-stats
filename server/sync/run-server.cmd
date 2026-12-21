@echo off
rem Keeps wiltrif-sync running: restarts it within 5 seconds if it stops (scheduled task WiltrifSync-Server).
rem Installed on HomeServer as C:\Sites\wiltrif-sync-data\run-server.cmd.
:loop
"C:\Sites\wiltrif-sync-data\wiltrif-sync.exe" serve -data C:\Sites\wiltrif-sync-data -addr 127.0.0.1:8094
timeout /t 5 /nobreak >nul
goto loop
