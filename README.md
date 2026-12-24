# Cleverbuck Systems website

## Run it

```powershell
npm install
npm run build
npm run server     # website and forms on http://localhost:8789
```

`server/README.md` covers the mail settings.

## Publish (Google AI Studio front end, form server on your PC)

1. In AI Studio, import this GitHub repository (or pull the latest changes) and publish.
2. On your PC keep two things running:
   - `npm run server`
   - `ngrok http --url=hammock-rover-stabilize.ngrok-free.dev 8789`
3. In `.env` set `CORS_ORIGINS` to the published address (or `*`), then restart the server.

The published forms use the address in `src/config.ts`. If the server is not running, visitors are offered
Gmail, Outlook or copy instead. The same ngrok link can serve only one site's server at a time.
