# Cleverbuck form server

Receives the Contact and Quote forms, emails them to the team and sends the visitor an acknowledgement.
It also serves the built website, so one address covers the site and the forms.

1. Copy `.env.example` to `.env` and fill in the SMTP mailbox and `MAIL_TO`.
2. Run:

```powershell
npm run build
npm run server     # http://localhost:8789
```

To check without sending anything, set `MAIL_DRY_RUN=true`; emails are printed in the console.
If the website is published elsewhere, set `CORS_ORIGINS` here and the server address in `src/config.ts`.
