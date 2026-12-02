import { Box } from "@chakra-ui/react";

/** [path, glow width (0 for none), stroke opacity, stroke width], drawn in order. */
type Trace = [string, number, number, number];

const DESKTOP_TRACES: Trace[] = [
  ["M0 303L150 177L170 0", 0, 0.55, 2],
  ["M0 230L100 143L128 0", 20, 1, 5],
  ["M240 186L470 186L500 157L660 157", 12, 0.8, 3],
  ["M560 93L690 93", 12, 0.7, 3],
  ["M1210 195L1070 195L1040 151L880 151", 12, 0.8, 3],
  ["M1372 186L1282 186L1136 272", 20, 1, 5],
  ["M1240 236L1112 311", 0, 0.55, 2],
  ["M1412 0L1460 218L1536 311", 0, 0.6, 2],
  ["M1372 0L1430 329L1536 463", 24, 1, 6],
  ["M1536 756L1402 756L1322 640L1322 407", 0, 0.8, 3],
  ["M1536 815L1300 815L1208 899", 20, 1, 5],
  ["M1536 873L1237 873", 0, 0.5, 2],
  ["M1292 436L1296 657L1188 785L1186 861L1164 893L1010 893", 0, 0.55, 2],
  ["M1248 480L1254 617L1150 745L1146 823L1124 858L968 858", 20, 1, 5],
  ["M0 873L232 873L330 815", 20, 1, 5],
  ["M230 567L230 684L330 815L540 815", 16, 0.9, 4],
  ["M254 553L254 669L344 785L540 785", 0, 0.5, 2],
  ["M0 771L70 771L140 669L140 538", 0, 0.8, 3],
  ["M124 381L226 321", 0, 0.55, 2],
  ["M68 340L130 340L230 282L320 282", 20, 1, 5]
];

const PHONE_TRACES: Trace[] = [
  ["M52 144L16 166", 0, 0.55, 1.5],
  ["M0 150L24 150L60 128L190 128", 12, 1, 3],
  ["M390 178L350 178L314 154L266 154", 12, 1, 3],
  ["M326 175L360 198", 0, 0.55, 1.5],
  ["M390 666L316 666", 0, 0.5, 1.5],
  ["M390 686L300 686L262 722", 12, 1, 3],
  ["M96 796L226 796L238 784L316 784", 8, 0.8, 2],
  ["M0 700L150 700L190 664", 12, 1, 3],
  ["M0 720L120 720", 0, 0.45, 1.5]
];

const DESKTOP_VIEWBOX = {
  width: 1536,
  height: 960 
};
const PHONE_VIEWBOX = {
  width: 390,
  height: 844 
};
const DELAY_STEP_DESKTOP = 0.12;
const DELAY_STEP_PHONE = 0.15;

const TraceDrawing = ({ id, traces, viewBox, delayStep, className }: {
  id: string;
  traces: Trace[];
  viewBox: { width: number; height: number; };
  delayStep: number;
  className: string;
}) => (
  <svg
    aria-hidden="true"
    height="100%"
    preserveAspectRatio="xMidYMid slice"
    style={{
      position: "absolute",
      inset: 0 
    }}
    viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
    width="100%"
  >
    <defs>
      <linearGradient
        gradientUnits="userSpaceOnUse" id={id} x1="0"
        x2={viewBox.width} y1="0" y2={viewBox.height}>
        <stop offset="0" stopColor="#8BF7EF" />
        <stop offset="0.5" stopColor="#5AE0DB" stopOpacity="0.8" />
        <stop offset="1" stopColor="#2BA89D" />
      </linearGradient>
    </defs>
    {traces.map(([d, glow, opacity, width], index) => {
      const style = { animationDelay: `${(index * delayStep).toFixed(2)}s` };
      return (
        <g key={d}>
          {glow > 0 && (
            <path
              className={className} d={d} fill="none"
              stroke="#2ED3C4" strokeLinecap="round" strokeLinejoin="round"
              strokeOpacity="0.18" strokeWidth={glow} style={style} />
          )}
          <path
            className={className} d={d} fill="none"
            stroke={`url(#${id})`} strokeLinecap="round" strokeLinejoin="round"
            strokeOpacity={opacity} strokeWidth={width} style={style} />
        </g>
      );
    })}
  </svg>
);

/** Two drawings, one per layout, each scaled as a unit to fill the hero. */
export const HeroTraces = () => (
  <>
    <Box
      aria-hidden="true" hideBelow="md" inset={0}
      position="absolute">
      <TraceDrawing
        className="hero-trace" delayStep={DELAY_STEP_DESKTOP} id="heroTealDesktop"
        traces={DESKTOP_TRACES} viewBox={DESKTOP_VIEWBOX} />
    </Box>
    <Box
      aria-hidden="true" hideFrom="md" inset={0}
      position="absolute">
      <TraceDrawing
        className="hero-trace hero-trace-phone" delayStep={DELAY_STEP_PHONE} id="heroTealPhone"
        traces={PHONE_TRACES} viewBox={PHONE_VIEWBOX} />
    </Box>
  </>
);
