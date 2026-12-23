import { C, pose } from "./ink";

function GlobePaint({ shade, drift }: { shade: boolean; drift: number }) {
  const land = shade ? C.jade : C.mint,
    ice = shade ? C.mist : C.milk;
  return (
    <>
      <circle r="100" fill={shade ? C.sea : C.blue} />
      <g transform={pose(drift, 0)}>
        <g fill={land}>
          <path d="M-8 -29L18 -33L24 -26L44 -25L55 -4L68 -2L53 15L49 37L30 58L21 57L17 42L10 29L12 13L-6 10L-17 14L-32 2L-30 -14Z" />
          <path d="M-23 -36L-14 -46L-6 -44L0 -57L11 -57L9 -67L20 -75L29 -69L23 -57L31 -55L44 -66L59 -64L80 -79L139 -54L135 9L103 14L88 -9L67 -19L76 -9L62 -6L49 -26L55 -33L33 -35L27 -45L29 -36L24 -34L12 -42L6 -36Z" />
          <path d="M-131 -45L-93 -69L-74 -66L-64 -53L-53 -57L-56 -47L-70 -41L-78 -19L-88 -14L-77 -4L-83 1L-98 -11Z" />
          <path d="M-96 0L-74 -3L-60 6L-56 13L-39 19L-50 38L-64 50L-72 70L-81 74L-79 41L-95 24Z" />
          <path d="M55 34L62 26L59 40L52 44ZM-23 -54L-18 -59L-15 -49L-23 -47Z" />
        </g>
        <path
          d="M-68 -94L-40 -111L-17 -90L-27 -74L-44 -68L-49 -80ZM-73 94L-20 83L8 88L28 82L64 95L25 119Z"
          fill={ice}
        />
        <g fill={ice}>
          {[
            [-50, -32, 31],
            [-60, 36, 21],
            [48, -56, 25],
            [34, 17, 26],
            [3, 63, 29],
            [-5, -8, 18],
          ].map(([x, y, w], i) => (
            <g key={i} transform={pose(x, y, 1, -5)}>
              <rect width={w} height="4" rx="2" />
              <rect x={w * 0.35} y="5" width={w * 0.76} height="3" rx="1.5" />
            </g>
          ))}
        </g>
      </g>
    </>
  );
}
export function Globe({
  x = 0,
  y = 0,
  r = 100,
  drift = 0,
  angle = 0,
}: {
  x?: number;
  y?: number;
  r?: number;
  drift?: number;
  angle?: number;
}) {
  return (
    <g transform={pose(x, y, r / 100)}>
      <clipPath id="earth">
        <circle r="100" />
      </clipPath>
      <clipPath id="light">
        <circle cx="-35" cy="-23" r="107" transform={`rotate(${angle})`} />
      </clipPath>
      <g clipPath="url(#earth)">
        <GlobePaint shade drift={drift} />
        <g clipPath="url(#light)">
          <GlobePaint shade={false} drift={drift} />
        </g>
      </g>
    </g>
  );
}
