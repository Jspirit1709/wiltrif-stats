@echo off
rem Keeps wiltrif-push running: restarts it within 5 seconds if it stops (scheduled task WiltrifPush-Server).
rem Installed on HomeServer as C:\Sites\wiltrif-push-data\run-server.cmd.
:loop
"C:\Sites\wiltrif-push-data\wiltrif-push.exe" serve -data C:\Sites\wiltrif-push-data -addr 127.0.0.1:8092
timeout /t 5 /nobreak >nul
goto loop
