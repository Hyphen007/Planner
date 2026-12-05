# Planner rooms (edit only the room you need)
- style.css: all design/colours/animations
- core.js: helpers, data model, storage, Cloudflare sync (push/pull)
- quotes.js: motivation quotes + praise lines + no-repeat picker
- schedule.js: Schedule tab: cards, tick animation + confetti, add/edit/delete, auto-shift, "running late"
- namaz.js: Namaz tab: prayer list, Karachi time sync, per-prayer alarm toggle
- alarm.js: alarm sound, full-screen alert, notification, snooze, per-second checker
- settings.js: notification permission, sync settings, backup/restore
- app.js: tabs, startup, timers, service worker
- index.html: page skeleton + dialogs only
- sw.js: offline cache list (add new files here + bump version)
New feature = new <name>.js room + one <script> line in index.html + sw.js list.
