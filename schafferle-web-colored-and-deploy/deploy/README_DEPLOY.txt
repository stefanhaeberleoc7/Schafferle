SO GEHT'S AM EINFACHSTEN ONLINE

VARIANTE A: Vercel (1-Klick, kostenlos)
1) vercel.com → mit GitHub anmelden.
2) ZIP entpacken → Ordner als neues GitHub-Repo hochladen.
3) In Vercel: New Project → Repo wählen → Build: `vite build` · Output: `dist` → Deploy → URL ist fertig.

VARIANTE B: Ohne GitHub (Vercel CLI)
1) Terminal: npm install && npm run build
2) npm i -g vercel
3) vercel deploy --prebuilt

VARIANTE C: Netlify Drag & Drop
1) npm install && npm run build
2) https://app.netlify.com/drop → Ordner `dist` hineinziehen.
