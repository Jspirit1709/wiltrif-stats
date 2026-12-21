# wiltrif-sync

Optional accounts and cloud sync for Wiltrif (followed teams/players/leagues/regions, settings, revealed spoilers).
Ways in: username + password (Argon2id, recovery code instead of email), a sync code (no account details), and
Discord / Twitch sign-in when `oauth.json` has their app ids and secrets. No email, no IP addresses stored.

- HomeServer: source `C:\Sites\wiltrif-sync`, data `C:\Sites\wiltrif-sync-data` (`accounts\`, `data\`, `sessions.json`,
  `oauth.json`, `logs\sync.log`), scheduled task **WiltrifSync-Server** (LOCAL SERVICE, at startup) runs
  `run-server.cmd` -> `wiltrif-sync.exe serve` on `127.0.0.1:8094`. IIS (`web/web.config`, rule "Wiltrif Sync API")
  forwards `/wiltrif/api/sync/*`.
- Health: https://riftwise.gg/api/sync/health (also at the old https://lolworlds.com/riftwise/api/sync/health). Counts: `wiltrif-sync.exe stats -data C:\Sites\wiltrif-sync-data`.
- Build: `go test ./... ; go build -trimpath -o wiltrif-sync.exe .` (needs golang.org/x/crypto).
- Discord / Twitch: create an app, set its redirect address to
  `https://lolworlds.com/riftwise/api/sync/auth/discord/callback` (or `/twitch/callback`), then put
  `{"discord": {"clientId": "...", "clientSecret": "..."}, "twitch": {...}}` in `C:\Sites\wiltrif-sync-data\oauth.json`
  and restart the task. Never commit that file.
