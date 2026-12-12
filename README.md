# CalcOS

A self-contained Calculus II course and practice studio for PLM MTH 1205, with a separate training area for shared Ateneo FTC topics.

![CalcOS dashboard](./CalcOS-preview.png)

## Deploy on Vercel

Open [Vercel's new project page](https://vercel.com/new) and import `GioAcupan/Calc_OS`. Use the repository root and the `main` branch. The included `vercel.json` selects Vite, runs `npm run build` and serves `dist`. No environment variables are required.

To bring existing progress to the deployed site, export a backup from the local app in **Settings → Backup & transfer** and import it on the new site.

## Open it

Double-click **Launch CalcOS.cmd** on Windows. It reuses the local server if available and opens [CalcOS](http://127.0.0.1:4173/). If the terminal starts a new server, keep it open while studying. The first start from a clean copy needs Node.js and internet access for `npm ci`. The built app includes its own fonts and math renderer.

## Your first week

1. Open [Study plan](http://127.0.0.1:4173/#/plan) and choose **5-hour review**. Budget 280 minutes for five prerequisite lessons and practice, then 20 for the closed-book checkpoint. Rework each miss before starting integration.
2. During break choose **10-day sprint**. Each four-hour day includes worked examples to reconstruct, deliberate practice, 20 minutes of corrections and an eight-question timed checkpoint. Take breaks outside those four hours. The midterm and final are separate practice sessions.
3. During term use **Course pace**. Follow the 15-week sequence, or jump to the next lecture in Course map. The 34 core lessons cover integration, curves and surfaces, vectors and motion, and multivariable calculus. Four AYM extensions supplement the syllabus. All three plans share progress.
4. On each problem, write the first move and why it works before computing. Check the result by differentiation, a sign test, a limit or a second method. In Notebook record what you missed and the clue that would change your approach. Re-solve from a blank page on a later day.
5. Use **Practice** for new variants, **Mock exams** for closed-book assessment and **FTC training** for speed on the 20 overlapping lessons. Try for five clean solves out of six in eight minutes on three separate days. Round lengths and mock papers are training choices. Competition-only content outside the course is deferred.

Use Ctrl+K to find a lesson or tool. Try Visual lab when a substitution, trace or constraint is hard to picture. The worksheet print view puts worked answers on a separate page. A lesson checkmark records reading. Only graded attempts contribute to mastery, and hints reduce credit. Multiple correct days matter.

## Progress and devices

- To try the phone layout, connect both devices to trusted private Wi-Fi and open **Phone on private Wi-Fi.cmd** on the laptop. On the phone open the displayed Network address ending in port 4174. Other devices that can reach the laptop can view the built app while this preview runs. Press Ctrl+C when done. This local HTTP preview requires the laptop and a network connection. Save a backup before the laptop's network address changes.
- Progress is saved locally for the current browser and exact address. Keep using `127.0.0.1:4173` on this laptop. A different host, port, browser or phone starts a different profile. Avoid editing in multiple tabs at once.
- In **Settings → Backup & transfer** export JSON regularly and before clearing site data. Importing replaces the destination profile. Use a single latest backup when switching devices. Notebook can also export notes. History retains up to 60 sessions and 8,000 attempts, subject to browser storage limits.
- After the first successful online load and service worker installation, reopen the same address offline. On a phone use the web build at the root of an HTTPS site and add it to the home screen. The laptop loopback address works only on that laptop. No public deployment or automatic cloud sync is configured.
- To host privately, serve the contents of `dist/` or the extracted **CalcOS-web.zip** from the root of an HTTPS origin. Keep `sw.js` revalidating and preserve the asset paths. Only distribute the web build. Keep the source library and personal backups private.

## Accuracy and scope

Use exact expressions when possible. The checker evaluates numeric answers within tolerance and compares antiderivatives by differentiating at sample points. Sampling cannot prove equality across a whole domain. Check restrictions, constants and reasoning on paper. The grade planner follows the supplied assessment weights. Its editable 95% goal is a personal target, with no assumed official conversion to 1.0. No score or competition outcome is guaranteed.

The syllabus determines core scope. Original explanations and problem families draw on the supplied Peterson and Leithold material, prerequisite text, AYM reviewers, Stewart and Demidovich. The FTC primer is matched by topic where section numbering differs. The supplied Nahin file was empty. The symmetry and inversion material was written independently. No textbook files are required at runtime.

## Development

Use a current Node.js LTS with npm and Chrome for browser checks.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

With the production preview running, run `npm run qa` and `npm run flows` in a second terminal. They use isolated browser contexts. Screenshots and print output go in `.scratch/qa/`. Change `CALCOS_TEST_URL` or `PW_CHANNEL` to target another preview or browser channel. Run `npm run build` again after editing the app and before using the launcher. The source archive includes a built copy and excludes dependencies, personal data and the reference library.
