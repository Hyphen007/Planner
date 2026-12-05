# Planner rooms (edit only the room you need; all files sit in one flat folder)
- style.css: all design/colours/animations
- core.js: helpers, data model (week template, once = specific-date tasks, dates = per-day shifts), storage, sync, purge
- quotes.js: motivation quotes + praise lines + no-repeat picker
- schedule.js: Today tab list, Plan tab (repeat weekly / specific task), tick animation + confetti, add/edit/delete, auto-shift, "running late"
- reminders.js: Upcoming tab (specific-date tasks grouped by date, missed in red)
- namaz.js: Namaz tab: prayer list, Karachi time sync, per-prayer alarm toggle
- alarm.js: alarm sound, full-screen alert, notification, snooze, per-second checker
- settings.js: notification permission, sync settings, backup/restore
- app.js: tabs, startup, timers, service worker
- index.html: page skeleton + dialogs only
- sw.js: offline cache list (add new files here + bump version)
New feature = new <name>.js room + one <script> line in index.html + sw.js list.
- storage.js: persistent-storage request, automatic backup list, restore (snapshots are created in core.js: snap())
