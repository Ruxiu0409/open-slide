import {
  type DesignSystem,
  type Page,
  type SlideMeta,
  type SlideTransition,
  Step,
  Steps,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import {
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useRef,
} from 'react';
import h3Video from './assets/h3-m6.mp4';
import logoApple from './assets/logos/apple.svg';
import logoDeepseek from './assets/logos/deepseek-color.svg';
import logoGoogle from './assets/logos/google-color.svg';
import logoLmstudio from './assets/logos/lmstudio.svg';
import logoMeta from './assets/logos/meta-color.svg';
import logoMistral from './assets/logos/mistral-color.svg';
import logoMoonshot from './assets/logos/moonshot.svg';
import logoNvidia from './assets/logos/nvidia-color.svg';
import logoOllama from './assets/logos/ollama.svg';
import logoOpenai from './assets/logos/openai.svg';
import logoQwen from './assets/logos/qwen-color.svg';
import logoZai from './assets/logos/zai.svg';
import qrInstagram from './assets/me/qr-instagram.png';
import qrLinkedin from './assets/me/qr-linkedin.png';
import qrX from './assets/me/qr-x.png';
import rayAvatar from './assets/me/ray-avatar.jpg';

export const design: DesignSystem = {
  palette: { bg: '#FFFEFC', text: '#191919', accent: '#E8553B' },
  fonts: {
    display:
      '"Inter", "PingFang TC", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, sans-serif',
    body: '"Inter", "PingFang TC", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, sans-serif',
  },
  typeScale: { hero: 132, body: 34 },
  radius: 24,
};

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&display=swap';
const FONT_LINK_ID = 'osd-webfont-mac-mini-llm-deploy';
const STYLE_ID = 'osd-styles-mac-mini-llm-deploy';
const KEYFRAMES = `
@keyframes fw-draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }
@keyframes fw-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes fw-grow { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes fw-ctx-track {
  0% { transform: translateX(-95px) }
  12%, 33.33% { transform: translateX(-295px) }
  45.33%, 66.67% { transform: translateX(-535px) }
  78.67%, 100% { transform: translateX(-715px) }
}
[data-osd-step="pending"] .fw-grow-on-reveal { transform: scaleX(0) }
[data-osd-step="revealed"] .fw-grow-on-reveal {
  animation: fw-grow 0.7s cubic-bezier(0, 0, 0.2, 1) var(--fw-delay, 0s) both;
}
[data-osd-step="revealed"] .fw-ctx-on-reveal {
  animation: fw-ctx-track 3.6s cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
@keyframes fw-flow { from { transform: translateX(-70px) } to { transform: translateX(0) } }
@keyframes fw-flow-d { from { transform: translateX(-44px) } to { transform: translateX(0) } }
@keyframes fw-flow-s { from { transform: translateX(-440px) } to { transform: translateX(0) } }
[data-osd-step="revealed"] .fw-flow-d { animation: fw-flow-d 0.5s linear infinite }
[data-osd-step="revealed"] .fw-flow-s { animation: fw-flow-s 5s linear infinite }
[data-osd-step="revealed"] .fw-flow-on-reveal { animation: fw-flow 0.7s linear infinite }
@keyframes fw-tok0 {
  0%, 12% { opacity: 0; transform: translateX(-24px) }
  18%, 100% { opacity: 1; transform: none }
}
@keyframes fw-tok1 {
  0%, 32% { opacity: 0; transform: translateX(-24px) }
  38%, 100% { opacity: 1; transform: none }
}
@keyframes fw-tok2 {
  0%, 52% { opacity: 0; transform: translateX(-24px) }
  58%, 100% { opacity: 1; transform: none }
}
@keyframes fw-tok3 {
  0%, 72% { opacity: 0; transform: translateX(-24px) }
  78%, 100% { opacity: 1; transform: none }
}
[data-osd-step="revealed"] .fw-tok0 { animation: fw-tok0 4s linear -2.6s infinite }
[data-osd-step="revealed"] .fw-tok1 { animation: fw-tok1 4s linear -2.6s infinite }
[data-osd-step="revealed"] .fw-tok2 { animation: fw-tok2 4s linear -2.6s infinite }
[data-osd-step="revealed"] .fw-tok3 { animation: fw-tok3 4s linear -2.6s infinite }
@keyframes fw-pop { from { opacity: 0; transform: scale(0.4) } to { opacity: 1; transform: none } }
[data-osd-step="pending"] .fw-pop-on-reveal { opacity: 0 }
@keyframes fw-stretch {
  0% { width: 105px }
  35%, 55% { width: 840px }
  100% { width: 1680px }
}
[data-osd-step="revealed"] .fw-stretch-on-reveal {
  animation: fw-stretch 2.6s cubic-bezier(0.4, 0, 0.2, 1) both;
}
[data-osd-step="revealed"] .fw-pop-on-reveal {
  animation: fw-pop 0.35s cubic-bezier(0, 0, 0.2, 1) var(--fw-delay, 0s) both;
}
.fw-deck [data-osd-step] {
  transition: opacity 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) !important;
}
@media (prefers-reduced-motion: reduce) {
  .fw-deck [data-osd-step] { transition: none !important; }
}
`;

if (typeof document !== 'undefined') {
  let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  if (link.href !== FONT_HREF) link.href = FONT_HREF;

  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== KEYFRAMES) style.textContent = KEYFRAMES;
}

const MONO = '"SF Mono", Menlo, Monaco, "PingFang TC", monospace';

const INK = '#191919';
const BODY = '#5F5E5B';
const SOFT = '#9B9A97';
const RULE = 'rgba(25,25,25,0.12)';
const TRACK = 'rgba(25,25,25,0.09)';
const YELLOW = '#F8DA7E';
const BLUE = '#8DBDEB';
const GREEN = '#A6D4B2';
const TINT_YELLOW = '#FBF3DB';
const TINT_BLUE = '#E7F3F8';
const TINT_PINK = '#FAF1F5';
const TINT_GREEN = '#EDF3EC';
const TINT_ORANGE = '#FBEDE3';
const TINT_PURPLE = '#F1EEF8';
const TINT_GREY = '#F1F1EF';
const CORAL = '#E8553B';

const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';

export const transition: SlideTransition = {
  duration: 240,
  exit: {
    duration: 240,
    easing: 'cubic-bezier(0.4, 0, 1, 1)',
    keyframes: [{ opacity: 1 }, { opacity: 1 }],
  },
  enter: {
    duration: 240,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(5px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

const abs = (left: number, top: number, width?: number, height?: number): CSSProperties => {
  const style: CSSProperties = { position: 'absolute', left, top };
  if (width !== undefined) style.width = width;
  if (height !== undefined) style.height = height;
  return style;
};

const root: CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100%',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  fontFamily: 'var(--osd-font-body)',
  fontVariantNumeric: 'tabular-nums',
  WebkitFontSmoothing: 'antialiased',
};

const Title = ({ children }: { children: ReactNode }) => (
  <h1
    style={{
      margin: 0,
      fontFamily: 'var(--osd-font-display)',
      fontSize: 'var(--osd-size-hero)',
      fontWeight: 780,
      lineHeight: 1.08,
      letterSpacing: '-0.04em',
      wordSpacing: '0.08em',
      color: 'var(--osd-text)',
    }}
  >
    {children}
  </h1>
);

const Heading = ({ children, size = 104 }: { children: ReactNode; size?: number }) => (
  <h2
    style={{
      margin: 0,
      fontFamily: 'var(--osd-font-display)',
      fontSize: size,
      fontWeight: 780,
      lineHeight: 1.08,
      letterSpacing: size >= 100 ? '-0.04em' : '-0.03em',
      wordSpacing: '0.08em',
      color: 'var(--osd-text)',
    }}
  >
    {children}
  </h2>
);

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      fontSize: 26,
      fontWeight: 650,
      letterSpacing: '-0.01em',
      color: 'var(--osd-accent)',
    }}
  >
    {children}
  </div>
);

const Mark = ({ size = 24 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    width={size * 0.8}
    height={size}
    viewBox="0 0 20 25"
    style={{ display: 'block' }}
  >
    <path
      d="M10 24C8.5 20 1.5 15 1.5 9.5a8.5 8.5 0 0 1 17 0C18.5 15 11.5 20 10 24Z"
      fill="#191919"
    />
    <circle cx="10" cy="9.5" r="3.4" fill="#FFFEFC" />
  </svg>
);

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  const pad2 = (n: number) => String(n).padStart(2, '0');
  return (
    <div
      style={{
        position: 'absolute',
        left: 120,
        right: 120,
        top: 1000,
        height: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: 21,
        color: SOFT,
      }}
    >
      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Mark size={24} />
        <span style={{ color: INK, fontWeight: 720, letterSpacing: '-0.02em' }}>
          本地 LLM 新手入門
        </span>
      </span>
      <span>
        {pad2(current)} / {pad2(total)}
      </span>
    </div>
  );
};

const Highlight = ({ children, color = '#FCE38A' }: { children: ReactNode; color?: string }) => (
  <span
    style={{
      background: color,
      borderRadius: '6px 12px 8px 14px',
      padding: '0 6px',
      margin: '0 -2px',
      color: INK,
      WebkitBoxDecorationBreak: 'clone',
      boxDecorationBreak: 'clone',
    }}
  >
    {children}
  </span>
);

const TintCard = ({
  tint = TINT_BLUE,
  style,
  children,
}: {
  tint?: string;
  style?: CSSProperties;
  children: ReactNode;
}) => (
  <div
    style={{
      position: 'relative',
      boxSizing: 'border-box',
      borderRadius: 'var(--osd-radius)',
      background: tint,
      padding: '34px 44px 32px',
      ...style,
    }}
  >
    {children}
  </div>
);

const Ink = ({
  width,
  height,
  viewBox,
  style,
  wobble = 2.2,
  children,
}: {
  width: number;
  height: number;
  viewBox?: string;
  style?: CSSProperties;
  wobble?: number;
  children: ReactNode;
}) => {
  const id = `fw${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={viewBox ?? `0 0 ${width} ${height}`}
      fill="none"
      stroke="#191919"
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block', overflow: 'visible', ...style }}
    >
      <defs>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={4} />
          <feDisplacementMap in="SourceGraphic" scale={wobble} />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{children}</g>
    </svg>
  );
};

const Sparkle = ({
  x,
  y,
  s = 1,
  fill = YELLOW,
}: {
  x: number;
  y: number;
  s?: number;
  fill?: string;
}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 -20Q3 -3 20 0Q3 3 0 20Q-3 3 -20 0Q-3 -3 0 -20Z"
    fill={fill}
    strokeWidth={3 / s}
  />
);

const MiniBox = ({
  x,
  y,
  s = 1,
  fill = '#FFFFFF',
}: {
  x: number;
  y: number;
  s?: number;
  fill?: string;
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M-150 -34Q-150 -62 -122 -62L122 -62Q150 -62 150 -34L150 34Q150 62 122 62L-122 62Q-150 62 -150 34Z"
      fill={fill}
    />
    <path d="M-150 22L150 22" strokeWidth={2.4} />
    <circle cx="118" cy="42" r="5" fill={INK} stroke="none" />
    <path d="M-120 42h34M-74 42h20" strokeWidth={2.6} />
  </g>
);

const Cmd = ({
  size = 44,
  style,
  children,
}: {
  size?: number;
  style?: CSSProperties;
  children: ReactNode;
}) => (
  <div
    style={{
      boxSizing: 'border-box',
      borderRadius: 'var(--osd-radius)',
      background: TINT_YELLOW,
      padding: '40px 48px',
      fontFamily: MONO,
      fontSize: size,
      fontWeight: 500,
      lineHeight: 1.5,
      color: INK,
      whiteSpace: 'pre',
      ...style,
    }}
  >
    {children}
  </div>
);

const Prompt = () => <span style={{ color: 'var(--osd-accent)', fontWeight: 700 }}>$ </span>;

const PathCard = ({
  tint,
  name,
  tag,
  nameSize = 76,
  logo,
  children,
  style,
}: {
  tint: string;
  name: string;
  tag: string;
  nameSize?: number;
  logo?: MakerKey;
  children: ReactNode;
  style?: CSSProperties;
}) => (
  <TintCard tint={tint} style={{ width: 536, height: 500, padding: '48px 44px 40px', ...style }}>
    <div style={{ fontSize: 28, fontWeight: 650, color: BODY }}>{tag}</div>
    <div
      style={{
        marginTop: 14,
        fontFamily: 'var(--osd-font-display)',
        fontSize: nameSize,
        fontWeight: 780,
        letterSpacing: '-0.04em',
        lineHeight: 1.1,
        display: 'flex',
        alignItems: 'center',
        gap: 18,
      }}
    >
      {logo ? <MakerLogo maker={logo} size={Math.round(nameSize * 0.85)} /> : null}
      {name}
    </div>
    <div style={{ marginTop: 36, fontSize: 32, lineHeight: 1.55, color: BODY }}>{children}</div>
  </TintCard>
);

const GpuCard = ({
  x,
  y,
  s = 1,
  fill = '#FFFFFF',
}: {
  x: number;
  y: number;
  s?: number;
  fill?: string;
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-174 -94V94" strokeWidth={4.4} />
    <rect x="-162" y="-70" width="324" height="140" rx="18" fill={fill} />
    <circle cx="-74" cy="0" r="46" fill="#FFFFFF" />
    <circle cx="74" cy="0" r="46" fill="#FFFFFF" />
    <circle cx="-74" cy="0" r="9" fill={INK} stroke="none" />
    <circle cx="74" cy="0" r="9" fill={INK} stroke="none" />
    <path d="M-112 70v18h136v-18" />
  </g>
);

const CoverArt = ({ scale, top }: { scale: number; top: number }) => (
  <Ink
    width={760 * scale}
    height={720 * scale}
    viewBox="0 0 760 720"
    style={abs((1920 - 760 * scale) / 2, top)}
  >
    <circle cx="380" cy="350" r="270" fill={YELLOW} stroke="none" />
    <GpuCard x={420} y={250} s={1.05} fill={GREEN} />
    <MiniBox x={340} y={490} s={1.15} />
    <Sparkle x={660} y={400} s={1.1} fill="#FFFFFF" />
    <Sparkle x={120} y={330} s={0.8} />
    <Sparkle x={300} y={80} s={0.7} fill={BLUE} />
    <path d="M60 640Q300 634 520 638T720 637" />
  </Ink>
);

const Dot = ({ color }: { color: string }) => (
  <span
    style={{
      display: 'inline-block',
      width: 22,
      height: 22,
      borderRadius: 11,
      background: color,
    }}
  />
);

const Legend = () => (
  <div
    style={{
      ...abs(1380, 116, 420),
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: 14,
      fontSize: 26,
      color: BODY,
    }}
  >
    <Dot color={BLUE} />
    <span style={{ marginRight: 22 }}>Mac mini</span>
    <Dot color={GREEN} />
    <span>RTX</span>
  </div>
);

const BarRow = ({
  label,
  pct,
  fill,
  value,
  note,
  delay = 0,
  first = false,
  height = 120,
}: {
  label: string;
  pct: number;
  fill: string;
  value: string;
  note?: string;
  delay?: number;
  first?: boolean;
  height?: number;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height,
      borderTop: first ? `2px solid ${INK}` : `1.5px solid ${RULE}`,
    }}
  >
    <div
      style={{
        width: 500,
        flexShrink: 0,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 42,
        fontWeight: 760,
        letterSpacing: '-0.03em',
      }}
    >
      {label}
    </div>
    <div style={{ width: 700, flexShrink: 0, height: 32, borderRadius: 16, background: TRACK }}>
      <div
        className="fw-grow-on-reveal"
        style={
          {
            width: `${pct}%`,
            height: '100%',
            borderRadius: 16,
            background: fill,
            transformOrigin: 'left',
            '--fw-delay': `${delay}s`,
          } as CSSProperties
        }
      />
    </div>
    <div
      style={{
        marginLeft: 48,
        fontSize: 40,
        fontWeight: 760,
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
      }}
    >
      {value}
    </div>
    {note ? (
      <div style={{ marginLeft: 20, fontSize: 28, color: BODY, whiteSpace: 'nowrap' }}>{note}</div>
    ) : null}
  </div>
);

const VsCard = ({
  tint,
  tag,
  name,
  children,
  style,
}: {
  tint: string;
  tag: string;
  name: string;
  children: ReactNode;
  style?: CSSProperties;
}) => (
  <TintCard tint={tint} style={{ width: 820, height: 440, padding: '48px 52px 44px', ...style }}>
    <div style={{ fontSize: 28, fontWeight: 650, color: BODY }}>{tag}</div>
    <div
      style={{
        marginTop: 14,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 80,
        fontWeight: 780,
        letterSpacing: '-0.04em',
        lineHeight: 1.1,
      }}
    >
      {name}
    </div>
    <div style={{ marginTop: 32, fontSize: 34, lineHeight: 1.55, color: BODY }}>{children}</div>
  </TintCard>
);

const Cover: Page = () => (
  <div className="fw-deck" style={root}>
    <div
      style={{
        ...abs(0, 100, 1920),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 14,
      }}
    >
      <Mark size={32} />
      <span style={{ fontSize: 30, fontWeight: 760, letterSpacing: '-0.03em' }}>
        本地 LLM 新手入門
      </span>
    </div>
    <CoverArt scale={0.36} top={190} />
    <div style={{ ...abs(0, 480, 1920), textAlign: 'center' }}>
      <Title>
        Mac mini
        <br />
        買多大？
      </Title>
    </div>
    <p
      style={{
        ...abs(0, 800, 1920),
        margin: 0,
        textAlign: 'center',
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      本地 LLM 新手入門：<Highlight>記憶體決定你能跑什麼</Highlight>。
    </p>
    <Footer />
  </div>
);

const AboutFact = ({ tint, value, label }: { tint: string; value: string; label: string }) => (
  <div
    style={{
      boxSizing: 'border-box',
      width: 500,
      borderRadius: 'var(--osd-radius)',
      background: tint,
      padding: '26px 34px',
    }}
  >
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 44,
        fontWeight: 780,
        letterSpacing: '-0.03em',
        lineHeight: 1.2,
      }}
    >
      {value}
    </div>
    <div style={{ marginTop: 8, fontSize: 30, lineHeight: 1.4, color: BODY }}>{label}</div>
  </div>
);

const AboutMe: Page = () => (
  <div className="fw-deck" style={root}>
    <img
      src={rayAvatar}
      alt="蔡承曄在 Apple Park"
      style={{ ...abs(120, 200, 560, 560), objectFit: 'cover', borderRadius: 40 }}
    />
    <div style={abs(760, 200)}>
      <Eyebrow>講者</Eyebrow>
    </div>
    <div style={abs(760, 244)}>
      <Heading>我是瑞瑞。</Heading>
    </div>
    <p
      style={{
        ...abs(760, 400, 1040),
        margin: 0,
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      本名<Highlight>蔡承曄</Highlight>，叫我 Ray 或 CY 也可以。
      <br />
      逢甲大學資訊工程學系四年級。
    </p>
    <div style={{ ...abs(760, 540, 1040), display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      <AboutFact tint={TINT_BLUE} value="iOS Club 前社長" label="逢甲大學" />
      <AboutFact tint={TINT_YELLOW} value="半逢遇甲" label="校園 App 開發者" />
      <AboutFact tint={TINT_GREEN} value="WWDC26" label="2026 年到 Apple Park 參加" />
      <AboutFact tint={TINT_PINK} value="Raycast 台灣大使" label="Raycast Ambassador" />
    </div>
    <Footer />
  </div>
);

const TermStrip = ({
  tint,
  term,
  plain,
  children,
  style,
}: {
  tint: string;
  term: string;
  plain: string;
  children: ReactNode;
  style?: CSSProperties;
}) => (
  <TintCard
    tint={tint}
    style={{
      width: 1680,
      height: 180,
      padding: '0 52px',
      display: 'flex',
      alignItems: 'center',
      ...style,
    }}
  >
    <div style={{ width: 520, flexShrink: 0 }}>
      <div style={{ fontSize: 26, color: SOFT }}>{plain}</div>
      <div
        style={{
          marginTop: 4,
          fontFamily: 'var(--osd-font-display)',
          fontSize: 72,
          fontWeight: 780,
          letterSpacing: '-0.04em',
          lineHeight: 1.1,
        }}
      >
        {term}
      </div>
    </div>
    <div style={{ fontSize: 36, lineHeight: 1.5, color: BODY }}>{children}</div>
  </TintCard>
);

const Tok = ({ children }: { children: ReactNode }) => (
  <span
    style={{
      display: 'inline-block',
      background: '#FFFFFF',
      border: `2px solid ${INK}`,
      borderRadius: 10,
      padding: '4px 12px',
      fontSize: 34,
      fontWeight: 600,
      lineHeight: 1.3,
      color: INK,
    }}
  >
    {children}
  </span>
);

const CtxChip = ({
  width,
  fill,
  label,
  sub,
}: {
  width: number;
  fill: string;
  label: string;
  sub?: string;
}) => (
  <div
    style={{
      flexShrink: 0,
      width,
      height: 54,
      boxSizing: 'border-box',
      borderRadius: 12,
      border: `2px solid ${INK}`,
      background: fill,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: sub ? 21 : 25,
      fontWeight: 650,
      lineHeight: 1.15,
      color: INK,
      whiteSpace: 'nowrap',
    }}
  >
    {label}
    {sub ? <span style={{ fontSize: 17, fontWeight: 500, color: BODY }}>{sub}</span> : null}
  </div>
);

const CtxRun = () => (
  <>
    <CtxChip width={190} fill="#FFFFFF" label="你交代的事" />
    <CtxChip width={230} fill={YELLOW} label="讀的檔案" />
    <CtxChip width={170} fill={BLUE} label="前面的對話" sub="KV Cache" />
  </>
);

const ContextWindow = () => (
  <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 24 }}>
    <div
      style={{
        position: 'relative',
        flexShrink: 0,
        width: 560,
        height: 68,
        boxSizing: 'border-box',
        borderRadius: 18,
        border: `3px solid ${INK}`,
        background: 'rgba(255,255,255,0.55)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 4,
          display: 'flex',
          gap: 10,
          transform: 'translateX(-95px)',
        }}
        className="fw-ctx-on-reveal"
      >
        <CtxRun />
        <CtxRun />
        <CtxRun />
      </div>
    </div>
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 52,
        fontWeight: 780,
        letterSpacing: '-0.04em',
        color: INK,
      }}
    >
      4K
    </div>
    <div style={{ fontSize: 24, color: SOFT, whiteSpace: 'nowrap' }}>＝ 4,000 個 token</div>
  </div>
);

const Basics: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>先懂三個詞</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>Token、Context、Credits。</Heading>
    </div>
    <Steps>
      <Step>
        <TermStrip
          tint={TINT_BLUE}
          term="Token"
          plain="AI 算字的單位"
          style={{ ...abs(120, 336), height: 248 }}
        >
          <div style={{ fontSize: 32 }}>AI 把文字切成一小塊一小塊，一塊就是一個 token。</div>
          <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
            <Tok>今天</Tok>
            <Tok>天氣</Tok>
            <Tok>很好</Tok>
            <Tok>，</Tok>
            <Tok>我想</Tok>
            <Tok>喝</Tok>
            <Tok>珍珠</Tok>
            <Tok>奶</Tok>
            <Tok>茶</Tok>
            <Tok>。</Tok>
          </div>
          <div style={{ marginTop: 16, fontSize: 30 }}>
            這句話 15 個字，切成 <Highlight>10 個 token</Highlight>。
          </div>
        </TermStrip>
      </Step>
      <Step>
        <TermStrip
          tint={TINT_PINK}
          term="Context"
          plain="AI 一次看得到的範圍"
          style={{ ...abs(120, 596), height: 200 }}
        >
          <div style={{ fontSize: 32 }}>裝得下的東西有上限。新的進來，最舊的就掉出去。</div>
          <ContextWindow />
        </TermStrip>
      </Step>
      <Step>
        <TermStrip
          tint={TINT_YELLOW}
          term="Credits"
          plain="雲端 AI 的額度"
          style={{ ...abs(120, 808), height: 176 }}
        >
          <div style={{ fontSize: 32 }}>用多少 token，就扣多少。扣完要再付錢。</div>
          <div style={{ marginTop: 6, fontSize: 30 }}>
            ChatGPT Plus 月費 US$20 ≈{' '}
            <Highlight color="#FFFFFF">約 200 萬個 token 的回答</Highlight>
          </div>
        </TermStrip>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const AgendaCard = ({
  n,
  tint,
  children,
  style,
}: {
  n: string;
  tint: string;
  children: ReactNode;
  style?: CSSProperties;
}) => (
  <TintCard tint={tint} style={{ width: 316, height: 420, padding: '40px 32px 36px', ...style }}>
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 96,
        fontWeight: 780,
        letterSpacing: '-0.05em',
        lineHeight: 1,
        color: 'var(--osd-accent)',
      }}
    >
      {n}
    </div>
    <div
      style={{
        position: 'absolute',
        left: 32,
        right: 32,
        bottom: 40,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 46,
        fontWeight: 780,
        letterSpacing: '-0.03em',
        lineHeight: 1.2,
        color: INK,
      }}
    >
      {children}
    </div>
  </TintCard>
);

const Agenda: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>目錄</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>今天會講這八件事。</Heading>
    </div>
    <Steps>
      <Step>
        <AgendaCard n="01" tint={TINT_BLUE} style={abs(120, 340, 404, 236)}>
          模型基礎
        </AgendaCard>
      </Step>
      <Step>
        <AgendaCard n="02" tint={TINT_ORANGE} style={abs(545, 340, 404, 236)}>
          速度
        </AgendaCard>
      </Step>
      <Step>
        <AgendaCard n="03" tint={TINT_PURPLE} style={abs(970, 340, 404, 236)}>
          MoE
        </AgendaCard>
      </Step>
      <Step>
        <AgendaCard n="04" tint={TINT_GREY} style={abs(1396, 340, 404, 236)}>
          機器配模型
        </AgendaCard>
      </Step>
      <Step>
        <AgendaCard n="05" tint={TINT_PINK} style={abs(120, 600, 404, 236)}>
          成本
        </AgendaCard>
      </Step>
      <Step>
        <AgendaCard n="06" tint={TINT_YELLOW} style={abs(545, 600, 404, 236)}>
          用什麼軟體
        </AgendaCard>
      </Step>
      <Step>
        <AgendaCard n="07" tint={TINT_GREEN} style={abs(970, 600, 404, 236)}>
          拿來做什麼
        </AgendaCard>
      </Step>
      <Step>
        <AgendaCard n="08" tint={TINT_BLUE} style={abs(1396, 600, 404, 236)}>
          新手的坑
        </AgendaCard>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const FitArt = ({ scale, top }: { scale: number; top: number }) => (
  <Ink
    width={560 * scale}
    height={500 * scale}
    viewBox="0 0 560 500"
    style={abs((1920 - 560 * scale) / 2, top)}
  >
    <circle cx="280" cy="260" r="220" fill={BLUE} stroke="none" />
    <rect x="150" y="190" width="260" height="230" rx="28" fill="#FFFFFF" />
    <rect x="176" y="330" width="208" height="66" rx="12" fill={YELLOW} />
    <rect x="176" y="252" width="208" height="66" rx="12" fill={GREEN} />
    <rect x="196" y="60" width="168" height="66" rx="12" fill="#FFFFFF" />
    <path d="M280 138V176M266 162L280 178L294 162" strokeWidth={3.6} />
    <Sparkle x={480} y={110} s={1} fill="#FFFFFF" />
    <Sparkle x={80} y={380} s={0.7} />
  </Ink>
);

const SectionFit: Page = () => (
  <div className="fw-deck" style={root}>
    <FitArt scale={0.5} top={257} />
    <div style={{ ...abs(0, 537, 1920), textAlign: 'center' }}>
      <Eyebrow>01</Eyebrow>
    </div>
    <div style={{ ...abs(0, 591, 1920), textAlign: 'center' }}>
      <Heading size={130}>模型基礎</Heading>
    </div>
    <p
      style={{
        ...abs(0, 771, 1920),
        margin: 0,
        textAlign: 'center',
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      先看懂名字，再看<Highlight>放不放得下</Highlight>。
    </p>
    <Footer />
  </div>
);

const APPLE_32 = [
  '................................',
  '................................',
  '................................',
  '................................',
  '...............333..22222.......',
  '...............33322222222......',
  '...............3332222222.......',
  '...............333222222........',
  '...............33322222.........',
  '.........11111333322111.........',
  '.......111111113331111111.......',
  '......11111111111111111111......',
  '.....1111111111111111111111.....',
  '....111111111111111111111111....',
  '....111111111111111111111111....',
  '....111111111111111111111111....',
  '...11111111111111111111111111...',
  '...11111111111111111111111111...',
  '...11111111111111111111111111...',
  '....111111111111111111111111....',
  '....111111111111111111111111....',
  '.....1111111111111111111111.....',
  '.....1111111111111111111111.....',
  '......11111111111111111111......',
  '........1111111111111111........',
  '.........11111111111111.........',
  '..........111111111111..........',
  '............11111111............',
  '................................',
  '................................',
  '................................',
  '................................',
];
const APPLE_16 = [
  '................',
  '................',
  '.......33.222...',
  '.......33222....',
  '.......3322.....',
  '...1111131111...',
  '..111111111111..',
  '..111111111111..',
  '..111111111111..',
  '..111111111111..',
  '..111111111111..',
  '...1111111111...',
  '....11111111....',
  '......1111......',
  '................',
  '................',
];
const APPLE_8 = [
  '........',
  '....32..',
  '..1131..',
  '.111111.',
  '.111111.',
  '.111111.',
  '..1111..',
  '........',
];

const PIXEL_FILL: Record<string, string> = { '1': '#E8553B', '2': '#6FB27F', '3': INK };

const PixelArt = ({ rows }: { rows: string[] }) => {
  const n = rows.length;
  const cells: ReactNode[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const c = rows[y][x];
      if (c !== '.') {
        cells.push(
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PIXEL_FILL[c]} />,
        );
      }
    }
  }
  return (
    <svg
      aria-hidden="true"
      width={120}
      height={120}
      viewBox={`0 0 ${n} ${n}`}
      shapeRendering="crispEdges"
      style={{
        display: 'block',
        background: '#FFFFFF',
        borderRadius: 12,
        outline: `2px solid ${RULE}`,
      }}
    >
      {cells}
    </svg>
  );
};

const QuantRow = ({
  bits,
  tag,
  coral = false,
  pixels,
  num,
  pct,
  fill,
  size,
  first = false,
}: {
  bits: string;
  tag?: string;
  coral?: boolean;
  pixels: string[];
  num: string;
  pct: number;
  fill: string;
  size: string;
  first?: boolean;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: 130,
      borderTop: first ? `2px solid ${INK}` : `1.5px solid ${RULE}`,
    }}
  >
    <div style={{ width: 360, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 16 }}>
      <span
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 46,
          fontWeight: 780,
          letterSpacing: '-0.03em',
        }}
      >
        {bits}
      </span>
      {tag ? (
        <span
          style={{
            borderRadius: 10,
            padding: '2px 12px',
            background: coral ? 'var(--osd-accent)' : TRACK,
            fontSize: 22,
            fontWeight: 650,
            color: coral ? '#FFFFFF' : BODY,
            whiteSpace: 'nowrap',
          }}
        >
          {tag}
        </span>
      ) : null}
    </div>
    <div style={{ width: 170, flexShrink: 0 }}>
      <PixelArt rows={pixels} />
    </div>
    <div
      style={{
        width: 320,
        flexShrink: 0,
        fontFamily: MONO,
        fontSize: 44,
        fontWeight: 600,
        color: INK,
      }}
    >
      {num}
    </div>
    <div style={{ width: 520, flexShrink: 0, height: 32, borderRadius: 16, background: TRACK }}>
      <div style={{ width: `${pct}%`, height: '100%', borderRadius: 16, background: fill }} />
    </div>
    <div
      style={{
        marginLeft: 40,
        fontSize: 40,
        fontWeight: 760,
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
      }}
    >
      {size}
    </div>
  </div>
);

const Quantize: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={{ ...abs(0, 116, 1920), textAlign: 'center' }}>
      <Eyebrow>01 · 模型基礎</Eyebrow>
    </div>
    <div style={{ ...abs(0, 160, 1920), textAlign: 'center' }}>
      <Heading>量化：把數字寫短一點。</Heading>
    </div>
    <div style={abs(200, 380, 1520)}>
      <Steps>
        <Step>
          <div style={{ ...abs(0, -50, 1520), fontSize: 26, color: SOFT, textAlign: 'center' }}>
            同一個 12B 模型
          </div>
          <QuantRow
            bits="16-bit"
            tag="原版"
            pixels={APPLE_32}
            num="0.73829104"
            pct={100}
            fill={BLUE}
            size="24 GB"
            first
          />
        </Step>
        <Step>
          <QuantRow
            bits="8-bit"
            pixels={APPLE_16}
            num="0.7383"
            pct={50}
            fill={GREEN}
            size="12 GB"
          />
        </Step>
        <Step>
          <QuantRow
            bits="4-bit"
            tag="今天都用這個"
            coral
            pixels={APPLE_8}
            num="0.74"
            pct={25}
            fill={YELLOW}
            size="6 GB"
          />
        </Step>
      </Steps>
    </div>
    <Steps>
      <Step>
        <div
          style={{
            ...abs(120, 800, 1680),
            fontSize: 36,
            lineHeight: 1.5,
            color: BODY,
            textAlign: 'center',
          }}
        >
          就像照片的解析度：調低一點，<Highlight>還認得出來</Highlight>，檔案小很多。
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const EqBox = ({ tint, big, sub }: { tint: string; big: string; sub: string }) => (
  <TintCard tint={tint} style={{ width: 460, height: 240, padding: '40px 44px' }}>
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 96,
        fontWeight: 780,
        letterSpacing: '-0.04em',
        lineHeight: 1.1,
      }}
    >
      {big}
    </div>
    <div style={{ marginTop: 14, fontSize: 30, color: BODY }}>{sub}</div>
  </TintCard>
);

const EqOp = ({ width, children }: { width: number; children: ReactNode }) => (
  <div
    style={{
      width,
      textAlign: 'center',
      fontFamily: 'var(--osd-font-display)',
      fontSize: 64,
      fontWeight: 700,
      color: SOFT,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

const EqPart = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center' }}>{children}</div>
);

const Unit = ({ children }: { children: ReactNode }) => (
  <span style={{ fontSize: 26, color: SOFT }}>{children}</span>
);

const SizeRow = ({
  b,
  gb,
  real,
  first = false,
  children,
}: {
  b: string;
  gb: string;
  real: string;
  first?: boolean;
  children: ReactNode;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: 68,
      borderTop: first ? `2px solid ${INK}` : `1.5px solid ${RULE}`,
    }}
  >
    <div
      style={{
        width: 820,
        flexShrink: 0,
        fontFamily: MONO,
        fontSize: 30,
        fontWeight: 600,
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
    <div style={{ width: 520, flexShrink: 0, fontSize: 34, color: INK, whiteSpace: 'nowrap' }}>
      {b}
      <Unit>B</Unit> × 4<Unit> bit</Unit> ÷ 8 = {gb}
      <Unit> GB</Unit>
    </div>
    <div style={{ fontSize: 38, fontWeight: 780, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
      {real}
    </div>
  </div>
);

const ModelSize: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>01 · 模型基礎</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>模型多大？自己算得出來。</Heading>
    </div>
    <div style={{ ...abs(120, 360, 1680), display: 'flex', alignItems: 'center' }}>
      <Steps>
        <Step>
          <EqBox tint={TINT_BLUE} big="12B" sub="參數：120 億個" />
        </Step>
        <Step>
          <EqPart>
            <EqOp width={100}>×</EqOp>
            <EqBox tint={TINT_YELLOW} big="4 bit" sub="每個參數的大小" />
          </EqPart>
        </Step>
        <Step>
          <EqPart>
            <EqOp width={200}>÷ 8 =</EqOp>
            <EqBox tint={TINT_GREEN} big="≈ 6 GB" sub="模型檔案" />
          </EqPart>
        </Step>
      </Steps>
    </div>
    <div style={abs(120, 690, 1680)}>
      <Steps>
        <Step>
          <div
            style={{
              ...abs(0, -44, 1680),
              display: 'flex',
              fontSize: 26,
              fontWeight: 650,
              color: BODY,
            }}
          >
            <div style={{ width: 820 }}>模型</div>
            <div style={{ width: 520 }}>算出來</div>
            <div>實際下載</div>
          </div>
          <SizeRow b="4" gb="2" real="2.3 GB" first>
            mlx-community/Qwen3-<BPart>4B</BPart>-Instruct-2507-4bit
          </SizeRow>
        </Step>
        <Step>
          <SizeRow b="12" gb="6" real="6.8 GB">
            mlx-community/gemma-4-<BPart>12B</BPart>-it-4bit
          </SizeRow>
        </Step>
        <Step>
          <SizeRow b="20" gb="10" real="11.2 GB">
            mlx-community/gpt-oss-<BPart>20b</BPart>-MXFP4-Q4
          </SizeRow>
        </Step>
        <Step>
          <SizeRow b="26" gb="13" real="15.4 GB">
            mlx-community/gemma-4-<BPart>26b</BPart>-a4b-it-4bit
          </SizeRow>
        </Step>
      </Steps>
    </div>
    <Footer />
  </div>
);

const MEM_LEFT = 120;
const MEM_TOP = 436;
const MEM_INNER = 1674;
const GPU_SHARE = Math.round(MEM_INNER * 0.78);
const KV_SHARE = 420;
const WEIGHT_SHARE = GPU_SHARE - KV_SHARE;

const MemSeg = ({
  top = MEM_TOP,
  left,
  width,
  fill,
  radius,
  divider = false,
  size,
  color,
  children,
}: {
  top?: number;
  left: number;
  width: number;
  fill: string;
  radius: string;
  divider?: boolean;
  size: number;
  color: string;
  children: ReactNode;
}) => (
  <div
    style={{
      ...abs(MEM_LEFT + 3 + left, top + 3, width, 144),
      boxSizing: 'border-box',
      borderRadius: radius,
      background: fill,
      borderRight: divider ? `3px solid ${INK}` : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size,
      fontWeight: 760,
      color,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

const MacMemory: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>01 · 模型基礎</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>Mac 的記憶體，GPU 只能用 3/4。</Heading>
    </div>
    <Steps>
      <Step>
        <div style={{ ...abs(MEM_LEFT, 316, 1680), fontSize: 30, fontWeight: 650, color: BODY }}>
          Mac mini · 32 GB（整台共用）
        </div>
        <div
          style={{
            ...abs(MEM_LEFT, MEM_TOP, 1680, 150),
            boxSizing: 'border-box',
            borderRadius: 24,
            border: `3px solid ${INK}`,
            background: '#FFFFFF',
          }}
        />
      </Step>
      <Step>
        <div
          style={{
            ...abs(MEM_LEFT + 3, MEM_TOP - 60, GPU_SHARE),
            display: 'flex',
            justifyContent: 'center',
            fontSize: 30,
            fontWeight: 760,
            color: INK,
            whiteSpace: 'nowrap',
          }}
        >
          GPU 能用：約 25 GB
        </div>
        <div
          style={{
            ...abs(MEM_LEFT + 3, MEM_TOP - 18, GPU_SHARE, 14),
            boxSizing: 'border-box',
            borderTop: `3px solid ${INK}`,
            borderLeft: `3px solid ${INK}`,
            borderRight: `3px solid ${INK}`,
          }}
        />
        <MemSeg
          left={0}
          width={WEIGHT_SHARE}
          fill={BLUE}
          radius="21px 0 0 21px"
          divider
          size={36}
          color={INK}
        >
          模型本身
        </MemSeg>
        <div
          style={{
            ...abs(MEM_LEFT + 3 + GPU_SHARE - 3, MEM_TOP + 3, 3, 144),
            background: INK,
          }}
        />
        <MemSeg
          left={GPU_SHARE}
          width={MEM_INNER - GPU_SHARE}
          fill={TRACK}
          radius="0 21px 21px 0"
          size={36}
          color={BODY}
        >
          系統、App 用
        </MemSeg>
      </Step>
      <Step>
        <MemSeg
          left={WEIGHT_SHARE}
          width={KV_SHARE}
          fill={YELLOW}
          radius="0"
          divider
          size={30}
          color={INK}
        >
          Context / KV Cache
        </MemSeg>
      </Step>
      <Step>
        <div style={{ ...abs(120, 640, 1680), fontSize: 30, fontWeight: 650, color: BODY }}>
          想放更大的模型？MLX 說明文件的做法：
        </div>
        <Cmd size={44} style={{ ...abs(120, 694, 1680), padding: '30px 48px' }}>
          <Prompt />
          sudo sysctl iogpu.wired_limit_mb=28672
        </Cmd>
        <div style={{ ...abs(120, 866, 1680), fontSize: 34, lineHeight: 1.5, color: BODY }}>
          調高上限，就能放更大的模型；但<Highlight>留給系統的太少，電腦會變卡</Highlight>。
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const FitMark = ({ ok }: { ok: boolean }) => (
  <div style={{ width: 224, display: 'flex', justifyContent: 'center' }}>
    <div
      style={{
        width: 56,
        height: 56,
        borderRadius: 28,
        background: ok ? GREEN : TRACK,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 32,
        fontWeight: 760,
        color: ok ? INK : SOFT,
      }}
    >
      {ok ? '✓' : '✕'}
    </div>
  </div>
);

const FitHead = ({
  kind,
  mem,
  tint,
  mine = false,
}: {
  kind: ReactNode;
  mem: string;
  tint: string;
  mine?: boolean;
}) => (
  <div style={{ position: 'relative', width: 224, textAlign: 'center' }}>
    {mine ? (
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: -40,
          fontSize: 22,
          fontWeight: 700,
          color: 'var(--osd-accent)',
        }}
      >
        我這台
      </div>
    ) : null}
    <span
      style={{
        display: 'inline-block',
        background: tint,
        borderRadius: 10,
        padding: '2px 14px',
        fontSize: 22,
        fontWeight: 650,
        lineHeight: 1.35,
        color: INK,
      }}
    >
      {kind}
    </span>
    <div
      style={{
        marginTop: 6,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 36,
        fontWeight: 780,
        letterSpacing: '-0.03em',
      }}
    >
      {mem}
    </div>
  </div>
);

const FitRow = ({
  name,
  size,
  a,
  b,
  c,
  d,
  e,
  first = false,
}: {
  name: string;
  size: string;
  a: boolean;
  b: boolean;
  c: boolean;
  d: boolean;
  e: boolean;
  first?: boolean;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: 90,
      borderTop: first ? `2px solid ${INK}` : `1.5px solid ${RULE}`,
    }}
  >
    <div style={{ width: 560 }}>
      <div
        style={{
          fontFamily: MONO,
          fontSize: 30,
          fontWeight: 600,
          color: INK,
          whiteSpace: 'nowrap',
        }}
      >
        {name}
      </div>
      <div style={{ marginTop: 2, fontSize: 24, color: BODY }}>{size}</div>
    </div>
    <FitMark ok={a} />
    <FitMark ok={b} />
    <FitMark ok={c} />
    <FitMark ok={d} />
    <FitMark ok={e} />
  </div>
);

const FitCheck: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>01 · 模型基礎</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>查表：放得下嗎？</Heading>
    </div>
    <div style={abs(120, 456, 1680)}>
      <Steps>
        <Step>
          <div
            style={{ ...abs(0, -96, 1680), display: 'flex', alignItems: 'flex-end', height: 84 }}
          >
            <div style={{ width: 560, fontSize: 26, color: SOFT }}>模型 · 4-bit 檔案大小</div>
            <FitHead kind="Mac mini M6" mem="16 GB" tint={TINT_BLUE} />
            <FitHead kind="Mac mini M6" mem="32 GB" tint={TINT_BLUE} mine />
            <FitHead kind="Mac mini M5 Pro" mem="64 GB" tint={TINT_BLUE} />
            <FitHead
              kind={
                <>
                  RTX 5060 Ti
                  <br />
                  5070 Ti · 5080
                </>
              }
              mem="16 GB"
              tint={TINT_GREEN}
            />
            <FitHead kind="RTX 5090" mem="32 GB" tint={TINT_GREEN} />
          </div>
          <FitRow name="Qwen3-4B-Instruct-2507-4bit" size="2.3 GB" a b c d e first />
        </Step>
        <Step>
          <FitRow name="gemma-4-12B-it-4bit" size="6.8 GB" a b c d e />
        </Step>
        <Step>
          <FitRow name="gpt-oss-20b-MXFP4-Q4" size="11.2 GB" a={false} b c d e />
        </Step>
        <Step>
          <FitRow name="gemma-4-26b-a4b-it-4bit" size="15.4 GB" a={false} b c d={false} e />
        </Step>
        <Step>
          <FitRow
            name="Qwen4-35B-A3B-4bit-text"
            size="31.3 GB"
            a={false}
            b={false}
            c
            d={false}
            e={false}
          />
        </Step>
      </Steps>
    </div>
    <Footer />
  </div>
);

const NAME_TOP = 300;
const LABEL_TOP = 396;

const NamePart = ({
  left,
  width,
  fill,
  dim,
  children,
}: {
  left: number;
  width: number;
  fill: string;
  dim: boolean;
  children: ReactNode;
}) => (
  <div
    style={{
      ...abs(left, NAME_TOP, width, 80),
      boxSizing: 'border-box',
      borderRadius: 16,
      background: fill,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: MONO,
      fontSize: 46,
      fontWeight: 600,
      color: INK,
      whiteSpace: 'nowrap',
      opacity: dim ? 0.22 : 1,
    }}
  >
    {children}
  </div>
);

const NameSep = ({ left, children }: { left: number; children: ReactNode }) => (
  <div
    style={{
      ...abs(left, NAME_TOP, 30, 80),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: MONO,
      fontSize: 46,
      fontWeight: 600,
      color: SOFT,
      opacity: 0.5,
    }}
  >
    {children}
  </div>
);

const PartLabel = ({
  left,
  width,
  title,
  children,
}: {
  left: number;
  width: number;
  title: string;
  children: ReactNode;
}) => (
  <div style={{ ...abs(left, LABEL_TOP, width), textAlign: 'center' }}>
    <div
      style={{
        fontSize: 30,
        fontWeight: 720,
        lineHeight: 1.3,
        letterSpacing: '-0.01em',
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      {title}
    </div>
    <div style={{ marginTop: 4, fontSize: 26, lineHeight: 1.4, color: BODY }}>{children}</div>
  </div>
);

type Chunk = 'uploader' | 'family' | 'params' | 'instruct' | 'date' | 'bits';

const NameBreakdown = ({ focus }: { focus: Chunk }) => (
  <>
    <NamePart left={125} width={400} fill="#EDECE9" dim={focus !== 'uploader'}>
      mlx-community
    </NamePart>
    <NameSep left={525}>/</NameSep>
    <NamePart left={555} width={250} fill={BLUE} dim={focus !== 'family'}>
      Qwen3
    </NamePart>
    <NameSep left={805}>-</NameSep>
    <NamePart left={835} width={210} fill={YELLOW} dim={focus !== 'params'}>
      4B
    </NamePart>
    <NameSep left={1045}>-</NameSep>
    <NamePart left={1075} width={260} fill={GREEN} dim={focus !== 'instruct'}>
      Instruct
    </NamePart>
    <NameSep left={1335}>-</NameSep>
    <NamePart left={1365} width={200} fill="#F2C6D3" dim={focus !== 'date'}>
      2507
    </NamePart>
    <NameSep left={1565}>-</NameSep>
    <NamePart left={1595} width={200} fill={YELLOW} dim={focus !== 'bits'}>
      4bit
    </NamePart>
    {focus === 'uploader' ? (
      <PartLabel left={125} width={400} title="誰轉檔上傳的">
        這裡是 MLX 社群
      </PartLabel>
    ) : null}
    {focus === 'family' ? (
      <PartLabel left={555} width={250} title="模型家族和第幾代">
        阿里巴巴的 Qwen
        <br />第 3 代
      </PartLabel>
    ) : null}
    {focus === 'params' ? (
      <PartLabel left={835} width={210} title="參數 40 億個">
        B = billion
        <br />
        就是十億
      </PartLabel>
    ) : null}
    {focus === 'instruct' ? (
      <PartLabel left={1075} width={260} title="會聽指令、會聊天">
        調教成這樣的版本
      </PartLabel>
    ) : null}
    {focus === 'bits' ? (
      <PartLabel left={1595} width={200} title="量化成 4-bit">
        檔案比較小
      </PartLabel>
    ) : null}
    {focus === 'date' ? (
      <PartLabel left={1365} width={200} title="2025 年 7 月">
        這一版的日期
      </PartLabel>
    ) : null}
  </>
);

const NameHead = ({ title }: { title: string }) => (
  <>
    <div style={abs(120, 116)}>
      <Eyebrow>01 · 模型基礎</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>名字拆開看：{title}。</Heading>
    </div>
  </>
);

const FamilyCard = ({
  left,
  tint,
  name,
  maker,
  logo,
}: {
  left: number;
  tint: string;
  name: string;
  maker: string;
  logo: MakerKey;
}) => (
  <TintCard tint={tint} style={{ ...abs(left, 570, 264, 170), padding: '30px 28px' }}>
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 44,
        fontWeight: 780,
        letterSpacing: '-0.03em',
        lineHeight: 1.15,
        whiteSpace: 'nowrap',
      }}
    >
      {name}
    </div>
    <div
      style={{
        marginTop: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        fontSize: 28,
        color: BODY,
        whiteSpace: 'nowrap',
      }}
    >
      <MakerLogo maker={logo} size={36} />
      {maker}
    </div>
  </TintCard>
);

const PlainLine = ({ top, children }: { top: number; children: ReactNode }) => (
  <div style={{ ...abs(120, top, 1680), fontSize: 36, lineHeight: 1.5, color: BODY }}>
    {children}
  </div>
);

const NameIntro: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>01 · 模型基礎</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>先看一個真的模型名字。</Heading>
    </div>
    <div
      style={{
        ...abs(120, 560, 1680),
        textAlign: 'center',
        fontFamily: MONO,
        fontSize: 64,
        fontWeight: 600,
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      mlx-community/Qwen3-4B-Instruct-2507-4bit
    </div>
    <Steps>
      <Step>
        <div
          style={{
            ...abs(120, 700, 1680),
            textAlign: 'center',
            fontSize: 36,
            lineHeight: 1.5,
            color: BODY,
          }}
        >
          看起來很亂？其實<Highlight>每一段都有意思</Highlight>，從左邊開始一段一段看。
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const NameBits: Page = () => (
  <div className="fw-deck" style={root}>
    <NameHead title="4bit" />
    <NameBreakdown focus="bits" />
    <Steps>
      <Step>
        <div style={abs(120, 560, 1680)}>
          <RepoRow pct={100} size="8.0 GB" first>
            mlx-community/Qwen3-4B-Instruct-2507-<BPart>bf16</BPart>
          </RepoRow>
        </div>
      </Step>
      <Step>
        <div style={abs(120, 634, 1680)}>
          <RepoRow pct={53.1} size="4.3 GB">
            mlx-community/Qwen3-4B-Instruct-2507-<BPart>8bit</BPart>
          </RepoRow>
        </div>
      </Step>
      <Step>
        <div style={abs(120, 707.5, 1680)}>
          <RepoRow pct={28.1} size="2.3 GB">
            mlx-community/Qwen3-4B-Instruct-2507-<BPart>4bit</BPart>
          </RepoRow>
        </div>
      </Step>
      <Step>
        <PlainLine top={840}>
          同一個模型，<Highlight>最後的數字越小，檔案越小</Highlight>。
        </PlainLine>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const Family: Page = () => (
  <div className="fw-deck" style={root}>
    <NameHead title="模型家族" />
    <NameBreakdown focus="family" />
    <Steps>
      <Step>
        <FamilyCard left={120} tint={TINT_BLUE} name="Qwen" maker="阿里巴巴" logo="qwen" />
        <FamilyCard left={403} tint={TINT_GREEN} name="Gemma" maker="Google" logo="google" />
        <FamilyCard left={686} tint={TINT_YELLOW} name="Llama" maker="Meta" logo="meta" />
        <FamilyCard left={969} tint={TINT_PINK} name="gpt-oss" maker="OpenAI" logo="openai" />
        <FamilyCard left={1252} tint={TINT_BLUE} name="Mistral" maker="Mistral AI" logo="mistral" />
        <FamilyCard
          left={1535}
          tint={TINT_GREEN}
          name="DeepSeek"
          maker="DeepSeek"
          logo="deepseek"
        />
      </Step>
      <Step>
        <PlainLine top={800}>
          名字後面的數字是<Highlight>第幾代</Highlight>，像 Qwen3、Gemma 4。
        </PlainLine>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const Params: Page = () => (
  <div className="fw-deck" style={root}>
    <NameHead title="參數" />
    <NameBreakdown focus="params" />
    <Steps>
      <Step>
        <div
          style={{
            ...abs(120, 540, 1680),
            fontFamily: 'var(--osd-font-display)',
            fontSize: 40,
            fontWeight: 760,
            letterSpacing: '-0.02em',
            color: INK,
            whiteSpace: 'nowrap',
          }}
        >
          <Highlight>B</Highlight> 越大 → 越聰明 → <Highlight color={GREEN}>檔案越大</Highlight>
        </div>
        <div style={abs(120, 616, 1680)}>
          <RepoRow pct={12.5} size="2.3 GB" first>
            mlx-community/Qwen3-<BPart>4B</BPart>-Instruct-2507-4bit
          </RepoRow>
        </div>
      </Step>
      <Step>
        <div style={abs(120, 690, 1680)}>
          <RepoRow pct={37} size="6.8 GB">
            mlx-community/gemma-4-<BPart>12B</BPart>-it-4bit
          </RepoRow>
        </div>
      </Step>
      <Step>
        <div style={abs(120, 763.5, 1680)}>
          <RepoRow pct={100} size="18.4 GB">
            mlx-community/gemma-4-<BPart>31b</BPart>-it-4bit
          </RepoRow>
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const TuneCard = ({
  left,
  tint,
  name,
  tag,
  pick = false,
  children,
}: {
  left: number;
  tint: string;
  name: string;
  tag?: string;
  pick?: boolean;
  children: ReactNode;
}) => (
  <TintCard
    tint={tint}
    style={{
      ...abs(left, 560, 536, 340),
      padding: '40px 44px',
      boxShadow: pick ? `inset 0 0 0 4px ${INK}` : undefined,
    }}
  >
    {pick ? (
      <div
        style={{
          position: 'absolute',
          right: 32,
          top: 36,
          borderRadius: 10,
          padding: '4px 14px',
          background: 'var(--osd-accent)',
          fontSize: 26,
          fontWeight: 700,
          color: '#FFFFFF',
        }}
      >
        選這個
      </div>
    ) : null}
    <div
      style={{
        fontFamily: MONO,
        fontSize: 52,
        fontWeight: 700,
        lineHeight: 1.2,
        color: INK,
      }}
    >
      {name}
    </div>
    <div style={{ marginTop: 6, fontSize: 28, color: BODY, minHeight: 40 }}>{tag}</div>
    <div style={{ marginTop: 20, fontSize: 32, lineHeight: 1.5, color: INK }}>{children}</div>
  </TintCard>
);

const Instruct: Page = () => (
  <div className="fw-deck" style={root}>
    <NameHead title="Instruct" />
    <NameBreakdown focus="instruct" />
    <Steps>
      <Step>
        <TuneCard left={120} tint="#F3F2EF" name="Base">
          只會接著寫下去，
          <br />
          不太會聊天。
        </TuneCard>
      </Step>
      <Step>
        <TuneCard left={692} tint={TINT_GREEN} name="Instruct" tag="Gemma 寫成 it" pick>
          調教成會聽指令、
          <br />
          會聊天。
        </TuneCard>
      </Step>
      <Step>
        <TuneCard left={1264} tint={TINT_BLUE} name="Thinking">
          回答前會先「想」一下，
          <br />
          比較慢，但比較會推理。
        </TuneCard>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const DatePart = ({
  left,
  code,
  children,
}: {
  left: number;
  code: string;
  children: ReactNode;
}) => (
  <div style={{ ...abs(left, 540), display: 'flex', alignItems: 'baseline', gap: 24 }}>
    <span
      style={{
        background: '#F2C6D3',
        borderRadius: 14,
        padding: '0 18px',
        fontFamily: MONO,
        fontSize: 60,
        fontWeight: 700,
        color: INK,
      }}
    >
      {code}
    </span>
    <span
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 52,
        fontWeight: 780,
        letterSpacing: '-0.03em',
      }}
    >
      = {children}
    </span>
  </div>
);

const VerRow = ({
  first = false,
  name,
  children,
}: {
  first?: boolean;
  name: ReactNode;
  children: ReactNode;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: 76,
      borderTop: first ? `2px solid ${INK}` : `1.5px solid ${RULE}`,
    }}
  >
    <div
      style={{
        width: 900,
        fontFamily: MONO,
        fontSize: 36,
        fontWeight: 600,
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      {name}
    </div>
    <div style={{ fontSize: 34, color: BODY, whiteSpace: 'nowrap' }}>{children}</div>
  </div>
);

const DateVer: Page = () => (
  <div className="fw-deck" style={root}>
    <NameHead title="日期版本" />
    <NameBreakdown focus="date" />
    <Steps>
      <Step>
        <DatePart left={120} code="25">
          2025 年
        </DatePart>
        <DatePart left={720} code="07">
          7 月
        </DatePart>
      </Step>
      <Step>
        <div style={abs(120, 670, 1680)}>
          <VerRow name="Qwen/Qwen3-4B" first>
            2025 年 4 月的第一版
          </VerRow>
          <VerRow
            name={
              <>
                Qwen/Qwen3-4B-Instruct-
                <span style={{ background: '#F2C6D3', borderRadius: 8, padding: '0 4px' }}>
                  2507
                </span>
              </>
            }
          >
            7 月的更新版
          </VerRow>
        </div>
      </Step>
      <Step>
        <PlainLine top={870}>
          同一個模型會更新，<Highlight>挑新的通常比較好</Highlight>。
        </PlainLine>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const RepoCard = ({
  top,
  tint,
  tag,
  children,
}: {
  top: number;
  tint: string;
  tag: string;
  children: ReactNode;
}) => (
  <TintCard
    tint={tint}
    style={{
      ...abs(120, top, 1680, 110),
      padding: '0 44px',
      display: 'flex',
      alignItems: 'center',
    }}
  >
    <div style={{ width: 400, flexShrink: 0, fontSize: 32, fontWeight: 720, color: INK }}>
      {tag}
    </div>
    <div
      style={{
        fontFamily: MONO,
        fontSize: 38,
        fontWeight: 600,
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  </TintCard>
);

const DownArrow = () => (
  <Ink width={60} height={96} style={abs(340, 664)}>
    <path d="M30 8Q26 46 30 84" strokeWidth={4} />
    <path d="M14 66L30 88L46 66" strokeWidth={4} />
  </Ink>
);

const Uploader: Page = () => (
  <div className="fw-deck" style={root}>
    <NameHead title="誰上傳的" />
    <NameBreakdown focus="uploader" />
    <Steps>
      <Step>
        <RepoCard top={540} tint="#F3F2EF" tag="原廠（Qwen 官方）">
          Qwen/Qwen3-4B-Instruct-2507
        </RepoCard>
      </Step>
      <Step>
        <DownArrow />
        <div style={{ ...abs(430, 688), fontSize: 32, fontWeight: 650, color: BODY }}>
          社群轉成 MLX 格式、壓成 4-bit
        </div>
        <RepoCard top={770} tint={TINT_BLUE} tag="社群轉檔版">
          mlx-community/Qwen3-4B-Instruct-2507-4bit
        </RepoCard>
      </Step>
      <Step>
        <PlainLine top={910}>
          Mac 用 <Highlight>MLX 版</Highlight>，RTX 找 <Highlight color={GREEN}>GGUF 版</Highlight>
          。
        </PlainLine>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const BPart = ({ children }: { children: ReactNode }) => (
  <span style={{ background: YELLOW, borderRadius: 8, padding: '0 4px' }}>{children}</span>
);

const RepoRow = ({
  pct,
  size,
  delay = 0,
  first = false,
  children,
}: {
  pct: number;
  size: string;
  delay?: number;
  first?: boolean;
  children: ReactNode;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: 72,
      borderTop: first ? `2px solid ${INK}` : `1.5px solid ${RULE}`,
    }}
  >
    <div
      style={{
        width: 840,
        flexShrink: 0,
        fontFamily: MONO,
        fontSize: 32,
        fontWeight: 600,
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
    <div style={{ width: 600, flexShrink: 0, height: 28, borderRadius: 14, background: TRACK }}>
      <div
        className="fw-grow-on-reveal"
        style={
          {
            width: `${pct}%`,
            height: '100%',
            borderRadius: 14,
            background: GREEN,
            transformOrigin: 'left',
            '--fw-delay': `${delay}s`,
          } as CSSProperties
        }
      />
    </div>
    <div
      style={{
        marginLeft: 36,
        fontSize: 38,
        fontWeight: 780,
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
      }}
    >
      {size}
    </div>
  </div>
);

const SpeedArt = ({ scale, top }: { scale: number; top: number }) => (
  <Ink
    width={560 * scale}
    height={500 * scale}
    viewBox="0 0 560 500"
    style={abs((1920 - 560 * scale) / 2, top)}
  >
    <circle cx="280" cy="260" r="220" fill={GREEN} stroke="none" />
    <circle cx="280" cy="290" r="178" fill="#FFFFFF" />
    <path d="M348.0 172.2A136 136 0 0 1 416.0 290.0" stroke={YELLOW} strokeWidth={26} />
    <path d="M158.0 290.0L130.0 290.0" />
    <path d="M174.3 229.0L150.1 215.0" />
    <path d="M219.0 184.3L205.0 160.1" />
    <path d="M280.0 168.0L280.0 140.0" />
    <path d="M341.0 184.3L355.0 160.1" />
    <path d="M385.7 229.0L409.9 215.0" />
    <path d="M402.0 290.0L430.0 290.0" />
    <path d="M280 290L379.6 206.4" strokeWidth={6} />
    <circle cx="280" cy="290" r="16" fill="#191919" />
    <rect x="226" y="360" width="108" height="44" rx="10" fill={BLUE} />
    <Sparkle x={480} y={110} s={1} fill="#FFFFFF" />
    <Sparkle x={80} y={380} s={0.7} />
  </Ink>
);

const SectionSpeed: Page = () => (
  <div className="fw-deck" style={root}>
    <SpeedArt scale={0.5} top={257} />
    <div style={{ ...abs(0, 537, 1920), textAlign: 'center' }}>
      <Eyebrow>02</Eyebrow>
    </div>
    <div style={{ ...abs(0, 591, 1920), textAlign: 'center' }}>
      <Heading size={130}>速度</Heading>
    </div>
    <p
      style={{
        ...abs(0, 771, 1920),
        margin: 0,
        textAlign: 'center',
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      放得下之後，再看<Highlight>跑得多快</Highlight>。
    </p>
    <Footer />
  </div>
);

const AXIS_Y = 640;
const axisX = (v: number) => 120 + v * 21;

const AxisTick = ({ v }: { v: number }) => (
  <>
    <div style={{ ...abs(axisX(v) - 1.5, AXIS_Y - 12, 3, 24), background: INK }} />
    <div
      style={{
        ...abs(axisX(v) - 40, AXIS_Y + 22, 80),
        textAlign: 'center',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 30,
        fontWeight: 700,
        color: BODY,
      }}
    >
      {v}
    </div>
  </>
);

const Zone = ({ from, to, fill }: { from: number; to: number; fill: string }) => (
  <div
    style={{
      ...abs(axisX(from), AXIS_Y - 20, axisX(to) - axisX(from), 40),
      borderRadius: 10,
      background: fill,
    }}
  />
);

const Callout = ({
  lineX,
  lineTop,
  lineBottom,
  left,
  width,
  top,
  tint,
  num,
  numColor = INK,
  children,
}: {
  lineX: number;
  lineTop: number;
  lineBottom: number;
  left: number;
  width: number;
  top: number;
  tint: string;
  num: string;
  numColor?: string;
  children: ReactNode;
}) => (
  <>
    <div style={{ ...abs(lineX - 1.5, lineTop, 3, lineBottom - lineTop), background: INK }} />
    <TintCard tint={tint} style={{ ...abs(left, top, width, 150), padding: '22px 30px' }}>
      <div
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 56,
          fontWeight: 780,
          letterSpacing: '-0.03em',
          lineHeight: 1.05,
          color: numColor,
          whiteSpace: 'nowrap',
        }}
      >
        {num}
      </div>
      <div
        style={{ marginTop: 8, fontSize: 32, fontWeight: 650, color: INK, whiteSpace: 'nowrap' }}
      >
        {children}
      </div>
    </TintCard>
  </>
);

const SpeedMarker = ({ v, name }: { v: number; name: string }) => (
  <>
    <div
      style={{
        ...abs(axisX(v) - 160, 516, 320),
        textAlign: 'center',
        whiteSpace: 'nowrap',
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--osd-accent)' }}>我這台 · {v}</div>
      <div
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 30,
          fontWeight: 760,
          letterSpacing: '-0.02em',
          color: INK,
        }}
      >
        {name}
      </div>
    </div>
    <div
      style={{
        ...abs(axisX(v) - 16, AXIS_Y - 50, 32, 28),
        background: 'var(--osd-accent)',
        clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
      }}
    />
  </>
);

const SpeedFeel: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>02 · 速度</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>速度：每秒幾個 token。</Heading>
    </div>
    <div
      style={{
        ...abs(120, 196, 1680),
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <span
        style={{
          background: TRACK,
          borderRadius: 999,
          padding: '8px 24px',
          fontSize: 28,
          fontWeight: 650,
          color: INK,
        }}
      >
        單位：token / 秒
      </span>
    </div>
    <div style={{ ...abs(120, AXIS_Y - 2, 1680, 4), background: INK, borderRadius: 2 }} />
    <AxisTick v={0} />
    <AxisTick v={10} />
    <AxisTick v={20} />
    <AxisTick v={30} />
    <AxisTick v={40} />
    <AxisTick v={50} />
    <AxisTick v={60} />
    <AxisTick v={70} />
    <AxisTick v={80} />
    <Steps>
      <Step>
        <Zone from={0} to={5} fill="rgba(232,85,59,0.28)" />
        <Callout
          lineX={axisX(2.5)}
          lineTop={510}
          lineBottom={AXIS_Y - 20}
          left={120}
          width={300}
          top={360}
          tint={TINT_PINK}
          num="< 5"
          numColor="var(--osd-accent)"
        >
          很難用
        </Callout>
      </Step>
      <Step>
        <Zone from={8} to={12} fill="rgba(25,25,25,0.18)" />
        <Callout
          lineX={axisX(10)}
          lineTop={AXIS_Y + 72}
          lineBottom={780}
          left={150}
          width={380}
          top={780}
          tint={TRACK}
          num="≈ 10"
        >
          跟你讀字一樣快
        </Callout>
      </Step>
      <Step>
        <Zone from={20} to={30} fill="rgba(166,212,178,0.85)" />
        <Callout
          lineX={axisX(28.5)}
          lineTop={510}
          lineBottom={AXIS_Y - 20}
          left={680}
          width={300}
          top={360}
          tint={TINT_GREEN}
          num="20–30"
        >
          順
        </Callout>
      </Step>
      <Step>
        <Zone from={60} to={80} fill="rgba(141,189,235,0.7)" />
        <Callout
          lineX={axisX(73)}
          lineTop={AXIS_Y + 20}
          lineBottom={780}
          left={1440}
          width={360}
          top={780}
          tint={TINT_BLUE}
          num="60+"
        >
          像在用雲端
        </Callout>
      </Step>
      <Step>
        <SpeedMarker v={21} name="Gemma 4 12B" />
        <SpeedMarker v={63} name="Qwen3 4B" />
      </Step>
    </Steps>
    <Footer />
  </div>
);

const Speed: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>02 · 速度</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>同一個模型，誰跑得快？</Heading>
    </div>
    <Steps>
      <Step>
        <Legend />
        <div style={abs(120, 340, 1680)}>
          <BarRow
            label="Mac mini M6"
            pct={12}
            fill={BLUE}
            value="36"
            note="字 / 秒"
            height={88}
            first
          />
          <BarRow label="Mac mini M5 Pro" pct={22} fill={BLUE} value="67" delay={0.1} height={88} />
        </div>
      </Step>
      <Step>
        <div style={abs(120, 519.5, 1680)}>
          <BarRow label="RTX 5060 Ti 16GB" pct={31} fill={GREEN} value="93" height={88} />
          <BarRow label="RTX 5070 Ti" pct={61} fill={GREEN} value="182" delay={0.1} height={88} />
          <BarRow label="RTX 5080" pct={62} fill={GREEN} value="185" delay={0.2} height={88} />
          <BarRow label="RTX 5090" pct={100} fill={GREEN} value="300" delay={0.3} height={88} />
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const WeightGrid = () => {
  const cells: ReactNode[] = [];
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 6; c += 1) {
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={2 + c * 62}
          y={2 + r * 46}
          width={52}
          height={34}
          rx={6}
          fill={BLUE}
          stroke={INK}
          strokeWidth={2}
        />,
      );
    }
  }
  return (
    <svg
      aria-hidden="true"
      width={256}
      height={120}
      viewBox="0 0 376 176"
      style={{ display: 'block' }}
    >
      {cells}
    </svg>
  );
};

const FlowBlocks = () => {
  const cells: ReactNode[] = [];
  for (let i = 0; i < 10; i += 1) {
    cells.push(
      <rect
        key={i}
        x={i * 70}
        y={0}
        width={44}
        height={34}
        rx={6}
        fill={BLUE}
        stroke={INK}
        strokeWidth={2}
      />,
    );
  }
  return (
    <svg aria-hidden="true" width={700} height={34} style={{ display: 'block' }}>
      {cells}
    </svg>
  );
};

const ChipPins = ({ size = 220 }: { size?: number }) => {
  const pins: ReactNode[] = [];
  for (let i = 1; i <= 4; i += 1) {
    const at = 20 + i * 52 - 6;
    pins.push(<rect key={`t${i}`} x={at} y={0} width={12} height={22} rx={3} fill={INK} />);
    pins.push(<rect key={`b${i}`} x={at} y={278} width={12} height={22} rx={3} fill={INK} />);
    pins.push(<rect key={`r${i}`} x={278} y={at} width={22} height={12} rx={3} fill={INK} />);
    pins.push(<rect key={`l${i}`} x={0} y={at} width={22} height={12} rx={3} fill={INK} />);
  }
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 300 300"
      style={{ ...abs(0, 0), display: 'block' }}
    >
      {pins}
      <rect
        x={20}
        y={20}
        width={260}
        height={260}
        rx={22}
        fill={GREEN}
        stroke={INK}
        strokeWidth={3}
      />
    </svg>
  );
};

const TokOut = ({ left, k, children }: { left: number; k: number; children: ReactNode }) => (
  <div className={`fw-tok${k}`} style={abs(left, 420)}>
    <Tok>{children}</Tok>
  </div>
);

const BoxLabel = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      fontFamily: 'var(--osd-font-display)',
      fontSize: 38,
      fontWeight: 780,
      letterSpacing: '-0.02em',
      color: INK,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

const WhyBandwidth: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>02 · 速度</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>速度看「記憶體頻寬」。</Heading>
    </div>
    <Steps>
      <Step>
        <div
          style={{
            ...abs(120, 316, 400, 264),
            boxSizing: 'border-box',
            borderRadius: 24,
            border: `3px solid ${INK}`,
            background: TINT_BLUE,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 16,
          }}
        >
          <BoxLabel>記憶體</BoxLabel>
          <div style={{ marginTop: 8 }}>
            <WeightGrid />
          </div>
          <div style={{ marginTop: 8, fontSize: 26, fontWeight: 650, color: BODY }}>
            模型（例如 4 GB）
          </div>
        </div>
        <div style={abs(1060, 338, 220, 220)}>
          <ChipPins />
          <div
            style={{
              ...abs(0, 0, 220, 220),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <BoxLabel>處理器</BoxLabel>
          </div>
        </div>
        <div style={{ ...abs(517, 340, 560), textAlign: 'center' }}>
          <BoxLabel>頻寬</BoxLabel>
        </div>
        <div
          style={{
            ...abs(517, 403, 560, 90),
            boxSizing: 'border-box',
            border: `3px solid ${INK}`,
            borderRadius: 16,
            background: TINT_YELLOW,
            overflow: 'hidden',
          }}
        >
          <div className="fw-flow-on-reveal" style={abs(-10, 25)}>
            <FlowBlocks />
          </div>
        </div>
        <div style={{ ...abs(1284, 446, 50, 4), background: INK }} />
        <TokOut left={1350} k={0}>
          今天
        </TokOut>
        <TokOut left={1462} k={1}>
          天氣
        </TokOut>
        <TokOut left={1574} k={2}>
          很好
        </TokOut>
        <TokOut left={1686} k={3}>
          ，
        </TokOut>
      </Step>
      <Step>
        <Legend />
        <div style={abs(120, 620, 1680)}>
          <BarRow
            label="Mac mini M6"
            pct={9.5}
            fill={BLUE}
            value="170"
            note="GB / 秒"
            height={66}
            first
          />
          <BarRow
            label="Mac mini M5 Pro"
            pct={17}
            fill={BLUE}
            value="307"
            delay={0.1}
            height={66}
          />
        </div>
      </Step>
      <Step>
        <div style={abs(120, 755.5, 1680)}>
          <BarRow label="RTX 5060 Ti" pct={25} fill={GREEN} value="448" height={66} />
          <BarRow label="RTX 5080" pct={54} fill={GREEN} value="960" delay={0.1} height={66} />
          <BarRow label="RTX 5090" pct={100} fill={GREEN} value="1,792" delay={0.2} height={66} />
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const PlayOnReveal = ({ video }: { video: RefObject<HTMLVideoElement | null> }) => {
  const active = useIsActivePage();
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const step = mark.current?.closest('[data-osd-step]');
    const v = video.current;
    if (!step || !v) return;
    const sync = () => {
      if (active && step.getAttribute('data-osd-step') === 'revealed') {
        v.muted = false;
        v.play().catch((e: DOMException) => {
          if (e.name !== 'NotAllowedError') return;
          v.muted = true;
          v.play().catch(() => undefined);
        });
      } else {
        v.pause();
        v.currentTime = 0;
      }
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(step, { attributes: true, attributeFilter: ['data-osd-step'] });
    return () => {
      obs.disconnect();
      v.pause();
    };
  }, [active, video]);
  return <span ref={mark} />;
};

const H3Demo: Page = () => {
  const video = useRef<HTMLVideoElement>(null);
  return (
    <div className="fw-deck" style={root}>
      <div style={{ ...abs(0, 116, 1920), textAlign: 'center' }}>
        <Eyebrow>02 · 速度</Eyebrow>
      </div>
      <div style={{ ...abs(0, 160, 1920), textAlign: 'center' }}>
        <Heading>這是 Mac mini M6 32 GB 生出來的。</Heading>
      </div>
      <video
        ref={video}
        src={`${h3Video}#t=0.1`}
        preload="auto"
        playsInline
        loop
        style={{
          ...abs(480, 316, 960, 544),
          boxSizing: 'border-box',
          borderRadius: 20,
          border: `3px solid ${INK}`,
          background: INK,
          objectFit: 'cover',
          display: 'block',
        }}
      >
        <track kind="captions" />
      </video>
      <div style={{ ...abs(120, 884, 1680), textAlign: 'center' }}>
        <div style={{ fontSize: 34, color: INK }}>
          提示詞：「一位年輕的亞洲女鋼琴家，投入地彈著平台鋼琴。」
        </div>
        <div style={{ marginTop: 6, fontSize: 28, fontWeight: 650, color: BODY }}>
          MiniMax-H3 · 5 秒 · 有聲音
        </div>
      </div>
      <Steps>
        <Step>
          <PlayOnReveal video={video} />
        </Step>
      </Steps>
      <Footer />
    </div>
  );
};

const H3_M6_SECONDS: number | null = 1229;
const H3_RTX_SECONDS = 76.5;

const fmtSeconds = (sec: number) => (sec >= 120 ? `約 ${Math.round(sec / 60)} 分鐘` : `${sec} 秒`);

const TimeRow = ({
  top,
  pct,
  fill,
  value,
  striped = false,
  children,
}: {
  top: number;
  pct: number;
  fill: string;
  value: string;
  striped?: boolean;
  children: ReactNode;
}) => (
  <div style={{ ...abs(120, top, 1680, 104), display: 'flex', alignItems: 'center' }}>
    <div style={{ width: 400, flexShrink: 0 }}>{children}</div>
    <div
      style={{
        width: 900,
        flexShrink: 0,
        height: 40,
        borderRadius: 20,
        background: striped
          ? `repeating-linear-gradient(135deg, ${TRACK} 0 14px, transparent 14px 28px)`
          : TRACK,
      }}
    >
      {striped ? null : (
        <div
          className="fw-grow-on-reveal"
          style={{
            width: `${pct}%`,
            height: '100%',
            borderRadius: 20,
            background: fill,
            transformOrigin: 'left',
          }}
        />
      )}
    </div>
    <div
      style={{
        marginLeft: 40,
        fontSize: 42,
        fontWeight: 760,
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
        color: striped ? SOFT : INK,
      }}
    >
      {value}
    </div>
  </div>
);

const RowName = ({ name, tag }: { name: string; tag?: string }) => (
  <>
    {tag ? (
      <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--osd-accent)' }}>{tag}</div>
    ) : null}
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 42,
        fontWeight: 760,
        letterSpacing: '-0.03em',
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      {name}
    </div>
  </>
);

const H3Video: Page = () => {
  const m6 = H3_M6_SECONDS;
  const rtxPct = m6 === null ? 6 : Math.max(2, (H3_RTX_SECONDS / m6) * 100);
  return (
    <div className="fw-deck" style={root}>
      <div style={abs(120, 116)}>
        <Eyebrow>02 · 速度</Eyebrow>
      </div>
      <div style={abs(120, 160)}>
        <Heading>換成做影片，差距更大。</Heading>
      </div>
      <Steps>
        <Step>
          <TintCard
            tint={TINT_YELLOW}
            style={{
              ...abs(120, 318, 1680, 150),
              padding: '28px 44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: MONO, fontSize: 42, fontWeight: 600, color: INK }}>
                MiniMaxAI/MiniMax-H3
              </div>
              <div style={{ marginTop: 8, fontSize: 28, color: BODY }}>
                影片生成模型 · 33B · 會產生有聲音的影片
              </div>
            </div>
            <div
              style={{
                fontFamily: 'var(--osd-font-display)',
                fontSize: 40,
                fontWeight: 760,
                letterSpacing: '-0.02em',
                color: INK,
                whiteSpace: 'nowrap',
              }}
            >
              5 秒影片 · 864×480 · 20 步
            </div>
          </TintCard>
        </Step>
        <Step>
          <Legend />
          <div style={{ ...abs(520, 506), fontSize: 28, fontWeight: 650, color: BODY }}>
            生成時間（越短越快）
          </div>
          <TimeRow top={550} pct={rtxPct} fill={GREEN} value={fmtSeconds(H3_RTX_SECONDS)}>
            <RowName name="RTX 5090" />
          </TimeRow>
        </Step>
        <Step>
          <TimeRow
            top={664}
            pct={100}
            fill={BLUE}
            value={m6 === null ? '測量中…' : fmtSeconds(m6)}
            striped={m6 === null}
          >
            <RowName name="Mac mini M6" tag="我這台 · 32 GB" />
          </TimeRow>
          {m6 === null ? null : (
            <div style={{ ...abs(520, 778, 1280), fontSize: 34, color: INK }}>
              M6 要等 5090 的<Highlight>{Math.round(m6 / H3_RTX_SECONDS)} 倍時間</Highlight>。
            </div>
          )}
        </Step>
        <Step>
          <div style={{ ...abs(120, 872, 1680), fontSize: 36, lineHeight: 1.5, color: BODY }}>
            做影片、做圖，看的是處理器的運算力，<Highlight>RTX 贏更多</Highlight>。
          </div>
        </Step>
      </Steps>
      <Footer />
    </div>
  );
};

const MoEArt = ({ scale, top }: { scale: number; top: number }) => (
  <Ink
    width={560 * scale}
    height={500 * scale}
    viewBox="0 0 560 500"
    style={abs((1920 - 560 * scale) / 2, top)}
  >
    <circle cx="280" cy="260" r="220" fill={YELLOW} stroke="none" />
    <rect x="104" y="166" width="70" height="70" rx="16" fill="#FFFFFF" />
    <rect x="198" y="166" width="70" height="70" rx="16" fill={CORAL} />
    <rect x="292" y="166" width="70" height="70" rx="16" fill="#FFFFFF" />
    <rect x="386" y="166" width="70" height="70" rx="16" fill="#FFFFFF" />
    <rect x="104" y="260" width="70" height="70" rx="16" fill="#FFFFFF" />
    <rect x="198" y="260" width="70" height="70" rx="16" fill="#FFFFFF" />
    <rect x="292" y="260" width="70" height="70" rx="16" fill="#FFFFFF" />
    <rect x="386" y="260" width="70" height="70" rx="16" fill={CORAL} />
    <Sparkle x={480} y={110} s={1} fill="#FFFFFF" />
    <Sparkle x={80} y={380} s={0.7} />
  </Ink>
);

const SectionMoE: Page = () => (
  <div className="fw-deck" style={root}>
    <MoEArt scale={0.5} top={257} />
    <div style={{ ...abs(0, 537, 1920), textAlign: 'center' }}>
      <Eyebrow>03</Eyebrow>
    </div>
    <div style={{ ...abs(0, 591, 1920), textAlign: 'center' }}>
      <Heading size={130}>MoE</Heading>
    </div>
    <p
      style={{
        ...abs(0, 771, 1920),
        margin: 0,
        textAlign: 'center',
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      只<Highlight>叫醒需要的專家</Highlight>。
    </p>
    <Footer />
  </div>
);

const NameMark = ({
  fill,
  label,
  above = false,
  children,
}: {
  fill: string;
  label: string;
  above?: boolean;
  children: ReactNode;
}) => (
  <span
    style={{
      position: 'relative',
      display: 'inline-block',
      background: fill,
      borderRadius: 8,
      padding: '0 4px',
    }}
  >
    {children}
    <span
      style={{
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        ...(above ? { bottom: '100%', marginBottom: 10 } : { top: '100%', marginTop: 10 }),
        fontFamily: 'var(--osd-font-body)',
        fontSize: 30,
        fontWeight: 700,
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  </span>
);

const MoEName = ({ top, children }: { top: number; children: ReactNode }) => (
  <div
    style={{
      ...abs(120, top, 1680),
      fontFamily: MONO,
      fontSize: 44,
      fontWeight: 600,
      color: INK,
      whiteSpace: 'nowrap',
      lineHeight: 1.3,
    }}
  >
    {children}
  </div>
);

const MemBlocks = ({ cols, count, lit }: { cols: number; count: number; lit: number[] | null }) => {
  const cells: ReactNode[] = [];
  for (let i = 0; i < count; i += 1) {
    const on = lit === null || lit.includes(i);
    cells.push(
      <rect
        key={i}
        x={2 + (i % cols) * 32}
        y={2 + Math.floor(i / cols) * 30}
        width={26}
        height={22}
        rx={4}
        fill={on ? CORAL : BLUE}
        stroke={INK}
        strokeWidth={2}
      />,
    );
  }
  const rows = Math.ceil(count / cols);
  return (
    <svg
      aria-hidden="true"
      width={cols * 32 - 2}
      height={rows * 30 - 4}
      style={{ display: 'block' }}
    >
      {cells}
    </svg>
  );
};

const PipeBlocks = ({ period }: { period: number }) => {
  const cells: ReactNode[] = [];
  const n = Math.ceil(440 / period) + 2;
  for (let i = 0; i < n; i += 1) {
    cells.push(
      <rect
        key={i}
        x={i * period}
        y={0}
        width={34}
        height={28}
        rx={5}
        fill={CORAL}
        stroke={INK}
        strokeWidth={2}
      />,
    );
  }
  return (
    <svg aria-hidden="true" width={n * period} height={28} style={{ display: 'block' }}>
      {cells}
    </svg>
  );
};

const CompareRow = ({
  top,
  title,
  name,
  size,
  period,
  flow,
  amount,
  amountColor,
  children,
}: {
  top: number;
  title: string;
  name: string;
  size: string;
  period: number;
  flow: string;
  amount: string;
  amountColor: string;
  children: ReactNode;
}) => (
  <>
    <div style={abs(120, top + 14, 380)}>
      <div
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 42,
          fontWeight: 780,
          letterSpacing: '-0.02em',
          color: INK,
          whiteSpace: 'nowrap',
        }}
      >
        {title}
      </div>
      <div style={{ marginTop: 10, fontFamily: MONO, fontSize: 28, fontWeight: 600, color: BODY }}>
        {name}
      </div>
      <div style={{ marginTop: 6, fontSize: 28, color: BODY }}>{size}</div>
    </div>
    <div
      style={{
        ...abs(500, top, 400, 170),
        boxSizing: 'border-box',
        borderRadius: 22,
        border: `3px solid ${INK}`,
        background: TINT_BLUE,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 12,
      }}
    >
      <div style={{ fontSize: 26, fontWeight: 700, color: INK }}>記憶體</div>
      <div style={{ marginTop: 10 }}>{children}</div>
    </div>
    <div
      style={{
        ...abs(897, top + 53, 404, 64),
        boxSizing: 'border-box',
        border: `3px solid ${INK}`,
        borderRadius: 14,
        background: TINT_YELLOW,
        overflow: 'hidden',
      }}
    >
      <div className={flow} style={abs(-period, 15)}>
        <PipeBlocks period={period} />
      </div>
    </div>
    <div style={abs(1296, top + 10, 150, 150)}>
      <ChipPins size={150} />
      <div
        style={{
          ...abs(0, 0, 150, 150),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 30,
          fontWeight: 780,
          color: INK,
        }}
      >
        處理器
      </div>
    </div>
    <div style={abs(1490, top + 34, 310)}>
      <div style={{ fontSize: 28, fontWeight: 650, color: BODY }}>每個字要搬</div>
      <div
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 60,
          fontWeight: 780,
          letterSpacing: '-0.03em',
          color: amountColor,
          whiteSpace: 'nowrap',
        }}
      >
        {amount}
      </div>
    </div>
  </>
);

const MoEWhat: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>03 · MoE</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>MoE：混合專家模型。</Heading>
    </div>
    <Steps>
      <Step>
        <CompareRow
          top={336}
          title="稠密模型（Dense）"
          name="Qwen3-32B"
          size="檔案 18.5 GB"
          period={44}
          flow="fw-flow-d"
          amount="32B"
          amountColor={INK}
        >
          <MemBlocks cols={11} count={30} lit={null} />
        </CompareRow>
      </Step>
      <Step>
        <CompareRow
          top={546}
          title="MoE"
          name="Qwen3-30B-A3B"
          size="檔案 17.2 GB"
          period={440}
          flow="fw-flow-s"
          amount="約 3B"
          amountColor={CORAL}
        >
          <MemBlocks cols={11} count={30} lit={[4, 13, 25]} />
        </CompareRow>
      </Step>
      <Step>
        <MoEName top={814}>
          mlx-community/Qwen3-
          <NameMark fill={YELLOW} label="總共 30B" above>
            30B
          </NameMark>
          -
          <NameMark fill={GREEN} label="每次只用 3B（A = active）">
            A3B
          </NameMark>
          -4bit
        </MoEName>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const FlowArrow = ({ left, top, width }: { left: number; top: number; width: number }) => (
  <svg
    aria-hidden="true"
    width={width}
    height={28}
    style={{ ...abs(left, top - 14), display: 'block', overflow: 'visible' }}
  >
    <path
      d={`M2 14H${width - 6}M${width - 18} 4L${width - 4} 14L${width - 18} 24`}
      fill="none"
      stroke={INK}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EXPERT_W = 82;
const EXPERT_H = 64;
const expertX = (n: number) => 700 + ((n - 1) % 8) * (EXPERT_W + 14);
const expertY = (n: number) => 410 + Math.floor((n - 1) / 8) * (EXPERT_H + 14);

const ExpertBox = ({ n }: { n: number }) => (
  <div
    style={{
      ...abs(expertX(n), expertY(n), EXPERT_W, EXPERT_H),
      boxSizing: 'border-box',
      border: `3px solid ${INK}`,
      borderRadius: 14,
      background: '#FFFFFF',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 30,
      fontWeight: 700,
      color: BODY,
    }}
  >
    {n}
  </div>
);

const ExpertLit = ({ n }: { n: number }) => (
  <div
    style={{
      ...abs(expertX(n), expertY(n), EXPERT_W, EXPERT_H),
      boxSizing: 'border-box',
      border: `3px solid ${INK}`,
      borderRadius: 14,
      background: CORAL,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 30,
      fontWeight: 760,
      color: '#FFFFFF',
    }}
  >
    {n}
  </div>
);

const StateTok = ({ left, children }: { left: number; children: ReactNode }) => (
  <>
    <div style={{ ...abs(left - 6, 524, 150, 76), background: '#FFFEFC' }} />
    <div style={abs(left, 532)}>
      <Tok>{children}</Tok>
    </div>
  </>
);

const FlowLabel = ({ left, children }: { left: number; children: ReactNode }) => (
  <div style={{ ...abs(left, 470), fontSize: 30, fontWeight: 650, color: BODY }}>{children}</div>
);

const MoEHow: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>03 · MoE</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>運作原理：先分配，再做事。</Heading>
    </div>
    <Steps>
      <Step>
        <div
          style={{
            ...abs(370, 470, 250, 180),
            boxSizing: 'border-box',
            border: `3px solid ${INK}`,
            borderRadius: 22,
            background: TINT_YELLOW,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <BoxLabel>分配器</BoxLabel>
          <div style={{ fontSize: 28, fontWeight: 650, color: BODY }}>Router</div>
        </div>
        <FlowArrow left={630} top={560} width={60} />
        <div style={{ ...abs(700, 344, 760), fontSize: 34, fontWeight: 650, color: INK }}>
          32 位專家，每個字只叫 4 位
        </div>
        <ExpertBox n={1} />
        <ExpertBox n={2} />
        <ExpertBox n={3} />
        <ExpertBox n={4} />
        <ExpertBox n={5} />
        <ExpertBox n={6} />
        <ExpertBox n={7} />
        <ExpertBox n={8} />
        <ExpertBox n={9} />
        <ExpertBox n={10} />
        <ExpertBox n={11} />
        <ExpertBox n={12} />
        <ExpertBox n={13} />
        <ExpertBox n={14} />
        <ExpertBox n={15} />
        <ExpertBox n={16} />
        <ExpertBox n={17} />
        <ExpertBox n={18} />
        <ExpertBox n={19} />
        <ExpertBox n={20} />
        <ExpertBox n={21} />
        <ExpertBox n={22} />
        <ExpertBox n={23} />
        <ExpertBox n={24} />
        <ExpertBox n={25} />
        <ExpertBox n={26} />
        <ExpertBox n={27} />
        <ExpertBox n={28} />
        <ExpertBox n={29} />
        <ExpertBox n={30} />
        <ExpertBox n={31} />
        <ExpertBox n={32} />
        <FlowArrow left={1488} top={560} width={60} />
        <FlowLabel left={120}>輸入</FlowLabel>
        <FlowArrow left={290} top={560} width={66} />
        <FlowLabel left={1570}>輸出</FlowLabel>
      </Step>
      <Step>
        <StateTok left={120}>珍珠</StateTok>
        <ExpertLit n={3} />
        <ExpertLit n={12} />
        <ExpertLit n={19} />
        <ExpertLit n={27} />
        <StateTok left={1570}>奶</StateTok>
      </Step>
      <Step>
        <StateTok left={120}>奶</StateTok>
        <ExpertBox n={3} />
        <ExpertBox n={12} />
        <ExpertBox n={19} />
        <ExpertBox n={27} />
        <ExpertLit n={6} />
        <ExpertLit n={14} />
        <ExpertLit n={22} />
        <ExpertLit n={31} />
        <StateTok left={1570}>茶</StateTok>
      </Step>
      <Step>
        <StateTok left={120}>茶</StateTok>
        <ExpertBox n={6} />
        <ExpertBox n={14} />
        <ExpertBox n={22} />
        <ExpertBox n={31} />
        <ExpertLit n={1} />
        <ExpertLit n={12} />
        <ExpertLit n={24} />
        <ExpertLit n={29} />
        <StateTok left={1570}>。</StateTok>
      </Step>
      <Step>
        <div style={{ ...abs(120, 800, 1680), fontSize: 38, lineHeight: 1.5, color: BODY }}>
          每個字只叫醒幾個專家，<Highlight>其他的在休息</Highlight>。
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const LIT_BLOCKS = [2, 9, 16, 23];

const BlockStrip = ({ full }: { full: boolean }) => {
  const cells: ReactNode[] = [];
  for (let i = 0; i < 26; i += 1) {
    const lit = LIT_BLOCKS.includes(i);
    cells.push(
      <rect
        key={i}
        x={2 + (i % 13) * 55}
        y={2 + Math.floor(i / 13) * 50}
        width={45}
        height={40}
        rx={7}
        fill={lit ? CORAL : full ? BLUE : '#FFFFFF'}
        stroke={lit || full ? INK : SOFT}
        strokeWidth={2}
        strokeDasharray={lit || full ? undefined : '5 5'}
      />,
    );
  }
  return (
    <svg aria-hidden="true" width={717} height={94} style={{ display: 'block' }}>
      {cells}
    </svg>
  );
};

const SideCard = ({
  left,
  tint,
  title,
  sub,
  full,
  children,
}: {
  left: number;
  tint: string;
  title: string;
  sub: string;
  full: boolean;
  children: ReactNode;
}) => (
  <TintCard tint={tint} style={{ ...abs(left, 360, 820, 420), padding: '40px 50px' }}>
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 56,
        fontWeight: 780,
        letterSpacing: '-0.03em',
        color: INK,
      }}
    >
      {title}
    </div>
    <div style={{ marginTop: 10, fontSize: 32, color: BODY, whiteSpace: 'nowrap' }}>{sub}</div>
    <div style={{ marginTop: 34 }}>
      <BlockStrip full={full} />
    </div>
    <div style={{ marginTop: 30, fontSize: 38, fontWeight: 760, color: INK, whiteSpace: 'nowrap' }}>
      {children}
    </div>
  </TintCard>
);

const MoESpace: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>03 · MoE</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>跑得快，但不省空間。</Heading>
    </div>
    <div style={{ ...abs(120, 298, 1680), fontSize: 32, fontWeight: 650, color: BODY }}>
      以 Gemma 4 26B（26b-a4b）為例
    </div>
    <Steps>
      <Step>
        <SideCard
          left={120}
          tint={TINT_GREEN}
          title="速度：像小模型"
          sub="每個字只要搬亮起來的那幾塊"
          full={false}
        >
          每個字只搬約 4B → 快很多
        </SideCard>
      </Step>
      <Step>
        <SideCard
          left={980}
          tint={TINT_BLUE}
          title="空間：還是大模型"
          sub="26B 全部都要放進記憶體待命"
          full
        >
          檔案 15.4 GB
        </SideCard>
      </Step>
      <Step>
        <div style={{ ...abs(120, 820, 1680), fontSize: 38, lineHeight: 1.5, color: INK }}>
          MoE 讓速度變快，但<Highlight>不會讓你少買記憶體</Highlight>。
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const ModelsArt = ({ scale, top }: { scale: number; top: number }) => (
  <Ink
    width={560 * scale}
    height={500 * scale}
    viewBox="0 0 560 500"
    style={abs((1920 - 560 * scale) / 2, top)}
  >
    <circle cx="280" cy="260" r="220" fill="rgba(232,85,59,0.22)" stroke="none" />
    <rect x="190" y="100" width="260" height="170" rx="22" fill="#FFFFFF" />
    <rect x="150" y="160" width="260" height="170" rx="22" fill="#FFFFFF" />
    <rect x="110" y="220" width="280" height="190" rx="24" fill="#FFFFFF" />
    <rect x="140" y="252" width="120" height="30" rx="8" fill={BLUE} />
    <rect x="140" y="304" width="210" height="20" rx="6" fill={YELLOW} />
    <rect x="140" y="342" width="160" height="20" rx="6" fill={GREEN} />
    <Sparkle x={480} y={110} s={1} fill="#FFFFFF" />
    <Sparkle x={80} y={380} s={0.7} />
  </Ink>
);

const SectionModels: Page = () => (
  <div className="fw-deck" style={root}>
    <ModelsArt scale={0.5} top={257} />
    <div style={{ ...abs(0, 537, 1920), textAlign: 'center' }}>
      <Eyebrow>04</Eyebrow>
    </div>
    <div style={{ ...abs(0, 591, 1920), textAlign: 'center' }}>
      <Heading size={130}>什麼機器跑什麼模型</Heading>
    </div>
    <p
      style={{
        ...abs(0, 771, 1920),
        margin: 0,
        textAlign: 'center',
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      Mac mini 買多大，<Highlight>能跑哪些模型</Highlight>？
    </p>
    <Footer />
  </div>
);

const MAKERS = {
  qwen: { src: logoQwen, label: '阿里巴巴 · Qwen' },
  google: { src: logoGoogle, label: 'Google' },
  mistral: { src: logoMistral, label: 'Mistral AI（法國）' },
  openai: { src: logoOpenai, label: 'OpenAI' },
  nvidia: { src: logoNvidia, label: 'NVIDIA' },
  moonshot: { src: logoMoonshot, label: '月之暗面 Moonshot' },
  deepseek: { src: logoDeepseek, label: 'DeepSeek' },
  zai: { src: logoZai, label: '智譜 Z.ai' },
  meta: { src: logoMeta, label: 'Meta' },
  lmstudio: { src: logoLmstudio, label: 'LM Studio' },
  ollama: { src: logoOllama, label: 'Ollama' },
  apple: { src: logoApple, label: 'Apple' },
} as const;

type MakerKey = keyof typeof MAKERS;

const MakerLogo = ({ maker, size = 44 }: { maker: MakerKey; size?: number }) => (
  <img
    src={MAKERS[maker].src}
    alt=""
    width={size}
    height={size}
    style={{ width: size, height: size, flexShrink: 0, display: 'block' }}
  />
);

const CARD_TOP = 466;

const StudioIcons = ({ count }: { count: number }) => {
  const boxes: ReactNode[] = [];
  for (let i = 0; i < count; i++) {
    const x = 2 + i * 52;
    boxes.push(
      <g key={i}>
        <rect
          x={x}
          y={2}
          width={44}
          height={30}
          rx={8}
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth={2.5}
        />
        <rect x={x + 9} y={20} width={12} height={3} rx={1.5} fill={INK} />
        <circle cx={x + 34} cy={21.5} r={2.5} fill={INK} />
      </g>,
    );
  }
  const w = 4 + count * 44 + (count - 1) * 8;
  return (
    <svg
      width={w}
      height={34}
      viewBox={`0 0 ${w} 34`}
      role="img"
      aria-label={`${count} 台`}
      style={{ display: 'block', marginTop: 10 }}
    >
      {boxes}
    </svg>
  );
};

const ModelCard = ({
  left,
  tint,
  maker,
  name,
  params,
  min,
  size,
  warn,
  studios,
}: {
  left: number;
  tint: string;
  maker: MakerKey;
  name: string;
  params: string;
  min: string;
  size: string;
  warn?: string;
  studios?: number;
}) => (
  <TintCard
    tint={tint}
    style={{ ...abs(left, CARD_TOP, 538, studios ? 370 : 330), padding: '26px 32px' }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <MakerLogo maker={maker} />
      <span style={{ fontSize: 26, fontWeight: 650, color: BODY, whiteSpace: 'nowrap' }}>
        {MAKERS[maker].label}
      </span>
    </div>
    <div
      style={{
        marginTop: 10,
        fontFamily: MONO,
        fontSize: 26,
        fontWeight: 600,
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      {name}
    </div>
    <div style={{ marginTop: 8, fontSize: 30, color: INK, whiteSpace: 'nowrap' }}>{params}</div>
    <div style={{ marginTop: 8, fontSize: 30, color: INK, whiteSpace: 'nowrap' }}>
      最少需要 <b style={{ fontWeight: 780 }}>{min}</b>
    </div>
    {studios ? <StudioIcons count={studios} /> : null}
    <div
      style={{
        position: 'absolute',
        left: 32,
        right: 32,
        bottom: 22,
        display: 'flex',
        alignItems: 'baseline',
        gap: 14,
      }}
    >
      <span
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 60,
          fontWeight: 780,
          letterSpacing: '-0.03em',
          color: INK,
          whiteSpace: 'nowrap',
        }}
      >
        {size}
      </span>
      <span style={{ fontSize: 24, color: BODY }}>4-bit</span>
      {warn ? (
        <span
          style={{
            marginLeft: 'auto',
            fontSize: 24,
            fontWeight: 700,
            color: CORAL,
            whiteSpace: 'nowrap',
          }}
        >
          {warn}
        </span>
      ) : null}
    </div>
  </TintCard>
);

const MachineRow = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      ...abs(120, 306, 1680),
      display: 'flex',
      alignItems: 'center',
      gap: 18,
    }}
  >
    {children}
  </div>
);

const MachineChip = ({ tint = TINT_BLUE, children }: { tint?: string; children: ReactNode }) => (
  <span
    style={{
      flexShrink: 0,
      borderRadius: 20,
      background: tint,
      border: `2px solid ${RULE}`,
      padding: '14px 28px',
      fontSize: 40,
      fontWeight: 760,
      letterSpacing: '-0.01em',
      color: INK,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

const SideNote = ({ children }: { children: ReactNode }) => (
  <span style={{ fontSize: 30, color: BODY, whiteSpace: 'nowrap' }}>{children}</span>
);

const RunLabel = () => (
  <div style={{ ...abs(120, 412), fontSize: 32, fontWeight: 760, color: INK }}>可以跑：</div>
);

const CapLine = ({ top = 830, children }: { top?: number; children: ReactNode }) => (
  <div
    style={{
      ...abs(120, top, 1680),
      display: 'flex',
      alignItems: 'center',
      gap: 16,
    }}
  >
    <span style={{ fontSize: 36, fontWeight: 760, color: INK, whiteSpace: 'nowrap' }}>
      可以做什麼：
    </span>
    {children}
  </div>
);

const CapPill = ({ children }: { children: ReactNode }) => (
  <span
    style={{
      flexShrink: 0,
      borderRadius: 18,
      background: '#FCE38A',
      padding: '14px 22px',
      fontSize: 30,
      fontWeight: 700,
      color: INK,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

const TierHead = ({ children }: { children: ReactNode }) => (
  <>
    <div style={abs(120, 116)}>
      <Eyebrow>04 · 什麼機器跑什麼模型</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>{children}</Heading>
    </div>
  </>
);

const ModelsSmall: Page = () => (
  <div className="fw-deck" style={root}>
    <TierHead>Mac mini 16 GB：能跑這些。</TierHead>
    <Steps>
      <Step>
        <MachineRow>
          <MachineChip>Mac mini M6 · 16 GB</MachineChip>
          <SideNote>RTX 5060 Ti / 5070 Ti / 5080 也是 16 GB</SideNote>
        </MachineRow>
      </Step>
      <Step>
        <RunLabel />
        <ModelCard
          left={120}
          tint={TINT_GREEN}
          maker="qwen"
          name="Qwen3.5-4B"
          params="約 4.7B 參數"
          min="8 GB"
          size="3.0 GB"
        />
      </Step>
      <Step>
        <ModelCard
          left={691}
          tint={TINT_GREEN}
          maker="mistral"
          name="Ministral-3-8B-Instruct-2512"
          params="約 8B 參數"
          min="16 GB"
          size="5.6 GB"
        />
      </Step>
      <Step>
        <ModelCard
          left={1262}
          tint={TINT_GREEN}
          maker="google"
          name="gemma-4-12B-it"
          params="12B 參數"
          min="16 GB"
          size="6.8 GB"
        />
      </Step>
      <Step>
        <div style={{ ...abs(120, 830, 1680), fontSize: 36, lineHeight: 1.5, color: INK }}>
          <b style={{ fontWeight: 760 }}>老實說：</b>
          <Highlight color="#F9C9BD">很笨，很難正常使用，只能處理極小的問題</Highlight>。
          <div style={{ marginTop: 6, fontSize: 30, color: BODY }}>
            例如：翻譯一句話、改一小段文字。
          </div>
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const ModelsMid: Page = () => (
  <div className="fw-deck" style={root}>
    <TierHead>Mac mini 32–64 GB：能跑這些。</TierHead>
    <Steps>
      <Step>
        <MachineRow>
          <MachineChip>Mac mini M6 · 32 GB</MachineChip>
          <MachineChip>Mac mini M5 Pro · 48 / 64 GB</MachineChip>
          <SideNote>RTX 5090（32 GB）也可以</SideNote>
        </MachineRow>
      </Step>
      <Step>
        <RunLabel />
        <ModelCard
          left={120}
          tint={TINT_BLUE}
          maker="qwen"
          name="Qwen3.8-27B"
          params="27B 參數"
          min="M6 32 GB"
          size="16.1 GB"
        />
      </Step>
      <Step>
        <ModelCard
          left={691}
          tint={TINT_BLUE}
          maker="google"
          name="gemma-4-31B-it"
          params="31B 參數"
          min="M6 32 GB"
          size="18.4 GB"
        />
      </Step>
      <Step>
        <ModelCard
          left={1262}
          tint={TINT_BLUE}
          maker="qwen"
          name="Qwen4-35B-A3B"
          params="35B，每次只用 3B"
          min="M5 Pro 48 GB"
          size="31.3 GB"
          warn="RTX 5090 ✕"
        />
      </Step>
      <Step>
        <CapLine>
          <CapPill>寫程式、改 bug</CapPill>
          <CapPill>讀長文件</CapPill>
          <CapPill>比較難的推理</CapPill>
          <CapPill>簡單的自動化（Agent）</CapPill>
        </CapLine>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const ModelsLarge: Page = () => (
  <div className="fw-deck" style={root}>
    <TierHead>超過 Mac mini：要 128 GB。</TierHead>
    <Steps>
      <Step>
        <MachineRow>
          <MachineChip>Mac Studio M5 Max · 128 GB</MachineChip>
          <SideNote>Mac mini 最大只到 64 GB，單張 RTX 最多 32 GB</SideNote>
        </MachineRow>
      </Step>
      <Step>
        <RunLabel />
        <ModelCard
          left={120}
          tint={TINT_YELLOW}
          maker="openai"
          name="gpt-oss-120b"
          params="117B，每次只用 5.1B"
          min="128 GB"
          size="62.3 GB"
        />
      </Step>
      <Step>
        <ModelCard
          left={691}
          tint={TINT_YELLOW}
          maker="qwen"
          name="Qwen3.5-122B-A10B"
          params="122B，每次只用 10B"
          min="128 GB"
          size="69.6 GB"
        />
      </Step>
      <Step>
        <ModelCard
          left={1262}
          tint={TINT_YELLOW}
          maker="mistral"
          name="Mistral-Small-4-119B-2603"
          params="叫 Small，其實有 119B"
          min="128 GB"
          size="67.8 GB"
        />
      </Step>
      <Step>
        <CapLine>
          <CapPill>大型程式專案</CapPill>
          <CapPill>長時間自己做事的 Agent</CapPill>
          <CapPill>多步驟的分析</CapPill>
        </CapLine>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const ModelsTop: Page = () => (
  <div className="fw-deck" style={root}>
    <TierHead>頂級開源：256 GB 起跳。</TierHead>
    <Steps>
      <Step>
        <MachineRow>
          <MachineChip>Mac Studio M5 Ultra · 256 / 512 GB</MachineChip>
          <SideNote>或</SideNote>
          <MachineChip tint={TINT_GREY}>伺服器</MachineChip>
        </MachineRow>
      </Step>
      <Step>
        <RunLabel />
        <ModelCard
          left={120}
          tint={TINT_PINK}
          maker="deepseek"
          name="DeepSeek-V4-Flash-0731"
          params="284B，每次只用 13B"
          min="1 台 256 GB"
          size="151 GB"
          studios={1}
        />
      </Step>
      <Step>
        <ModelCard
          left={691}
          tint={TINT_PINK}
          maker="zai"
          name="GLM-5.3"
          params="約 744B 參數"
          min="2 台 512 GB"
          size="418 GB"
          studios={2}
        />
      </Step>
      <Step>
        <ModelCard
          left={1262}
          tint={TINT_PINK}
          maker="moonshot"
          name="Kimi-K3.1-Pro"
          params="2.8T，每次用 104B"
          min="5 台 512 GB"
          size="1,561 GB"
          studios={5}
        />
      </Step>
      <Step>
        <CapLine top={868}>
          <CapPill>接近去年的雲端模型</CapPill>
          <CapPill>複雜的程式 Agent</CapPill>
          <CapPill>研究、長篇分析</CapPill>
        </CapLine>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const CostArt = ({ scale, top }: { scale: number; top: number }) => (
  <Ink
    width={560 * scale}
    height={500 * scale}
    viewBox="0 0 560 500"
    style={abs((1920 - 560 * scale) / 2, top)}
  >
    <circle cx="280" cy="260" r="220" fill={YELLOW} stroke="none" />
    <ellipse cx="230" cy="372" rx="110" ry="30" fill="#FFFFFF" />
    <path d="M120 372V332M340 372V332" />
    <ellipse cx="230" cy="332" rx="110" ry="30" fill="#FFFFFF" />
    <path d="M120 332V292M340 332V292" />
    <ellipse cx="230" cy="292" rx="110" ry="30" fill={GREEN} />
    <path d="M400 130L350 220H400L370 300" strokeWidth={5} />
    <Sparkle x={480} y={110} s={1} fill="#FFFFFF" />
    <Sparkle x={80} y={400} s={0.7} />
  </Ink>
);

const SectionCost: Page = () => (
  <div className="fw-deck" style={root}>
    <CostArt scale={0.5} top={257} />
    <div style={{ ...abs(0, 537, 1920), textAlign: 'center' }}>
      <Eyebrow>05</Eyebrow>
    </div>
    <div style={{ ...abs(0, 591, 1920), textAlign: 'center' }}>
      <Heading size={130}>成本</Heading>
    </div>
    <p
      style={{
        ...abs(0, 771, 1920),
        margin: 0,
        textAlign: 'center',
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      <Highlight>買的錢</Highlight>，加上<Highlight>電費</Highlight>。
    </p>
    <Footer />
  </div>
);

const COST_ROW_H = 100;

const costRowBase = (first: boolean) =>
  ({
    display: 'flex',
    alignItems: 'center',
    height: COST_ROW_H,
    borderTop: first ? `2px solid ${INK}` : `1.5px solid ${RULE}`,
  }) as const;

const costNum = {
  fontFamily: 'var(--osd-font-display)',
  fontSize: 44,
  fontWeight: 780,
  letterSpacing: '-0.03em',
  textAlign: 'right',
} as const;

const costHead = { fontSize: 28, color: BODY, textAlign: 'right' } as const;

const CostRow = ({
  name,
  kind,
  tint,
  price,
  first = false,
}: {
  name: string;
  kind: string;
  tint: string;
  price: string;
  first?: boolean;
}) => (
  <div style={costRowBase(first)}>
    <div
      style={{
        width: 500,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 40,
        fontWeight: 760,
        letterSpacing: '-0.03em',
      }}
    >
      {name}
    </div>
    <div style={{ width: 240 }}>
      <span
        style={{
          display: 'inline-block',
          background: tint,
          borderRadius: 12,
          padding: '8px 18px',
          fontSize: 28,
          color: INK,
        }}
      >
        {kind}
      </span>
    </div>
    <div style={{ ...costNum, flex: 1 }}>{price}</div>
  </div>
);

const CostUseRow = ({
  watt,
  monthly,
  first = false,
}: {
  watt: string;
  monthly: string;
  first?: boolean;
}) => (
  <div style={costRowBase(first)}>
    <div style={{ ...costNum, width: 260 }}>{watt}</div>
    <div style={{ ...costNum, flex: 1 }}>{monthly}</div>
  </div>
);

const Cost: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>05 · 成本</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>成本：買的錢，加上電費。</Heading>
    </div>
    <div style={{ ...abs(120, 356, 1100), ...costHead }}>買的錢</div>
    <Steps>
      <Step>
        <div style={abs(120, 410, 1100)}>
          <CostRow
            name="Mac mini M6 · 16 GB"
            kind="整台電腦"
            tint={TINT_BLUE}
            price="NT$29,900 起"
            first
          />
          <CostRow
            name="Mac mini M5 Pro · 24 GB"
            kind="整台電腦"
            tint={TINT_BLUE}
            price="NT$59,900 起"
          />
        </div>
      </Step>
      <Step>
        <div style={abs(120, 410 + COST_ROW_H * 2, 1100)}>
          <CostRow
            name="RTX 5060 Ti · 16 GB"
            kind="只有顯示卡"
            tint={TINT_GREEN}
            price="約 NT$25,590"
          />
          <CostRow
            name="RTX 5080 · 16 GB"
            kind="只有顯示卡"
            tint={TINT_GREEN}
            price="約 NT$53,990"
          />
          <CostRow
            name="RTX 5090 · 32 GB"
            kind="只有顯示卡"
            tint={TINT_GREEN}
            price="約 NT$159,990"
          />
        </div>
      </Step>
      <Step>
        <div style={{ ...abs(1220, 356, 580), display: 'flex' }}>
          <div style={{ ...costHead, width: 260 }}>滿載耗電</div>
          <div style={{ ...costHead, flex: 1 }}>每月電費</div>
        </div>
        <div style={abs(1220, 410, 580)}>
          <CostUseRow watt="70 W" monthly="約 NT$200" first />
          <CostUseRow watt="145 W" monthly="約 NT$420" />
          <CostUseRow watt="180 W" monthly="約 NT$520" />
          <CostUseRow watt="360 W" monthly="約 NT$1,040" />
          <CostUseRow watt="575 W" monthly="約 NT$1,660" />
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const SoftwareArt = ({ scale, top }: { scale: number; top: number }) => (
  <Ink
    width={560 * scale}
    height={500 * scale}
    viewBox="0 0 560 500"
    style={abs((1920 - 560 * scale) / 2, top)}
  >
    <circle cx="280" cy="260" r="220" fill={BLUE} stroke="none" />
    <rect x="110" y="140" width="340" height="250" rx="24" fill="#FFFFFF" />
    <path d="M110 196H450" />
    <circle cx="146" cy="168" r="9" fill={CORAL} />
    <circle cx="176" cy="168" r="9" fill={YELLOW} />
    <circle cx="206" cy="168" r="9" fill={GREEN} />
    <path d="M146 240L176 262L146 284" strokeWidth={5} />
    <rect x="196" y="270" width="150" height="16" rx="6" fill={YELLOW} />
    <rect x="146" y="320" width="230" height="16" rx="6" fill={GREEN} />
    <Sparkle x={480} y={110} s={1} fill="#FFFFFF" />
    <Sparkle x={80} y={380} s={0.7} />
  </Ink>
);

const SectionSoftware: Page = () => (
  <div className="fw-deck" style={root}>
    <SoftwareArt scale={0.5} top={257} />
    <div style={{ ...abs(0, 537, 1920), textAlign: 'center' }}>
      <Eyebrow>06</Eyebrow>
    </div>
    <div style={{ ...abs(0, 591, 1920), textAlign: 'center' }}>
      <Heading size={130}>用什麼軟體</Heading>
    </div>
    <p
      style={{
        ...abs(0, 771, 1920),
        margin: 0,
        textAlign: 'center',
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      <Highlight>LM Studio</Highlight> 還是 <Highlight>Ollama</Highlight>？
    </p>
    <Footer />
  </div>
);

const AppPoint = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 14 }}>
    <span style={{ fontSize: 30, fontWeight: 780, color: INK }}>·</span>
    <span style={{ fontSize: 32, lineHeight: 1.4, color: INK }}>{children}</span>
  </div>
);

const AppCard = ({
  left,
  tint,
  app,
  tagline,
  children,
}: {
  left: number;
  tint: string;
  app: MakerKey;
  tagline: string;
  children: ReactNode;
}) => (
  <TintCard tint={tint} style={{ ...abs(left, 316, 820, 430), padding: '36px 44px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
      <MakerLogo maker={app} size={64} />
      <span
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 64,
          fontWeight: 780,
          letterSpacing: '-0.03em',
          color: INK,
          whiteSpace: 'nowrap',
        }}
      >
        {MAKERS[app].label}
      </span>
    </div>
    <div style={{ marginTop: 18, marginBottom: 10, fontSize: 34, fontWeight: 720, color: BODY }}>
      {tagline}
    </div>
    {children}
  </TintCard>
);

const LMStudioVsOllama: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>06 · 用什麼軟體</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>LM Studio 還是 Ollama？</Heading>
    </div>
    <Steps>
      <Step>
        <AppCard left={120} tint={TINT_BLUE} app="lmstudio" tagline="有畫面，點一點就能用">
          <AppPoint>圖形介面</AppPoint>
          <AppPoint>Mac 上直接跑 MLX</AppPoint>
          <AppPoint>免費</AppPoint>
        </AppCard>
      </Step>
      <Step>
        <AppCard left={980} tint={TINT_GREEN} app="ollama" tagline="一行指令就能跑">
          <AppPoint>開源</AppPoint>
          <AppPoint>很多工具直接支援</AppPoint>
          <AppPoint>主要用 GGUF（Mac 的 MLX 還在預覽）</AppPoint>
        </AppCard>
      </Step>
      <Step>
        <div style={{ ...abs(120, 784, 1680), fontSize: 34, lineHeight: 1.5, color: INK }}>
          同一台 Mac：<b style={{ fontWeight: 780 }}>MLX 102</b> vs{' '}
          <b style={{ fontWeight: 780 }}>GGUF 70</b> token/秒
          <span style={{ color: BODY }}>（Mac mini M4 Pro 64 GB · Qwen3-Coder-30B）</span>
        </div>
      </Step>
      <Step>
        <div style={{ ...abs(120, 870, 1680), fontSize: 38, lineHeight: 1.5, color: INK }}>
          <Highlight>
            Mac mini：先用 LM Studio 跑 MLX 版。RTX：兩個都可以，Ollama 最省事。
          </Highlight>
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const Software: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>06 · 用什麼軟體</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>軟體：誰的路比較寬？</Heading>
    </div>
    <Steps>
      <Step>
        <VsCard
          tint={TINT_BLUE}
          tag="Mac mini 用的"
          name="MLX"
          style={{ ...abs(120, 360), height: 420 }}
        >
          Apple 自己做的 AI 框架。
          <br />
          跑現成的模型很順，
          <br />
          但最新的工具常要多等一下。
        </VsCard>
      </Step>
      <Step>
        <VsCard
          tint={TINT_GREEN}
          tag="RTX 用的"
          name="CUDA"
          style={{ ...abs(980, 360), height: 420 }}
        >
          AI 界的共通語言。
          <br />
          新工具幾乎都先支援它，
          <br />
          訓練模型、生圖也靠它。
        </VsCard>
      </Step>
      <Step>
        <div style={{ ...abs(120, 840, 1680), fontSize: 34, lineHeight: 1.5, color: BODY }}>
          只想「用」模型，兩邊都可以。想「訓練」或「改」模型，
          <Highlight color={GREEN}>RTX 方便很多</Highlight>。
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const UseArt = ({ scale, top }: { scale: number; top: number }) => (
  <Ink
    width={560 * scale}
    height={500 * scale}
    viewBox="0 0 560 500"
    style={abs((1920 - 560 * scale) / 2, top)}
  >
    <circle cx="280" cy="260" r="220" fill={YELLOW} stroke="none" />
    <path
      d="M120 130H400Q430 130 430 160V290Q430 320 400 320H220L160 370V320H120Q90 320 90 290V160Q90 130 120 130Z"
      fill="#FFFFFF"
    />
    <rect x="130" y="176" width="200" height="20" rx="6" fill={BLUE} />
    <rect x="130" y="216" width="250" height="20" rx="6" fill={GREEN} />
    <rect x="130" y="256" width="150" height="20" rx="6" fill={CORAL} />
    <rect x="330" y="290" width="150" height="130" rx="22" fill="#FFFFFF" />
    <path d="M360 330L372 342L394 318" strokeWidth={5} />
    <path d="M410 332H450" />
    <path d="M360 378L372 390L394 366" strokeWidth={5} />
    <path d="M410 380H450" />
    <Sparkle x={480} y={110} s={1} fill="#FFFFFF" />
    <Sparkle x={70} y={400} s={0.7} />
  </Ink>
);

const SectionUse: Page = () => (
  <div className="fw-deck" style={root}>
    <UseArt scale={0.5} top={257} />
    <div style={{ ...abs(0, 537, 1920), textAlign: 'center' }}>
      <Eyebrow>07</Eyebrow>
    </div>
    <div style={{ ...abs(0, 591, 1920), textAlign: 'center' }}>
      <Heading size={130}>拿來做什麼</Heading>
    </div>
    <p
      style={{
        ...abs(0, 771, 1920),
        margin: 0,
        textAlign: 'center',
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      裝好之後，可以拿它<Highlight>做哪些事</Highlight>？
    </p>
    <Footer />
  </div>
);

const UseHead = ({ children }: { children: ReactNode }) => (
  <>
    <div style={abs(120, 116)}>
      <Eyebrow>07 · 拿來做什麼</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>{children}</Heading>
    </div>
  </>
);

const FlowNode = ({
  left,
  width = 460,
  tint,
  art,
  title,
  sub,
}: {
  left: number;
  width?: number;
  tint: string;
  art: ReactNode;
  title: string;
  sub: ReactNode;
}) => (
  <TintCard
    tint={tint}
    style={{
      ...abs(left, 350, width, 380),
      padding: '36px 28px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
    }}
  >
    {art}
    <div
      style={{
        marginTop: 26,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 46,
        fontWeight: 780,
        letterSpacing: '-0.03em',
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      {title}
    </div>
    <div style={{ marginTop: 12, fontSize: 30, lineHeight: 1.4, color: BODY }}>{sub}</div>
  </TintCard>
);

const DocsArt = () => (
  <Ink width={200} height={140}>
    <rect x="70" y="8" width="90" height="116" rx="10" fill="#FFFFFF" />
    <rect x="52" y="16" width="90" height="116" rx="10" fill="#FFFFFF" />
    <rect x="34" y="24" width="90" height="112" rx="10" fill={YELLOW} />
    <path d="M52 52H106M52 74H106M52 96H88" strokeWidth={3} />
  </Ink>
);

const MacArt = () => (
  <Ink width={200} height={140} viewBox="0 0 200 140">
    <MiniBox x={100} y={74} s={0.6} />
  </Ink>
);

const AnswerArt = () => (
  <Ink width={200} height={140}>
    <path
      d="M40 18H160Q178 18 178 36V92Q178 110 160 110H86L58 132V110H40Q22 110 22 92V36Q22 18 40 18Z"
      fill="#FFFFFF"
    />
    <rect x="44" y="44" width="100" height="14" rx="5" fill={GREEN} />
    <rect x="44" y="72" width="70" height="14" rx="5" fill={BLUE} />
  </Ink>
);

const ScansArt = () => (
  <Ink width={200} height={140}>
    <rect x="76" y="6" width="96" height="118" rx="8" fill="#FFFFFF" />
    <rect x="56" y="14" width="96" height="118" rx="8" fill="#FFFFFF" />
    <rect x="36" y="22" width="96" height="114" rx="8" fill="#FFFFFF" />
    <rect x="50" y="36" width="68" height="44" rx="4" fill={BLUE} />
    <path d="M54 76L74 56L88 68L98 60L114 76" strokeWidth={3} />
    <path d="M50 96H118M50 114H96" strokeWidth={3} />
  </Ink>
);

const TableArt = () => (
  <Ink width={200} height={140}>
    <rect x="24" y="16" width="152" height="112" rx="10" fill="#FFFFFF" />
    <rect x="24" y="16" width="152" height="28" rx="10" fill={GREEN} />
    <path d="M24 44H176M24 72H176M24 100H176M76 16V128M126 16V128" strokeWidth={2.6} />
  </Ink>
);

const CloudArt = () => (
  <Ink width={200} height={140}>
    <path
      d="M54 112Q20 112 20 84Q20 58 48 56Q52 22 90 22Q122 22 132 50Q138 46 146 46Q180 46 180 80Q180 112 148 112Z"
      fill={TINT_PURPLE}
    />
    <Sparkle x={100} y={78} s={0.8} fill={YELLOW} />
  </Ink>
);

const NoCloud = () => (
  <Ink width={120} height={84}>
    <path
      d="M32 70Q10 70 10 52Q10 36 28 35Q31 14 54 14Q74 14 80 31Q84 29 89 29Q110 29 110 50Q110 70 90 70Z"
      fill="#FFFFFF"
    />
    <path d="M14 78L106 8" stroke={CORAL} strokeWidth={6} />
  </Ink>
);

const BottomLine = ({ top = 800, children }: { top?: number; children: ReactNode }) => (
  <div
    style={{
      ...abs(120, top, 1680),
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      fontSize: 40,
      fontWeight: 650,
      color: INK,
    }}
  >
    {children}
  </div>
);

const UsePrivateDocs: Page = () => (
  <div className="fw-deck" style={root}>
    <UseHead>私人文件問答：資料不出門。</UseHead>
    <Steps>
      <Step>
        <FlowNode
          left={120}
          tint={TINT_YELLOW}
          art={<DocsArt />}
          title="你的文件"
          sub="合約、成績單、筆記…"
        />
      </Step>
      <Step>
        <FlowArrow left={600} top={540} width={110} />
        <FlowNode
          left={730}
          tint={TINT_BLUE}
          art={<MacArt />}
          title="本地模型"
          sub="都在這台 Mac mini 裡"
        />
      </Step>
      <Step>
        <FlowArrow left={1210} top={540} width={110} />
        <FlowNode
          left={1340}
          tint={TINT_GREEN}
          art={<AnswerArt />}
          title="回答"
          sub="直接在電腦上問"
        />
      </Step>
      <Step>
        <BottomLine top={780}>
          <NoCloud />
          <span>
            不用傳給別人：<Highlight>資料不出門</Highlight>。
          </span>
        </BottomLine>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const UseRepetitive: Page = () => (
  <div className="fw-deck" style={root}>
    <UseHead>重複的小工作：交給它慢慢做。</UseHead>
    <Steps>
      <Step>
        <FlowNode
          left={120}
          tint={TINT_YELLOW}
          art={<ScansArt />}
          title="一疊掃描圖"
          sub="收據、講義、紙本表單…"
        />
      </Step>
      <Step>
        <FlowArrow left={600} top={540} width={110} />
        <FlowNode
          left={730}
          tint={TINT_BLUE}
          art={<MacArt />}
          title="本地模型"
          sub="要選看得懂圖的"
        />
      </Step>
      <Step>
        <FlowArrow left={1210} top={540} width={110} />
        <FlowNode
          left={1340}
          tint={TINT_GREEN}
          art={<TableArt />}
          title="文字／表格"
          sub="整理好，可以搜尋"
        />
      </Step>
      <Step>
        <BottomLine top={800}>
          <span>
            一次幾百張，慢慢跑，<Highlight>不用算錢</Highlight>。
          </span>
        </BottomLine>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const PlanRow = ({ top, children }: { top: number; children: ReactNode }) => (
  <div style={{ ...abs(660, top, 620, 48), display: 'flex', alignItems: 'center', gap: 20 }}>
    <span
      style={{
        width: 44,
        height: 44,
        flexShrink: 0,
        boxSizing: 'border-box',
        borderRadius: 22,
        border: `3px solid ${INK}`,
        background: '#FFFFFF',
      }}
    />
    <span style={{ fontSize: 32, color: INK, whiteSpace: 'nowrap' }}>{children}</span>
  </div>
);

const PlanCheck = ({ top, delay }: { top: number; delay: number }) => (
  <div
    className="fw-pop-on-reveal"
    style={
      {
        ...abs(660, top + 2, 44, 44),
        boxSizing: 'border-box',
        borderRadius: 22,
        border: `3px solid ${INK}`,
        background: GREEN,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 26,
        fontWeight: 800,
        color: INK,
        '--fw-delay': `${delay}s`,
      } as CSSProperties
    }
  >
    ✓
  </div>
);

const ArrowLabel = ({ left, children }: { left: number; children: ReactNode }) => (
  <div
    style={{
      ...abs(left, 480, 120),
      textAlign: 'center',
      fontSize: 26,
      fontWeight: 650,
      color: BODY,
    }}
  >
    {children}
  </div>
);

const UsePlanExecute: Page = () => (
  <div className="fw-deck" style={root}>
    <UseHead>雲端想計畫，本地來做事。</UseHead>
    <Steps>
      <Step>
        <FlowNode
          left={120}
          width={380}
          tint={TINT_PURPLE}
          art={<CloudArt />}
          title="雲端大模型"
          sub="聰明，但要錢"
        />
        <ArrowLabel left={500}>寫計畫</ArrowLabel>
        <FlowArrow left={512} top={540} width={96} />
        <TintCard
          tint="#FFFFFF"
          style={{
            ...abs(620, 350, 680, 420),
            boxSizing: 'border-box',
            border: `2px solid ${RULE}`,
            padding: '30px 40px',
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 760, color: INK }}>計畫：整理 200 份問卷</div>
        </TintCard>
        <PlanRow top={446}>① 打開下一份問卷</PlanRow>
        <PlanRow top={522}>② 找出三個重點</PlanRow>
        <PlanRow top={598}>③ 填進表格</PlanRow>
        <PlanRow top={674}>④ 回到 ①，直到做完</PlanRow>
      </Step>
      <Step>
        <ArrowLabel left={1300}>一步一步</ArrowLabel>
        <FlowArrow left={1312} top={540} width={96} />
        <FlowNode
          left={1420}
          width={380}
          tint={TINT_BLUE}
          art={<MacArt />}
          title="本地模型"
          sub="免費，在家跑"
        />
      </Step>
      <Step>
        <PlanCheck top={446} delay={0} />
        <PlanCheck top={522} delay={0.6} />
        <PlanCheck top={598} delay={1.2} />
        <PlanCheck top={674} delay={1.8} />
      </Step>
      <Step>
        <BottomLine top={820}>
          <span>
            難的少量用雲端，量大的用本地，<Highlight>省錢</Highlight>。
          </span>
        </BottomLine>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const PitsArt = ({ scale, top }: { scale: number; top: number }) => (
  <Ink
    width={560 * scale}
    height={500 * scale}
    viewBox="0 0 560 500"
    style={abs((1920 - 560 * scale) / 2, top)}
  >
    <circle cx="280" cy="260" r="220" fill="#F9C9BD" stroke="none" />
    <ellipse cx="280" cy="382" rx="170" ry="40" fill={INK} />
    <path d="M280 96L410 320H150Z" fill="#FFFFFF" />
    <path d="M280 170V250" strokeWidth={10} />
    <circle cx="280" cy="284" r="7" fill={INK} stroke="none" />
    <Sparkle x={480} y={110} s={1} fill="#FFFFFF" />
    <Sparkle x={80} y={380} s={0.7} />
  </Ink>
);

const SectionPits: Page = () => (
  <div className="fw-deck" style={root}>
    <PitsArt scale={0.5} top={257} />
    <div style={{ ...abs(0, 537, 1920), textAlign: 'center' }}>
      <Eyebrow>08</Eyebrow>
    </div>
    <div style={{ ...abs(0, 591, 1920), textAlign: 'center' }}>
      <Heading size={130}>新手的坑</Heading>
    </div>
    <p
      style={{
        ...abs(0, 771, 1920),
        margin: 0,
        textAlign: 'center',
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      第一次跑，<Highlight>最常踩到的地方</Highlight>。
    </p>
    <Footer />
  </div>
);

const PitHead = ({ children }: { children: ReactNode }) => (
  <>
    <div style={abs(120, 116)}>
      <Eyebrow>08 · 新手的坑</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>{children}</Heading>
    </div>
  </>
);

const CTX_TRACK_TOP = 470;
const CTX_4K = 105;

const CtxTicks = () => {
  const ticks: ReactNode[] = [];
  for (let i = 1; i < 16; i++) {
    ticks.push(<path key={i} d={`M${i * 105} 10V74`} stroke={TRACK} strokeWidth={2} fill="none" />);
  }
  return (
    <svg
      aria-hidden="true"
      width={1680}
      height={84}
      style={{ ...abs(120, CTX_TRACK_TOP), display: 'block' }}
    >
      {ticks}
    </svg>
  );
};

const PitContext: Page = () => (
  <div className="fw-deck" style={root}>
    <PitHead>坑 1：Context 太短。</PitHead>
    <Steps>
      <Step>
        <div
          style={{
            ...abs(120, 300, 1680),
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            whiteSpace: 'nowrap',
          }}
        >
          <MakerLogo maker="ollama" size={60} />
          <span style={{ fontSize: 42, fontWeight: 780, color: INK }}>Ollama 預設</span>
          <span style={{ fontSize: 36, color: BODY }}>記憶體 &lt; 24 GB →</span>
          <span
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 76,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: CORAL,
            }}
          >
            4k
          </span>
        </div>
      </Step>
      <Step>
        <div style={{ ...abs(120, 418), fontSize: 30, fontWeight: 650, color: BODY }}>
          Context：AI 一次看得到的內容
        </div>
        <div
          style={{
            ...abs(1500, 396, 300),
            textAlign: 'right',
            fontFamily: 'var(--osd-font-display)',
            fontSize: 56,
            fontWeight: 800,
            color: INK,
          }}
        >
          64k
        </div>
        <div
          style={{
            ...abs(120, CTX_TRACK_TOP, 1680, 84),
            boxSizing: 'border-box',
            borderRadius: 18,
            border: `3px solid ${INK}`,
            background: '#FFFFFF',
          }}
        />
        <CtxTicks />
        <div
          style={{
            ...abs(130, CTX_TRACK_TOP + 18, 150, 48),
            borderRadius: 10,
            border: `2px solid ${INK}`,
            boxSizing: 'border-box',
            background: YELLOW,
          }}
        />
        <div
          style={{
            ...abs(120, CTX_TRACK_TOP, CTX_4K, 84),
            boxSizing: 'border-box',
            borderRadius: 18,
            border: `5px solid ${CORAL}`,
            background: 'rgba(232,85,59,0.12)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
          }}
        />
        <div style={{ ...abs(120, 574), fontSize: 30, color: INK, whiteSpace: 'nowrap' }}>
          ↑ <b style={{ fontWeight: 760 }}>4k</b> 的視窗，連 Agent 的說明書（幾千個 token）都放不下
        </div>
      </Step>
      <Step>
        <div
          className="fw-stretch-on-reveal"
          style={{
            ...abs(120, CTX_TRACK_TOP, 1680, 84),
            boxSizing: 'border-box',
            borderRadius: 18,
            border: `5px solid ${GREEN}`,
            background: 'rgba(166,212,178,0.18)',
          }}
        />
        <div
          style={{
            ...abs(1200, 630, 600),
            textAlign: 'right',
            fontSize: 34,
            fontWeight: 760,
            color: INK,
            whiteSpace: 'nowrap',
          }}
        >
          Agent、寫程式：建議至少 <Highlight color={GREEN}>64k</Highlight>
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const TCOL_L = 120;
const TCOL_R = 980;
const TCOL_W = 820;

const VersionCard = ({
  left,
  tint,
  children,
}: {
  left: number;
  tint: string;
  children: ReactNode;
}) => (
  <TintCard tint={tint} style={{ ...abs(left, 316, TCOL_W, 116), padding: '18px 32px' }}>
    <div style={{ fontSize: 38, fontWeight: 780, color: INK }}>同一個模型</div>
    <div style={{ marginTop: 4, fontSize: 28, fontWeight: 650, color: BODY }}>{children}</div>
  </TintCard>
);

const FormatCard = ({
  left,
  border,
  code,
  label,
}: {
  left: number;
  border: string;
  code: string;
  label: string;
}) => (
  <div
    style={{
      ...abs(left, 458, 380, 128),
      boxSizing: 'border-box',
      borderRadius: 16,
      border: `3px solid ${border}`,
      background: '#FFFFFF',
      padding: '16px 26px',
    }}
  >
    <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 600, color: INK }}>{code}</div>
    <div style={{ marginTop: 6, fontSize: 32, fontWeight: 760, color: INK }}>{label}</div>
  </div>
);

const AskBubble = ({ right }: { right: number }) => (
  <div
    style={{
      position: 'absolute',
      top: 612,
      right: 1920 - right,
      borderRadius: 18,
      background: INK,
      padding: '14px 26px',
      fontSize: 32,
      fontWeight: 700,
      color: '#FFFFFF',
      whiteSpace: 'nowrap',
    }}
  >
    幫我摘要這份文件
  </div>
);

const ReplyBubble = ({
  left,
  bad = false,
  children,
}: {
  left: number;
  bad?: boolean;
  children: ReactNode;
}) => (
  <div
    style={{
      ...abs(left, 712),
      boxSizing: 'border-box',
      borderRadius: 18,
      border: `3px solid ${bad ? CORAL : RULE}`,
      background: bad ? '#FBE3DC' : '#FFFFFF',
      padding: '14px 26px',
      fontSize: 32,
      fontWeight: 700,
      color: bad ? CORAL : INK,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

const PitTemplate: Page = () => (
  <div className="fw-deck" style={root}>
    <PitHead>坑 2：對話格式掉了。</PitHead>
    <div
      style={{
        ...abs(1180, 196),
        borderRadius: 12,
        background: TRACK,
        padding: '8px 18px',
        fontFamily: MONO,
        fontSize: 30,
        fontWeight: 600,
        color: INK,
      }}
    >
      chat template
    </div>
    <div style={{ ...abs(959, 316, 2, 560), background: RULE }} />
    <Steps>
      <Step>
        <VersionCard left={TCOL_L} tint={TINT_PINK}>
          網路上重新打包的版本
        </VersionCard>
        <FormatCard left={TCOL_L} border={CORAL} code="generic" label="通用格式" />
        <div
          style={{
            ...abs(TCOL_L + 410, 486, 410),
            fontSize: 30,
            fontWeight: 760,
            lineHeight: 1.4,
            color: CORAL,
          }}
        >
          沒附格式，
          <br />
          軟體默默換成通用的
        </div>
      </Step>
      <Step>
        <AskBubble right={TCOL_L + TCOL_W} />
        <ReplyBubble left={TCOL_L} bad>
          摘要摘要：這這份 user: user: 好的的…???
        </ReplyBubble>
        <div
          style={{
            ...abs(TCOL_L, 812, TCOL_W),
            textAlign: 'right',
            fontSize: 36,
            fontWeight: 800,
            color: CORAL,
          }}
        >
          明顯變笨
        </div>
      </Step>
      <Step>
        <VersionCard left={TCOL_R} tint={TINT_GREEN}>
          官方、很多人用的版本
        </VersionCard>
        <FormatCard left={TCOL_R} border={INK} code="chat template" label="對話格式說明" />
        <div style={{ ...abs(TCOL_R + 410, 500), fontSize: 36, fontWeight: 780, color: INK }}>
          ✓ 有附上
        </div>
        <AskBubble right={TCOL_R + TCOL_W} />
        <ReplyBubble left={TCOL_R}>這份文件有 3 個重點：…</ReplyBubble>
      </Step>
      <Step>
        <div style={{ ...abs(120, 900, 1680), fontSize: 40, fontWeight: 700, color: INK }}>
          <Highlight>模型怪怪的？先換一個版本試試。</Highlight>
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const FIT_TOP = 450;
const FIT_GPU = 1257;
const FIT_MODEL = 1124;

const PitFit: Page = () => (
  <div className="fw-deck" style={root}>
    <PitHead>坑 3：只看「放得下」。</PitHead>
    <Steps>
      <Step>
        <div style={{ ...abs(120, 300, 1680), fontSize: 32, fontWeight: 700, color: INK }}>
          Mac mini M6 24 GB · GPU 能用約 18 GB
        </div>
        <div
          style={{
            ...abs(123, FIT_TOP - 58, FIT_GPU),
            textAlign: 'center',
            fontSize: 28,
            fontWeight: 700,
            color: BODY,
          }}
        >
          GPU 能用：約 18 GB
        </div>
        <div
          style={{
            ...abs(123, FIT_TOP - 18, FIT_GPU, 14),
            boxSizing: 'border-box',
            borderTop: `3px solid ${INK}`,
            borderLeft: `3px solid ${INK}`,
            borderRight: `3px solid ${INK}`,
          }}
        />
        <div
          style={{
            ...abs(MEM_LEFT, FIT_TOP, 1680, 150),
            boxSizing: 'border-box',
            borderRadius: 24,
            border: `3px solid ${INK}`,
            background: '#FFFFFF',
          }}
        />
        <MemSeg
          top={FIT_TOP}
          left={0}
          width={FIT_MODEL}
          fill={BLUE}
          radius="21px 0 0 21px"
          divider
          size={36}
          color={INK}
        >
          Qwen3.8-27B · 16.1 GB
        </MemSeg>
        <div style={{ ...abs(MEM_LEFT + FIT_GPU, FIT_TOP + 3, 3, 144), background: INK }} />
        <MemSeg
          top={FIT_TOP}
          left={FIT_GPU + 3}
          width={1674 - FIT_GPU - 3}
          fill={TRACK}
          radius="0 21px 21px 0"
          size={30}
          color={BODY}
        >
          系統、App 用
        </MemSeg>
        <div
          style={{
            ...abs(120, 636, 860),
            display: 'flex',
            alignItems: 'baseline',
            gap: 20,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontSize: 32, color: BODY }}>佔掉</span>
          <span
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 84,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: INK,
            }}
          >
            89%
          </span>
          <span style={{ fontSize: 36, fontWeight: 760, color: INK }}>放得下 ✓</span>
        </div>
      </Step>
      <Step>
        <div
          className="fw-grow-on-reveal"
          style={{
            ...abs(MEM_LEFT + 3 + FIT_MODEL, FIT_TOP + 3, FIT_GPU - FIT_MODEL, 144),
            transformOrigin: 'left',
            background: YELLOW,
          }}
        />
        <div
          className="fw-pop-on-reveal"
          style={
            {
              ...abs(MEM_LEFT + FIT_GPU + 3, FIT_TOP - 8, 300, 166),
              boxSizing: 'border-box',
              borderRadius: 18,
              border: `4px dashed ${CORAL}`,
              background: '#FBE3DC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              fontWeight: 800,
              color: CORAL,
              '--fw-delay': '0.8s',
            } as CSSProperties
          }
        >
          Context ✕
        </div>
        <div style={{ ...abs(1000, 636, 800), textAlign: 'right' }}>
          <div style={{ fontSize: 40, fontWeight: 800, color: CORAL }}>Context 沒位置了</div>
          <div style={{ marginTop: 6, fontSize: 30, color: BODY }}>
            變很慢、卡住，或直接跑不起來
          </div>
        </div>
      </Step>
      <Step>
        <div
          style={{
            ...abs(120, 772, 1680),
            fontFamily: 'var(--osd-font-display)',
            fontSize: 60,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: INK,
          }}
        >
          放得下 ≠ 跑得順。
        </div>
        <div
          style={{
            ...abs(120, 872, 1680),
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontSize: 34, fontWeight: 700, color: INK }}>
            <Highlight>挑模型時，至少留幾 GB 給 Context。</Highlight>
          </span>
          <MachineChip tint={TINT_GREY}>換小一級的模型</MachineChip>
          <MachineChip tint={TINT_GREY}>或買大一級的記憶體</MachineChip>
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const RiskArrow = () => (
  <span style={{ flexShrink: 0, fontSize: 44, fontWeight: 700, color: INK }}>→</span>
);

const PitSafe: Page = () => (
  <div className="fw-deck" style={root}>
    <PitHead>坑 4：以為本地就安全。</PitHead>
    <Steps>
      <Step>
        <div
          style={{
            ...abs(120, 290),
            fontFamily: 'var(--osd-font-display)',
            fontSize: 150,
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
            color: CORAL,
          }}
        >
          175,108
        </div>
        <div style={{ ...abs(780, 314, 1020), fontSize: 44, fontWeight: 780, color: INK }}>
          台 Ollama 主機，直接對網路開放
        </div>
        <div style={{ ...abs(780, 392, 1020), display: 'flex', gap: 18 }}>
          <MachineChip tint="#FBE3DC">沒有密碼</MachineChip>
          <MachineChip tint={TINT_GREY}>130 個國家</MachineChip>
        </div>
      </Step>
      <Step>
        <div
          style={{
            ...abs(120, 528, 1680),
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontSize: 36, fontWeight: 760, color: INK }}>將近一半開了工具呼叫</span>
          <div
            style={{
              position: 'relative',
              width: 900,
              height: 44,
              borderRadius: 22,
              background: TRACK,
              overflow: 'hidden',
            }}
          >
            <div
              className="fw-grow-on-reveal"
              style={{
                width: '48%',
                height: '100%',
                borderRadius: 22,
                background: CORAL,
                transformOrigin: 'left',
              }}
            />
          </div>
          <span style={{ fontSize: 36, fontWeight: 780, color: CORAL }}>48%</span>
        </div>
      </Step>
      <Step>
        <div
          style={{
            ...abs(120, 638, 1680),
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <MachineChip tint={TINT_GREEN}>預設：只聽你自己這台電腦</MachineChip>
          <RiskArrow />
          <MachineChip tint="#FBE3DC">被改成：對所有網路開放</MachineChip>
        </div>
      </Step>
      <Step>
        <div
          style={{
            ...abs(120, 750, 1680),
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <MachineChip tint={TINT_GREEN}>模型檔：本身不會執行程式</MachineChip>
          <RiskArrow />
          <MachineChip tint="#FBE3DC">Agent ＋ 工具權限：能動你的檔案</MachineChip>
        </div>
      </Step>
      <Step>
        <div style={{ ...abs(120, 884, 1680), fontSize: 40, fontWeight: 700, color: INK }}>
          <Highlight>不要把它直接開到網路上；給 Agent 的權限越少越好。</Highlight>
        </div>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const HowToChoose: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>結論</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading>所以，怎麼選？</Heading>
    </div>
    <Steps>
      <Step>
        <PathCard
          tint={TINT_BLUE}
          name="Mac mini"
          logo="apple"
          tag="想入門、想整天開著"
          nameSize={64}
          style={abs(120, 360)}
        >
          便宜、安靜、省電。
          <br />
          聊天、寫作業、
          <br />
          當家裡的小伺服器。
        </PathCard>
      </Step>
      <Step>
        <PathCard
          tint={TINT_GREEN}
          name="RTX"
          logo="nvidia"
          tag="要快、要訓練、也打電動"
          nameSize={64}
          style={abs(692, 360)}
        >
          同一個模型快好幾倍，
          <br />
          軟體支援最完整。
        </PathCard>
      </Step>
      <Step>
        <PathCard
          tint={TINT_YELLOW}
          name="大記憶體的 Mac"
          logo="apple"
          tag="想跑很大的模型"
          nameSize={64}
          style={abs(1264, 360)}
        >
          64 GB 的 Mac，裝得下一張 RTX 放不下的模型。
        </PathCard>
      </Step>
    </Steps>
    <Footer />
  </div>
);

const ContactChip = ({ src, label, handle }: { src: string; label: string; handle: string }) => (
  <div style={{ width: 260, textAlign: 'center' }}>
    <img
      src={src}
      alt={`${label} QR code`}
      style={{
        display: 'block',
        margin: '0 auto',
        width: 170,
        height: 170,
        borderRadius: 16,
        background: '#FFFFFF',
      }}
    />
    <div style={{ marginTop: 10, fontSize: 28, fontWeight: 760, color: INK }}>{label}</div>
    <div style={{ fontSize: 26, color: BODY }}>{handle}</div>
  </div>
);

const Closer: Page = () => (
  <div className="fw-deck" style={root}>
    <div style={{ ...abs(0, 150, 1920), textAlign: 'center' }}>
      <Eyebrow>最後一句</Eyebrow>
    </div>
    <div style={{ ...abs(0, 200, 1920), textAlign: 'center' }}>
      <Heading size={120}>
        先想用途，
        <br />
        再買記憶體。
      </Heading>
    </div>
    <div
      style={{
        ...abs(0, 580, 1920),
        textAlign: 'center',
        fontSize: 32,
        fontWeight: 760,
        letterSpacing: '-0.02em',
      }}
    >
      蔡承曄（瑞瑞）· tsaicy.dev
    </div>
    <div style={{ ...abs(0, 656, 1920), display: 'flex', justifyContent: 'center', gap: 40 }}>
      <ContactChip src={qrInstagram} label="Instagram" handle="@ruxiu0409" />
      <ContactChip src={qrLinkedin} label="LinkedIn" handle="Cheng-Yeh Tsai" />
      <ContactChip src={qrX} label="X" handle="@tsaicy0409" />
    </div>
    <Footer />
  </div>
);

export const meta: SlideMeta = {
  title: 'Mac mini 買多大？本地 LLM 新手入門',
  createdAt: '2026-12-07T12:47:30.695Z',
  theme: 'fieldwork',
};

export const notes: (string | undefined)[] = [
  `大家好。今天要回答一個很實際的問題：如果你想在自己的電腦上跑 AI，也就是大家說的本地 LLM，Mac mini 要買多大才夠？中間也會拿 NVIDIA 的 RTX 顯示卡來比一比。
我自己桌上有一台 Mac mini 在跑，所以今天有些數字是我自己測的，有些是查來的，我會講清楚哪個是哪個。`,
  `先簡單介紹我自己。我是瑞瑞，本名蔡承曄，也可以叫我 Ray 或 CY。我現在是逢甲大學資工系四年級，當過逢甲 iOS Club 的社長，做過一個校園 App 叫「半逢遇甲」，今年六月到 Apple Park 參加了 WWDC26，現在也是 Raycast 的台灣大使。我平常主要是寫 iOS 的 App，本地 LLM 是我自己很有興趣的東西，桌上也真的有一台 Mac mini 在跑，所以今天來跟大家分享。`,
  `正式開始之前，先講三個等一下會一直出現的詞。
（按一下）Token。AI 不是一個字一個字讀的，它會把文字切成一小塊一小塊，一塊就叫一個 token。看這個例子：「今天天氣很好，我想喝珍珠奶茶。」連標點一共 15 個字，被切成 10 個 token。有些是兩個字合成一塊，像「今天」「天氣」「珍珠」；有些是一個字一塊，像「奶」「茶」，連標點符號也算一個。這是 Google 的 Gemma 4 這個模型的切法，每個模型切的方式不太一樣，但大概就是一個中文字一個 token 上下，所以你可以先把它當成「字」。AI 讀多少、寫多少，都是用 token 在算。
（按一下）Context，中文叫上下文。它是 AI 一次看得到的範圍，包含你現在的問題，還有前面的對話。這個範圍有上限。看這個框，假設它最多只能裝 4K，也就是四千個 token。會放進框裡的不只是你現在問的那一句：你交代它的事、它讀過的檔案、還有前面的整段對話，全部都算。前面的對話旁邊寫的 KV Cache，是模型把已經讀過的內容先算好存起來，下一句就不用從頭重算，所以它也會占記憶體，這跟我們後面比硬體有關。框滿了之後，新的進來，最舊的就會被擠出去。而且不一定是整段不見，常常是最前面的內容只剩一半，AI 只看得到後半段。被擠出去的，AI 就看不到了，所以對話太長，它會開始忘記前面講過的事。
（按一下）Credits，額度。你用雲端的 AI，背後都是用 token 在算錢：用多少 token 就扣多少額度，扣完就要再付錢。舉 ChatGPT 當例子，Plus 方案一個月 20 美元。ChatGPT 沒有公布這 20 美元實際給你多少 token，所以我用 OpenAI 賣給開發者的 API 價格來換算：GPT-6.2 Sol 這個模型，每一百萬個輸出 token 是 10 美元，所以 20 美元大約等於兩百萬個 token 的回答。這只是幫大家抓一個量級，不是 ChatGPT 真正的額度。
記住這三個詞，接下來就好懂了：今天要談的，就是把 AI 搬回自己的電腦，不用再看額度。`,
  `先看今天的目錄，一共八件事。
（按一下）第一，模型基礎：模型是什麼、多大、你的機器放不放得下。
（按一下）第二，速度：同一個模型，在不同機器上跑多快、為什麼。
（按一下）第三，MoE：一種讓大模型跑得比較快的做法。
（按一下）第四，什麼機器跑什麼模型：Mac mini 買多大，能跑哪些模型。
（按一下）第五，成本：買要多少錢、用起來電費多少。
（按一下）第六，要用什麼軟體來跑。
（按一下）第七，跑起來之後可以拿來做什麼。
（按一下）第八，新手最容易踩到的坑。
我們就照這個順序走。`,
  `好，進入第一件事：模型基礎。
我們會照這個順序走：先學會看懂模型的名字，再算它有多大，最後看你的機器放不放得下。`,
  `這是我在 Mac 上真的在用的模型，名字看起來很長很亂。我們把一個真的模型名字拆開來看，從左到右一段一段講。
（按一下）看起來很亂，其實每一段都有意思，我們從左邊開始。`,
  `最前面、斜線之前的 mlx-community，是誰上傳的。
（按一下）原廠的版本，放在 Qwen 自己的帳號底下，叫 Qwen/Qwen3-4B-Instruct-2507。
（按一下）MLX 社群把它轉成 Mac 用的 MLX 格式，再壓成 4-bit，放在 mlx-community 底下，名字後面就多了 4bit。
（按一下）所以 Mac 就找 MLX 版。如果你用 RTX，在 Ollama 或 LM Studio 會看到 GGUF 版，還常看到 Q4_K_M 這種字，Q4 一樣是指大約 4-bit。
再來看斜線後面的第一段：模型家族。`,
  `斜線後面的 Qwen3，是模型的家族。
（按一下）就像手機有不同品牌，模型也有很多家族。Qwen 是阿里巴巴做的，Gemma 是 Google，Llama 是 Meta，gpt-oss 是 OpenAI，Mistral 是 Mistral AI，DeepSeek 就是 DeepSeek 這家公司。
（按一下）家族名字後面的數字，是第幾代。像 Qwen3 就是第 3 代，Gemma 4 就是第 4 代。`,
  `再來是 4B，這是參數的數量。B 是 billion，十億，4B 就是 40 億個參數。參數就像 AI 腦袋裡的旋鈕，是訓練的時候一個一個調出來的。
（按一下）我們把幾個真的模型從小排到大。B 越大，旋鈕越多，通常越聰明；可是每個旋鈕都要占空間，檔案也越大。第一個是 Qwen3 4B Instruct 2507，4-bit 版，2.3 GB。
（按一下）gemma 4 12B it，6.8 GB。
（按一下）最大的是 gemma 4 31b it，18.4 GB。從 4B 到 31B，檔案大了八倍。
要補充一下，越大越聰明，是同一家、同一代在比的時候才成立；新一代的小模型，有時候反而比舊的大模型還聰明。`,
  `接下來是 Instruct，它說的是這個模型被調教成什麼樣子。
（按一下）Base 版只會順著你的話接著寫下去，不太會聊天。
（按一下）Instruct 版是調教過的，會聽指令、會跟你聊天。Gemma 不寫 Instruct，而是寫成 it，意思一樣。我們要聊天，就選這個。
（按一下）還有一種是 Thinking，回答之前會先想一下，比較慢，但比較會推理。`,
  `再來是 2507，這是版本的日期。
（按一下）25 是 2025 年，07 是 7 月，所以 2507 就是 2025 年 7 月的版本。
（按一下）同一個模型會更新。Qwen3 4B 第一版是 2025 年 4 月出的，名字裡沒有日期；7 月出了更新版，名字後面就加上 2507。
（按一下）所以同一個模型，挑新的通常比較好。不過不是每個模型都會把日期寫在名字裡，沒有日期也很正常。
最後一段，4bit。`,
  `名字的最後一段，4bit。同一個模型，其實會放出好幾個版本，差別只在最後這個數字，還有檔案大小。
（按一下）最大的是 bf16，這是原版，每個數字用 16 個 bit 來存，要 8.0 GB。
（按一下）8bit 的版本，檔案小了快一半，4.3 GB。
（按一下）4bit 的版本只剩 2.3 GB，也就是我們一開始看到的那一個。
（按一下）所以同一個模型，最後的數字越小，檔案就越小。
為什麼可以這樣壓？壓了會不會變笨？下一頁講量化。`,
  `剛剛說同一個模型可以壓成不同大小，這個壓法就叫量化。這個詞一定會遇到，我們先把它弄懂。
剛剛說的旋鈕，也就是參數，其實每一個都是一個數字。
（按一下）原版的模型，每個數字都寫得非常精細，小數點後面一大串，所以很占空間。同一個 12B 的模型，原版是 16-bit，要 24 GB。
（按一下）量化的意思，就是把每個數字寫短一點，少記幾位。改成 8-bit，檔案就變一半，12 GB。
（按一下）再改成 4-bit，又少一半，只要 6 GB。品質只掉一點點，所以在家裡自己跑模型的人，幾乎都用 4-bit，我們今天講的也都是 4-bit。
這裡用小數點後面留幾位來比喻，實際上電腦的做法，是用更少的格子來記每一個數字。
（按一下）這就像照片的解析度。解析度調低一點，細節會少一些，但還是認得出來是什麼，檔案卻小很多。4-bit 就像最下面這張，格子變粗了，但一看還是認得出是蘋果。
不過也不要壓過頭，比 4-bit 還低，像 2-bit、3-bit，就像解析度調到糊成一片，模型就會開始變笨。
好，知道參數和 bit 是什麼，下一頁就可以自己算出模型有多大。`,
  `那一個模型到底多大？其實可以自己算。
（按一下）模型名字裡常常看到 12B、26B 這種數字。B 是 billion，十億，代表它有多少個參數。12B 就是 120 億個參數。
（按一下）每個參數用幾個 bit 來存，就是剛剛講的量化，4-bit 就是每個參數 4 個 bit。
（按一下）8 個 bit 是 1 個 byte，所以 120 億乘 4 再除以 8，大約 60 億個 byte，也就是 6 GB。
（按一下）我們拿幾個真的模型來對對看。Qwen3 4B，算出來 2 GB，實際下載是 2.3 GB。
（按一下）Gemma 4 12B，算出來 6 GB，實際是 6.8 GB。
（按一下）gpt-oss 20B，算出來 10 GB，實際是 11.2 GB。
（按一下）Gemma 4 26B，算出來 13 GB，實際是 15.4 GB。
你會發現，實際的檔案都比算出來的大一點，大概多一到兩成，因為有些部分沒有壓那麼小。所以用公式抓個大概，再多留一點空間就對了。`,
  `Mac 的記憶體還有一件事要知道。
（按一下）假設你的 Mac mini 是 32 GB。Mac 是整台電腦共用這一份記憶體。
（按一下）但是預設只會讓 GPU，也就是跑模型的那一邊，用大約四分之三，32 GB 大概只有 25 GB 能給 GPU 用，剩下的要留給系統和其他 App。我在自己的 M6、32 GB 上查過，MLX 回報的建議上限就是大約 25 GB。
（按一下）要注意，這 25 GB 不是全部給模型本身。Context，也就是 KV Cache，是另外一塊，它不是模型的一部分，但也要從這 25 GB 裡面分。對話越長，這塊就越大，所以模型檔案不能剛好塞滿這 25 GB。
（按一下）如果真的想放更大的模型，MLX 的官方說明有寫，可以用這行指令把上限調高。數字的單位是 MB，要比模型大，但要比整台的記憶體小，這裡的 28672 就是 28 GB。代價是留給系統的變少，電腦可能會變卡。對新手來說，用預設值就很夠了，不用去動它。`,
  `把這些放在一起，就可以直接查表。
（按一下）左邊是幾個常見的模型和它 4-bit 版本的檔案大小，上面是五種機器：Mac mini M6 的 16 GB、M6 的 32 GB，也就是我這台，還有 M5 Pro 的 64 GB。RTX 這邊，5060 Ti、5070 Ti、5080 都是 16 GB，所以放在同一欄；最右邊是 5090，32 GB。打勾是放得下，叉叉是放不下。放不下會怎樣？以 RTX 來說，多出來的部分會掉到電腦的一般記憶體，速度會慢非常多，有時候甚至跑不起來。
判斷規則是：模型檔案，加上留給 Context 的空間，要小於能用的記憶體。
要注意，Mac 雖然是共用記憶體，但就像剛剛講的，系統預設大約只讓 GPU 用四分之三，所以 16 GB 的 Mac，GPU 真正能用的大概只有 12 GB 左右，模型和 Context 都要從這裡面分。
最小的 Qwen3 4B，每一台都放得下。
（按一下）Gemma 4 12B 也一樣，每一台都可以。
（按一下）接下來你會看到兩件有趣的事。第一，16 GB 的 RTX 跑得動 gpt-oss 20B，16 GB 的 Mac 反而不行。gpt-oss 20B 的檔案是 11.2 GB；16 GB 的 Mac 只有大約 12 GB 能用，再留一點空間給 Context，就差一點點，剛好放不下。RTX 的 16 GB 扣掉一點點，大約 14 GB 都能給模型用，所以放得下。
（按一下）到了 Gemma 4 26B，兩台 16 GB 的機器就都放不下了。
（按一下）第二，最下面那個 31 GB 的模型，只有 64 GB 的 Mac 放得下，連最貴的 5090 都不行。
檔案大小是我實際查過的；打勾打叉是我照這個規則推算的，不是每一格都實際跑過。`,
  `好，第二件事：速度。模型放得下之後，下一個問題就是它跑得多快。`,
  `我們先來建立一個感覺：速度要怎麼看。
速度的單位是 token 每秒，就是 AI 每秒能吐出幾個 token。你可以先把它想成每秒幾個字。這條線從 0 到 80。
（按一下）低於 5，字是一個一個慢慢蹦出來的，等到你會不耐煩，很難用。
（按一下）大概 10 左右，就跟你自己讀字差不多快，它打多快，你就讀多快。
（按一下）到了 20 到 30，用起來就很順，感覺它是很流暢地在回答你。
（按一下）60 以上，就像在用雲端的 AI，一下子整段就出來了。
這幾段是大家用起來常見的感覺，不是嚴格的標準，每個人感受會有點不一樣。
（按一下）那我自己這台 Mac mini，M6、32 GB，用 MLX 實際跑過。我自己這台，中型模型大概 21，小模型 63。中型是 Gemma 4 12B，落在很順的那一段；小型是 Qwen3 4B，已經是像在用雲端的速度。不過快是快，小模型很笨，這個後面會講。
那不同的機器，同一個模型到底差多少？下一頁來比。`,
  `先看這張圖。這是同一個模型，在不同機器上每秒能產生幾個 token，你可以先當成每秒幾個字。
（按一下）綠色是 RTX，藍色是 Mac mini。Mac mini M6 大約 36，M5 Pro 大約 67。
（按一下）RTX 這邊，最便宜的 5060 Ti 就有 93，5080 是 185，5090 到 300。
所以只要模型放得下，RTX 就是比較快，從兩倍多到八倍都有。
不過，一個人聊天、問問題，前面說過 20 到 30 就很順了。RTX 多出來的速度，是用在一次要產生很長的文章、寫程式，或是很多人同時用的時候，才會有感。
要老實講的是，這些是網路上 llama.cpp 社群回報的成績，測的是 Llama 2 7B 的 Q4 版本，每一筆的軟體版本不一樣，所以請看大小關係，不要太在意個位數。`,
  `為什麼不同的機器，速度會差這麼多？關鍵在一個叫「記憶體頻寬」的東西。我們用一張圖來看。
（按一下）左邊是記憶體。模型平常就放在這裡，這一格一格的，就是模型的參數，例如一個 4 GB 的模型。
右邊是處理器，真正在算的是它。它每算一個字，都要把模型的參數拿過來用。
中間這條管子，就是頻寬，意思是每秒鐘能從記憶體搬多少資料到處理器。重點是：模型每吐一個字，就要把整個模型從記憶體搬到處理器一次。所以管子越粗，搬得越快，字就出得越快。
打個比方，Mac mini 像是用吸管喝水，RTX 5090 像是用水管。杯子裡的水一樣多，用水管當然喝得快很多。
（按一下）那每台機器的管子有多粗？Mac mini M6 是每秒 170 GB，M5 Pro 是 307。
（按一下）RTX 5060 Ti 是 448，5080 是 960，5090 是 1792，是 M6 的十倍。
這些都是官方規格；M6 如果買 16 GB 的版本，頻寬會再低一點，是每秒 153 GB。
你會發現這張圖的形狀，跟上一張速度的圖很像。這不是巧合：管子越粗，字就出得越快。`,
  `先給大家看一段影片。這是 MiniMax 的 H3 影片模型，在我這台 Mac mini M6 上生出來的，提示詞就是下面這句：一位年輕的亞洲女鋼琴家，投入地彈著平台鋼琴。
（按一下）大家注意聽，不只畫面是它生出來的，連鋼琴的聲音也是它自己配上去的。
那做這樣一段影片，要花多久？下一頁來看。`,
  `前面講的都是聊天，換成做影片，情況就不一樣了。
（按一下）用的就是剛剛那個 MiniMax-H3，33B 的影片生成模型，會直接產生有聲音的影片。任務是做一段大約 5 秒的影片，解析度 864×480，跑 20 步，兩邊都用 8-bit。
（按一下）下面這兩條是花的時間，越短越快。RTX 5090 大約 76.5 秒就做完了。
（按一下）我這台 Mac mini M6，同樣的設定，要大約 20 分鐘。也就是說，要等 5090 的 16 倍時間。
（按一下）為什麼差這麼多？聊天的時候，速度卡在剛剛那條管子，一直在搬資料；可是做影片，每一步都要做非常大量的計算，這時候比的是處理器本身的運算力。RTX 在這方面強很多，所以差距一下子拉得更大。
要說明一下，兩邊用的軟體不一樣，5090 是網友用 ComfyUI 測的，我這台用的是 Vpipe，所以看倍數就好，不要太在意秒數。
速度就講到這裡。接下來看一種讓大模型跑得比較快的做法。`,
  `好，第三件事：MoE。這是現在很多新模型都在用的做法，可以讓大模型跑得比較快。`,
  `MoE 是 Mixture of Experts 的縮寫，中文叫混合專家模型。我們用剛剛那張記憶體、管子、處理器的圖，比較同一家、同一代的兩個模型。
（按一下）上面是一般的模型，叫稠密模型，英文是 Dense：Qwen3-32B，檔案 18.5 GB。左邊記憶體裡的格子全部都亮著，因為每吐一個字，所有的參數都要上工，所以這 32B 每次都要從管子搬到處理器。你看管子裡塞得滿滿的。
（按一下）下面是 MoE：Qwen3-30B-A3B，檔案 17.2 GB，兩個差不多大。可是記憶體裡只有幾塊亮著，因為它裡面分成 128 位專家，每個字只叫 8 位。所以每個字只要搬亮起來的這幾塊，大約 3B，管子裡就鬆很多。
兩個差不多大，18.5 GB 對 17.2 GB，但 MoE 每個字只搬 3B，大約是十分之一，所以快很多。
（按一下）這從完整的名字就看得出來。30B 是總共 30B；後面的 A3B，A 是 active 的意思，每次真正在做事的只有 3B。其他 MoE 也常這樣寫，像 gemma-4-26b-a4b，就是總共 26B，每次只用 4B。`,
  `那它是怎麼決定要叫哪些專家的？我們照畫面從左看到右。
（按一下）左邊是輸入的字，中間是分配器，英文叫 Router，右邊這一大片是專家，最右邊是輸出的下一個字。這裡畫的是 gpt-oss-20b 的數量：32 位專家，每個字只叫 4 位。哪個字找哪幾位是示意。
（按一下）「珍珠」進來，分配器決定找 3、12、19、27 這 4 位專家。它們算完合起來，輸出下一個字「奶」。
（按一下）接著「奶」進來，這次換成 6、14、22、31，剛剛那 4 位就休息了。輸出「茶」。
（按一下）「茶」進來，換成 1、12、24、29，輸出句號。每個字要找哪幾位，是分配器自己決定的。
（按一下）所以每個字只叫醒幾個專家，其他的都在休息。這就是 MoE 可以比較快的原因。下一頁來看它快在哪裡，又有什麼代價。`,
  `MoE 有一個好處，也有一個要注意的地方。我們用 Gemma 4 26B 來看。
（按一下）先看左邊的速度。還記得剛剛那條管子嗎？每吐一個字，都要把用到的參數從記憶體搬到處理器。這 26 格裡，只有亮起來的這 4 格要搬，也就是大約 4B。搬得少，就快很多，速度會接近一個小模型。不過實際速度還會受軟體影響，不會剛好跟 4B 的模型一樣快。
（按一下）再看右邊的空間。這 26 格全部都填滿了：雖然每次只用 4B，但下一個字可能會叫到別的專家，所以 26B 全部都要放在記憶體裡待命。檔案是 15.4 GB，跟一個一般 26B 的模型差不多大。
（按一下）所以結論是：MoE 讓速度變快，但不會讓你少買記憶體。像前面查表看到的，16 GB 的 Mac 一樣放不下 Gemma 4 26B。
MoE 講完了，接下來看看什麼機器能跑什麼模型。`,
  `好，第四件事：什麼機器跑什麼模型。我們以 Mac mini 為主，看記憶體買多大，能跑哪些模型，又能拿來做什麼。`,
  `先從最基本的開始：如果你買的是 16 GB 的 Mac mini。
（按一下）就是 Mac mini M6 的 16 GB。RTX 這邊，5060 Ti、5070 Ti、5080 也都是 16 GB，能跑的差不多。
（按一下）可以跑阿里巴巴的 Qwen3.5-4B，大約 47 億個參數，檔案 3 GB，8 GB 就夠。Qwen 的版本號有 3.5、3.8、4，是因為每個大小最新的版本不一樣，不是寫錯。
（按一下）法國 Mistral 的 Ministral 3 8B，5.6 GB。
（按一下）還有 Google 的 Gemma 4 12B，6.8 GB，前面查表看過。另外像 gpt-oss-20b 有 11.2 GB，要 16 GB 的 RTX 才放得下，16 GB 的 Mac 差一點。
（按一下）老實說，這個大小的模型很笨，很難正常使用，只能處理極小的問題，像翻譯一句話、改一小段文字。想認真用，至少要看下一頁。`,
  `如果你買的是 32 到 64 GB 的 Mac mini。
（按一下）也就是 M6 的 32 GB，或是 M5 Pro 的 48 或 64 GB。RTX 的話，5090 的 32 GB 也在這一級。
（按一下）可以跑阿里巴巴的 Qwen3.8-27B，16.1 GB，用 M6 的 32 GB 比較穩。
（按一下）Google 的 Gemma 4 31B，18.4 GB，也是 M6 32 GB 起跳。
（按一下）Qwen4-35B-A3B，總共 35B，每次只用 3B，檔案 31.3 GB，要 M5 Pro 48 GB 以上，RTX 5090 的 32 GB 放不下。
（按一下）到這一級，就能寫程式、改 bug、讀長文件、做比較難的推理，也能跑簡單的自動化，也就是 Agent。一個人日常工作，這一級大概就夠用了。`,
  `再往上，Mac mini 就不夠了。
（按一下）Mac mini 最大只到 64 GB，單張 RTX 最多 32 GB，所以要換 Mac Studio M5 Max 的 128 GB。
（按一下）可以跑 OpenAI 的 gpt-oss-120b，117B，每次只用 5.1B，62.3 GB，其實 96 GB 的 Mac Studio 也放得下。
（按一下）阿里巴巴的 Qwen3.5-122B-A10B，122B，每次用 10B，69.6 GB。
（按一下）Mistral 的 Small 4。名字叫 Small，其實有 119B，67.8 GB，不要被名字騙了。
（按一下）這一級可以處理大型的程式專案、讓 Agent 長時間自己做事，或是多步驟的分析，大概接近幾年前雲端的旗艦模型。`,
  `最後是頂級的開源模型，256 GB 起跳。
（按一下）要 Mac Studio M5 Ultra 的 256 或 512 GB，不然就是伺服器。
（按一下）DeepSeek 的 V4 Flash，284B，每次用 13B，檔案 151 GB，一台 256 GB 的 Mac Studio 就放得下。
（按一下）智譜 Z.ai 的 GLM-5.3，大約 744B，418 GB，要兩台 512 GB。
（按一下）月之暗面的 Kimi K3.1 Pro，2.8 兆個參數，1,561 GB，大約要 2 TB，也就是五台。所以這些模型雖然開源、可以免費下載，但一般人要用雲端或伺服器才跑得動。
（按一下）這一級的能力接近去年的雲端模型，可以做複雜的程式 Agent、研究和長篇分析。排行榜上最前面的開源模型就是這一級，一般人是透過雲端 API 來用它們。
模型看完了，接下來看錢的問題。`,
  `好，第五件事：成本。成本有兩塊：一塊是買的時候要付的錢，一塊是買回來之後每天在付的電費。我們一個一個看。`,
  `成本我們一頁看完。左邊是買的錢，右邊是用的時候的電。
（按一下）Mac mini M6 是兩萬九千九起，M5 Pro 是五萬九千九起，這是整台電腦的價錢。要注意起價是記憶體最小的版本，加記憶體要加錢。
（按一下）RTX 5060 Ti 16 GB 大約兩萬五，5080 大約五萬四，5090 要將近十六萬。而且這只是一張卡，你還要買主機板、CPU、記憶體、電源、機殼，才是一台能用的電腦。顯示卡今年因為記憶體缺貨漲很多，這三張都漲了五成以上。這些是今年下半年媒體報導的台灣價格，變動很快，真的要買之前請再查一次。
（按一下）再看電。滿載耗電是全速運轉時的最大耗電，用的是官方公布的數字：Mac mini M6 整台最多 70 瓦，M5 Pro 是 145 瓦；RTX 光是顯示卡，5060 Ti 就要 180 瓦，5080 是 360 瓦，5090 是 575 瓦，還沒算電腦的其他部分。最右邊的每月電費是我自己估的：假設 24 小時不關機、一直全速在跑模型，一個月 30 天、一度電算 4 塊錢。這樣算，Mac mini M6 一個月大約 200 塊，M5 Pro 大約 420 塊；5090 光是顯示卡就要大約 1,660 塊，一年將近兩萬。所以如果你想讓它整天開著跑，電費差八倍。耗電高還代表風扇大聲、房間會熱。Mac mini 待機只有 4 瓦，很適合整天開著，當家裡的小伺服器。
錢和電都看完了，接下來看軟體。`,
  `好，第六件事：用什麼軟體。機器買好了，還要裝一個軟體來跑模型。最常見的兩個是 LM Studio 跟 Ollama，我們來看要選哪一個。`,
  `兩個都免費，也都能在自己電腦上跑模型，差在用法。
（按一下）LM Studio 是一個有畫面的 App，下載模型、開始聊天，都是點一點就好。在 Mac 上，它可以直接跑 MLX 版的模型，也就是前面說 Mac 最快的那種格式。它不管在家還是在公司用都免費，不過 App 本身不是開源的。
（按一下）Ollama 是打一行指令就能跑，像 ollama run 加上模型名字。它是開源的，而且很多其他工具都直接支援它。它主要用的是 GGUF 格式。Mac 的 MLX 支援今年 3 月才加進來，官方還標示是預覽版，而且要 32 GB 以上的記憶體，所以大部分 Mac mini 上還是跑 GGUF。
（按一下）格式會影響速度。有人用同一台 Mac mini M4 Pro 64 GB、同一個 Qwen3-Coder-30B 測過：MLX 每秒 102 個 token，GGUF 每秒 70 個，快了大約一半。要注意，這比的主要是格式，不是 App；兩個 App 跑同一個 GGUF 檔，速度其實差不多。而且這是 Ollama 加入 MLX 預覽之前測的。
（按一下）所以我的建議是：用 Mac mini，先裝 LM Studio，選 MLX 版的模型。用 RTX，兩個都可以，Ollama 最省事。`,
  `那 MLX 跟 CUDA 又是什麼？它們是軟體底下真正在算的那一層。
（按一下）Mac 用的是 MLX，是 Apple 自己做的框架。跑現成的模型很順，剛剛的 LM Studio 在 Mac 上就是用它，但比較新的工具常常要多等一下才有 Mac 版。
（按一下）RTX 用的是 CUDA，它是 AI 界的共通語言。新的工具幾乎都先支援它，要訓練模型、生圖，也都是靠它。
（按一下）所以簡單講：如果你只是想「用」模型，兩邊都可以。如果你想「訓練」或「改」模型，RTX 會方便很多。
軟體選好了，接下來看裝好之後，可以拿它來做什麼。`,
  `好，第七件事：拿來做什麼。前面講了怎麼挑機器、挑模型、挑軟體，現在來看它實際能幫我們做哪些事。`,
  `第一種用法：私人文件問答。
（按一下）像合約、成績單、上課筆記，這些你可能不想上傳到網路上的東西。
（按一下）交給自己電腦上的模型。模型和文件都在這台 Mac mini 裡，不會傳出去。
（按一下）然後直接問它，例如「這份合約什麼時候到期？」它會從你的文件裡找答案。
（按一下）這就是在自己電腦跑最大的好處：資料不出門。不過要讀長文件，建議用 32 到 64 GB 那一級的 Mac mini，16 GB 的小模型容易讀錯。`,
  `第二種：簡單、重複的工作。舉個例子，把掃描的圖片轉成文字。
（按一下）像一疊收據、講義、紙本表單，掃描之後就是一張張圖片。
（按一下）交給本地模型，但要選看得懂圖的，像 Google 的 Gemma 4 就可以；用 32 GB 的 Mac mini 跑 Gemma 4 31B 會比較準。
（按一下）它把圖片裡的字讀出來，整理成文字或表格，之後就能搜尋、計算。
（按一下）一次幾百張，讓它慢慢跑，晚上睡覺時跑也行，在自己電腦上不用按用量付錢。不過還是要抽幾張檢查，它偶爾會看錯字。`,
  `第三種比較進階：雲端模型想計畫，本地模型來做事。
（按一下）比如要整理 200 份問卷。先請雲端的大模型寫一份步驟清單。它很聰明，但用多少算多少錢，所以只拿來想計畫。
（按一下）接著把每個小步驟，交給家裡免費的本地模型去做。
（按一下）它一步一步做：打開一份、找重點、填表格，再換下一份，直到做完。每一步都很小，所以中小型的本地模型也做得來。
（按一下）難的部分少量用雲端，量大的部分用本地，這樣最省錢。
用法講完了，最後來看新手最常踩到的坑。`,
  `好，第八件事：新手的坑。第一次在自己電腦上跑模型，有幾個地方很多人都會踩到，我們一個一個看。`,
  `第一個坑：Context 太短。
（按一下）Ollama 有個預設：如果你的電腦顯示記憶體不到 24 GB，Context 只給 4k，大約四千個 token。
（按一下）還記得一開始講的 Context 嗎？就是 AI 一次看得到的內容。這整條是 64k，左邊這一小格才是 4k。如果你用 Agent，光是工具的說明，就可能有幾千個 token，一開始就塞不下。結果模型好像突然失憶，忘記你交代的事，工具也不會用。其實是前面的內容被擠出去了，就像一開始那個框，舊的掉出去。
（按一下）Ollama 官方文件建議，Agent、寫程式這類工具，至少設到 64k。可以在 Ollama App 的設定裡拉滑桿，或是設定 OLLAMA_CONTEXT_LENGTH=64000。LM Studio 則是在載入模型的時候可以設定。
不過 Context 拉越長，吃越多記憶體，所以記憶體要多留一點空間。
下一個坑，跟模型的版本有關。`,
  `第二個坑：對話格式掉了。
（按一下）每個模型都有自己規定的對話格式，告訴它哪一句是你說的、哪一句是它說的，英文叫 chat template。網路上有些重新打包的版本，沒有附上這個格式，軟體就會默默換成通用的格式。
（按一下）結果同一個模型，你請它摘要文件，它卻開始重複字、亂接話，甚至自己扮演使用者講話。這段回答是示意，但症狀就長這樣，明顯變笨。
（按一下）同一個模型，換成官方、或很多人用的版本，格式有附上，就能正常回答。怎麼挑？看下載數多的，或是官方、mlx-community、lmstudio-community 這類常見的上傳者。
（按一下）所以模型怪怪的時候，先別急著怪模型，先換一個版本試試。
下一個坑，跟記憶體有關。`,
  `第三個坑：只看「放得下」。
（按一下）拿 24 GB 的 Mac mini M6 來看。前面說過，GPU 大約只能用 3/4，也就是 18 GB。Qwen3.8-27B 的 4-bit 檔案是 16.1 GB，放得下，但已經佔掉大約 89%，只剩不到 2 GB。
（按一下）可是模型跑起來，還要放 Context。剛剛說 Agent 要 64k，Context 越長越吃記憶體。這裡已經沒位置了，結果就是變很慢、卡住，或直接跑不起來。
（按一下）所以放得下，不等於跑得順。前面查表的打勾，只代表檔案放得下。挑模型時，至少留幾 GB 給 Context；不夠的話，就換小一級的模型，或買大一級的記憶體。
下一個坑，跟安全有關。`,
  `第四個坑：以為本地就安全。
（按一下）SentinelLABS 和 Censys 在 2026 年 1 月發表的報告，花了 293 天掃描網路，找到 175,108 台 Ollama 主機直接開在網路上，分布在 130 個國家。Ollama 本身沒有密碼，所以誰都連得進去。
（按一下）而且將近一半開了工具呼叫。工具呼叫就是模型可以叫電腦幫它做事，例如讀檔案、執行指令。
（按一下）Ollama 預設只聽你自己這台電腦；是有人把設定改成 OLLAMA_HOST=0.0.0.0，才變成對所有網路開放。
（按一下）模型檔本身不會執行程式，但一旦接上 Agent、給了工具權限，它就能動你的檔案。
（按一下）前面說本地的好處是資料不出門，但前提是你沒有自己把門打開。不要把它直接開到網路上，給 Agent 的權限也越少越好。
坑就講到這裡。最後，來看看到底該怎麼選。`,
  `所以怎麼選？看你是哪一種人。
（按一下）如果你是想入門、想讓它整天開著，選 Mac mini。便宜、安靜、省電，拿來聊天、寫作業、當家裡的小伺服器都很夠。
（按一下）如果你要速度、想訓練模型，或是本來就要打電動，選 RTX。同一個模型快好幾倍，軟體支援也最完整。
（按一下）如果你想跑很大的模型，反而要看大記憶體的 Mac。64 GB 的 Mac，裝得下一張 RTX 放不下的模型，只是速度不會很快。
我自己是第一種，所以我買了 Mac mini。`,
  `最後一句話：先想用途，再買記憶體。
你要拿它做什麼，決定你需要多大的模型；模型多大，決定你要買多少記憶體。要買 Mac mini，記憶體至少 32 GB；要速度、要訓練模型，就選 RTX。
之後想繼續聊，畫面上是我的 Instagram、LinkedIn 和 X，掃 QR code 就可以找到我，也可以到 tsaicy.dev 看我的作品。
今天的分享就到這裡，有任何問題現在可以問我。謝謝大家。`,
];

export const durations: (number | undefined)[] = [
  30, 30, 75, 30, 20, 25, 45, 45, 60, 45, 30, 40, 60, 75, 60, 90, 20, 60, 90, 105, 30, 60, 10, 80,
  75, 75, 10, 60, 60, 60, 62, 10, 80, 10, 70, 75, 10, 50, 50, 50, 10, 60, 50, 50, 55, 90, 30,
];

export default [
  Cover,
  AboutMe,
  Basics,
  Agenda,
  SectionFit,
  NameIntro,
  Uploader,
  Family,
  Params,
  Instruct,
  DateVer,
  NameBits,
  Quantize,
  ModelSize,
  MacMemory,
  FitCheck,
  SectionSpeed,
  SpeedFeel,
  Speed,
  WhyBandwidth,
  H3Demo,
  H3Video,
  SectionMoE,
  MoEWhat,
  MoEHow,
  MoESpace,
  SectionModels,
  ModelsSmall,
  ModelsMid,
  ModelsLarge,
  ModelsTop,
  SectionCost,
  Cost,
  SectionSoftware,
  LMStudioVsOllama,
  Software,
  SectionUse,
  UsePrivateDocs,
  UseRepetitive,
  UsePlanExecute,
  SectionPits,
  PitContext,
  PitTemplate,
  PitFit,
  PitSafe,
  HowToChoose,
  Closer,
] satisfies Page[];
