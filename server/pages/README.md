# wiltrif-pages

Gives every Wiltrif stats page its own title, description, canonical address and link-preview tags
(Google, Discord, X...), and serves the sitemaps. The page itself is still the normal web app.

- Runs on HomeServer as the `WiltrifPages-Server` scheduled task (LOCAL SERVICE), on `127.0.0.1:8093`.
- IIS sends `/wiltrif/{player,team,tournament,match,champion,league}/<slug>`, `/wiltrif/stats[/<section>]` and
  `/wiltrif/sitemap*.xml` to it (rule "Wiltrif Stats Pages" in `web/web.config`).
- Reads the deployed `C:\inetpub\riftwise.gg\index.html` and the stats build (`C:\inetpub\wwwroot\wiltrif\stats`)
  (`stats/<version>/hub/seo/*.tsv`, `hub/alias.json`); re-reads both when they change.
- Unknown pages answer 404 (the app shows "not found"); old team names redirect to the current one.
- Standard library only.

```
go test ./...
go build -o wiltrif-pages.exe .
wiltrif-pages.exe -site C:\inetpub\riftwise.gg -stats C:\inetpub\wwwroot\wiltrif\stats -public https://riftwise.gg/ -addr 127.0.0.1:8093 -logs C:\Sites\wiltrif-pages-data\logs
```
Health: `http://127.0.0.1:8093/wiltrif/pages/health`.
