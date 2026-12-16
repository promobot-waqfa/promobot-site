# PromoBot

نسخة تجريبية بسيطة: بوت ديسكورد فيه أمر سلاش واحد، وموقع عليه تسجيل دخول بديسكورد يعرض الاسم والصورة والرصيد.

## المكوّنات

- `index.html` — الموقع (GitHub Pages). زر تسجيل الدخول يروح للـWorker، والرصيد يقرأه من `/api/me`.
- `worker/src/index.js` — Cloudflare Worker واحد يقوم بثلاث شغلات:
  1. `POST /discord` — Interactions Endpoint للبوت (يتحقق من توقيع ديسكورد Ed25519).
  2. `GET /auth` و `GET /auth/callback` — تسجيل الدخول بديسكورد (OAuth2).
  3. `GET /api/me` — يرجع الاسم والصورة والرصيد للصفحة.
- `worker/schema.sql` — جداول D1 (`users`, `sessions`, `oauth_states`).
- `worker/wrangler.toml` — إعداد النشر وربط قاعدة D1.

الرصيد كله في جدول `users` في D1: البوت يكتب فيه والموقع يقرأ منه، فما فيه نسختين.

## الأسرار

ما فيه أي سر في هذا المستودع. الـWorker يقرأ:

- `DISCORD_BOT_TOKEN` — توكن البوت (Secret في لوحة Cloudflare).
- `DISCORD_CLIENT_SECRET` — سر OAuth (Secret في لوحة Cloudflare).

المفتاح العام للتحقق من توقيع ديسكورد والـclient ID يجيبهم الـWorker بنفسه من `GET /applications/@me` بتوكن البوت، فما يحتاج تحطهم يدوياً.

## النشر

1. اربط المستودع بـCloudflare Workers (Workers & Pages → Create → From Git repository)، وحدد مجلد المشروع `worker`.
2. أمر النشر: `npx wrangler deploy`.
3. أضف الأسرار في Worker → Settings → Variables and Secrets.
4. في بوابة مطوّري ديسكورد:
   - Interactions Endpoint URL: `https://<worker>.workers.dev/discord`
   - OAuth2 → Redirects: `https://<worker>.workers.dev/auth/callback`
5. افتح `https://<worker>.workers.dev/setup` مرة وحدة لتسجيل أمر السلاش `/claim`.
