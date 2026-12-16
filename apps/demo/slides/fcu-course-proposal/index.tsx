import {
  type DesignSystem,
  type Page,
  type SlideMeta,
  type SlideTransition,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import qrInstagram from './assets/me/qr-instagram.png';
import qrLinkedin from './assets/me/qr-linkedin.png';
import qrX from './assets/me/qr-x.png';
import rayAvatar from './assets/me/ray-avatar.jpg';
import raw1 from './assets/reel/raw-1.jpg';
import raw2 from './assets/reel/raw-2.jpg';
import raw3 from './assets/reel/raw-3.jpg';
import raw4 from './assets/reel/raw-4.jpg';
import raw5 from './assets/reel/raw-5.jpg';
import raw6 from './assets/reel/raw-6.jpg';
import recapVideo from './assets/reel/recap-excerpt.mp4';
import recapPoster from './assets/reel/recap-poster.jpg';

export const design: DesignSystem = {
  palette: { bg: '#FFFEFC', text: '#191919', accent: '#E8553B' },
  fonts: {
    display:
      '"Inter", "PingFang TC", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, sans-serif',
    body: '"Inter", "PingFang TC", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, sans-serif',
  },
  typeScale: { hero: 140, body: 32 },
  radius: 24,
};

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&display=swap';
const FONT_LINK_ID = 'osd-webfont-fcu-course-proposal';
const STYLE_ID = 'osd-styles-fcu-course-proposal';
const KEYFRAMES = `
@keyframes fc-draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }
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

const INK = '#191919';
const BODY = '#5F5E5B';
const SOFT = '#9B9A97';
const RULE = 'rgba(25,25,25,0.12)';
const TRACK = 'rgba(25,25,25,0.09)';
const PAPER = '#FFFFFF';
const YELLOW = '#F8DA7E';
const BLUE = '#8DBDEB';
const PINK = '#F6C3CF';
const GREEN = '#A6D4B2';
const TINT_YELLOW = '#FBF3DB';
const TINT_BLUE = '#E7F3F8';
const TINT_PINK = '#FAF1F5';
const TINT_GREEN = '#EDF3EC';
const TINT_ORANGE = '#FBEDE3';
const TINT_PURPLE = '#F1EEF8';
const TINT_TEAL = '#E6F2F0';
const CORAL = '#E8553B';
const OK = '#448361';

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

// ───────────────────────── layout helpers ─────────────────────────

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
  overflow: 'hidden',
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
      lineHeight: 1.1,
      letterSpacing: '-0.04em',
      wordSpacing: '0.08em',
      color: 'var(--osd-text)',
    }}
  >
    {children}
  </h1>
);

const Heading = ({ children, size = 84 }: { children: ReactNode; size?: number }) => (
  <h2
    style={{
      margin: 0,
      fontFamily: 'var(--osd-font-display)',
      fontSize: size,
      fontWeight: 780,
      lineHeight: 1.12,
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
          AI 工具輔助社團經營
        </span>
        <span style={{ marginLeft: 12 }}>4 月小學堂・課程提案</span>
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
  const id = `fc${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={viewBox ?? `0 0 ${width} ${height}`}
      fill="none"
      stroke={INK}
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

// ───────────────────────── animation clock ─────────────────────────
// Each mock is a pure function of a looping time `t` (seconds).
// When the page isn't active (thumbnails, overview grid) or the viewer
// prefers reduced motion, `t` is pinned to the finished frame.

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const pop = (t: number, at: number, dur = 0.35) => easeOut(ramp(t, at, at + dur));
const typed = (text: string, t: number, a: number, b: number) => {
  const chars = Array.from(text);
  return chars.slice(0, Math.round(chars.length * ramp(t, a, b))).join('');
};
const fmt = (n: number) => n.toLocaleString('en-US');

const FADE = 0.5;

const useLoop = (period: number) => {
  const live = useIsActivePage();
  const finished = period - FADE - 0.05;
  const [t, setT] = useState(finished);
  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!live || reduce) {
      setT(finished);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setT(((now - start) / 1000) % period);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, period, finished]);
  // Whole mock fades in at the start and out at the end of each loop,
  // so the restart doesn't snap.
  const alpha = ramp(t, 0, 0.3) * (1 - ramp(t, period - FADE, period));
  return { t, alpha };
};

// ───────────────────────── shared mock pieces ─────────────────────────

const Stage = ({ tint, children }: { tint: string; children: ReactNode }) => (
  <div
    style={{
      ...abs(960, 116, 840, 824),
      boxSizing: 'border-box',
      borderRadius: 'var(--osd-radius)',
      background: tint,
      overflow: 'hidden',
    }}
  >
    {children}
  </div>
);

const Phone = ({ left, top, children }: { left: number; top: number; children: ReactNode }) => (
  <div
    style={{
      ...abs(left, top, 360, 700),
      boxSizing: 'border-box',
      borderRadius: 54,
      border: `4px solid ${INK}`,
      background: PAPER,
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        ...abs(130, 14, 92, 26),
        borderRadius: 13,
        background: INK,
      }}
    />
    {children}
  </div>
);

const Bubble = ({
  side,
  tint,
  style,
  children,
}: {
  side: 'left' | 'right';
  tint: string;
  style?: CSSProperties;
  children: ReactNode;
}) => (
  <div
    style={{
      boxSizing: 'border-box',
      padding: '16px 22px',
      borderRadius: side === 'right' ? '22px 22px 6px 22px' : '22px 22px 22px 6px',
      background: tint,
      border: `2px solid ${INK}`,
      fontSize: 24,
      lineHeight: 1.5,
      color: INK,
      ...style,
    }}
  >
    {children}
  </div>
);

const Callout = ({
  n,
  shown,
  style,
  children,
}: {
  n: string;
  shown: number;
  style?: CSSProperties;
  children: ReactNode;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      boxSizing: 'border-box',
      padding: '16px 20px',
      borderRadius: 18,
      background: PAPER,
      border: `2px solid ${INK}`,
      fontSize: 24,
      fontWeight: 600,
      lineHeight: 1.35,
      color: INK,
      opacity: shown,
      transform: `translateY(${(1 - shown) * 12}px)`,
      ...style,
    }}
  >
    <span
      style={{
        flexShrink: 0,
        width: 38,
        height: 38,
        borderRadius: 19,
        background: CORAL,
        color: PAPER,
        fontSize: 22,
        fontWeight: 760,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {n}
    </span>
    <span>{children}</span>
  </div>
);

// ───────────────────────── module page layout ─────────────────────────

const InfoRow = ({ top, label, children }: { top: number; label: string; children: ReactNode }) => (
  <div style={abs(120, top, 760)}>
    <div style={{ fontSize: 24, fontWeight: 650, color: SOFT, lineHeight: 1.3 }}>{label}</div>
    <div style={{ marginTop: 8, fontSize: 30, lineHeight: 1.45, color: INK }}>{children}</div>
  </div>
);

const FlowStep = ({ n, children }: { n: string; children: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, height: 46 }}>
    <span
      style={{
        flexShrink: 0,
        width: 34,
        height: 34,
        borderRadius: 17,
        border: `2px solid ${INK}`,
        fontSize: 20,
        fontWeight: 720,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {n}
    </span>
    <span style={{ fontSize: 30, lineHeight: 1.3 }}>{children}</span>
  </div>
);

const Chip = ({ tint = PAPER, children }: { tint?: string; children: ReactNode }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      height: 46,
      padding: '0 18px',
      borderRadius: 23,
      background: tint,
      border: `2px solid ${RULE}`,
      fontSize: 23,
      fontWeight: 600,
      color: INK,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

const ModuleHead = ({ eyebrow, title, lede }: { eyebrow: string; title: string; lede: string }) => (
  <>
    <div style={abs(120, 116)}>
      <Eyebrow>{eyebrow}</Eyebrow>
    </div>
    <div style={abs(120, 160, 800)}>
      <Heading>{title}</Heading>
    </div>
    <p
      style={{
        ...abs(120, 290, 760),
        margin: 0,
        fontSize: 32,
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      {lede}
    </p>
  </>
);

// ───────────────────────── pages ─────────────────────────

const CoverArt = () => (
  <Ink width={620} height={620} style={abs(1180, 200)}>
    <circle cx="310" cy="320" r="250" fill={YELLOW} stroke="none" opacity={0.55} />
    <rect x="200" y="110" width="230" height="420" rx="36" fill={PAPER} />
    <rect x="270" y="128" width="90" height="16" rx="8" fill={INK} stroke="none" />
    <rect x="226" y="176" width="178" height="96" rx="16" fill={BLUE} />
    <circle cx="262" cy="330" r="22" fill={PINK} />
    <circle cx="315" cy="380" r="22" fill={GREEN} />
    <circle cx="368" cy="330" r="22" fill={YELLOW} />
    <rect x="226" y="440" width="178" height="52" rx="26" fill={INK} stroke="none" />
    <path d="M90 250c30-24 60-24 84 0M66 300c50-40 98-40 132 0" stroke={CORAL} />
    <path d="M470 400l70-30M480 450l80 6M470 500l64 40" stroke={CORAL} />
    <Sparkle x={500} y={170} s={1.3} />
    <Sparkle x={120} y={470} s={1} fill={PINK} />
    <Sparkle x={560} y={300} s={0.8} fill={GREEN} />
  </Ink>
);

const Cover: Page = () => (
  <div style={root}>
    <div style={{ ...abs(120, 100), display: 'flex', alignItems: 'center', gap: 14 }}>
      <Mark size={32} />
      <span style={{ fontSize: 30, fontWeight: 760, letterSpacing: '-0.03em' }}>
        逢甲課外活動組・4 月小學堂
      </span>
    </div>
    <div style={abs(120, 300)}>
      <Title>
        AI 工具
        <br />
        輔助社團經營
      </Title>
    </div>
    <p
      style={{
        ...abs(120, 660, 960),
        margin: 0,
        fontSize: 36,
        lineHeight: 1.5,
        color: BODY,
      }}
    >
      一份課程菜單：<Highlight>挑你們社團需要的</Highlight>，我來教。
    </p>
    <div style={{ ...abs(120, 820), fontSize: 26, color: SOFT }}>課程提案・講者 蔡承曄（瑞瑞）</div>
    <CoverArt />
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
  <div style={root}>
    <img
      src={rayAvatar}
      alt="蔡承曄在 Apple Park"
      style={{ ...abs(120, 200, 560, 560), objectFit: 'cover', borderRadius: 40 }}
    />
    <div style={abs(760, 200)}>
      <Eyebrow>講者</Eyebrow>
    </div>
    <div style={abs(760, 244)}>
      <Heading size={104}>我是瑞瑞。</Heading>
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
      本名<Highlight>蔡承曄</Highlight>，逢甲大學資訊工程學系四年級。
      <br />在 iOS Club 每堂課都會做一個那堂課專用的網頁。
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

const MenuCard = ({
  left,
  top,
  tint,
  num,
  name,
  out,
  meta,
  star,
}: {
  left: number;
  top: number;
  tint: string;
  num: string;
  name: string;
  out: string;
  meta: string;
  star?: boolean;
}) => (
  <TintCard tint={tint} style={{ ...abs(left, top, 405, 300), padding: '30px 34px' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 24, fontWeight: 700, color: SOFT }}>{num}</span>
      {star ? (
        <span
          style={{
            padding: '4px 14px',
            borderRadius: 16,
            background: CORAL,
            color: PAPER,
            fontSize: 20,
            fontWeight: 720,
          }}
        >
          主打
        </span>
      ) : null}
    </div>
    <div
      style={{
        marginTop: 14,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 40,
        fontWeight: 780,
        letterSpacing: '-0.03em',
        lineHeight: 1.2,
      }}
    >
      {name}
    </div>
    <div style={{ marginTop: 12, fontSize: 25, lineHeight: 1.45, color: BODY }}>{out}</div>
    <div style={{ ...abs(34, 244), fontSize: 22, fontWeight: 600, color: INK }}>{meta}</div>
  </TintCard>
);

const Menu: Page = () => (
  <div style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>課程菜單</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading size={96}>挑你們需要的那幾堂。</Heading>
    </div>
    <div style={{ ...abs(1300, 196, 500), textAlign: 'right', fontSize: 26, color: SOFT }}>
      堂數、順序可調，也歡迎加主題
    </div>
    <MenuCard
      left={120}
      top={330}
      tint={TINT_ORANGE}
      num="01"
      name="活動互動網頁"
      out="活動前就能玩的小遊戲網頁"
      meta="2 小時・★★"
      star
    />
    <MenuCard
      left={545}
      top={330}
      tint={TINT_YELLOW}
      num="02"
      name="遊戲感報名頁"
      out="搶先預約，人數解鎖獎勵"
      meta="2 小時・★★"
    />
    <MenuCard
      left={970}
      top={330}
      tint={TINT_BLUE}
      num="03"
      name="AI 文書幫手"
      out="企劃書、經費、成果報告"
      meta="1.5 小時・★"
    />
    <MenuCard
      left={1395}
      top={330}
      tint={TINT_GREEN}
      num="04"
      name="知識庫與交接"
      out="歷屆資料變成社團小幫手"
      meta="1.5 小時・★"
    />
    <MenuCard
      left={120}
      top={650}
      tint={TINT_PURPLE}
      num="05"
      name="社團小自動化"
      out="表單送出，自動通知與整理"
      meta="2 小時・★★"
    />
    <MenuCard
      left={545}
      top={650}
      tint={TINT_PINK}
      num="06"
      name="社群 Reel 剪輯"
      out="素材丟進去，Agent 剪成 Reel"
      meta="2 小時・★★"
    />
    <MenuCard
      left={970}
      top={650}
      tint={TINT_TEAL}
      num="07"
      name="社團專屬 Agent"
      out="建名冊、開報名、交行政資料"
      meta="2 小時・★★★"
    />
    <MenuCard
      left={1395}
      top={650}
      tint="#F1F1EF"
      num="前導"
      name="Agent 與 Skill"
      out="先懂 AI 能幫上什麼忙"
      meta="20 分鐘～1 小時・★"
    />
    <Footer />
  </div>
);

// ── Module 1: interactive game page ──

const Lane = ({ x, color, t, offset }: { x: number; color: string; t: number; offset: number }) => {
  const y = ((t * 170 + offset) % 380) - 30;
  return (
    <>
      <div style={{ ...abs(x, 0, 4, 400), background: TRACK }} />
      <div
        style={{
          ...abs(x - 26, y, 56, 56),
          boxSizing: 'border-box',
          borderRadius: 28,
          border: `3px solid ${INK}`,
          background: color,
        }}
      />
    </>
  );
};

const Tier = ({
  top,
  goal,
  reward,
  reached,
  big = false,
}: {
  top: number;
  goal: string;
  reward: string;
  reached: number;
  big?: boolean;
}) => (
  <div
    style={{
      ...abs(24, top, 312, 78),
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '0 18px',
      borderRadius: 20,
      border: `3px solid ${reached > 0.5 ? INK : RULE}`,
      background: big ? `rgba(248, 218, 126, ${reached})` : PAPER,
    }}
  >
    <span
      style={{
        flexShrink: 0,
        width: 34,
        height: 34,
        borderRadius: 17,
        boxSizing: 'border-box',
        border: `3px solid ${reached > 0.5 ? INK : RULE}`,
        background: reached > 0.5 ? OK : PAPER,
        color: PAPER,
        fontSize: 20,
        fontWeight: 800,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {reached > 0.5 ? '✓' : ''}
    </span>
    <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
      <span style={{ fontSize: 18, fontWeight: 650, color: SOFT }}>{goal}</span>
      <span
        style={{
          fontSize: big ? 26 : 23,
          fontWeight: big ? 780 : 650,
          color: reached > 0.5 ? INK : BODY,
        }}
      >
        {reward}
      </span>
    </span>
  </div>
);

const GameMock = () => {
  const { t, alpha } = useLoop(13);
  // Phase 1 (0–4.8s): one person plays and scores.
  const progress = easeOut(ramp(t, 0.6, 4));
  const score = Math.round(progress * 1280);
  const added = pop(t, 4, 0.3);
  const solo = 1 - pop(t, 4.8, 0.4);
  // Phase 2 (5s→): everyone's scores add up toward the encore.
  const crowd = pop(t, 5, 0.4);
  const total = Math.round(12400 + easeOut(ramp(t, 5.4, 10)) * 40080);
  const hit = (t % 1.1) / 1.1;
  const passed = (goal: number) => (total >= goal ? 1 : 0);
  return (
    <Stage tint={TINT_ORANGE}>
      <div style={{ opacity: alpha }}>
        <Phone left={70} top={62}>
          <div style={{ opacity: solo }}>
            <div style={{ ...abs(28, 64, 304), fontSize: 20, color: SOFT, fontWeight: 600 }}>
              期末成發・暖身挑戰
            </div>
            <div style={{ ...abs(28, 92, 304), display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontSize: 22, color: BODY }}>我的分數</span>
              <span style={{ fontSize: 46, fontWeight: 780, letterSpacing: '-0.03em' }}>
                {fmt(score)}
              </span>
            </div>
            <div style={{ ...abs(28, 160, 304, 400), overflow: 'hidden' }}>
              <Lane x={50} color={PINK} t={t} offset={0} />
              <Lane x={150} color={GREEN} t={t} offset={140} />
              <Lane x={250} color={BLUE} t={t} offset={260} />
              <div style={{ ...abs(0, 330, 304, 4), background: INK }} />
              <div
                style={{
                  ...abs(0, 270, 304),
                  textAlign: 'center',
                  fontSize: 30,
                  fontWeight: 780,
                  color: CORAL,
                  opacity: t < 4 && hit < 0.35 ? 1 - hit / 0.35 : 0,
                  transform: `translateY(${-hit * 60}px)`,
                }}
              >
                Perfect!
              </div>
            </div>
            <div
              style={{
                ...abs(24, 590, 312, 64),
                boxSizing: 'border-box',
                borderRadius: 32,
                border: `3px solid ${INK}`,
                background: YELLOW,
                fontSize: 24,
                fontWeight: 760,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: added,
                transform: `translateY(${(1 - added) * 16}px)`,
              }}
            >
              +{fmt(score)} 加進全場總分
            </div>
          </div>
          <div style={{ opacity: crowd }}>
            <div style={{ ...abs(28, 64, 304), fontSize: 20, color: SOFT, fontWeight: 600 }}>
              全場累積分數
            </div>
            <div
              style={{
                ...abs(28, 92, 304),
                fontSize: 52,
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              {fmt(total)}
            </div>
            <div style={{ ...abs(28, 158, 304), fontSize: 20, color: BODY }}>
              {fmt(Math.round(total / 168))} 位觀眾一起玩
            </div>
            <div
              style={{
                ...abs(28, 200, 304, 16),
                borderRadius: 8,
                background: TRACK,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${Math.min(1, total / 50000) * 100}%`,
                  height: '100%',
                  borderRadius: 8,
                  background: CORAL,
                }}
              />
            </div>
            <Tier top={250} goal="20,000 分" reward="全場限定貼紙" reached={passed(20000)} />
            <Tier top={346} goal="35,000 分" reward="抽獎名額加碼" reached={passed(35000)} />
            <Tier
              top={442}
              goal="50,000 分"
              reward="解鎖安可曲！"
              reached={pop(t, 9.4, 0.4) * passed(50000)}
              big
            />
            <div
              style={{
                ...abs(28, 560, 304),
                textAlign: 'center',
                fontSize: 22,
                lineHeight: 1.5,
                color: INK,
                fontWeight: 650,
                opacity: pop(t, 9.8),
              }}
            >
              全場達標，
              <br />
              樂團最後加唱一首
            </div>
          </div>
        </Phone>
        <Callout n="1" shown={pop(t, 0.6)} style={abs(460, 150, 350)}>
          掃 QR code 就能玩
        </Callout>
        <Callout n="2" shown={pop(t, 4.2)} style={abs(460, 330, 350)}>
          分數加進全場總分
        </Callout>
        <Callout n="3" shown={pop(t, 9.6)} style={abs(460, 510, 350)}>
          全場達標，解鎖安可
        </Callout>
      </div>
    </Stage>
  );
};

const ModuleGame: Page = () => (
  <div style={root}>
    <ModuleHead
      eyebrow="課程模組 01・主打"
      title="活動互動網頁"
      lede="活動前就讓觀眾玩起來，把參與感提前。"
    />
    <InfoRow top={420} label="帶走什麼">
      一個自己社團的互動小遊戲網頁，
      <br />
      有網址、可以分享。
    </InfoRow>
    <InfoRow top={574} label="適合誰">
      要辦成發、社博、展演的社團
    </InfoRow>
    <div style={abs(120, 685, 760)}>
      <div style={{ fontSize: 24, fontWeight: 650, color: SOFT, lineHeight: 1.3 }}>課堂流程</div>
      <div style={{ marginTop: 8 }}>
        <FlowStep n="1">用 AI 想出好玩的玩法</FlowStep>
        <FlowStep n="2">讓 Agent 把網頁做出來</FlowStep>
        <FlowStep n="3">一鍵上線、產生 QR code</FlowStep>
      </div>
    </div>
    <div style={{ ...abs(120, 890, 820), display: 'flex', gap: 12 }}>
      <Chip>AI coding agent</Chip>
      <Chip>Netlify</Chip>
      <Chip tint={TINT_YELLOW}>2 小時・★★</Chip>
    </div>
    <GameMock />
    <Footer />
  </div>
);

// ── Module 2: game-style signup page ──

const NIGHT = '#17152A';
const NIGHT_2 = '#262340';
const MUTED = '#A9A6C2';

const RewardTile = ({
  left,
  need,
  name,
  qty,
  got,
  children,
}: {
  left: number;
  need: string;
  name: string;
  qty: string;
  got: number;
  children: ReactNode;
}) => (
  <div style={{ ...abs(left, 0, 74), textAlign: 'center' }}>
    <div
      style={{
        position: 'relative',
        margin: '0 auto',
        width: 70,
        height: 70,
        boxSizing: 'border-box',
        borderRadius: 16,
        border: `2px solid ${got > 0.5 ? YELLOW : '#3B3760'}`,
        background: got > 0.5 ? 'linear-gradient(160deg, #FCE7A6, #F2B64B)' : NIGHT_2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0.45 + got * 0.55,
        transform: `scale(${1 + Math.sin(got * Math.PI) * 0.12})`,
      }}
    >
      {children}
      <span
        style={{
          position: 'absolute',
          right: 4,
          bottom: 2,
          fontSize: 14,
          fontWeight: 800,
          color: got > 0.5 ? INK : MUTED,
        }}
      >
        {qty}
      </span>
      {got > 0.5 ? (
        <span
          style={{
            position: 'absolute',
            left: -6,
            top: -10,
            padding: '1px 6px',
            borderRadius: 6,
            background: CORAL,
            color: PAPER,
            fontSize: 12,
            fontWeight: 800,
          }}
        >
          已達成
        </span>
      ) : null}
    </div>
    <div style={{ marginTop: 8, fontSize: 15, fontWeight: 800, color: got > 0.5 ? YELLOW : MUTED }}>
      {need}
    </div>
    <div style={{ fontSize: 14, color: got > 0.5 ? PAPER : MUTED }}>{name}</div>
  </div>
);

const SignupMock = () => {
  const { t, alpha } = useLoop(11);
  const tapCta = t > 0.8 && t < 1.0;
  const sheet = pop(t, 1.0, 0.35) * (1 - pop(t, 3.35, 0.3));
  const email = typed('ming@gmail.com', t, 1.4, 2.4);
  const pickedRole = t >= 2.5;
  const agreed = t >= 2.8;
  const tapSubmit = t > 3.1 && t < 3.3;
  const booked = t >= 3.3;
  const toast = pop(t, 3.5, 0.3) * (1 - pop(t, 5.6, 0.3));
  const count = Math.round(612 + easeOut(ramp(t, 3.7, 8.6)) * 412);
  const got = (need: number, at: number) => (count >= need ? pop(t, at, 0.5) : 0);
  const at800 = 3.7 + 1.6;
  const at1000 = 8.2;
  const fill = Math.min(1, (count - 150) / 900);
  return (
    <Stage tint={TINT_YELLOW}>
      <div style={{ opacity: alpha }}>
        <Phone left={70} top={62}>
          <div style={{ ...abs(0, 0, 360, 700), background: NIGHT }} />
          {/* nav */}
          <div
            style={{
              ...abs(20, 50, 312),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: 17, fontWeight: 900, color: YELLOW, letterSpacing: '0.04em' }}>
              LEVEL UP LIVE
            </span>
            <span
              style={{
                padding: '3px 12px',
                borderRadius: 14,
                border: `1.5px solid ${YELLOW}`,
                color: YELLOW,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              預約
            </span>
          </div>
          {/* key visual */}
          <div
            style={{
              ...abs(0, 88, 360, 206),
              overflow: 'hidden',
              background: 'linear-gradient(165deg, #3A2C78 0%, #8A3B7A 55%, #E8553B 100%)',
            }}
          >
            <svg
              width="360"
              height="206"
              viewBox="0 0 360 206"
              aria-hidden="true"
              style={{ position: 'absolute', left: 0, top: 0 }}
            >
              <polygon points="70,0 100,0 190,206 110,206" fill="rgba(255,255,255,0.12)" />
              <polygon points="270,0 300,0 260,206 180,206" fill="rgba(255,255,255,0.10)" />
            </svg>
            <div
              style={{
                ...abs(22, 26, 316),
                color: PAPER,
                fontSize: 44,
                fontWeight: 900,
                fontStyle: 'italic',
                lineHeight: 0.98,
                letterSpacing: '-0.02em',
                textShadow: '0 3px 0 rgba(0,0,0,0.25)',
              }}
            >
              LEVEL UP
              <br />
              LIVE 2026
            </div>
            <div style={{ ...abs(24, 126), fontSize: 16, fontWeight: 700, color: PAPER }}>
              吉他社期末成發
            </div>
            <div
              style={{
                ...abs(24, 158),
                padding: '4px 12px',
                borderRadius: 8,
                background: YELLOW,
                color: INK,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              12.27 SAT 開演
            </div>
          </div>
          {/* counter + CTA */}
          <div style={{ ...abs(0, 306, 360), textAlign: 'center', fontSize: 15, color: MUTED }}>
            目前預約人數
          </div>
          <div
            style={{
              ...abs(0, 326, 360),
              textAlign: 'center',
              fontSize: 46,
              fontWeight: 900,
              color: YELLOW,
              letterSpacing: '-0.02em',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {fmt(count)}
          </div>
          <div
            style={{
              ...abs(36, 394, 288, 58),
              boxSizing: 'border-box',
              borderRadius: 29,
              background: booked ? NIGHT_2 : 'linear-gradient(180deg, #FFE08A, #F2A93B)',
              border: booked ? `2px solid ${YELLOW}` : 'none',
              boxShadow: booked ? 'none' : '0 0 24px rgba(248, 218, 126, 0.55)',
              color: booked ? YELLOW : INK,
              fontSize: 24,
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${tapCta ? 0.94 : 1})`,
            }}
          >
            {booked ? '已預約 ✓' : '立即預約'}
          </div>
          <div style={{ ...abs(0, 462, 360), textAlign: 'center', fontSize: 13, color: MUTED }}>
            預約免註冊・達標獎勵全員都拿得到
          </div>
          {/* milestones */}
          <div style={{ ...abs(20, 500), fontSize: 16, fontWeight: 800, color: PAPER }}>
            預約里程碑
          </div>
          <div style={{ ...abs(16, 534, 328, 130) }}>
            <div style={{ ...abs(36, 35, 256, 4), borderRadius: 2, background: '#3B3760' }} />
            <div
              style={{
                ...abs(36, 35, 256 * fill, 4),
                borderRadius: 2,
                background: YELLOW,
              }}
            />
            <RewardTile left={0} need="300 人" name="限定貼紙" qty="×1" got={1}>
              <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
                <path
                  d="M17 3l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4L17 24.6 8.6 29l1.6-9.4L3.4 13l9.4-1.4z"
                  fill={INK}
                />
              </svg>
            </RewardTile>
            <RewardTile left={85} need="500 人" name="抽獎券" qty="×1" got={1}>
              <svg width="38" height="28" viewBox="0 0 38 28" aria-hidden="true">
                <path
                  d="M2 4h34v7a3 3 0 000 6v7H2v-7a3 3 0 000-6z"
                  fill="none"
                  stroke={INK}
                  strokeWidth="3"
                />
                <path d="M24 5v18" stroke={INK} strokeWidth="2.5" strokeDasharray="3 3" />
              </svg>
            </RewardTile>
            <RewardTile left={170} need="800 人" name="早鳥票價" qty="-50" got={got(800, at800)}>
              <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
                <path
                  d="M3 17V4h13l15 15-12 12z"
                  fill="none"
                  stroke={count >= 800 ? INK : MUTED}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="10" r="2.6" fill={count >= 800 ? INK : MUTED} />
              </svg>
            </RewardTile>
            <RewardTile left={255} need="1,000 人" name="加碼周邊" qty="×1" got={got(1000, at1000)}>
              <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
                <rect
                  x="4"
                  y="13"
                  width="26"
                  height="18"
                  fill="none"
                  stroke={count >= 1000 ? INK : MUTED}
                  strokeWidth="3"
                />
                <path
                  d="M2 9h30v5H2zM17 9v22M17 9c-3-6-10-6-8 0M17 9c3-6 10-6 8 0"
                  fill="none"
                  stroke={count >= 1000 ? INK : MUTED}
                  strokeWidth="3"
                />
              </svg>
            </RewardTile>
          </div>
          {/* sign-up sheet */}
          <div
            style={{
              ...abs(0, 0, 360, 700),
              background: 'rgba(0,0,0,0.55)',
              opacity: sheet,
            }}
          />
          <div
            style={{
              ...abs(0, 330, 360, 370),
              boxSizing: 'border-box',
              borderRadius: '26px 26px 0 0',
              background: PAPER,
              padding: '22px 24px',
              transform: `translateY(${(1 - sheet) * 380}px)`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800 }}>搶先預約</div>
            <div style={{ marginTop: 14, fontSize: 15, fontWeight: 650, color: BODY }}>Email</div>
            <div
              style={{
                marginTop: 6,
                height: 44,
                boxSizing: 'border-box',
                borderRadius: 10,
                border: `2px solid ${email ? INK : RULE}`,
                padding: '0 12px',
                display: 'flex',
                alignItems: 'center',
                fontSize: 18,
                color: email ? INK : SOFT,
              }}
            >
              {email || '你的 Email'}
            </div>
            <div style={{ marginTop: 14, fontSize: 15, fontWeight: 650, color: BODY }}>身分</div>
            <div style={{ marginTop: 6, display: 'flex', gap: 10 }}>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 18,
                  border: `2px solid ${pickedRole ? INK : RULE}`,
                  background: pickedRole ? YELLOW : PAPER,
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                逢甲學生
              </span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 18,
                  border: `2px solid ${RULE}`,
                  fontSize: 16,
                  fontWeight: 700,
                  color: BODY,
                }}
              >
                校外朋友
              </span>
            </div>
            <div
              style={{
                marginTop: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 14,
                color: BODY,
              }}
            >
              <span
                style={{
                  flexShrink: 0,
                  width: 20,
                  height: 20,
                  boxSizing: 'border-box',
                  borderRadius: 5,
                  border: `2px solid ${agreed ? OK : SOFT}`,
                  background: agreed ? OK : PAPER,
                  color: PAPER,
                  fontSize: 13,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {agreed ? '✓' : ''}
              </span>
              資料只用來寄這場活動的通知
            </div>
            <div
              style={{
                marginTop: 16,
                height: 50,
                borderRadius: 25,
                background: agreed ? INK : RULE,
                color: PAPER,
                fontSize: 19,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${tapSubmit ? 0.94 : 1})`,
              }}
            >
              送出預約
            </div>
          </div>
          {/* success toast */}
          <div
            style={{
              ...abs(24, 96, 312),
              boxSizing: 'border-box',
              padding: '14px 16px',
              borderRadius: 16,
              background: PAPER,
              border: `2px solid ${OK}`,
              fontSize: 16,
              lineHeight: 1.45,
              textAlign: 'center',
              opacity: toast,
              transform: `translateY(${(1 - toast) * -10}px)`,
            }}
          >
            <span style={{ fontWeight: 800, color: OK }}>預約成功！</span>
            <br />
            開演前一天會寄提醒信給你
          </div>
        </Phone>
        <Callout n="1" shown={pop(t, 0.9)} style={abs(460, 110, 350)}>
          像手遊一樣搶先預約
        </Callout>
        <Callout n="2" shown={pop(t, 1.6)} style={abs(460, 230, 350)}>
          只留 Email，不用註冊
        </Callout>
        <Callout n="3" shown={pop(t, at800)} style={abs(460, 350, 350)}>
          達標就全員解鎖獎勵
        </Callout>
        <div
          style={{
            ...abs(460, 480, 350),
            boxSizing: 'border-box',
            padding: '22px 24px',
            borderRadius: 18,
            background: PAPER,
            border: `2px solid ${INK}`,
            fontSize: 22,
            lineHeight: 1.6,
            opacity: pop(t, 8.8),
            transform: `translateY(${(1 - pop(t, 8.8)) * 12}px)`,
          }}
        >
          <div style={{ fontWeight: 720, marginBottom: 6 }}>個資小提醒</div>
          <div>
            <span style={{ color: OK, fontWeight: 720 }}>收</span>　Email、身分
          </div>
          <div>
            <span style={{ color: CORAL, fontWeight: 720 }}>不收</span>　身分證字號、生日
          </div>
        </div>
      </div>
    </Stage>
  );
};

const ModuleSignup: Page = () => (
  <div style={root}>
    <ModuleHead
      eyebrow="課程模組 02"
      title="遊戲感報名頁"
      lede="把報名做成「搶先預約」，人數越多解鎖越多。"
    />
    <InfoRow top={420} label="帶走什麼">
      一個有即時人數、預約表單、
      <br />
      里程碑獎勵的報名網站。
    </InfoRow>
    <InfoRow top={574} label="適合誰">
      要辦營隊、迎新、大型活動的社團
    </InfoRow>
    <div style={abs(120, 685, 760)}>
      <div style={{ fontSize: 24, fontWeight: 650, color: SOFT, lineHeight: 1.3 }}>課堂流程</div>
      <div style={{ marginTop: 8 }}>
        <FlowStep n="1">設計人數里程碑和獎勵</FlowStep>
        <FlowStep n="2">AI 做報名頁、接上試算表</FlowStep>
        <FlowStep n="3">上線測試，檢查收了哪些資料</FlowStep>
      </div>
    </div>
    <div style={{ ...abs(120, 890, 820), display: 'flex', gap: 12 }}>
      <Chip>AI coding agent</Chip>
      <Chip>Google 試算表</Chip>
      <Chip tint={TINT_YELLOW}>2 小時・★★</Chip>
    </div>
    <SignupMock />
    <Footer />
  </div>
);

// ── Module 3: document helper ──

const DocTab = ({ active, children }: { active?: boolean; children: ReactNode }) => (
  <span
    style={{
      padding: '8px 18px',
      borderRadius: 14,
      fontSize: 22,
      fontWeight: 650,
      background: active ? INK : 'transparent',
      color: active ? PAPER : SOFT,
    }}
  >
    {children}
  </span>
);

const BudgetRow = ({ item, amount, shown }: { item: string; amount: string; shown: number }) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      padding: '6px 0',
      borderBottom: `1.5px solid ${RULE}`,
      fontSize: 22,
      opacity: shown,
    }}
  >
    <span>{item}</span>
    <span style={{ fontWeight: 650 }}>{amount}</span>
  </div>
);

const DocMock = () => {
  const { t, alpha } = useLoop(10);
  const prompt = '幫我寫 3 月迎新茶會的企劃書，預計 60 人、預算 8,000 元。';
  const goal = '讓新生認識幹部和彼此，提高入社意願。';
  const flow = '18:30 報到 → 18:45 破冰 → 19:30 社團介紹 → 20:30 自由交流';
  const sec = (at: number) => pop(t, at, 0.3);
  return (
    <Stage tint={TINT_BLUE}>
      <div style={{ opacity: alpha }}>
        <div style={{ ...abs(40, 40, 760), display: 'flex', gap: 6 }}>
          <DocTab active>企劃書</DocTab>
          <DocTab>經費申請</DocTab>
          <DocTab>成果報告</DocTab>
          <DocTab>會議記錄</DocTab>
        </div>
        <Bubble side="right" tint={YELLOW} style={{ ...abs(170, 110, 630), minHeight: 112 }}>
          {typed(prompt, t, 0.3, 1.8)}
        </Bubble>
        <div
          style={{
            ...abs(40, 262, 760, 490),
            boxSizing: 'border-box',
            borderRadius: 22,
            background: PAPER,
            border: `2px solid ${INK}`,
            padding: '28px 34px',
            opacity: sec(2.0),
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 780, letterSpacing: '-0.02em' }}>
            迎新茶會活動企劃書
          </div>
          <div style={{ marginTop: 18, fontSize: 22, fontWeight: 720, opacity: sec(2.3) }}>
            一、活動目的
          </div>
          <div style={{ marginTop: 4, fontSize: 22, lineHeight: 1.5, color: BODY, minHeight: 33 }}>
            {typed(goal, t, 2.5, 3.6)}
          </div>
          <div style={{ marginTop: 14, fontSize: 22, fontWeight: 720, opacity: sec(3.8) }}>
            二、活動流程
          </div>
          <div style={{ marginTop: 4, fontSize: 22, lineHeight: 1.5, color: BODY, minHeight: 33 }}>
            {typed(flow, t, 4.0, 5.4)}
          </div>
          <div style={{ marginTop: 14, fontSize: 22, fontWeight: 720, opacity: sec(5.6) }}>
            三、經費預算
          </div>
          <div style={{ marginTop: 4 }}>
            <BudgetRow item="茶點" amount="5,200" shown={sec(5.8)} />
            <BudgetRow item="場地布置" amount="1,300" shown={sec(6.1)} />
            <BudgetRow item="保險" amount="1,500" shown={sec(6.4)} />
          </div>
          <div
            style={{
              marginTop: 8,
              textAlign: 'right',
              fontSize: 24,
              fontWeight: 780,
              opacity: sec(6.8),
            }}
          >
            合計 8,000 元
          </div>
        </div>
        <div
          style={{
            ...abs(40, 772, 760),
            fontSize: 22,
            color: BODY,
            opacity: sec(7.3),
          }}
        >
          初稿交給 AI，數字和事實由幹部自己確認。
        </div>
      </div>
    </Stage>
  );
};

const ModuleDocs: Page = () => (
  <div style={root}>
    <ModuleHead
      eyebrow="課程模組 03"
      title="AI 文書幫手"
      lede="企劃書、經費、成果報告，從一句話開始。"
    />
    <InfoRow top={420} label="帶走什麼">
      一套社團專用的提示詞範本，
      <br />
      四種常見文件都能用。
    </InfoRow>
    <InfoRow top={574} label="適合誰">
      所有社團，特別是剛接任的幹部
    </InfoRow>
    <div style={abs(120, 685, 760)}>
      <div style={{ fontSize: 24, fontWeight: 650, color: SOFT, lineHeight: 1.3 }}>課堂流程</div>
      <div style={{ marginTop: 8 }}>
        <FlowStep n="1">把活動資訊整理給 AI</FlowStep>
        <FlowStep n="2">產出初稿、請它修改</FlowStep>
        <FlowStep n="3">自己檢查數字和事實再送出</FlowStep>
      </div>
    </div>
    <div style={{ ...abs(120, 890, 820), display: 'flex', gap: 12 }}>
      <Chip>ChatGPT</Chip>
      <Chip>Claude</Chip>
      <Chip>Gemini</Chip>
      <Chip tint={TINT_YELLOW}>1.5 小時・★</Chip>
    </div>
    <DocMock />
    <Footer />
  </div>
);

// ── Module 4: knowledge base ──

const FileCard = ({
  top,
  name,
  kind,
  lit,
}: {
  top: number;
  name: string;
  kind: string;
  lit: number;
}) => (
  <div
    style={{
      ...abs(40, top, 290, 96),
      boxSizing: 'border-box',
      borderRadius: 18,
      border: `2px solid ${INK}`,
      background: lit > 0 ? `rgba(248,218,126,${lit})` : PAPER,
      padding: '16px 20px',
    }}
  >
    <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.3 }}>{name}</div>
    <div style={{ fontSize: 18, color: SOFT, marginTop: 4 }}>{kind}</div>
  </div>
);

const Cite = ({ shown, children }: { shown: number; children: ReactNode }) => (
  <span
    style={{
      display: 'inline-block',
      padding: '4px 12px',
      borderRadius: 12,
      background: YELLOW,
      border: `2px solid ${INK}`,
      fontSize: 19,
      fontWeight: 650,
      opacity: shown,
      transform: `scale(${0.8 + shown * 0.2})`,
    }}
  >
    {children}
  </span>
);

const KnowledgeMock = () => {
  const { t, alpha } = useLoop(10);
  const q = '社博攤位要提前多久申請？';
  const a = '建議開學前 4 週就向課外組申請。去年 9/1 才送件，只分到走道邊角，人潮少了一半。';
  const thinking = t > 1.9 && t < 3.0;
  const c1 = pop(t, 6.6);
  const c2 = pop(t, 7.0);
  return (
    <Stage tint={TINT_GREEN}>
      <div style={{ opacity: alpha }}>
        <div style={{ ...abs(40, 48), fontSize: 22, fontWeight: 700, color: BODY }}>歷屆資料</div>
        <FileCard top={96} name="交接手冊 113" kind="PDF・42 頁" lit={c1} />
        <FileCard top={210} name="社博攤位檢討" kind="文件・去年 9 月" lit={c2} />
        <FileCard top={324} name="器材清單" kind="試算表" lit={0} />
        <FileCard top={438} name="歷屆成發企劃" kind="資料夾・6 份" lit={0} />
        <FileCard top={552} name="社課講義" kind="簡報・12 份" lit={0} />
        <div style={{ ...abs(370, 48), fontSize: 22, fontWeight: 700, color: BODY }}>
          問社團小幫手
        </div>
        <Bubble side="right" tint={PAPER} style={{ ...abs(440, 96, 360), opacity: pop(t, 0.3) }}>
          {typed(q, t, 0.4, 1.6) || ' '}
        </Bubble>
        <div
          style={{
            ...abs(370, 200, 430),
            fontSize: 22,
            color: SOFT,
            opacity: thinking ? 1 : 0,
          }}
        >
          翻閱歷屆資料中{'.'.repeat(1 + (Math.floor(t * 3) % 3))}
        </div>
        <Bubble
          side="left"
          tint={PAPER}
          style={{ ...abs(370, 200, 430), opacity: t >= 3.0 ? 1 : 0, minHeight: 230 }}
        >
          {typed(a, t, 3.0, 6.3)}
          <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Cite shown={c1}>交接手冊 p.12</Cite>
            <Cite shown={c2}>社博攤位檢討</Cite>
          </div>
        </Bubble>
        <div
          style={{
            ...abs(370, 700, 430),
            fontSize: 22,
            lineHeight: 1.5,
            color: BODY,
            opacity: pop(t, 7.4),
          }}
        >
          每個回答都附出處，
          <br />
          新幹部可以回頭查原始文件。
        </div>
      </div>
    </Stage>
  );
};

const ModuleKnowledge: Page = () => (
  <div style={root}>
    <ModuleHead
      eyebrow="課程模組 04"
      title="社團知識庫與交接"
      lede="把歷屆資料變成隨時能問的社團小幫手。"
    />
    <InfoRow top={420} label="帶走什麼">
      一個放好歷屆資料、
      <br />
      新幹部可以直接發問的知識庫。
    </InfoRow>
    <InfoRow top={574} label="適合誰">
      每年交接、資料散落各處的社團
    </InfoRow>
    <div style={abs(120, 685, 760)}>
      <div style={{ fontSize: 24, fontWeight: 650, color: SOFT, lineHeight: 1.3 }}>課堂流程</div>
      <div style={{ marginTop: 8 }}>
        <FlowStep n="1">整理歷屆檔案</FlowStep>
        <FlowStep n="2">上傳、建立知識庫</FlowStep>
        <FlowStep n="3">練習提問，確認答案有出處</FlowStep>
      </div>
    </div>
    <div style={{ ...abs(120, 890, 820), display: 'flex', gap: 12 }}>
      <Chip>NotebookLM</Chip>
      <Chip>Claude Projects</Chip>
      <Chip tint={TINT_YELLOW}>1.5 小時・★</Chip>
    </div>
    <KnowledgeMock />
    <Footer />
  </div>
);

// ── Module 5: automation ──

const FormField = ({ label, value }: { label: string; value: string }) => (
  <div style={{ marginTop: 14 }}>
    <div style={{ fontSize: 18, color: SOFT }}>{label}</div>
    <div
      style={{
        marginTop: 4,
        height: 42,
        boxSizing: 'border-box',
        borderRadius: 10,
        border: `2px solid ${RULE}`,
        padding: '0 12px',
        display: 'flex',
        alignItems: 'center',
        fontSize: 21,
      }}
    >
      {value}
    </div>
  </div>
);

const Toast = ({
  top,
  shown,
  title,
  sub,
}: {
  top: number;
  shown: number;
  title: string;
  sub: string;
}) => (
  <div
    style={{
      ...abs(590, top, 220),
      boxSizing: 'border-box',
      padding: '16px 18px',
      borderRadius: 18,
      background: PAPER,
      border: `2px solid ${INK}`,
      opacity: shown,
      transform: `translateX(${(1 - shown) * 30}px)`,
    }}
  >
    <div style={{ fontSize: 20, fontWeight: 720, lineHeight: 1.35 }}>{title}</div>
    <div style={{ marginTop: 4, fontSize: 18, color: BODY, lineHeight: 1.35 }}>{sub}</div>
  </div>
);

const SheetRow = ({
  cells,
  shown = 1,
  fresh,
}: {
  cells: [string, string, string];
  shown?: number;
  fresh?: boolean;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1.4fr',
      height: 44,
      alignItems: 'center',
      padding: '0 18px',
      borderBottom: `1.5px solid ${RULE}`,
      fontSize: 21,
      background: fresh && shown > 0 ? TINT_YELLOW : 'transparent',
      opacity: shown,
    }}
  >
    <span>{cells[0]}</span>
    <span>{cells[1]}</span>
    <span>{cells[2]}</span>
  </div>
);

const Dot = ({ x, y, shown }: { x: number; y: number; shown: boolean }) => (
  <div
    style={{
      ...abs(x - 9, y - 9, 18, 18),
      borderRadius: 9,
      background: CORAL,
      opacity: shown ? 1 : 0,
    }}
  />
);

const AutomationMock = () => {
  const { t, alpha } = useLoop(9);
  const pressed = t > 1.0 && t < 1.25;
  const sent = t >= 1.25;
  const d1 = ramp(t, 1.3, 1.9);
  const working = t > 1.9 && t < 3.0;
  const d2 = ramp(t, 3.0, 3.5);
  const d3 = ramp(t, 3.0, 3.6);
  return (
    <Stage tint={TINT_PURPLE}>
      <div style={{ opacity: alpha }}>
        <div
          style={{
            ...abs(40, 50, 300, 420),
            boxSizing: 'border-box',
            borderRadius: 22,
            background: PAPER,
            border: `2px solid ${INK}`,
            padding: '22px 24px',
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 760 }}>器材借用表單</div>
          <FormField label="姓名" value={typed('王小明', t, 0.2, 0.5)} />
          <FormField label="系級" value={typed('資工二', t, 0.5, 0.8)} />
          <FormField label="借用器材" value={typed('音箱 ×1', t, 0.7, 1.0)} />
          <div
            style={{
              marginTop: 22,
              height: 50,
              borderRadius: 25,
              background: sent ? OK : INK,
              color: PAPER,
              fontSize: 22,
              fontWeight: 720,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${pressed ? 0.94 : 1})`,
            }}
          >
            {sent ? '已送出 ✓' : '送出'}
          </div>
        </div>
        <div style={{ ...abs(340, 259, 80, 3), background: INK }} />
        <Dot x={340 + d1 * 80} y={260} shown={d1 > 0 && d1 < 1} />
        <div
          style={{
            ...abs(420, 180, 150, 160),
            boxSizing: 'border-box',
            borderRadius: 26,
            border: `3px solid ${INK}`,
            background: working ? YELLOW : PAPER,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            style={{ transform: `rotate(${working ? (t - 1.9) * 240 : 0}deg)` }}
            aria-hidden="true"
          >
            <circle cx="28" cy="28" r="10" fill="none" stroke={INK} strokeWidth="4" />
            <path
              d="M28 4v8M28 44v8M4 28h8M44 28h8M11 11l6 6M39 39l6 6M45 11l-6 6M17 39l-6 6"
              stroke={INK}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <div style={{ fontSize: 19, fontWeight: 700, textAlign: 'center', lineHeight: 1.3 }}>
            AI 寫的
            <br />
            小腳本
          </div>
        </div>
        <div style={{ ...abs(570, 215, 20, 3), background: INK }} />
        <div style={{ ...abs(570, 305, 20, 3), background: INK }} />
        <Toast top={150} shown={pop(t, 3.4)} title="通知幹部" sub="新借用：王小明・音箱" />
        <Toast top={290} shown={pop(t, 3.8)} title="寄給借用人" sub="確認信已寄出" />
        <div style={{ ...abs(494, 340, 3, 160), background: INK }} />
        <Dot x={495} y={340 + d3 * 160} shown={d3 > 0 && d3 < 1} />
        <div
          style={{
            ...abs(40, 500, 770, 236),
            boxSizing: 'border-box',
            borderRadius: 22,
            background: PAPER,
            border: `2px solid ${INK}`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1.4fr',
              height: 48,
              alignItems: 'center',
              padding: '0 18px',
              borderBottom: `2px solid ${INK}`,
              fontSize: 20,
              fontWeight: 720,
              color: BODY,
            }}
          >
            <span>姓名</span>
            <span>系級</span>
            <span>器材・狀態</span>
          </div>
          <SheetRow cells={['陳怡君', '企管三', '麥克風・已歸還']} />
          <SheetRow cells={['林冠宇', '電機一', '延長線・借用中']} />
          <SheetRow cells={['黃子晴', '會計二', '投影機・已歸還']} />
          <SheetRow cells={['王小明', '資工二', '音箱・借用中']} shown={pop(t, 3.5)} fresh />
        </div>
        <div style={{ ...abs(40, 760, 770), fontSize: 22, color: BODY, opacity: pop(t, 4.4) }}>
          {d2 >= 1 ? '名單自動更新，幹部不用再手動整理。' : ' '}
        </div>
      </div>
    </Stage>
  );
};

const ModuleAutomation: Page = () => (
  <div style={root}>
    <ModuleHead
      eyebrow="課程模組 05"
      title="社團小自動化"
      lede="表單送出之後的事，交給小腳本處理。"
    />
    <InfoRow top={420} label="帶走什麼">
      一份會自動通知幹部、寄確認信、
      <br />
      整理名單的表單。
    </InfoRow>
    <InfoRow top={574} label="適合誰">
      報名、繳費、器材借用常手忙腳亂的社團
    </InfoRow>
    <div style={abs(120, 685, 760)}>
      <div style={{ fontSize: 24, fontWeight: 650, color: SOFT, lineHeight: 1.3 }}>課堂流程</div>
      <div style={{ marginTop: 8 }}>
        <FlowStep n="1">做好 Google 表單</FlowStep>
        <FlowStep n="2">請 AI 寫 Apps Script</FlowStep>
        <FlowStep n="3">設定觸發，實際送出測試</FlowStep>
      </div>
    </div>
    <div style={{ ...abs(120, 890, 820), display: 'flex', gap: 12 }}>
      <Chip>Google 表單</Chip>
      <Chip>Apps Script</Chip>
      <Chip tint={TINT_YELLOW}>2 小時・★★</Chip>
    </div>
    <AutomationMock />
    <Footer />
  </div>
);

// ── Module 6: social reels cut by an agent (real case: 11/19 kickoff recap) ──

const RawThumb = ({ left, src, picked }: { left: number; src: string; picked: number }) => (
  <div
    style={{
      ...abs(left, 0, 64, 114),
      boxSizing: 'border-box',
      borderRadius: 10,
      overflow: 'hidden',
      border: `2px solid ${picked > 0.5 ? CORAL : RULE}`,
    }}
  >
    <img
      src={src}
      alt=""
      style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
    />
    <span
      style={{
        position: 'absolute',
        right: 4,
        top: 4,
        width: 22,
        height: 22,
        borderRadius: 11,
        background: CORAL,
        color: PAPER,
        fontSize: 14,
        fontWeight: 900,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: picked,
        transform: `scale(${0.6 + picked * 0.4})`,
      }}
    >
      ✓
    </span>
  </div>
);

const EditStep = ({
  left,
  top,
  title,
  tool,
  done,
}: {
  left: number;
  top: number;
  title: string;
  tool: string;
  done: number;
}) => (
  <div
    style={{
      ...abs(left, top, 372, 68),
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '0 18px',
      borderRadius: 16,
      background: PAPER,
      border: `2px solid ${done > 0.5 ? INK : RULE}`,
      opacity: 0.4 + done * 0.6,
    }}
  >
    <span
      style={{
        flexShrink: 0,
        width: 30,
        height: 30,
        borderRadius: 15,
        boxSizing: 'border-box',
        border: `3px solid ${done > 0.5 ? OK : RULE}`,
        background: done > 0.5 ? OK : PAPER,
        color: PAPER,
        fontSize: 16,
        fontWeight: 900,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {done > 0.5 ? '✓' : ''}
    </span>
    <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
      <span style={{ fontSize: 22, fontWeight: 720 }}>{title}</span>
      <span style={{ fontSize: 16, color: SOFT, fontWeight: 600 }}>{tool}</span>
    </span>
  </div>
);

const REEL_DONE = 5.8;

const ReelMock = () => {
  const live = useIsActivePage();
  const { t, alpha } = useLoop(26);
  const video = useRef<HTMLVideoElement>(null);
  const revealed = t >= REEL_DONE;
  // Restart the real recap clip the moment the "export" finishes.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (revealed) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [revealed]);
  const ask = '幫我把 11/19 開幕的素材剪成 IG Reel，跟著配樂卡點，講者原聲加中英字幕。';
  const cover = 1 - pop(t, REEL_DONE, 0.4);
  const done = pop(t, REEL_DONE);
  return (
    <Stage tint={TINT_PINK}>
      <div style={{ opacity: alpha }}>
        <Bubble side="right" tint={YELLOW} style={{ ...abs(40, 40, 500), minHeight: 112 }}>
          {typed(ask, t, 0.2, 1.8) || ' '}
        </Bubble>
        <div
          style={{
            ...abs(40, 186, 500, 216),
            boxSizing: 'border-box',
            borderRadius: 20,
            background: PAPER,
            border: `2px solid ${INK}`,
          }}
        >
          <div style={{ ...abs(22, 18), display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <span style={{ fontSize: 22, fontWeight: 760 }}>原始素材</span>
            <span style={{ fontSize: 18, color: BODY }}>70 段・3.6 GB</span>
          </div>
          <div style={{ ...abs(22, 76, 456, 114) }}>
            <RawThumb left={0} src={raw1} picked={pop(t, 2.0)} />
            <RawThumb left={78} src={raw2} picked={pop(t, 2.25)} />
            <RawThumb left={156} src={raw3} picked={pop(t, 2.5)} />
            <RawThumb left={234} src={raw4} picked={pop(t, 2.75)} />
            <RawThumb left={312} src={raw5} picked={pop(t, 3.0)} />
            <RawThumb left={390} src={raw6} picked={pop(t, 3.25)} />
          </div>
        </div>
        <div
          style={{
            ...abs(566, 40, 234, 416),
            boxSizing: 'border-box',
            borderRadius: 24,
            border: `3px solid ${INK}`,
            overflow: 'hidden',
            background: INK,
          }}
        >
          {live ? (
            <video
              ref={video}
              src={recapVideo}
              poster={recapPoster}
              muted
              loop
              playsInline
              style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <img
              src={recapPoster}
              alt="11/19 開幕活動回顧 Reel"
              style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
          <div
            style={{
              ...abs(0, 0, 228, 410),
              background: 'rgba(25,25,25,0.78)',
              color: PAPER,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              fontWeight: 700,
              opacity: cover,
            }}
          >
            {t > 1.9 ? 'Agent 剪輯中…' : '預覽'}
          </div>
        </div>
        <EditStep left={40} top={456} title="抓配樂節拍" tool="librosa" done={pop(t, 2.8)} />
        <EditStep
          left={428}
          top={456}
          title="卡點排 26 個鏡頭"
          tool="剪輯清單 EDL"
          done={pop(t, 3.6)}
        />
        <EditStep
          left={40}
          top={540}
          title="講者原聲＋中英字幕"
          tool="字卡自動產生"
          done={pop(t, 4.4)}
        />
        <EditStep left={428} top={540} title="輸出 1080×1920" tool="ffmpeg" done={pop(t, 5.2)} />
        <div
          style={{
            ...abs(40, 630, 760),
            boxSizing: 'border-box',
            padding: '14px 22px',
            borderRadius: 18,
            background: PAPER,
            border: `3px solid ${OK}`,
            fontSize: 22,
            opacity: done,
            transform: `translateY(${(1 - done) * 12}px)`,
          }}
        >
          <span style={{ fontWeight: 760, color: OK }}>完成 ✓</span>
          　開幕回顧.mp4・1:07・直式
        </div>
        <div style={{ ...abs(40, 714, 760), fontSize: 19, lineHeight: 1.5, color: BODY }}>
          真實案例：iOS Club 11/19 Asia Student App Challenge 開幕
          <br />
          配樂 Voxel Revolution – Kevin MacLeod（CC BY 4.0）
        </div>
      </div>
    </Stage>
  );
};

const ModuleSocial: Page = () => (
  <div style={root}>
    <ModuleHead
      eyebrow="課程模組 06"
      title="社群 Reel 剪輯"
      lede="真實案例：70 段素材，Agent 剪成一支 Reel。"
    />
    <InfoRow top={420} label="帶走什麼">
      一支用社團素材剪好的 Reel，
      <br />
      和一套之後能重複用的剪輯 Skill。
    </InfoRow>
    <InfoRow top={574} label="適合誰">
      要經營 IG、手上有一堆活動影片的社團
    </InfoRow>
    <div style={abs(120, 685, 760)}>
      <div style={{ fontSize: 24, fontWeight: 650, color: SOFT, lineHeight: 1.3 }}>課堂流程</div>
      <div style={{ marginTop: 8 }}>
        <FlowStep n="1">整理素材，說清楚想要的感覺</FlowStep>
        <FlowStep n="2">讓 Agent 剪輯、配字幕和音樂</FlowStep>
        <FlowStep n="3">看過再微調，匯出發到 IG</FlowStep>
      </div>
    </div>
    <div style={{ ...abs(120, 890, 820), display: 'flex', gap: 12 }}>
      <Chip>AI coding agent</Chip>
      <Chip>FFmpeg</Chip>
      <Chip>librosa</Chip>
      <Chip tint={TINT_YELLOW}>2 小時・★★</Chip>
    </div>
    <ReelMock />
    <Footer />
  </div>
);

// ── Module 7: club agent ──

const StepCard = ({
  top,
  title,
  sub,
  shown,
  state,
  children,
}: {
  top: number;
  title: string;
  sub: string;
  shown: number;
  state: 'work' | 'done' | 'wait';
  children?: ReactNode;
}) => (
  <div
    style={{
      ...abs(40, top, 760),
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      padding: '18px 24px',
      borderRadius: 22,
      background: PAPER,
      border: `2px solid ${state === 'wait' ? CORAL : INK}`,
      opacity: shown,
      transform: `translateY(${(1 - shown) * 14}px)`,
    }}
  >
    <span
      style={{
        flexShrink: 0,
        width: 44,
        height: 44,
        borderRadius: 22,
        boxSizing: 'border-box',
        border: `3px solid ${state === 'done' ? OK : state === 'wait' ? CORAL : RULE}`,
        background: state === 'done' ? OK : PAPER,
        color: state === 'wait' ? CORAL : PAPER,
        fontSize: 24,
        fontWeight: 800,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {state === 'done' ? '✓' : state === 'wait' ? '!' : '…'}
    </span>
    <span style={{ flex: 1, display: 'flex', flexDirection: 'column', lineHeight: 1.35 }}>
      <span style={{ fontSize: 26, fontWeight: 720, color: INK }}>{title}</span>
      <span style={{ fontSize: 21, color: BODY }}>{sub}</span>
    </span>
    {children}
  </div>
);

const ClubAgentMock = () => {
  const { t, alpha } = useLoop(11);
  const ask =
    '新社員王小明，資工二，幫我加進名冊。再到 Muse 開期末成發的報名，順便把成果報告交給課外組。';
  const stepState = (doneAt: number) => (t >= doneAt ? 'done' : 'work');
  const pressed = t > 6.4 && t < 6.65;
  const submitted = t >= 6.65;
  return (
    <Stage tint={TINT_TEAL}>
      <div style={{ opacity: alpha }}>
        <div style={{ ...abs(40, 40), display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              padding: '6px 16px',
              borderRadius: 18,
              background: INK,
              color: PAPER,
              fontSize: 20,
              fontWeight: 720,
            }}
          >
            吉他社 Agent
          </span>
          <span style={{ fontSize: 20, color: BODY }}>認得名冊、Muse、行政流程</span>
        </div>
        <Bubble side="right" tint={YELLOW} style={{ ...abs(160, 100, 640), minHeight: 112 }}>
          {typed(ask, t, 0.2, 2.2) || ' '}
        </Bubble>
        <StepCard
          top={260}
          title="社員名冊新增 1 筆"
          sub="王小明・資工二・2026 下學期"
          shown={pop(t, 2.6)}
          state={stepState(3.3)}
        />
        <StepCard
          top={380}
          title="Muse 建立活動報名"
          sub="期末成發・報名頁已開放"
          shown={pop(t, 3.6)}
          state={stepState(4.3)}
        />
        <StepCard
          top={500}
          title={submitted ? '成果報告已繳交' : '成果報告準備好了'}
          sub={submitted ? '課外活動組・已送出' : '送出前，請幹部確認'}
          shown={pop(t, 4.6)}
          state={submitted ? 'done' : 'wait'}
        >
          <span
            style={{
              flexShrink: 0,
              padding: '10px 22px',
              borderRadius: 24,
              background: submitted ? OK : CORAL,
              color: PAPER,
              fontSize: 22,
              fontWeight: 720,
              transform: `scale(${pressed ? 0.92 : 1})`,
            }}
          >
            {submitted ? '已送出' : '確認送出'}
          </span>
        </StepCard>
        <div
          style={{
            ...abs(40, 660, 760),
            boxSizing: 'border-box',
            padding: '20px 26px',
            borderRadius: 22,
            border: `2px dashed ${INK}`,
            fontSize: 24,
            lineHeight: 1.5,
            opacity: pop(t, 7.2),
          }}
        >
          <span style={{ fontWeight: 760 }}>規則寫進 Skill：</span>
          重要的事先問過你，每一步都留紀錄。
        </div>
      </div>
    </Stage>
  );
};

const ModuleClubAgent: Page = () => (
  <div style={root}>
    <ModuleHead
      eyebrow="課程模組 07・進階"
      title="社團專屬 Agent"
      lede="把行政雜事交給懂你們社團的 Agent。"
    />
    <InfoRow top={420} label="帶走什麼">
      一個認得社團的 Agent：會建社員資料、
      <br />開 Muse 報名、備好要交的行政資料。
    </InfoRow>
    <InfoRow top={574} label="適合誰">
      行政事務多、想把重複工作交出去的社團
    </InfoRow>
    <div style={abs(120, 685, 760)}>
      <div style={{ fontSize: 24, fontWeight: 650, color: SOFT, lineHeight: 1.3 }}>課堂流程</div>
      <div style={{ marginTop: 8 }}>
        <FlowStep n="1">把社團的規則寫成 Skill</FlowStep>
        <FlowStep n="2">讓 Agent 連上名冊和 Muse</FlowStep>
        <FlowStep n="3">設好哪些事要先問幹部</FlowStep>
      </div>
    </div>
    <div style={{ ...abs(120, 890, 820), display: 'flex', gap: 12 }}>
      <Chip>Claude</Chip>
      <Chip>Skill</Chip>
      <Chip>MCP</Chip>
      <Chip tint={TINT_YELLOW}>2 小時・★★★</Chip>
    </div>
    <ClubAgentMock />
    <Footer />
  </div>
);

// ── Intro module: Agent & Skill ──

const SkillBox = ({ left, name, lit }: { left: number; name: string; lit: number }) => (
  <div
    style={{
      ...abs(left, 470, 220, 130),
      boxSizing: 'border-box',
      borderRadius: 22,
      border: `3px solid ${INK}`,
      background: lit > 0 ? `rgba(248,218,126,${0.3 + lit * 0.7})` : PAPER,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
    }}
  >
    <div style={{ fontSize: 18, fontWeight: 700, color: SOFT }}>Skill</div>
    <div style={{ fontSize: 26, fontWeight: 760 }}>{name}</div>
  </div>
);

const Wire = ({ d, lit }: { d: string; lit: number }) => (
  <path
    d={d}
    pathLength={1}
    strokeDasharray={1}
    strokeDashoffset={1 - lit}
    stroke={CORAL}
    strokeWidth={4}
    fill="none"
    strokeLinecap="round"
  />
);

const AgentMock = () => {
  const { t, alpha } = useLoop(9);
  const ask = '幫我做一個迎新報名頁';
  const thinking = pop(t, 1.4);
  const w1 = ramp(t, 2.0, 2.6);
  const w2 = ramp(t, 3.0, 3.6);
  const w3 = ramp(t, 4.0, 4.6);
  const done = pop(t, 5.4);
  return (
    <Stage tint="#F1F1EF">
      <div style={{ opacity: alpha }}>
        <div style={{ ...abs(40, 46), fontSize: 22, fontWeight: 700, color: BODY }}>你說</div>
        <Bubble side="right" tint={YELLOW} style={{ ...abs(160, 86, 560), minHeight: 72 }}>
          {typed(ask, t, 0.2, 1.2) || ' '}
        </Bubble>
        <div
          style={{
            ...abs(270, 230, 300, 140),
            boxSizing: 'border-box',
            borderRadius: 28,
            background: INK,
            color: PAPER,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            opacity: 0.4 + thinking * 0.6,
          }}
        >
          <div style={{ fontSize: 40, fontWeight: 780, letterSpacing: '-0.02em' }}>Agent</div>
          <div style={{ fontSize: 19, color: '#D9D7D2' }}>會自己動手做事的 AI</div>
        </div>
        <svg
          width="840"
          height="824"
          viewBox="0 0 840 824"
          aria-hidden="true"
          style={{ position: 'absolute', left: 0, top: 0 }}
        >
          <path d="M360 370L150 470M420 370V470M480 370L690 470" stroke={RULE} strokeWidth={3} />
          <Wire d="M360 370L150 470" lit={w1} />
          <Wire d="M420 370V470" lit={w2} />
          <Wire d="M480 370L690 470" lit={w3} />
        </svg>
        <SkillBox left={40} name="網頁設計" lit={ramp(t, 2.5, 2.8)} />
        <SkillBox left={310} name="報名表單" lit={ramp(t, 3.5, 3.8)} />
        <SkillBox left={580} name="社團文案" lit={ramp(t, 4.5, 4.8)} />
        <div
          style={{
            ...abs(40, 650, 760),
            boxSizing: 'border-box',
            padding: '20px 26px',
            borderRadius: 22,
            background: PAPER,
            border: `3px solid ${OK}`,
            fontSize: 24,
            lineHeight: 1.5,
            opacity: done,
            transform: `translateY(${(1 - done) * 14}px)`,
          }}
        >
          <span style={{ fontWeight: 760, color: OK }}>完成 ✓</span>
          　報名頁上線了：your-club.netlify.app
        </div>
      </div>
    </Stage>
  );
};

const ModuleAgent: Page = () => (
  <div style={root}>
    <ModuleHead
      eyebrow="前導課"
      title="Agent 與 Skill"
      lede="先搞懂 AI 能幫社團做什麼，再挑工具。"
    />
    <InfoRow top={420} label="帶走什麼">
      知道 Agent 和 Skill 是什麼，
      <br />
      知道哪些事適合交給 AI。
    </InfoRow>
    <InfoRow top={574} label="適合誰">
      完全沒用過 AI 工具的幹部
    </InfoRow>
    <div style={abs(120, 685, 760)}>
      <div style={{ fontSize: 24, fontWeight: 650, color: SOFT, lineHeight: 1.3 }}>上課形式</div>
      <div style={{ marginTop: 8 }}>
        <FlowStep n="A">單獨開一堂，約 1 小時</FlowStep>
        <FlowStep n="B">或併進任一堂的前 20 分鐘</FlowStep>
        <FlowStep n="C">Skill：教 AI 做某件事的說明書</FlowStep>
      </div>
    </div>
    <div style={{ ...abs(120, 890, 820), display: 'flex', gap: 12 }}>
      <Chip>Claude</Chip>
      <Chip>ChatGPT</Chip>
      <Chip tint={TINT_YELLOW}>20 分鐘～1 小時・★</Chip>
    </div>
    <AgentMock />
    <Footer />
  </div>
);

// ── Bundles ──

const ModTag = ({ children }: { children: ReactNode }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      height: 44,
      padding: '0 16px',
      borderRadius: 14,
      background: PAPER,
      fontSize: 23,
      fontWeight: 650,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

const Bundle = ({
  left,
  tint,
  name,
  fit,
  children,
}: {
  left: number;
  tint: string;
  name: string;
  fit: string;
  children: ReactNode;
}) => (
  <TintCard tint={tint} style={abs(left, 330, 536, 380)}>
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 54,
        fontWeight: 780,
        letterSpacing: '-0.03em',
        lineHeight: 1.1,
      }}
    >
      {name}
    </div>
    <div style={{ marginTop: 14, fontSize: 28, lineHeight: 1.45, color: BODY }}>{fit}</div>
    <div style={{ ...abs(44, 214, 448), display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {children}
    </div>
  </TintCard>
);

const Bundles: Page = () => (
  <div style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>怎麼組合</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading size={96}>三種推薦組合。</Heading>
    </div>
    <div style={{ ...abs(1300, 196, 500), textAlign: 'right', fontSize: 26, color: SOFT }}>
      也可以單點、自由搭配
    </div>
    <Bundle left={120} tint={TINT_ORANGE} name="宣傳型" fit="表演、展演類社團">
      <ModTag>前導</ModTag>
      <ModTag>01 活動互動網頁</ModTag>
      <ModTag>06 社群 Reel 剪輯</ModTag>
    </Bundle>
    <Bundle left={692} tint={TINT_YELLOW} name="活動型" fit="要辦營隊、迎新的社團">
      <ModTag>前導</ModTag>
      <ModTag>01 活動互動網頁</ModTag>
      <ModTag>02 遊戲感報名頁</ModTag>
      <ModTag>05 社團小自動化</ModTag>
    </Bundle>
    <Bundle left={1264} tint={TINT_BLUE} name="行政型" fit="剛接任的幹部團隊">
      <ModTag>前導</ModTag>
      <ModTag>03 AI 文書幫手</ModTag>
      <ModTag>04 知識庫與交接</ModTag>
      <ModTag>07 社團專屬 Agent</ModTag>
    </Bundle>
    <div
      style={{
        ...abs(120, 760, 1680),
        boxSizing: 'border-box',
        padding: '0 44px',
        height: 120,
        borderRadius: 'var(--osd-radius)',
        border: `2px solid ${RULE}`,
        display: 'flex',
        alignItems: 'center',
        gap: 40,
        fontSize: 28,
        color: INK,
      }}
    >
      <span style={{ fontWeight: 720, color: CORAL }}>暫定上課形式</span>
      <span>每堂約 2 小時</span>
      <span style={{ color: RULE }}>|</span>
      <span>自備筆電</span>
      <span style={{ color: RULE }}>|</span>
      <span>只用免費工具</span>
      <span style={{ color: RULE }}>|</span>
      <span>現場做出成品帶回去</span>
    </div>
    <Footer />
  </div>
);

// ── Discussion + contact ──

const Ask = ({ top, n, children }: { top: number; n: string; children: ReactNode }) => (
  <div
    style={{
      ...abs(120, top, 860),
      display: 'flex',
      alignItems: 'baseline',
      gap: 22,
      paddingBottom: 18,
      borderBottom: `1.5px solid ${RULE}`,
    }}
  >
    <span style={{ fontSize: 26, fontWeight: 720, color: CORAL, width: 36 }}>{n}</span>
    <span style={{ fontSize: 32, lineHeight: 1.4 }}>{children}</span>
  </div>
);

const ContactChip = ({ src, label, handle }: { src: string; label: string; handle: string }) => (
  <div style={{ width: 220, textAlign: 'center' }}>
    <img
      src={src}
      alt={`${label} QR code`}
      style={{
        display: 'block',
        margin: '0 auto',
        width: 160,
        height: 160,
        borderRadius: 16,
        background: PAPER,
      }}
    />
    <div style={{ marginTop: 10, fontSize: 26, fontWeight: 760, color: INK }}>{label}</div>
    <div style={{ fontSize: 22, color: BODY }}>{handle}</div>
  </div>
);

const Discuss: Page = () => (
  <div style={root}>
    <div style={abs(120, 116)}>
      <Eyebrow>週五想一起確認的事</Eyebrow>
    </div>
    <div style={abs(120, 160)}>
      <Heading size={96}>接下來一起決定。</Heading>
    </div>
    <Ask top={340} n="1">
      課程長度和場次：一堂，還是分幾堂？
    </Ask>
    <Ask top={442} n="2">
      對象和人數：幾個社團、每團幾人？
    </Ask>
    <Ask top={544} n="3">
      教室設備：電腦、網路、投影？
    </Ask>
    <Ask top={646} n="4">
      選課方式：社團自己挑，還是排好組合？
    </Ask>
    <Ask top={748} n="5">
      事前準備：學員要先註冊哪些帳號？
    </Ask>
    <TintCard tint={TINT_YELLOW} style={{ ...abs(1080, 340, 720, 470), padding: '40px 0 0' }}>
      <div style={{ textAlign: 'center', fontSize: 34, fontWeight: 760, letterSpacing: '-0.02em' }}>
        蔡承曄（瑞瑞）
      </div>
      <div style={{ marginTop: 6, textAlign: 'center', fontSize: 26, color: BODY }}>tsaicy.dev</div>
      <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center', gap: 16 }}>
        <ContactChip src={qrInstagram} label="Instagram" handle="@ruxiu0409" />
        <ContactChip src={qrLinkedin} label="LinkedIn" handle="Cheng-Yeh Tsai" />
        <ContactChip src={qrX} label="X" handle="@tsaicy0409" />
      </div>
    </TintCard>
    <Footer />
  </div>
);

export const meta: SlideMeta = {
  title: 'AI 工具輔助社團經營・課程提案',
  createdAt: '2026-12-16T03:37:40.719Z',
  theme: 'fieldwork',
};

export const notes: (string | undefined)[] = [
  '開場：今天不是來推銷一堂課，是帶一份課程菜單來，一起挑社團真正需要的。',
  '簡短自我介紹。強調 iOS Club 每堂課都會做一個專用網頁，這堂課要教的事，我自己每週都在做。',
  '菜單總覽：八個模組，01 是主打，對應課活希望「一半時間讓社團做出網頁作品」；07 是進階，適合已經上過其他堂的社團。也歡迎他們補充想要的主題。',
  '主打模組。課堂最後每個社團都會有一個上線的網址和 QR code。右邊畫面是示意：每個人玩完，分數會加進全場總分；全場一起衝門檻，到 2 萬送貼紙、3.5 萬加碼抽獎、5 萬解鎖安可曲。門檻和獎勵都可以換成社團自己的。',
  '報名頁照手遊事前預約的做法：主視覺加開演日期、大大的立即預約按鈕、即時預約人數、達標全員解鎖的里程碑獎勵。表單只留 Email 和身分，不用註冊帳號。個資的原則：只收活動需要的，不收身分證字號這類敏感資料。',
  '文書幫手：重點不是讓 AI 代寫，而是給一套範本，讓幹部更快生出初稿。數字和事實一定要自己確認。',
  '知識庫解決交接斷層：每年幹部換人，經驗就不見了。回答都附出處，可以回頭查原始文件。',
  '自動化：表單送出之後的通知、確認信、名單整理，都交給 AI 寫的小腳本。範例用器材借用，報名、繳費也通用。',
  'Reel 剪輯用我們自己的真實案例：11/19 Asia Student App Challenge 開幕活動，70 段原始素材、3.6 GB。Agent 用 librosa 抓配樂節拍，排出 26 個卡點鏡頭，講者原聲配中英字幕，最後用 ffmpeg 輸出直式成片，前後改了七版。右邊播的是成片的前 20 秒。剪法寫成 Skill，下次活動可以直接重用。音樂要注意授權，這支用的是 Kevin MacLeod 的 CC BY 音樂，要標註作者。',
  '進階模組：每個社團一個專屬 Agent。把名冊格式、Muse 操作、課外組的繳交流程寫成 Skill，Agent 就能照著做。重點是送出前一定讓幹部確認，個資只放在社團自己的名冊。',
  '前導課：給完全沒用過 AI 的人。可以單獨一堂，也可以併進任何一堂的前 20 分鐘。',
  '三種推薦組合，只是起點。上課形式都是暫定，要看課活的場地和時間。',
  '把這五個問題丟出來一起討論，最後留聯絡方式。',
];

export default [
  Cover,
  AboutMe,
  Menu,
  ModuleGame,
  ModuleSignup,
  ModuleDocs,
  ModuleKnowledge,
  ModuleAutomation,
  ModuleSocial,
  ModuleClubAgent,
  ModuleAgent,
  Bundles,
  Discuss,
] satisfies Page[];
