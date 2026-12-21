# wiltrif-push

Sends the website's phone/browser alerts (Web Push) for Wiltrif on riftwise.gg.

- Runs on HomeServer as the `WiltrifPush-Server` scheduled task (LOCAL SERVICE), listening on `127.0.0.1:8092`.
- IIS forwards `https://riftwise.gg/api/push/*` (rule in `web/web.config`) and the old `https://lolworlds.com/riftwise/api/push/*`
  (`server/iis/lolworlds-wiltrif.web.config`) to it.
- Data folder `C:\Sites\wiltrif-push-data`: `vapid.json` (keys, never commit), `subs.json`, `sent.json`, `locales\`, `logs\push.log`.

Alerts: match live, 15 minutes before a match (followed teams only), and S-tier bangers on the 24/7 stream.
Texts come from the app's locale files: copy `src/i18n/locales/*.json` to `<data>\locales` whenever translations change.

```
go test ./...
go build -o wiltrif-push.exe .
wiltrif-push.exe serve  -data C:\Sites\wiltrif-push-data
wiltrif-push.exe stats  -data C:\Sites\wiltrif-push-data
wiltrif-push.exe sample -kind kickoff -team T1 -data C:\Sites\wiltrif-push-data
```
