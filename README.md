# CalcOS

A self-contained Calculus II course and practice studio for PLM MTH 1205, with a separate training area for shared Ateneo FTC topics.

[Open CalcOS](https://calc-os-topaz.vercel.app/) · [Study plan](https://calc-os-topaz.vercel.app/#/plan) · [Technique workshop](https://calc-os-topaz.vercel.app/#/techniques)

![CalcOS dashboard](./CalcOS-preview.png)

## Deploy on Vercel

Open [Vercel's new project page](https://vercel.com/new) and import `GioAcupan/Calc_OS`. Use the repository root and the `main` branch. The included `vercel.json` selects Vite, runs `npm run build` and serves `dist`. Local-only study needs no environment variables. The optional private sync setup is described below.

To bring existing progress to the deployed site, export a backup from the local app in **Settings → Backup & transfer** and import it on the new site.

## Open it

Double-click **Launch CalcOS.cmd** on Windows. It reuses the local server if available and opens [CalcOS](http://127.0.0.1:4173/). If the terminal starts a new server, keep it open while studying. The first start from a clean copy needs Node.js and internet access for `npm ci`. The built app includes its own fonts and math renderer.

## Your first week

1. Open [8-hour review](https://calc-os-topaz.vercel.app/#/review) and choose **Use as my study plan** to continue from your dashboard. You can also open a single skill from **Prerequisites** in any Calculus II lesson.
2. During break choose [10-day sprint](https://calc-os-topaz.vercel.app/#/sprint). Allow four hours each day, including breaks, drills and corrections. Full chapters, retakes, mock exams and the optional UPD library are outside the 40-hour plan.
3. During term use **Course pace**. In Study plan, **Class notes** follows a suggested order informed by earlier classes. Choose **Syllabus** for the four-unit sequence. Both have 15 editable weeks. Choose **Edit topics** to add, remove or reorder chapters when your class changes direction. The 34 core lessons, five prerequisites and four extensions share reading progress and graded attempts across plans.
4. On each problem, write the first move and why it works before computing. Check the result by differentiation, a sign test, a limit or a second method. In Notebook record what you missed and the clue that would change your approach. Re-solve from a blank page on a later day.
5. Use **Practice** for new variants, **Mock exams** for closed-book assessment and **FTC training** for speed on the 20 overlapping lessons. Try for five clean solves out of six in eight minutes on three separate days. Round lengths and mock papers are training choices. Competition-only content outside the course is deferred.

Use Ctrl+K to find a lesson or tool. Try Visual lab when a substitution, trace or constraint is hard to picture. The worksheet print view puts worked answers on a separate page. A lesson checkmark records reading. Only graded attempts contribute to mastery, and hints reduce credit. Multiple correct days matter.

## Reading a lesson

Try [Powers & cancellation](https://calc-os-topaz.vercel.app/#/review/powers) for a short example. The review starts with a concrete question, works through the reasoning and lets you **Pause and predict**. Pick an answer for an explanation. You can try the other choice without changing your score. The three numbered steps then show a longer solution you can reconstruct on paper.

In the course, sprint and optional UPD chapters, read the question just above **Show step** or **Reveal step**. Write the next line and why it follows before you reveal it. You can hide the solution to try again. Reading and prediction questions use the existing study time. Graded drills and checkpoints still record independent attempts separately.

## Before Calculus II

[Session 1](https://calc-os-topaz.vercel.app/#/review/1) covers powers and factoring, radicals and squares, rational decomposition, domains and inverses, logarithms and hyperbolic functions, radians and branches, identities and region sketches. [Session 2](https://calc-os-topaz.vercel.app/#/review/2) covers limits, growth, chain rules, reverse differentiation, rates and motion, extrema, accumulation and spatial reasoning.

Each session fits four hours, including breaks.

| Work | Minutes | What to do |
| --- | ---: | --- |
| Diagnostic | 10 | Answer one short question per skill. Mark guesses. |
| Eight skills | 180 | Reconstruct the example, solve five questions and explain your first move from memory. |
| Two breaks | 10 | Pause for five minutes after the third and sixth skills. |
| Closed-book checkpoint | 20 | Solve eight shuffled problems, one per skill, without hints. |
| Corrections and recall | 20 | Rebuild the first wrong step and try a fresh version. Use spare time for slow solves and recall. |

The first drill gives you a harder application after an unaided diagnostic answer. A miss or guess triggers extra practice on the underlying skill. Finish each drill with the two-minute recall prompt in its results. The optional **Application set** mixes the eight harder variants for that session. Each skill links to the course lessons that need it. Worked steps and figures are available inside the review. The original five chapters and 20-minute mixed check are optional under **Extra reading & practice**.

Submitting a set records coverage. Aim for eight unaided checkpoint answers and revisit the listed gaps. Blank, guessed and assisted answers stay out of the independent score. Only the diagnostic and checkpoint enforce deadlines. The other time allocations are pacing guides. Review results do not certify readiness for a class exam or FTC.

## Ten days of Calculus II

Select **10-day sprint** in Study plan to follow the current day from the dashboard. A day has six submitted sets. Each day covers its original syllabus topics. The class applications are work on Day 2, area on Day 4, volume on Day 5 and iterated integrals on Day 7. These four topics retain their AYM labels and their separate course status.

| Start | Minutes | Task |
| --- | ---: | --- |
| 0:00 | 12 | Take four retrieval questions. Starting on Day 2, a previous gap can return. |
| 0:12 | 60 | Study block A. Allow 30 minutes for the chapter material, 25 for four solves and five to verify. |
| 1:12 | 5 | Break |
| 1:17 | 60 | Study block B with the same time split. |
| 2:17 | 38 | Reconstruct one difficult case in 14 minutes. Use 24 minutes for three graded problems. |
| 2:55 | 5 | Break |
| 3:00 | 35 | Take six shuffled questions covering every topic today. Day 10 has eight and revisits all four units. |
| 3:35 | 25 | Find the first error in five minutes, retry three problems in 15 minutes and finish the memory prompt in five. |

The retrieval check and checkpoint have running deadlines. Use the focus timer for other blocks. **Wrap up** keeps checked answers and records unchecked problems as misses. Use it at the end of your allotted time. You can return to a hard problem without delaying the rest of the day. Worked examples and guided steps are ungraded. Two or more missed or assisted drill answers replace the last workshop challenge with a targeted drill.

The [sprint report](https://calc-os-topaz.vercel.app/#/sprint/report) tracks coverage separately from unaided scores. It uses the latest timed checkpoint for each day. A score of 5/6 or 7/8 on Day 10 is a training target. Rebuilding a miss leaves that checkpoint score unchanged. After four hours, stop. Later practice and retakes are optional.

## Explore UP Diliman Math 22

Open [UPD Math 22](https://calc-os-topaz.vercel.app/#/upd) under Library, or use More on a phone. You can also find optional chapters with Ctrl+K.

- **[In your course](https://calc-os-topaz.vercel.app/#/upd/shared)** jumps to extra practice in 24 core lessons and two AYM extensions. Math 22 chapters 1 and 3–7 add techniques, curves, surfaces, vector geometry and motion. The supplied Math 21 lectures 4.1–4.6 support antiderivatives, accumulation, area and volume. Try [changing the trig powers](https://calc-os-topaz.vercel.app/#/lesson/powers~upd), then use **Quiz me** to hide the method.
- **Optional lessons** covers Math 22 §§2.1–2.9 on sequences and series, §7.3 on the moving frame, and two applications from Math 21 lecture 4.7 on slicing and the integral mean value theorem. Each lesson includes a figure, a worked example, a comparison, two linked questions and a recall check. The section numbers refer to the supplied UP Diliman Institute of Mathematics module and lecture handouts. All explanations and problem variations are original.
- **New numbers** changes the example. Answer both questions correctly on the first try without hints or reveals to earn a check. **Mixed review** takes six single questions from the tab you choose. Submitted steps and the latest review in each tab survive reloads. Starting a new review replaces the previous one for that tab.

UPD reading, solutions and reviews have their own progress. They leave your PLM plans, XP, grade targets, exam readiness and FTC rounds unchanged. Notes appear in Notebook. UPD progress uses the same local save, JSON backup and optional private sync as the rest of CalcOS.

## Train for a specific exam

Open [Readiness](https://calc-os-topaz.vercel.app/#/readiness) after studying a lesson. Choose **Set exam date** to target the class midterm, class final, full syllabus final or FTC overlap. The dashboard links to your next recommended session. The date is optional. Without it, choose your current week, your plan to date, the due queue or a broader selection. Adjust your weekly topics to follow your instructor. The mock and synthesis papers each retain their own fixed coverage.

1. **Take a blind check.** Work on paper without reference material. Up to four problems appear with their methods hidden. Mark any guessed or assisted answers before submitting. They keep their raw score and earn no readiness credit or XP.
2. **Review your pace.** Select a bar on the time chart. Use **Rebuild solve** to check the intermediate steps on a Nightmare or synthesis problem. Write down the clue you missed. Find your correction in Notebook. Guided steps are ungraded.
3. **Try a fresh version.** A correct timed solve within pace starts the sequence. Pass a different version after at least 24 hours to earn Retained. Rechecks come after 3, 7 and then 14 days. A miss, hint, marked guess or over-time test answer resets this technique. A gap over 30 days restarts the sequence. Repeated versions from the last six distinct attempts cannot advance it. Retained is a stricter standard than Fluent.
4. **Combine methods.** Four synthesis papers draw six problems from eight families each. Allow 36 minutes for a class or syllabus paper and 18 minutes for FTC. The targets are five minutes per Nightmare problem, six per synthesis problem and three per FTC synthesis problem. Only the full session has a hard cutoff.
5. **Repeat under test conditions.** The exam plan tracks retained techniques, all eight retained synthesis families, two days with perfect synthesis papers, and two days reaching your grade planner target on full mocks. FTC uses three days of at least five correct in six questions over eight minutes. For each full test the last attempt on a given day counts. Below-target scores break the sequence. Identical papers cannot earn multiple days. The benchmark uses saved sessions from the past 30 days.

These checks measure consistency on the app’s problem families. They cannot grade your written justification or predict unseen exam questions. Check domains, notation and completeness yourself. Timing and spacing are training choices. Update both devices before resuming a new kind of test through sync.

## A four-hour week

| Minutes | Task |
| ---: | --- |
| 15 | Recall five rules by solving short problems. |
| 45 | Reconstruct a derivation. Change one input on a figure, then predict the next value and test the claim. |
| 45 | Compare two similar expressions, then work through the assigned guided methods. |
| 45 | Solve ten interleaved problems. Aim for eight without hints. |
| 45 | Tackle four Nightmare variations without method cues. |
| 25 | Take a six-question closed-book checkpoint. |
| 20 | Redo misses on paper, then write a correction note. |

These are suggested time budgets. A completed block contributes its planned minutes. Launch its timer with the time button. Practice submissions mark their own blocks. Check the remaining circles yourself. Changing a week's topics starts a separate checklist. Switching back restores the original one.

**Techniques** includes 70 methods with checked intermediate steps. Guided examples, claim checks and comparisons are ungraded. Use **Solve independently** to earn credit. The 30-minute Nightmare trial chooses six problems from your filtered list. Misses and hinted attempts take priority. Earn **Fluent** with different unassisted problems on two days. A miss or a hint resets that run. Use **FTC training → Train techniques** to restrict the list to shared topics.

**Mock exams** includes a 75-minute class midterm and a 90-minute class final, both with 12 original problems inspired by earlier classes. The full syllabus mocks are separate. These are practice blueprints. Current course coverage, timing and actual assessments may change.

**Sound mixer** offers Blue hour, Far shore and Rain on glass. Ambient sound is opt-in. Use M to toggle it. Chimes, navigation and answer cues have their own switch and level. Choose **Focus reading** or adjust the type size in a chapter.

## Private cloud sync

1. On the laptop open your local **.calcos-private/Connect.html** in the same browser profile that holds your progress. Choose **Connect this browser**, then **Connect and sync**.
2. In **Settings → Cloud sync → Pair phone**, scan the QR code with the phone camera. Open the link and confirm. You can also enter the recovery code manually under **Cloud sync**.
3. Changes are saved locally first. The cloud icon shows whether the last sync succeeded. Changes upload in batches while you study, when you mark a lesson read, submit a session, or leave the tab. Before switching, tap the cloud icon and wait for its checkmark. Open or refocus the other device to receive changes. A timed exam keeps its original deadline.

One private profile is available on the hosted site. Keep the pairing page, code and QR private. Anyone with a copy can read and change that profile. Keep a secure copy of the setup page for recovery. The server cannot recover the encryption key. Disconnecting removes the pairing on that browser and leaves progress on both devices and in storage. Importing a JSON backup disconnects that browser first. Audio, reading preferences and focus timers stay per device.

If you work offline, open CalcOS after reconnecting so it can finish the upload. Both devices' attempts, bookmarks and notes merge on reconnection. Concurrent edits to a note are kept together. If both devices change the same grade or active test, Settings asks which to keep. Work on an active set on one device at a time. If cloud storage is unavailable, keep the same browser profile and export a backup.

### Optional setup for your own deployment

Connect a private Vercel Blob store only to the production environment, with the standard server-side Blob credentials. Generate a new local pairing file once with `node scripts/setup-sync.mjs https://your-domain.example/`. Put its printed verifier in the **server-only** production variable `CALCOS_SYNC_VERIFIER` and redeploy. Never publish the generated HTML page, include it in an archive, or expose the credentials through a Vite client variable. The script refuses to replace an existing pairing file. To set up an independent key, use a new empty store. Encryption is performed in the browser and the server allows access to one fixed private file with conditional writes. A static preview or the web ZIP provides local study only.

## Progress and devices

- To try the phone layout, connect both devices to trusted private Wi-Fi and open **Phone on private Wi-Fi.cmd** on the laptop. On the phone open the displayed Network address ending in port 4174. Other devices that can reach the laptop can view the built app while this preview runs. Press Ctrl+C when done. This local HTTP preview requires the laptop and a network connection. Save a backup before the laptop's network address changes.
- On a first visit, type a display name or continue as a guest. The name can be edited in Settings. People sharing the same browser profile also share its progress. Use separate browser profiles on a shared computer.
- By default progress is saved locally for the current browser and exact address. Keep using `127.0.0.1:4173` on this laptop. A different host, port, browser or phone starts a different profile. Avoid editing in multiple tabs at once.
- In **Settings → Backup & transfer** export JSON regularly and before clearing site data. Importing replaces the destination profile. Use a single latest backup when switching devices. Notebook can also export notes. History retains up to 60 sessions and 8,000 attempts, subject to browser storage limits.
- After the first successful online load and service worker installation, reopen the same address offline. On a phone use the web build at the root of an HTTPS site and add it to the home screen. The laptop loopback address works only on that laptop. Only paired browsers use automatic cloud sync.
- To host privately, serve the contents of `dist/` or the extracted **CalcOS-web.zip** from the root of an HTTPS origin. Keep `sw.js` revalidating and preserve the asset paths. Only distribute the web build. Keep the source library and personal backups private.

## Accuracy and scope

Use exact expressions when possible. The checker evaluates numeric answers within tolerance and compares antiderivatives by differentiating at sample points. Sampling cannot prove equality across a whole domain. Check restrictions, constants and reasoning on paper. The grade planner follows the supplied assessment weights. Its editable 95% goal is a personal target, with no assumed official conversion to 1.0. No score or competition outcome is guaranteed.

The syllabus determines core scope. The class track uses Natividad and Carl’s course notes, AYM midterm slides and finals reviewers to emphasize integration and the applied problems earlier students encountered. Neither track predicts what the professor will cover. Original explanations and problem families draw on the supplied Peterson and Leithold material, prerequisite text, AYM reviewers, Stewart and Demidovich. The FTC primer is matched by topic where section numbering differs. The supplied Nahin file was empty. The symmetry and inversion material was written independently. No textbook files are required at runtime.

## Development

Use a current Node.js LTS with npm and Chrome for browser checks.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

With the production preview running, run `npm run qa`, `npm run flows`, `npm run polish`, `npm run readiness:test`, `npm run upd:test`, `npm run review:test`, `npm run reading:test`, `npm run sprint:test` and `npm run sync:test` in a second terminal. They use isolated browser contexts. The sync test always uses the local preview on port 4173 and a simulated cloud store. Screenshots and print output go in `.scratch/qa/`. Change `CALCOS_TEST_URL` or `PW_CHANNEL` to target another preview or browser channel. Run `npm run build` again after editing the app and before using the launcher. The source archive includes a built copy and excludes dependencies, personal data and the reference library.
