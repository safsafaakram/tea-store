const WAVE_PATH =
  "M0,42 C60,18 240,68 300,42 C480,20 600,60 780,35 C920,12 1060,58 1200,38 C1290,25 1380,50 1440,38 L1440,70 L0,70 Z";

interface WaveDividerProps {
  /** Color of the section below the wave */
  fill: string;
  /** Mirror the wave horizontally for visual variety */
  mirrorX?: boolean;
  height?: number;
}

export function WaveDivider({ fill, mirrorX = false, height = 70 }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        height: `${height}px`,
        marginTop: `-${height - 1}px`,
        zIndex: 10,
        pointerEvents: "none",
        lineHeight: 0,
      }}
    >
      <svg
        viewBox={`0 0 1440 ${height}`}
        preserveAspectRatio="none"
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          transform: mirrorX ? "scaleX(-1)" : undefined,
        }}
      >
        <path d={WAVE_PATH} fill={fill} />
      </svg>
    </div>
  );
}
