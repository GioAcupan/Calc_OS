# CalcOS design

## Observatory
The entry view pairs a single invitation with an original plot of a trefoil. The workspace gives the next lesson the same prominence. The plot can be opened, manipulated and followed into a chapter. Reserve star fields, fine ticks and light trails for mathematical figures. Leave reading and solving surfaces still.

## Color and type
Use the tokens in src/styles.css. Midnight #080e19 is the page, #0f1929 is a raised surface and #25344a separates regions. Use near white #f1f4fb for titles, #c2cee1 for ordinary text and #99aac3 for quiet labels. Ice blue #80dafa marks the main action, mint #70e1bf confirms progress, coral #ffacaa marks a correction and amber #f2c487 singles out a measurement or timed challenge. Keep answers distinguishable by wording and icon.

Source Serif 4 sets display headings and long reading. Give body text room at 19 px and a 1.75 line height, with a reader preference for 16–25 px. Use DM Sans for labels, buttons and short instructions. Use IBM Plex Mono for measurements and counters. Keep KaTeX math as text with accessible MathML. Split long equations only at a mathematical boundary.

## Layout
Let the navigation rail collapse. Keep the next action in the first view. On wide screens, use a chapter column and a margin for notes, progress and a two-case reasoning exercise. On phones or with Focus reading, place the comparison inside the chapter. A sticky reader navigation strip exposes all six sections. A short exercise should be reachable without crossing a wall of controls.

Keep equations, prose and derivations on a continuous page. Use an inset for a manipulable figure, a decision or an answer entry. Use thin rules to separate related actions. Keep labels concrete, name the operation being learned and explain why a wrong choice is tempting.

## Interaction
Honor reduced motion and keep plots usable when animation is off. Every graph slider needs a label, a current value, a keyboard path and a meaningful reset. Do not communicate an answer only with color or sound. Ambient sound starts off. Provide independent control of short interaction cues and long beatless textures. Keep local data portable between devices.
