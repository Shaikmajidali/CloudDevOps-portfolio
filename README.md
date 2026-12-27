# Cloud & DevOps portfolio
Needs Node 22+.
1. `npm install`
2. Copy `.env.example` to `.env` and add a Gmail app password (leave the file out to disable sending).
3. `npm run build && npm start`, then open http://localhost:5000
For development, run `npm start` and `npm run dev` in two terminals.

Deploy (Render or similar): build `npm install && npm run build`, start `npm start`, set SMTP_USER and SMTP_PASS. GitHub Pages cannot run the form backend. Some free hosts block SMTP, so send a test message after deploying.

Edit content in `src/data.js`.
