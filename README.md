<div align="center">

<img src="android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png" alt="961Drive app icon" width="160" />

# 961Drive

### Study for the Lebanese driving licence theory test in العربية · English · Français on Android and iOS.

</div>

[Android APK](https://github.com/jayysaadeh07/961Drive/releases/download/v1.8.4/961Drive-v1.8.4.apk) · [iPhone and iPad IPA](https://github.com/jayysaadeh07/961Drive/releases/download/v1.8.4/961Drive-v1.8.4.ipa) · [Version 1.8.4](CHANGELOG.md)

| English dashboard | Arabic sign practice | French settings |
| --- | --- | --- |
| ![Readiness and mock exam](docs/screenshots/en.png) | ![Arabic road sign question](docs/screenshots/ar.png) | ![French dark mode and text size](docs/screenshots/fr.png) |

[All Android releases](https://github.com/jayysaadeh07/961Drive/releases) include a signed APK, a standalone HTML file for browser practice and individual update notes. Historical builds use their archived web app with the current Android shell. The features and screenshots below describe 1.8.4.

## Study at your own pace

- Practise **341 questions** across Law (117), Safety (123) and Signs (101). Tap an answer for instant feedback or go back to the previous question.
- Save favourites and revisit mistakes on a dedicated page. Remove one, clear the list or retest yourself. Smart review brings missed questions back after 1, 3 and 7 days.
- Take timed mock exams, review section scores and share a result card.
- Read the original manuals and reorganised study guides in all three languages.
- Switch language, text size, accent colour and light or dark mode. Set reminders and track your exam date with Android home screen widgets.

961Drive is an independent study aid. Check current rules and exam requirements with your driving school or the relevant Lebanese authority.

## Install on iPhone or iPad

The iOS 15+ sideload build is available for **1.8.4 only**. It passed build and packaging checks. Testing on a physical device is still pending. Home screen widgets are Android-only.

1. Set up [AltStore Classic](https://faq.altstore.io/altstore-classic/how-to-install-altstore-windows) or [SideStore](https://sidestore.io/) on your device. If you use AltStore Classic, keep AltServer running on your computer and connect both devices to the same Wi-Fi network.
2. On your iPhone or iPad, [download 961Drive v1.8.4](https://github.com/jayysaadeh07/961Drive/releases/download/v1.8.4/961Drive-v1.8.4.ipa) in Safari. Find `961Drive-v1.8.4.ipa` in **Files → Downloads**.
3. Open AltStore Classic or SideStore, go to **My Apps**, tap **+** and choose the IPA. Wait for the app to sign and install 961Drive.
4. Open **961Drive** from your Home Screen. Check **My Apps** for the expiry date and refresh before it expires.

The [iOS project](ios) was added after the original Android tag. See the [exact build source](https://github.com/jayysaadeh07/961Drive/tree/287fcc20057fca9c53152d4681b6b555de489a3b) and [Xcode build](https://github.com/jayysaadeh07/961Drive/actions/runs/50498788344).

## Install on Android

Requires Android 7.0 or later.

1. Open the [latest release](https://github.com/jayysaadeh07/961Drive/releases/latest) on your phone. Under **Assets**, download the file ending in `.apk`.
2. Open the download. If prompted, open **Settings → Install unknown apps** and enable **Allow from this source** for the browser or file manager you used. Older devices may call this **Unknown sources**.
3. Tap **Install**, then **Open**. Turn the temporary permission off again.

**Moving from a test build?** Export a backup from Settings and save it outside the app first. Android requires the same signing key for an update. If your debug copy conflicts, uninstall it only after saving the backup, install the release and restore your data.

## Build on Windows

Install Git, Node.js 24, a JDK 21 and Android Studio. In Android Studio’s SDK Manager install Android SDK Platform 36 and Build Tools 35.0.0 and 36.0.0. Accept the SDK licences. Set JAVA_HOME to your JDK 21 folder and open a new PowerShell window.

```powershell
git clone https://github.com/jayysaadeh07/961Drive.git
cd 961Drive
$env:ANDROID_HOME = "$env:USERPROFILE\AppData\Local\Android\Sdk"
npm.cmd ci --ignore-scripts
npx.cmd cap sync android
cd android
.\gradlew.bat :app:assembleDebug
```

Adjust ANDROID_HOME if your SDK lives elsewhere. npm installs locked dependencies, Capacitor copies the web app and links native plugins, and Gradle creates `android/app/build/outputs/apk/debug/app-debug.apk`. Run the sync again after editing web files.

For a signed build, open the `android` directory in Android Studio. Choose **Build → Generate Signed Bundle / APK → APK**, select your own private keystore and choose **release**. Keep signing material outside the repository. For Google Play, choose **Android App Bundle** and increase the Android version code for each upload.

## Source map

| Path | Contents |
| --- | --- |
| [www/index.html](www/index.html) | HTML, styles, quiz logic and interface translations |
| [www/questions.js](www/questions.js) | Questions and answers in three languages |
| [www/signs.js](www/signs.js) and [www/guides.js](www/guides.js) | Embedded sign images and six PDF files for offline use |
| [android/app/src/main](android/app/src/main) | Java widgets, Android manifest, layouts and resources |
| [assets](assets) | Launcher artwork |

## Credits and rights

**Created by [Jay](https://github.com/jayysaadeh07)**, a Digital Media student from Lebanon 🇱🇧

Jay designed and developed 961Drive with assistance from Anthropic’s [Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5).

Built with Capacitor 8 and Java. Screenshots show the web interface at phone size.

The [MIT licence](LICENSE) covers original project code. The questions, answer translations, road sign artwork and PDF guides come from school-supplied study materials and adaptations, shared here with permission. Their respective owners retain their rights. Check permission separately before reusing that content. No government endorsement is implied.

[Tajawal](https://github.com/google/fonts/tree/main/ofl/tajawal) by Boutros International is distributed under the [SIL Open Font License 1.1](www/fonts/OFL.txt). The supplied PDF documents retain their embedded typefaces, including Dubai in the organised guides. Dependencies retain their own licences.
