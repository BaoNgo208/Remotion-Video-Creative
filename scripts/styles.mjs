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
};

/** Jobs made before there was a choice have no style and are museum. */
export const styleOf = (name = "museum") => {
  if (!Object.hasOwn(STYLES, name)) throw new Error(`Unknown style ${name}`);
  return STYLES[name];
};
