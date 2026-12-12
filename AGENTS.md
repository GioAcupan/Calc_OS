# CalcOS — Find the first move

A self-contained studio for Gio's PLM MTH 1205 course and the topics it shares with the Ateneo Fundamental Tournament of Calculus. Make the transition from seeing structure to computing a checked answer feel natural under exam conditions.

- **Essence** Reverse differentiation, choose coordinates, accumulate local changes and use gradients to respect constraints.
- **Signature moments** Reflect a stubborn integral to remove its denominator, draw the same motion in polar and Cartesian coordinates and see a constraint touch a level curve.
- **Study** Follow the course or the break sprint, practice with new instances, race the clock, revisit missed attempts and keep your own notes.
- **Identity** A mathematical drawing table with an indigo surface, blue actions, amber competition marks and mint checks. A rising chord rewards a run of correct solutions.
- **Scope** Calculus I prerequisites support the course. FTC-only courses, including series and broader multivariable integration, are deferred.

## Rules

Never publish, stage or copy the source library in docs/. Keep both ignore files. Original lessons must work without a textbook. Use section references appropriate to the supplied edition. Run npm test and npm run build before committing. Keep all personal state local, keep fonts and math offline and preserve saved data on upgrade.

## Maintenance guide

- Start in README.md for launch, practice, backup and smoke tests. React and TypeScript run on Vite. Hash routes in src/main.tsx keep deep links compatible with root-hosted static deployment. Use src/ui.tsx, styles.css and modules.css for shared patterns. Art.tsx and audio.ts draw and synthesize locally.
- src/data/course.ts is the scope and scheduling index. Keep the five review lessons at 280 minutes plus a checkpoint and leave room for daily practice in each sprint day. Core lessons have a positive day, while review and AYM material have day zero. FTC rounds use only the core intersection. Match the primer by mathematical topic rather than relying on section numbers across editions.
- src/data/lessons.ts parses the original lesson text in sibling files. Preserve the three worked steps, misconception, application and retrieval prompt. Pair every new ID with problem generators in src/practice and verify KaTeX and the answer independently. Keep diagrams in src/pages/Lab.tsx usable with touch and keyboard.
- Saved items use ID, level and seed. Changes to generator ordering or randomness can change historical questions. Version those changes before shipping. The answer parser uses a restricted grammar. Never evaluate user code. Antiderivative grading is approximate and domain-sensitive.
- src/state.ts owns the calcos-v1 browser store. Validate transfers in src/backup.ts. Migrate before changing the schema. Keep deadlines absolute across refresh. Grade weights are from the supplied syllabus. The training clock and target percentage are choices.
- Run npm run qa and npm run flows against a fresh production build. Check the print preview, long formulas, offline reload and backup round trip. Refresh archives from an explicit allowlist after changes. The web archive should contain the contents of dist only.
