# Pen-and-wash kit reference

Everything a video needs, so the source does not have to be read. From `creative/<job>/`, import from `../../src/style/angway/pen-wash`. The examples live deeper in the project, so their import paths differ.

## Units

The page is 720 x 1280 pixels, 30 fps, and everything is drawn in page pixels. Drawing and movement take the time in **seconds**, local to the shot. `left` and `right` are always sides of the picture, not of the person. A table's back edge is at y 806 and its front edge at y 1000.

## Shot

```tsx
<WashShot variant={doiSong}            // doiSong | dinhHuong | thienNguyen
  draw={(t) => svg}                    // setting, people, table, props, arms
  wash={(t) => svg}                    // places the colour has reached; default variant.reached
  lines={[{ from: 0.1, text: "…" }]}   // single shot only, at most two rows of 28 characters
/>
```

- A narrated video leaves `lines` out and puts `WashCaptions {lines, pillar}` once above all shots; its lines are in frames.
- Words sit at y 1110 to 1215. Keep faces, hands and key objects above y 1040, where the drawing fades into the paper.
- `draw` is shown twice per frame, in ink and in colour, so it must depend only on `t`.

## Colour is the story

The page starts as an ink drawing and colour spreads from **one small action**. `wash` returns SVG shapes; their edges turn ragged on their own.

- `Bloom {at, r, progress}`: colour running out from a place. Start it on the moment of the action, not before, and give it 3 to 4.5 s: `progress={ramp(t, 2.7, 7)}`.
- Several shapes add up. Do not join them into one path: parts drawn in opposite directions cancel out.
- Leave ink and bare paper somewhere at the end, mostly at the top and edges.

| | `doiSong` | `dinhHuong` | `thienNguyen` |
|---|---|---|---|
| Colour at the start | The people | The person trying | The people already helping |
| It spreads from | The object or act that joins them | The step being tried | The newcomer's hands |
| Stays ink | Edges of the room | The other option, to the end | The newcomer, until the hands have done something |
| Example | `AngwayVideoCall` | `AngwayWeekendStall` | `AngwaySharedKitchen` |

## Drawing

- `Shape {d, wash?, ink?, w = 2, off = 2, opacity?, smooth?}`: one object: paper, wash slightly off the line, ink. `ink={null}` for no line, or another path. Without `wash` it always stays ink.
- `Glaze {d, c?, o?, soft?}`: shadow or fold over a shape, in colour only. `Ink {d, w?, o?, c?}`: a line.
- `Table {wash?, front?}`, `Shadow {x, y, w}` under things on the table, `House {x, y, w, wash}` (stands on y 480), `Leaves {seed, at, spread, count, size}`, `rect(x, y, w, h)`, `leaf(x, y, length, angle)`.
- Lines are clean and never wobble; only colour has rough edges. Line width 1.8 to 2.4 for outlines, 1 to 1.6 for detail.
- Bright, warm washes: butter, coral, leaf, sky, honey wood. No black, no dark scenes, no gradients.

## People

People stand behind a table or counter and are seen from the waist up. Never draw an arm or neck yourself: the rig joins them. The one exception is a hand resting over someone's shoulder, as in `AngwayVideoCall`.

```tsx
const LOOK: Look = {
  outfit: { main: "#a9c48a", shade: "#5f8c4c", apron: "#fff3d6" },
  // outfit also takes collar "round" | "shirt", print (sprigs), sleeve (1 ends at the elbow)
  hair: "bob", // "long" | "bun" | "short" | "scarf" | "cap"
  // color (hair), cover (scarf or cap), man, old, glasses
};
const girl: Actor = {
  person: { at: [584, 586], half: 82, head: 1, facing: -1 }, // throat, half shoulder width, 1 faces right
  script: { seed: 3, left: {…}, right: {…}, head: […] },
};
const rig = act(girl, t);
<Figure rig={rig} look={LOOK} />                       // before the table
<Table />
<Arm rig={rig} side="left" outfit={LOOK.outfit} />     // after the table; both arms, always
<Arm rig={rig} side="right" outfit={LOOK.outfit} />
```

- Order: setting, `Figure` from back to front, `Table`, things lying on it, `Arm` with what it holds, props in front.
- One or two people: `half` 88 to 98, `head` 1.1 to 1.18. Three: `half` 82 to 90, `head` 1, throats about 220 px apart. The throat is at y 540 to 605. The top of the head is about 210 px above the throat at `head` 1.
- Export every `Actor` from `cast.ts`, so its movement can be checked.

### Script

Every track is a list of keys, `[seconds, …values]`. Movement flows through keys and rests only where a value repeats, so hold a pose with two equal keys.

| Track | Values |
|---|---|
| `left`, `right` | `path`: `[t, x, y, up]`, or a function of `t`; `shape`: `[t, name]`; `dir`: `[t, degrees]` |
| `head` | tilt in degrees within ±13, nod (+ down) and turn, each -1 to 1 |
| `gaze` | x (+ the way the person faces), y (+ down), -1 to 1 |
| `lids` | 1 open, 0.65 to 0.75 looking down |
| `lean` | degrees within ±3, step sideways in pixels |
| `mouth` | 0 resting smile to 1 open; `...speech(from, to)` for talking |
| `brow` | -1 to 1 |
| `blinks` | times; put one on every large change of gaze |

- `path` is the point where the hand touches something, on the page. `up` is how high that point is above the table: 0 resting on it, 20 to 40 working just above it, 90 to 140 in front of the chest. `up` decides how the elbow bends, so give it an honest value.
- Shapes: `rest`, `flat` (pressing), `point`, `pinch` (thumb and index), `grip` (fist round a handle), `hold` (round a glass), `write`. The hand has the shape **by** its time and changes during the 0.3 s before.
- `dir` is where the fingers point: 0 right, 90 toward the viewer, 180 left. Left arms work at 20 to 85, right arms at 95 to 200. The wrist bends at most 48°.
- Give a thing in one hand to its arm, hung on the contact: `<Arm … held={<Glass at={rig.arms.right.contact} />} />`. It then lies in front of the sleeve and behind the fingers. Never draw it before the `Arm`, or the sleeve cuts it. For something two hands hold, use both contacts.
- An arm reaches about 270 px from the shoulder at `half` 84, counting depth. Two hands should not rest on the same spot.
- A hand held in front of the chest needs its elbow outside: keep it on its own half of the body or near the middle.

The rig adds breathing, a lean toward the working hands, a shoulder that follows a raised hand, a head that follows the eyes, and loose hair that trails. Do not add these yourself.

### Shoulders

The rig draws one slope from the neck over the round of the arm, the same on both sides. Never add shoulder pads, sleeves or seams on top. What the script must do:

- Leave at least `half` + 25 px between a throat and the edge of the page, and about 220 px between two throats, so no shoulder is cut or covered.
- Put a resting hand well onto the table, at y 850 to 865 and at least 25 px outside its shoulder's x or clearly inside it. A hand at the back edge of the table pushes the elbow away from the body and shortens the sleeve.
- Keep both shoulders within 14 px of the same height: `lean` within ±2 while a hand is raised.

### Things in the hand

What a person holds is part of the story, so it stays in sight during the **whole** movement, not only in the first and last pose.

- Hold tall things low, at the lower third, and near their side: draw the prop so that most of it lies above and beyond the contact, away from the palm. `Glass` in the `AngwayWeekendStall` example does this.
- Keep the hand in front of the middle of the body, not of its own sleeve, and let the fingers come from the side: `dir` 180 to 196 for a right hand, 0 to -16 for a left one.
- Lift by 30 to 40 px. A higher lift turns the forearm upright, in front of the thing.
- Keep the tilt within ±6°, and only things of the setting behind it, never another hand.
- Declare it on the `Actor`, and the check measures how much the hand and arm hide, 40% at most:

```ts
export const GLASS: Held = [-34, -72, 14, 30]; // left, top, right, bottom around the contact
const owner: Actor = { person, script, holds: { right: GLASS } };
```

### Acting

- Eyes go first, then the head 0.1 to 0.3 s later, then the hand.
- Before a large movement, move a little the other way: hands dip before they lift, and come together before they pull.
- Carry things in an arc: raise `up` in the middle of the way.
- Nobody freezes while another acts, but only one person makes the large movement at a time. Offset blinks and give each person another `seed`.
- Unsupported: walking, sitting, full figures, faces seen from the front or behind, children. Step in from the side with `lean`.

## Helpers

`track(t, keys)` returns the values; `ramp(t, from, to)` is a smooth 0 to 1; `mix(a, b, k)` blends two points; `lerp`, `clamp`.

## Checking movement

```text
node scripts/check-wash.mjs creative/<job>/cast.ts [seconds]
```

It reports hands out of reach, bones that change length, elbows and wrists bent too far, uneven shoulders, sleeves shortened by an elbow pointing away, held things hidden by the arm, jumps, and stretched necks. Fix a FAIL in the keys: bring the target closer, change `dir`, or allow more time. It only knows things declared in `holds`, and does not see other overlaps, so look at every hand in full size as well.
