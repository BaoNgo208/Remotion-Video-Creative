import { Interactive } from "remotion";
import type { SceneProps } from "./types";
import { AnimatedNumber, Bars, ComparisonCards } from "../visuals/Charts";
import { SceneCopy, SceneFrame } from "../visuals/SceneFrame";
import type { Theme } from "../visuals/themes";

function Motif({
  variant,
  theme,
}: {
  variant: "orbit" | "rings";
  theme: Theme;
}) {
  return (
    <Interactive.Svg
      name="Title ornament"
      width={420}
      height={280}
      viewBox="0 0 420 280"
      style={{ display: "block", margin: "0 auto 32px" }}
    >
      {variant === "orbit" ? (
        <>
          <path
            d="M210 17C175 69 130 117 130 157a80 80 0 0 0 160 0c0-40-45-88-80-140Z"
            fill={theme.surface}
            stroke={theme.accent}
            strokeWidth="4"
          />
          <path
            d="M171 161a43 43 0 0 0 39 42"
            fill="none"
            stroke={theme.secondary}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <ellipse
            cx="210"
            cy="172"
            rx="173"
            ry="51"
            transform="rotate(-16 210 172)"
            fill="none"
            stroke={theme.secondary}
            strokeWidth="2"
          />
          <circle cx="349" cy="120" r="9" fill={theme.accent} />
          <circle cx="59" cy="222" r="5" fill={theme.secondary} />
        </>
      ) : (
        <>
          <path
            d="M47 199Q128 97 204 187Q258 237 373 165M47 221Q135 134 204 210Q257 250 373 192M47 244Q135 174 204 233Q270 280 373 218"
            fill="none"
            stroke={theme.secondary}
            strokeWidth="3"
          />
          <path d="M142 144a69 69 0 0 1 138 0" fill={theme.accent} />
        </>
      )}
    </Interactive.Svg>
  );
}

export function TitleScene({ scene, theme }: SceneProps<"title">) {
  const motif = scene.motif ?? "orbit";
  return (
    <SceneFrame scene={scene} theme={theme} layout="center">
      {motif !== "none" && <Motif variant={motif} theme={theme} />}
      <SceneCopy
        scene={scene}
        theme={theme}
        size={76}
        centered={(scene.layout ?? "center") === "center"}
      />
    </SceneFrame>
  );
}

export function QuestionScene({ scene, theme }: SceneProps<"question">) {
  return (
    <SceneFrame scene={scene} theme={theme} layout="center">
      <div
        style={{ borderBlock: `2px solid ${theme.accent}`, padding: "37px 0" }}
      >
        <SceneCopy
          scene={scene}
          theme={theme}
          size={68}
          centered={(scene.layout ?? "center") === "center"}
        />
      </div>
      {scene.prompt && (
        <Interactive.P
          name="Prompt"
          style={{ color: theme.accent, fontSize: 32, margin: "30px 0 0" }}
        >
          {scene.prompt}
        </Interactive.P>
      )}
    </SceneFrame>
  );
}

export function StatisticScene({
  scene,
  theme,
  locale,
}: SceneProps<"statistic">) {
  return (
    <SceneFrame scene={scene} theme={theme}>
      <SceneCopy
        scene={scene}
        theme={theme}
        centered={scene.layout === "center"}
      />
      <AnimatedNumber
        value={scene.value}
        duration={scene.durationInFrames}
        unit={scene.unit}
        decimals={scene.decimals}
        locale={locale}
        theme={theme}
      />
      {scene.bars && (
        <Bars
          metrics={scene.bars}
          duration={scene.durationInFrames}
          unit={scene.unit}
          decimals={scene.decimals}
          locale={locale}
          theme={theme}
        />
      )}
    </SceneFrame>
  );
}

export function ComparisonScene({
  scene,
  theme,
  locale,
}: SceneProps<"comparison">) {
  return (
    <SceneFrame scene={scene} theme={theme}>
      <SceneCopy
        scene={scene}
        theme={theme}
        centered={scene.layout === "center"}
      />
      <ComparisonCards
        items={scene.items}
        duration={scene.durationInFrames}
        unit={scene.unit}
        decimals={scene.decimals}
        locale={locale}
        theme={theme}
      />
    </SceneFrame>
  );
}

export function TimelineScene({ scene, theme }: SceneProps<"timeline">) {
  return (
    <SceneFrame scene={scene} theme={theme}>
      <SceneCopy
        scene={scene}
        theme={theme}
        centered={scene.layout === "center"}
      />
      <ol
        style={{
          listStyle: "none",
          margin: "46px 0 0 9px",
          padding: 0,
          borderLeft: `2px solid ${theme.accent}`,
          textAlign: "left",
        }}
      >
        {scene.events.map(({ time, label }, index) => (
          <li
            key={index}
            style={{
              position: "relative",
              padding: "0 0 22px 27px",
              overflowWrap: "anywhere",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: -8,
                top: 6,
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: theme.accent,
              }}
            />
            <Interactive.Div
              name="Timeline time"
              style={{ fontSize: 23, fontWeight: 700, color: theme.accent }}
            >
              {time}
            </Interactive.Div>
            <Interactive.Div
              name="Timeline event"
              style={{ fontSize: 31, lineHeight: 1.14, marginTop: 5 }}
            >
              {label}
            </Interactive.Div>
          </li>
        ))}
      </ol>
    </SceneFrame>
  );
}

export function ExplanationScene({ scene, theme }: SceneProps<"explanation">) {
  return (
    <SceneFrame scene={scene} theme={theme}>
      <SceneCopy
        scene={scene}
        theme={theme}
        centered={scene.layout === "center"}
      />
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: "40px 0 0",
          display: "grid",
          gap: 14,
        }}
      >
        {scene.points.map((point, index) => (
          <li key={index}>
            <Interactive.Div
              name="Explanation point"
              style={{
                backgroundColor: theme.surface,
                borderLeft: `4px solid ${theme.accent}`,
                padding: "18px 24px",
                textAlign: "left",
                fontSize: 32,
                lineHeight: 1.15,
                overflowWrap: "anywhere",
              }}
            >
              {point}
            </Interactive.Div>
          </li>
        ))}
      </ul>
    </SceneFrame>
  );
}

export function ConclusionScene({ scene, theme }: SceneProps<"conclusion">) {
  return (
    <SceneFrame scene={scene} theme={theme} layout="center">
      <SceneCopy
        scene={scene}
        theme={theme}
        size={66}
        centered={(scene.layout ?? "center") === "center"}
      />
      {scene.takeaway && (
        <Interactive.Div
          name="Takeaway"
          style={{
            color: theme.accent,
            borderTop: `2px solid ${theme.accent}`,
            marginTop: 44,
            paddingTop: 27,
            fontSize: 35,
            lineHeight: 1.18,
            fontWeight: 700,
            overflowWrap: "anywhere",
          }}
        >
          {scene.takeaway}
        </Interactive.Div>
      )}
    </SceneFrame>
  );
}
