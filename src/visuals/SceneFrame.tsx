import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Interactive,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  eased,
  fadeIn,
  fadeOut,
  scaleIn,
  slideIn,
  slideOut,
  springIn,
  textReveal,
} from "../animation/motion";
import type { Scene } from "../storyboard/schema";
import type { Theme } from "./themes";

export function Background({ theme }: { theme: Theme }) {
  const line = `color-mix(in srgb, ${theme.foreground} 9%, transparent)`;
  const patterns = {
    grid: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
    rings: `repeating-radial-gradient(ellipse at 15% 115%, transparent 0 42px, ${line} 43px, transparent 44px 70px)`,
    rule: `linear-gradient(90deg, transparent 53px, ${line} 54px, transparent 55px)`,
  };
  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.background,
        backgroundImage: patterns[theme.pattern],
        backgroundSize: theme.pattern === "grid" ? "48px 48px" : undefined,
        maskImage: "linear-gradient(#000, #000 50%, #0009)",
      }}
    />
  );
}

export function SceneCopy({
  scene,
  theme,
  size = 62,
  centered = false,
}: {
  scene: Scene;
  theme: Theme;
  size?: number;
  centered?: boolean;
}) {
  return (
    <div
      style={{
        textAlign: centered ? "center" : "left",
        overflowWrap: "anywhere",
      }}
    >
      {scene.eyebrow && (
        <Interactive.Div
          name="Eyebrow"
          style={{
            color: theme.accent,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.13em",
            textTransform: "uppercase",
            marginBottom: 21,
          }}
        >
          {scene.eyebrow}
        </Interactive.Div>
      )}
      <Interactive.H1
        name="Heading"
        style={{
          fontFamily: theme.headingFont,
          fontSize: size,
          lineHeight: 1.04,
          fontWeight: 700,
          letterSpacing: theme.pattern === "grid" ? "-0.045em" : "-0.025em",
          textWrap: "balance",
          margin: 0,
        }}
      >
        {scene.title}
      </Interactive.H1>
      {scene.body && (
        <Interactive.P
          name="Supporting copy"
          style={{
            fontSize: 30,
            lineHeight: 1.28,
            margin: "22px 0 0",
            color: theme.muted,
            textWrap: centered ? "balance" : "pretty",
          }}
        >
          {scene.body}
        </Interactive.P>
      )}
    </div>
  );
}

export function ContentMotion({
  scene,
  children,
  style,
}: {
  scene: Scene;
  children: ReactNode;
  style?: CSSProperties;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const {
    entrance = "slide",
    exit = "none",
    frames = 22,
  } = scene.animation ?? {};
  const duration = scene.durationInFrames;
  const count = Math.min(frames, Math.max(1, Math.floor(duration / 2)));
  const amount = eased(frame, count);
  const leave = exit === "none" ? 1 : fadeOut(frame, duration, count);
  const enterOpacity =
    entrance === "none" || entrance === "reveal" ? 1 : fadeIn(frame, count);
  const offset =
    (entrance === "slide" ? slideIn(amount) : 0) +
    (exit === "slide" ? slideOut(leave) : 0);
  const scale =
    entrance === "spring"
      ? scaleIn(springIn(frame, fps, count), 0.86)
      : entrance === "scale"
        ? scaleIn(amount)
        : 1;
  return (
    <div
      style={{
        ...style,
        opacity: enterOpacity * leave,
        translate: `0 ${offset}px`,
        scale,
        clipPath: entrance === "reveal" ? textReveal(amount) : undefined,
      }}
    >
      {children}
    </div>
  );
}

export function SceneFrame({
  scene,
  theme,
  children,
  layout = "editorial",
  art,
}: {
  scene: Scene;
  theme: Theme;
  children: ReactNode;
  layout?: NonNullable<Scene["layout"]>;
  art?: ReactNode;
}) {
  const centered = (scene.layout ?? layout) === "center";
  return (
    <AbsoluteFill style={{ color: theme.foreground, fontFamily: theme.font }}>
      <Background theme={theme} />
      {art}
      {art && (
        <AbsoluteFill
          style={{
            backgroundImage: centered
              ? `linear-gradient(transparent 6%, color-mix(in srgb, ${theme.background} 93%, transparent) 39% 61%, transparent 95%)`
              : `linear-gradient(${theme.background}, color-mix(in srgb, ${theme.background} 40%, transparent) 29%, transparent 63%)`,
          }}
        />
      )}
      <AbsoluteFill
        style={{
          padding: `96px 58px ${scene.subtitles?.length ? 220 : 120}px`,
          boxSizing: "border-box",
          justifyContent: centered ? "center" : "flex-start",
          alignItems: centered ? "center" : "stretch",
        }}
      >
        <ContentMotion
          scene={scene}
          style={{ width: "100%", textAlign: centered ? "center" : "left" }}
        >
          {children}
        </ContentMotion>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
