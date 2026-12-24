// What the runner and the check need to know about each visual style.
export const STYLES = {
  museum: {
    folder: "src/style/museum",
    shot: "MuseumShot",
    captions: "MuseumCaptions",
    reference: "docs/style/museum-reference.jpg",
    kit: "docs/MUSEUM_KIT.md",
    // Sent with the build prompt, in this order.
    files: [
      "docs/MUSEUM_STYLE.md",
      "docs/MUSEUM_KIT.md",
      "src/style/museum/StreetExample.tsx",
    ],
    people: true,
  },
  cutaway: {
    folder: "src/style/cutaway",
    shot: "CutawayShot",
    captions: "CutawayCaptions",
    reference: "docs/style/cutaway-reference.jpg",
    kit: "docs/CUTAWAY_KIT.md",
    files: [
      "docs/CUTAWAY_STYLE.md",
      "docs/CUTAWAY_KIT.md",
      "src/style/cutaway/BreadExample.tsx",
    ],
    people: false,
  },
  poster: {
    folder: "src/style/poster",
    shot: "PosterShot",
    captions: "PosterCaptions",
    reference: "docs/style/poster-reference.jpg",
    kit: "docs/POSTER_KIT.md",
    files: [
      "docs/POSTER_STYLE.md",
      "docs/POSTER_KIT.md",
      "src/style/poster/example/ScoopExample.tsx",
      "src/style/poster/Worker.tsx",
      "src/style/poster/example/scooping.ts",
    ],
    people: true,
  },
  silk: {
    folder: "src/style/silk",
    shot: "SilkShot",
    captions: "SilkCaptions",
    reference: "docs/style/silk-reference.jpg",
    kit: "docs/SILK_KIT.md",
    files: [
      "docs/SILK_STYLE.md",
      "docs/SILK_KIT.md",
      "src/style/silk/example/TendingExample.tsx",
      "src/style/silk/MovingWoman.tsx",
      "src/style/silk/example/tending.ts",
    ],
    people: true,
  },
  backlit: {
    folder: "src/style/backlit",
    shot: "BacklitShot",
    captions: "BacklitCaptions",
    reference: "docs/style/backlit-reference.jpg",
    kit: "docs/BACKLIT_KIT.md",
    files: [
      "docs/BACKLIT_STYLE.md",
      "docs/BACKLIT_KIT.md",
      "src/style/backlit/example/HandoverExample.tsx",
      "src/style/backlit/MovingPeople.tsx",
      "src/style/backlit/example/handover.ts",
    ],
    people: true,
  },
  wool: {
    folder: "src/style/wool",
    shot: "WoolShot",
    captions: "WoolCaptions",
    reference: "docs/style/wool-reference.jpg",
    kit: "docs/WOOL_KIT.md",
    files: [
      "docs/WOOL_STYLE.md",
      "docs/WOOL_KIT.md",
      "src/style/wool/example/FlowerExample.tsx",
    ],
    // People are pictures made by Codex, so there are no joints to check.
    people: false,
    art: true,
  },
};

/** Angway styles also depend on the content pillar of the video. */
const angwayOf = (style) => (id, example) => ({
  reference: `docs/style/${style}-${id}-reference.jpg`,
  files: example.map((f) => `src/creative/angway/${style}/${id}/${f}`),
});
const angway = angwayOf("paper-cut");
const washed = angwayOf("pen-wash");
STYLES["paper-cut"] = {
  folder: "src/style/angway/paper-cut",
  shot: "PaperShot",
  captions: "PaperCaptions",
  kit: "docs/PAPER_CUT_KIT.md",
  files: ["docs/ANGWAY_STYLE.md", "docs/PAPER_CUT_KIT.md"],
  people: true,
  pillars: {
    doiSong: angway("doi-song", [
      "AngwayFishMarket.tsx",
      "performance.ts",
      "scoop.ts",
    ]),
    dinhHuong: angway("dinh-huong", ["AngwayOrientation.tsx"]),
    thienNguyen: angway("thien-nguyen", ["AngwayCrowd.tsx", "cast.ts"]),
  },
};

STYLES["pen-wash"] = {
  folder: "src/style/angway/pen-wash",
  shot: "WashShot",
  captions: "WashCaptions",
  kit: "docs/PEN_WASH_KIT.md",
  files: ["docs/ANGWAY_STYLE.md", "docs/PEN_WASH_KIT.md"],
  people: true,
  pillars: {
    doiSong: washed("doi-song", ["AngwayVideoCall.tsx", "cast.ts"]),
    dinhHuong: washed("dinh-huong", ["AngwayWeekendStall.tsx", "cast.ts"]),
    thienNguyen: washed("thien-nguyen", [
      "AngwaySharedKitchen.tsx",
      "cast.ts",
      "kitchen.tsx",
    ]),
  },
};

/** Every file the styles need, for the check before a job. */
export const styleFiles = () =>
  Object.values(STYLES).flatMap((s) => [
    ...s.files,
    s.kit,
    ...(s.pillars
      ? Object.values(s.pillars).flatMap((p) => [...p.files, p.reference])
      : [s.reference]),
  ]);

/** Jobs made before there was a choice have no style and are museum. */
export const styleOf = (name = "museum", pillar) => {
  if (!Object.hasOwn(STYLES, name)) throw new Error(`Unknown style ${name}`);
  const style = STYLES[name];
  if (!style.pillars) return style;
  if (!Object.hasOwn(style.pillars, pillar ?? ""))
    throw new Error(`Style ${name} needs a pillar, not ${pillar}`);
  const { files, reference } = style.pillars[pillar];
  return { ...style, pillar, reference, files: [...style.files, ...files] };
};
