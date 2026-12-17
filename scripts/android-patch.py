#!/usr/bin/env python3
"""Run inside mobile/ after `npx cap add android` and `npx cap sync android` (the GitHub workflow does this).
Wires Firebase notifications into the generated Android project:
  - installs google-services.json (from the GOOGLE_SERVICES_JSON_B64 secret) and checks it matches the app ID
  - adds the status-bar notification icon and colour
  - declares the notification permission, default icon, colour and channel in AndroidManifest.xml"""
import base64, json, os, pathlib, re, shutil, sys
b64 = os.environ.get("GOOGLE_SERVICES_JSON_B64", "").strip()
if not b64: sys.exit("GOOGLE_SERVICES_JSON_B64 is empty. Add it in GitHub: Settings > Secrets and variables > Actions.")
try: data = base64.b64decode(b64); gs = json.loads(data)
except Exception: sys.exit("GOOGLE_SERVICES_JSON_B64 is not valid base64 of a google-services.json file.")
app_id = json.load(open("capacitor.config.json"))["appId"]
pkgs = [c["client_info"]["android_client_info"]["package_name"] for c in gs.get("client", [])]
if app_id not in pkgs: sys.exit(f"google-services.json is for {pkgs}, but the app ID is {app_id}. Register an Android app named exactly {app_id} in Firebase and download its file again.")
pathlib.Path("android/app/google-services.json").write_bytes(data)
main = pathlib.Path("android/app/src/main")
for d in pathlib.Path("res").glob("drawable-*"):
    (main / "res" / d.name).mkdir(parents=True, exist_ok=True)
    for f in d.iterdir(): shutil.copy(f, main / "res" / d.name / f.name)
(main / "res/values").mkdir(parents=True, exist_ok=True)
(main / "res/values/notify_colors.xml").write_text('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="notify_color">#4C1D95</color>\n</resources>\n')
mf = main / "AndroidManifest.xml"; t = mf.read_text()
if "default_notification_icon" not in t:
    meta = ('\n        <meta-data android:name="com.google.firebase.messaging.default_notification_icon" android:resource="@drawable/ic_stat_notify" />'
            '\n        <meta-data android:name="com.google.firebase.messaging.default_notification_color" android:resource="@color/notify_color" />'
            '\n        <meta-data android:name="com.google.firebase.messaging.default_notification_channel_id" android:value="announcements" />')
    t, n = re.subn(r"(<application\b[^>]*>)", lambda m: m.group(1) + meta, t, count=1)
    if not n: sys.exit("Could not find <application> in AndroidManifest.xml")
if "POST_NOTIFICATIONS" not in t:
    t = t.replace("<application", '<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n    <application', 1)
mf.write_text(t)
print("Android notification setup applied for", app_id)
