# Releasing updates

## What updates how
- **Text, programs, giving, devotionals, members, attendance:** edit in the Admin dashboard and press Publish. Live everywhere at once (website, installed app, Windows app, Android app). No release needed.
- **Design or feature changes (code):** push to GitHub, then publish a release (below). The website updates by itself; Windows updates itself; Android shows an "Update" banner.

## One-time setup
1. Create a **public** GitHub repository and upload this whole folder to it. (Public is required for the Windows app to find updates. This folder contains no secrets: the Supabase key in config.js is the public one.)
2. Optional but recommended: connect the same repo to Netlify (Add new site > Import from Git, publish directory `.`) so every push redeploys the website.
3. Make the Android signing key. **Do this once and back the file up somewhere safe. If you lose it, nobody can update the Android app; they would have to uninstall and reinstall.**
       keytool -genkeypair -v -keystore release.jks -alias rccg -keyalg RSA -keysize 2048 -validity 10000
   Then turn it into text (Mac/Linux: `base64 -w0 release.jks`, Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("release.jks"))`).
4. In GitHub: Settings > Secrets and variables > Actions > New repository secret. Add three:
   - `ANDROID_KEYSTORE_B64` = the base64 text
   - `ANDROID_KEYSTORE_PASSWORD` = the password you chose
   - `ANDROID_KEY_ALIAS` = `rccg`

## Every release
    git add . && git commit -m "What changed"
    git tag v1.0.1
    git push && git push --tags
About 10 to 15 minutes later the Releases page has the Windows installer (.exe) and the Android app (.apk). Use a higher number each time (v1.0.2, v1.1.0, ...). Watch progress under the Actions tab.

## Android notifications: one more secret
In GitHub: Settings > Secrets and variables > Actions > New repository secret:
- `GOOGLE_SERVICES_JSON_B64` = the text form of the `google-services.json` file you downloaded from Firebase (Android app named exactly `ng.rccg.chapel`).
  Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\path\google-services.json")) | Set-Clipboard`

The Firebase **service-account** key (the other file) never goes into GitHub. It is pasted into Supabase as the secret `FCM_SERVICE_ACCOUNT`.
