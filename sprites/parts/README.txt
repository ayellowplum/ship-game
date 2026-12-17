Drop part art here as <type>_<team>.png and it replaces the placeholder block, no code changes.

type: core, frame, armour, thruster, side_jet, autocannon, railgun, flak, rocket
team: you, foe        e.g. railgun_you.png, armour_foe.png

- Top-down, facing UP (the top of the image is the part's front). The game rotates it.
- The image is centred on the part's cell and scaled so its WIDTH = one cell (14 logical px).
- Square = exactly one cell. A taller image (long barrel) keeps its aspect and sticks out equally above and below the cell.
- Transparent background. 256 px wide is plenty.

Ship hull (one machine, not separate tiles)
- A part image is now only the MODULE (turret, engine, core...). It sits on a shared hull drawn under the whole ship
  (src/render/hull.ts): flush panel seams between cells, brackets and bolts on shared edges, conduits from guns and
  engines to the core, a side wall and a cast shadow. Leave the cell area around the module transparent.
- Hull pieces: hull_<mask>_<team>.png, mask = filled neighbours N=1 E=2 S=4 W=8 (0..15), e.g. hull_5_you.png = cells
  above and below. Same width rule (width = one cell); extra height below the square is the side wall.
  When all 16 exist for a team they replace the drawn plate; the shadow is still drawn by the game.
