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
};

/** Jobs made before there was a choice have no style and are museum. */
export const styleOf = (name = "museum") => {
  if (!Object.hasOwn(STYLES, name)) throw new Error(`Unknown style ${name}`);
  return STYLES[name];
};
