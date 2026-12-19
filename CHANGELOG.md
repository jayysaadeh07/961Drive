# Changelog

Versions follow [Semantic Versioning](https://semver.org/). Dates below come from the in-app history. The first public GitHub build is based on 1.8.4.

## Unreleased

## 1.8.4 — 2026-10-08

- Added an iPhone and iPad IPA to the GitHub release after the original Android launch. It requires signing during sideloading. Home screen widgets remain Android-only.

### Install on iPhone or iPad (iOS 15+)

1. Set up [AltStore Classic](https://faq.altstore.io/altstore-classic/how-to-install-altstore-windows) or [SideStore](https://sidestore.io/) on your device. If you use AltStore Classic, keep AltServer running on your computer and connect both devices to the same Wi-Fi network.
2. On your iPhone or iPad, [download 961Drive v1.8.4](https://github.com/jayysaadeh07/961Drive/releases/download/v1.8.4/961Drive-v1.8.4.ipa) in Safari. Find `961Drive-v1.8.4.ipa` in **Files → Downloads**.
3. Open AltStore Classic or SideStore, go to **My Apps**, tap **+** and choose the IPA. Wait for the app to sign and install 961Drive.
4. Open **961Drive** from your Home Screen. Check **My Apps** for the expiry date and refresh before it expires.

### Other changes

**GitHub edition** — Replaced Dubai with Tajawal in the interface and widgets. Split study data into separate JavaScript files and prepared a signed Android release.

- The home screen and the calendar now count in months and days: “5 months and 10 days until your exam” instead of “161 days”, using real calendar months. Prefer days only? Turn off “Count in months and days” in Settings.
- New “Countdown” widget: only the time left until your exam and its date, in months and days or days only, following Settings. No date yet? Tap it to pick one.
- Calendar: the previous, current and next month sit side by side and follow your finger exactly, and the sheet never changes height. Bigger arrows, the month button keeps one size while the name slides smoothly with the month, smoother zoom between the day, month and year pages, and tapping a faded day takes you to its month. Pull the calendar up and the year and month pages get big too, each showing how far away it is.
- Share picture preview: two buttons, a green “Passed” and a red “Failed”. The first time you see your latest exam of that kind, then a random one on every tap. Before your first exam it shows random example scores, and empty exams don’t count.
- Sheets: pulling up past full screen now has a soft stretch, and pulling down from full screen takes them back to normal size instead of closing.
- Better Arabic for big numbers (“100 يوم”, “103 أيام”).

## 1.8.3 — 2026-10-05

- Keyboard: the time sheet now sits right on top of the keyboard — no cut-off top, no floating sheet after closing it, no grey flash. Closing the keyboard takes you back to the clock with what you typed.
- Minute clock: pick any minute (46, 47, 48…) like the Android clock, and the number you type over shows as selected.
- Sheets slide in solid, without the text behind showing through. “What’s new” and the mistakes list open at two thirds of the screen: swipe up for full screen, down to go back.
- Share picture: choose the New or Classic design in Settings (with a preview); both show your 3 section scores. Bars fill from the right in Arabic.
- Date: the arrows slide like a swipe, no empty gap when nothing is picked, and a past date no longer shows “In -7 days”.
- The practice sheet has no empty gap, and the “Shuffle” switch is now inside it.
- Cleaner spacing on the home screen and in Settings, and app icons instead of emojis.

## 1.8.2 — 2026-10-05

- Choose how many questions to practise: tapping a section or “All questions” opens a sheet where you pick all of them or a set number (10, 20, 30, 50, or type it). Questions you got wrong or haven’t seen come first, and your choice is remembered.
- The date picker now looks like the Samsung calendar: each day in a box, today outlined, past days faded, and “In … days” under the date. Pull the sheet up to see how far away every day is.
- Swipe left or right to change the month — the next month follows your finger.
- A simpler time picker: fixed size, swipe down to close. Tap the hour or minutes again to type it, and the sheet sits right on top of the keyboard.
- “What’s new”: a header that stays put with a close button, and each version in its own card.
- The list of your mistakes during a quiz now opens from the bottom with a close button.
- Clearer weekday names, and buttons light up slightly while you press them.
- Car / Motorcycle / Truck always fit on one line.

## 1.8.1 — 2026-10-05

- New date picker: tap the month to choose the year, then the month, then the day, with the neighbouring months’ days faded. Tapping a day now works on every phone.
- New clock-style time picker: hour then minutes, with an AM/PM switch and a button to type the time.
- Bottom panels (date, time, what’s new) follow your finger: swipe up to expand, down to close, and the page behind stays still.
- Smoother “Practice reminder” animation: no flash, and the time cards slide between ×1/×2/×3.
- Bigger car, motorcycle and truck icons.
- The widget no longer gets cut off, follows your phone’s dark/light mode instantly, and its charts keep their shape.
- “Leave this practice?” before starting an exam from the widget mid-practice.
- Small fixes: sliding pills don’t vanish when pressed, no repeated wrong count on the practice result, and no Share button for an exam with no answers.

## 1.8.0 — 2026-10-04

- Home-screen widget: your readiness, last exam, days left and reviews, with a “Start exam” button. A different design for each size, in your accent color.
- New setting: “Confirm before checking”, so practice works like the exam: pick an answer, then tap “Submit answer”.
- New setting: “Show original question number” in practice and exams, like the Lessons page.
- Share an exam as an image even if you didn’t pass, and share images now use your accent color.
- New result screen after practice, with the same design as the exam result.
- The exam date and reminder times are now picked inside the app, and work on phones and tablets.
- Every group of side-by-side buttons (car/motorcycle/truck, ×1/×2/×3, filters…) now slides smoothly, and all animations share the same speed and style.
- Tablets: a wider “What’s new” panel, A B C letters centered in their circles, and section-order numbers no longer cover the icons.

## 1.7.0 — 2026-10-04

- New result screen after an exam: “Congrats! You passed” or how many more you needed, the score ring with pass mark and time, accuracy per section, and your answers (wrong ones first) in red and green.
- New home logo: the cedar and car shape in your accent color, centered and bigger.
- Every page now has the back button and title on one row, like Settings.
- The filter buttons in exam history, exam details and Progress no longer send you back to the top.
- In light mode, the “Next question” button is clearly gray until you pick an answer.
- If time runs out before you answer anything, you get a “Retake the exam” button.
- Reminders card: the frame around the selected time and the shadow of the selected button are no longer cut off.

## 1.6.1 — 2026-10-04

- Settings: the language, appearance, reminder and color buttons now stay in the same order in every language, and the switch always works the same way.
- Smooth settings: the highlight slides to the new choice, reminder times appear and disappear smoothly, and the page no longer jumps.
- Simpler exam history cards: score, time and sections in 3 lines, with Details, Share and Delete buttons at the bottom.
- Progress page without repetition: stats and the chart now live only in the exam history, and the “Practice…” arrow comes after the text.
- No more “Next reminder: today” after you practised, no dot in a 0% ring, and 5 PM now counts as afternoon.

## 1.6.0 — 2026-10-04

- Exam history: every exam with its score, time and accuracy per section, a Passed / Not passed filter, and share or delete for each exam.
- Exam details page: your answers question by question (wrong in red, correct in green) and a button to retry the wrong ones. Answers are available for new exams only.
- “Select all that apply” questions: you can now pick one or more answers and submit; it counts as correct only if you pick exactly the right answers.
- New exam setup option: “Allow pausing”. When off, the timer keeps running even if you leave the app, just like the real exam.
- Redesigned settings: clearer cards, a reminder switch with Morning / Afternoon / Evening times, and side-by-side backup buttons.
- The Progress page shows your last 3 exams with a button to open the full history.
- Fixed spelling and grammar in the English questions, and the direction of % in Arabic text.

## 1.5.1 — 2026-10-03

- Reminders fixed: a dedicated high-priority notification channel, a “Send a test reminder” button, and a line showing when the next reminder is.
- If “Alarms & reminders” isn’t allowed, a button appears to allow it so reminders arrive on time.
- Backups now include smart review, streak, exam date and reminder settings.
- More accurate readiness ring: longer exams count more than short ones.
- The real app icon at the top of the home screen and on the share picture.
- The exam date box shows “Pick a date” when empty.
- The status bar matches the theme on older Android phones.

## 1.5.0 — 2026-10-03

- Smart review: a question you get wrong comes back after 1 day, then 3, then 7, until you master it.
- Study reminders: 1 to 3 times a day, at times you choose, with a different message each time.
- Exam date: a countdown on the home screen.
- Daily streak: how many days in a row you practised.
- Share your result: a ready-made picture for WhatsApp and Instagram after you pass a mock exam.
- Fix: the exam timer now stops when you leave the app or turn the screen off, and a pause screen appears when you come back. You can also tap the timer to pause.

## 1.4.2 — 2026-10-03

- Sharper, bigger icon: the cedar and car now fill the whole icon shape in high resolution.
- The readiness ring no longer spins every time you return to the home screen; it animates once when the app opens, or when your score changes.

## 1.4.1 — 2026-10-03

- New, bigger app icon: a Lebanese cedar and a car that fill the icon.
- Back on the home screen now leaves the app with one press.
- The readiness ring no longer re-animates every time you return home, only when your score changes.
- Tap the version number in Settings to see this changelog.

## 1.4.0 — 2026-10-03

- New home screen: My stats, then Mock exam, then Learning, then Practice.
- “Exam readiness” ring shows your last 3 exams’ average and how far you are from passing.
- Section cards show your accuracy, with a “Weakest” tag on the section to focus on.
- 961Drive logo with the cedar at the top.

## 1.3.1 — 2026-10-03

- New app name: 961Drive.
- Android back goes back inside the app instead of closing it.
- The title is no longer next to the camera, and content no longer shows behind the status bar.
- Fixed the red bar in “Accuracy by section”; bars are now teal, amber or red.
- PDFs open directly in a PDF viewer.
- Fixed buttons cut off at large text sizes.

## 1.3.0 — 2026-10-03

- First Android app.
- Cedar-and-car app icon.
- Share PDFs and backups from the app.
