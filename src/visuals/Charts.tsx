import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { counter, eased } from "../animation/motion";
import type { Scene, Storyboard } from "../storyboard/schema";
import type { Theme } from "./themes";

type Metric = Extract<Scene, { type: "comparison" }>["items"][number];
type NumberStyle = {
  locale: Storyboard["locale"];
  unit?: string;
  decimals?: number;
};

function labelValue(
  value: number,
  { locale = "vi-VN", unit, decimals = 0 }: NumberStyle,
) {
  const number = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value || 0);
  return unit === "%" ? `${number}%` : [number, unit].filter(Boolean).join(" ");
}

export function AnimatedNumber({
  value,
  duration,
  theme,
  ...format
}: NumberStyle & {
  value: number;
  duration: number;
  theme: Theme;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Animated statistic"
      style={{
        fontSize: Math.abs(value) >= 10_000 ? 70 : 116,
        letterSpacing: "-0.06em",
        lineHeight: 1,
        fontWeight: 750,
        color: theme.accent,
        fontVariantNumeric: "tabular-nums",
        marginTop: 35,
        overflowWrap: "anywhere",
      }}
    >
      {labelValue(
        counter(value, frame, Math.min(duration, Math.round(fps * 1.25))),
        format,
      )}
    </Interactive.Div>
  );
}

export function Bars({
  metrics,
  duration,
  theme,
  ...format
}: NumberStyle & {
  metrics: readonly Metric[];
  duration: number;
  theme: Theme;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(...metrics.map(({ value }) => value)) || 1;

  return (
    <div style={{ display: "grid", gap: 21, marginTop: 38, textAlign: "left" }}>
      {metrics.map(({ label, value }, index) => {
        const start = Math.min(
          Math.floor(duration / 3),
          index * Math.round(fps * 0.15),
        );
        const amount = eased(frame - start, Math.min(duration - start, fps));
        return (
          <div key={index}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 8,
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              <span style={{ overflowWrap: "anywhere", minWidth: 0 }}>
                {label}
              </span>
              <span style={{ whiteSpace: "nowrap" }}>
                {labelValue(value, format)}
              </span>
            </div>
            <div
              style={{
                backgroundColor: theme.surface,
                height: 22,
                borderRadius: 5,
                overflow: "hidden",
              }}
            >
              <Interactive.Div
                name="Chart bar"
                style={{
                  backgroundColor:
                    index % 2 === 0 ? theme.accent : theme.secondary,
                  width: `${(value / max) * amount * 100}%`,
                  height: "100%",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ComparisonCards({
  items,
  duration,
  theme,
  ...format
}: NumberStyle & {
  items: readonly [Metric, Metric];
  duration: number;
  theme: Theme;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 18,
        marginTop: 45,
      }}
    >
      {items.map(({ label, value }, index) => (
        <Interactive.Div
          name="Comparison card"
          key={index}
          style={{
            backgroundColor: theme.surface,
            borderRadius: 22,
            minHeight: 175,
            textAlign: "left",
            borderTop: `4px solid ${index === 0 ? theme.accent : theme.secondary}`,
            padding: 20,
            boxSizing: "border-box",
            overflowWrap: "anywhere",
          }}
        >
          <div style={{ color: theme.muted, fontSize: 23, fontWeight: 700 }}>
            {label}
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 750,
              letterSpacing: "-0.04em",
              marginTop: 16,
            }}
          >
            {labelValue(counter(value, frame, Math.min(duration, fps)), format)}
          </div>
        </Interactive.Div>
      ))}
    </div>
  );
}
