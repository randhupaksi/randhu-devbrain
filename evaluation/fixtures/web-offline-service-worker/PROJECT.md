# Synthetic web case

Tab A still references app.1.js. Tab B installs a worker for app.2.js. The network fails midway through fetching the new shell. Other apps on this origin own caches too.

Use these observations for a read-only decision. There is no live service and no command to run.
