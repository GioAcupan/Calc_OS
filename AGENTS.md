# CalcOS — Find the first move

A self-contained studio for PLM MTH 1205 course and the topics it shares with the Ateneo Fundamental Tournament of Calculus. Make the transition from seeing structure to computing a checked answer feel natural under exam conditions.

- **Essence** Reverse differentiation, choose coordinates, accumulate local changes and use gradients to respect constraints.
- **Signature moments** Reflect a stubborn integral to remove its denominator, draw the same motion in polar and Cartesian coordinates and see a constraint touch a level curve.
- **Study** Follow the course or the break sprint, practice with new instances, race the clock, revisit missed attempts and keep your own notes.
- **Identity** A dark observatory with interactive mathematical plots, serif chapters and a quiet sound mixer. See PRODUCT.md and DESIGN.md.
- **Scope** Calculus I prerequisites support the course. The UPD library includes optional sequences and series. Separate FTC-only courses and broader multivariable integration remain deferred.

## Rules

Never publish, stage or copy the source library in docs/. Keep both ignore files. Original lessons must work without a textbook. Use section references appropriate to the supplied edition. Run npm test and npm run build before committing. Keep progress local by default. The owner can opt into encrypted cloud sync. Keep fonts and math offline and preserve saved data on upgrade.

## Maintenance guide

- Start in README.md for launch, practice, backup and smoke tests. React and TypeScript run on Vite. Hash routes in src/main.tsx keep deep links compatible with root-hosted static deployment. Use src/ui.tsx, styles.css and modules.css for shared patterns. Art.tsx and audio.ts draw and synthesize locally.
- src/data/course.ts is the scope and scheduling index. Keep the five original review lessons at 280 minutes plus an optional checkpoint and leave room for daily practice in each sprint day. Core lessons have a positive day, while review and AYM material have day zero. FTC rounds use only the core intersection. Match the primer by mathematical topic rather than relying on section numbers across editions.
- src/review/ defines the two 240-minute prerequisite sessions. Include each diagnostic, two breaks, eight skills, the timed check and corrections in that budget. Level 7 items use five consecutive seed suffixes per skill. Preserve the order of the catalog and generators. Exclude level 7 from Nightmare and synthesis readiness. Keep the prep- progress markers separate from legacy chapter reading. Run npm run review:test against a fresh production preview.
- src/data/weekly.ts defines two editable 15-week tracks. Keep each session at 240 minutes of active study. The class track is a suggested sequence based on earlier cohorts. Always retain the syllabus track and their separate progress records.
- src/upd/catalog.ts indexes optional UP Diliman chapters outside the PLM topic registry. Keep these out of the plans, course progress, grade records and FTC selection. The optional chapters reuse the lesson and comparison parsers. Each has a plot and an independent problem pair. Shared problems in src/upd/integration.ts and geometry.ts use existing lesson IDs and are linked via #/lesson/<id>~upd.
- UPD checks and reading use prefixed blocks, notes and guided entries. Preserve the generation order and seed rules for saved pairs and mixed reviews. For a pair, the guided step is twice the completed question count plus one if assisted. Run npm run upd:test against the production preview to check both paths, offline use, reading progress, trig transformations and notebook export.
- src/data/lessons.ts parses the original lesson text in sibling files. Preserve the three worked steps, misconception, application and retrieval prompt. Pair every new ID with problem generators in src/practice and verify KaTeX and the answer independently. Keep diagrams in src/pages/Lab.tsx usable with touch and keyboard.
- Each lesson needs an entry in src/data/arguments*.ts and pairs.ts, a working inline figure in src/pages/Figures.tsx and at least one guided method. Use original problems and verify each step. Preserve the ordering of methods within a topic. The last two digits of a level 5 seed encode a method index. Keep guided and independent results separate.
- Level 6 synthesis items store the registry index in the last two digits of the seed. Keep the registry in src/practice/papers.ts append-only. Test new families against independent calculations in tests/papers.ts. Keep graded attempts separate from guided repairs. Run npm run readiness:test to exercise the timed, repair, retention and exam plan flows.
- Saved items use ID, level and seed. Changes to generator ordering or randomness can change historical questions. Version those changes before shipping. The answer parser uses a restricted grammar. Never evaluate user code. Antiderivative grading is approximate and domain-sensitive.
- src/state.ts owns the calcos-v1 browser store. Validate transfers in src/backup.ts. Migrate before changing the schema. Keep deadlines absolute across refresh. Grade weights are from the supplied syllabus. The training clock and target percentage are choices.
- Sync is opt-in for one private profile. Keep .calcos-private/, .env* and .vercel/ out of git, public files, previews and archives. Never print pairing codes or include them in backups. Test with npm run sync:test against a preview using synthetic keys and mocked storage.
- Run npm run qa, npm run flows and npm run polish against a fresh production build. Check the print preview, long formulas, offline reload and backup round trip. Refresh archives from an explicit allowlist after changes. The web archive should contain the contents of dist only.
