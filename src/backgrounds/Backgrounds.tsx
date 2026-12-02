import React from "react";
import { FONT_FAMILY } from "../design/fonts";
import { VIDEO } from "../design/tokens";

// Full-frame (1080x1920) backgrounds drawn in SVG. Static by design: motion
// comes from characters and camera. Optional props allow tiny, frame-driven
// details (clock hands, steam) without randomness.

const O = { stroke: "#2b2118", strokeWidth: 4, strokeLinejoin: "round" as const };

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg
    viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`}
    width={VIDEO.width}
    height={VIDEO.height}
    style={{ position: "absolute", inset: 0 }}
  >
    {children}
  </svg>
);

const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,0 C-60,-40 -70,-120 -30,-170 C-20,-110 -10,-60 0,0 Z" fill="#16a34a" {...O} strokeWidth={3} />
    <path d="M0,0 C50,-50 80,-130 40,-190 C20,-120 10,-70 0,0 Z" fill="#22c55e" {...O} strokeWidth={3} />
    <path d="M0,0 C-10,-60 0,-150 10,-210 C20,-140 16,-60 0,0 Z" fill="#15803d" {...O} strokeWidth={3} />
    <path d="M-50,0 L50,0 L38,90 L-38,90 Z" fill="#c2410c" {...O} />
  </g>
);

const WallClock: React.FC<{ x: number; y: number; hour: number; minute: number }> = ({ x, y, hour, minute }) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={62} fill="#ffffff" {...O} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={0} y1={-50} x2={0} y2={-42} stroke="#334155" strokeWidth={4} transform={`rotate(${i * 30})`} />
    ))}
    <line x1={0} y1={0} x2={0} y2={-30} stroke="#1f2937" strokeWidth={7} strokeLinecap="round" transform={`rotate(${(hour % 12) * 30 + minute * 0.5})`} />
    <line x1={0} y1={0} x2={0} y2={-46} stroke="#1f2937" strokeWidth={4} strokeLinecap="round" transform={`rotate(${minute * 6})`} />
    <circle r={6} fill="#ef4444" />
  </g>
);

// ---------------------------------------------------------------------------

export const OfficeBackground: React.FC<{ clockHour?: number; clockMinute?: number }> = ({
  clockHour = 4,
  clockMinute = 55,
}) => (
  <Frame>
    <rect width={1080} height={1920} fill="#e6edf5" />
    {/* ceiling + lights */}
    <rect width={1080} height={120} fill="#f8fafc" />
    {[180, 540, 900].map((x) => (
      <rect key={x} x={x - 110} y={84} width={220} height={22} rx={8} fill="#fef9c3" stroke="#cbd5e1" strokeWidth={3} />
    ))}
    {/* window with city */}
    <g>
      <rect x={90} y={250} width={520} height={470} rx={10} fill="#bae6fd" {...O} strokeWidth={8} />
      <rect x={110} y={540} width={70} height={170} fill="#93c5fd" />
      <rect x={190} y={470} width={90} height={240} fill="#7dd3fc" />
      <rect x={300} y={520} width={80} height={190} fill="#93c5fd" />
      <rect x={400} y={440} width={100} height={270} fill="#60a5fa" />
      <rect x={515} y={560} width={80} height={150} fill="#93c5fd" />
      <circle cx={520} cy={330} r={40} fill="#fde68a" opacity={0.9} />
      <line x1={350} y1={250} x2={350} y2={720} stroke="#2b2118" strokeWidth={8} />
      <line x1={90} y1={485} x2={610} y2={485} stroke="#2b2118" strokeWidth={8} />
    </g>
    {/* clock + poster */}
    <WallClock x={850} y={330} hour={clockHour} minute={clockMinute} />
    <g transform="translate(720,470)">
      <rect width={250} height={190} rx={10} fill="#ffffff" {...O} />
      <text x={125} y={50} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={34} fill="#1e3a8a">
        MỤC TIÊU
      </text>
      <polyline points="30,160 85,120 135,135 215,70" fill="none" stroke="#16a34a" strokeWidth={8} strokeLinecap="round" />
      <path d="M215,70 L192,74 L208,92 Z" fill="#16a34a" />
    </g>
    {/* floor */}
    <rect y={1150} width={1080} height={770} fill="#a8b4c4" />
    <rect y={1150} width={1080} height={10} fill="#8795a8" />
    {/* cubicle partition behind desks */}
    <rect x={0} y={900} width={1080} height={260} fill="#94a3b8" {...O} />
    {[0, 360, 720].map((x) => (
      <rect key={x} x={x + 12} y={914} width={336} height={232} rx={6} fill="#a5b4c8" />
    ))}
    <rect x={0} y={890} width={1080} height={22} fill="#64748b" {...O} />
    {/* sticky notes on partition */}
    <rect x={60} y={940} width={46} height={46} fill="#fde047" transform="rotate(-6 83 963)" />
    <rect x={960} y={950} width={46} height={46} fill="#f9a8d4" transform="rotate(5 983 973)" />
    <Plant x={985} y={800} s={0.9} />
  </Frame>
);

export const MeetingRoomBackground: React.FC = () => (
  <Frame>
    <rect width={1080} height={1920} fill="#eef2f6" />
    <rect width={1080} height={120} fill="#f8fafc" />
    <rect x={0} y={1180} width={1080} height={740} fill="#9aa8b8" />
    {/* glass wall stripes */}
    {[30, 1010].map((x) => (
      <rect key={x} x={x} y={150} width={40} height={1030} fill="#dbeafe" opacity={0.8} />
    ))}
    {/* whiteboard */}
    <g transform="translate(120,250)">
      <rect width={840} height={560} rx={14} fill="#ffffff" {...O} strokeWidth={8} />
      <text x={40} y={80} fontFamily={FONT_FAMILY} fontWeight={800} fontSize={52} fill="#1e3a8a">
        KPI QUÝ 4
      </text>
      {[
        { x: 60, h: 120, c: "#93c5fd" },
        { x: 150, h: 190, c: "#60a5fa" },
        { x: 240, h: 160, c: "#3b82f6" },
        { x: 330, h: 290, c: "#2563eb" },
      ].map((b) => (
        <rect key={b.x} x={b.x} y={490 - b.h} width={66} height={b.h} fill={b.c} {...O} strokeWidth={3} />
      ))}
      <line x1={40} y1={492} x2={440} y2={492} stroke="#334155" strokeWidth={5} />
      {/* process flow */}
      {["Đề xuất", "Duyệt", "Làm", "Báo cáo"].map((s, i) => (
        <g key={s} transform={`translate(500,${120 + i * 100})`}>
          <rect width={290} height={70} rx={14} fill={i === 3 ? "#fee2e2" : "#e0f2fe"} {...O} strokeWidth={3} />
          <text x={145} y={46} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={700} fontSize={32} fill="#0f172a">
            {s}
          </text>
          {i < 3 ? <path d="M145,72 L145,98" stroke="#334155" strokeWidth={5} /> : null}
        </g>
      ))}
      <rect x={300} y={560} width={240} height={22} rx={6} fill="#cbd5e1" {...O} strokeWidth={3} />
    </g>
    {/* chair backs along the wall */}
    {[160, 400, 680, 920].map((x) => (
      <rect key={x} x={x - 80} y={930} width={160} height={250} rx={36} fill="#475569" {...O} />
    ))}
    <Plant x={70} y={1110} s={0.8} />
  </Frame>
);

export const PantryBackground: React.FC<{ steam?: number }> = ({ steam = 0 }) => (
  <Frame>
    <rect width={1080} height={1920} fill="#fdf6e9" />
    {/* backsplash tiles */}
    <g opacity={0.9}>
      {Array.from({ length: 8 }, (_, r) =>
        Array.from({ length: 10 }, (_, c) => (
          <rect key={`${r}-${c}`} x={c * 108} y={600 + r * 56} width={108} height={56} fill={(r + c) % 2 ? "#fef3c7" : "#fde68a"} stroke="#f5deb3" strokeWidth={2} />
        )),
      )}
    </g>
    {/* upper cabinets */}
    <rect x={40} y={180} width={700} height={360} rx={10} fill="#b45309" {...O} strokeWidth={6} />
    {[40, 273, 506].map((x) => (
      <g key={x}>
        <rect x={x + 14} y={196} width={205} height={328} rx={8} fill="#d97706" {...O} strokeWidth={3} />
        <rect x={x + 180} y={340} width={12} height={50} rx={6} fill="#78350f" />
      </g>
    ))}
    {/* notice */}
    <g transform="translate(780,230) rotate(3)">
      <rect width={240} height={170} fill="#ffffff" {...O} />
      <text x={120} y={70} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={30} fill="#b91c1c">
        Rửa cốc
      </text>
      <text x={120} y={115} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={700} fontSize={26} fill="#334155">
        sau khi dùng!
      </text>
    </g>
    {/* fridge */}
    <rect x={790} y={540} width={250} height={830} rx={22} fill="#e2e8f0" {...O} strokeWidth={6} />
    <line x1={790} y1={830} x2={1040} y2={830} stroke="#2b2118" strokeWidth={5} />
    <rect x={810} y={700} width={14} height={90} rx={7} fill="#94a3b8" />
    <rect x={810} y={860} width={14} height={120} rx={7} fill="#94a3b8" />
    {/* counter */}
    <rect x={0} y={1040} width={780} height={34} fill="#e7e5e4" {...O} />
    <rect x={0} y={1074} width={780} height={296} fill="#a16207" {...O} />
    {[0, 260, 520].map((x) => (
      <rect key={x} x={x + 16} y={1090} width={228} height={262} rx={8} fill="#ca8a04" {...O} strokeWidth={3} />
    ))}
    {/* coffee machine */}
    <g transform="translate(110,780)">
      <rect width={200} height={260} rx={18} fill="#334155" {...O} />
      <rect x={30} y={30} width={140} height={60} rx={8} fill="#0f172a" />
      <circle cx={60} cy={60} r={10} fill="#22c55e" />
      <rect x={70} y={150} width={60} height={20} fill="#1f2937" />
      <rect x={72} y={200} width={56} height={56} rx={8} fill="#ffffff" {...O} strokeWidth={3} />
      {steam > 0 ? (
        <path
          d={`M100,${190 - steam * 10} q-14,-20 0,-40 t0,-40`}
          stroke="#cbd5e1"
          strokeWidth={8}
          fill="none"
          strokeLinecap="round"
          opacity={0.7}
        />
      ) : null}
    </g>
    {/* water dispenser + mugs */}
    <g transform="translate(420,700)">
      <rect x={40} y={0} width={110} height={130} rx={40} fill="#bfdbfe" opacity={0.9} {...O} />
      <rect x={20} y={130} width={150} height={210} rx={10} fill="#f1f5f9" {...O} />
      <rect x={60} y={200} width={20} height={26} fill="#ef4444" />
      <rect x={110} y={200} width={20} height={26} fill="#3b82f6" />
    </g>
    {[640, 700].map((x, i) => (
      <g key={x} transform={`translate(${x},990)`}>
        <rect width={46} height={50} rx={6} fill={i ? "#f97316" : "#3b82f6"} {...O} strokeWidth={3} />
        <path d="M46,12 q18,0 18,14 t-18,14" fill="none" stroke="#2b2118" strokeWidth={4} />
      </g>
    ))}
    {/* floor tiles */}
    {Array.from({ length: 10 }, (_, r) =>
      Array.from({ length: 9 }, (_, c) => (
        <rect key={`f${r}-${c}`} x={c * 120} y={1370 + r * 60} width={120} height={60} fill={(r + c) % 2 ? "#e7e5e4" : "#d6d3d1"} />
      )),
    )}
  </Frame>
);

/** Building lobby: reception desk, elevator bank with floor indicators, marble floor. */
export const LobbyBackground: React.FC<{ floor?: number }> = ({ floor = 1 }) => (
  <Frame>
    <rect width={1080} height={1920} fill="#efe7da" />
    {/* ceiling + downlights */}
    <rect width={1080} height={140} fill="#faf7f2" />
    {[150, 420, 690, 960].map((x) => (
      <ellipse key={x} cx={x} cy={118} rx={70} ry={14} fill="#fef3c7" stroke="#d6cfc2" strokeWidth={3} />
    ))}
    {/* wall panels */}
    {[0, 270, 540, 810].map((x) => (
      <rect key={x} x={x + 8} y={160} width={254} height={1010} fill="#e7dccb" stroke="#d4c6b0" strokeWidth={4} />
    ))}
    {/* building sign */}
    <g transform="translate(540,230)">
      <rect x={-360} y={-52} width={720} height={104} rx={14} fill="#1f2937" {...O} />
      <text x={0} y={16} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={44} fill="#fde68a" letterSpacing={2}>
        TÒA NHÀ VĂN PHÒNG
      </text>
    </g>
    {/* elevator bank: two doors with floor indicators */}
    {[
      { x: 150, open: false },
      { x: 600, open: true },
    ].map((d) => (
      <g key={d.x} transform={`translate(${d.x},360)`}>
        <rect x={-20} y={-20} width={370} height={820} rx={10} fill="#b8a98f" {...O} />
        <rect x={0} y={60} width={330} height={740} fill={d.open ? "#475569" : "#cbd5e1"} {...O} strokeWidth={5} />
        {d.open ? (
          <>
            <rect x={0} y={60} width={46} height={740} fill="#cbd5e1" {...O} strokeWidth={4} />
            <rect x={284} y={60} width={46} height={740} fill="#cbd5e1" {...O} strokeWidth={4} />
            <rect x={60} y={120} width={210} height={20} rx={6} fill="#94a3b8" />
          </>
        ) : (
          <line x1={165} y1={60} x2={165} y2={800} stroke="#2b2118" strokeWidth={4} />
        )}
        <rect x={105} y={0} width={120} height={46} rx={8} fill="#0f172a" {...O} strokeWidth={3} />
        <text x={165} y={35} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={32} fill="#f87171">
          {d.open ? floor : 12}
        </text>
      </g>
    ))}
    {/* call buttons between the doors */}
    <g transform="translate(518,760)">
      <rect width={44} height={96} rx={10} fill="#e2e8f0" {...O} strokeWidth={3} />
      <circle cx={22} cy={28} r={11} fill="#fde68a" stroke="#2b2118" strokeWidth={3} />
      <circle cx={22} cy={68} r={11} fill="#f8fafc" stroke="#2b2118" strokeWidth={3} />
    </g>
    {/* marble floor */}
    <rect y={1170} width={1080} height={750} fill="#d9d2c5" />
    {Array.from({ length: 6 }, (_, r) =>
      Array.from({ length: 5 }, (_, c) => (
        <rect key={`m${r}-${c}`} x={c * 216 + (r % 2 ? 108 : 0) - 108} y={1170 + r * 125} width={216} height={125} fill={(r + c) % 2 ? "#e4ddd0" : "#d1c8b8"} stroke="#c9bfae" strokeWidth={2} />
      )),
    )}
    <rect y={1170} width={1080} height={10} fill="#b8a98f" />
    <Plant x={1010} y={1080} s={0.9} />
    <Plant x={70} y={1080} s={0.8} />
  </Frame>
);

/**
 * Inside the elevator, looking at the back wall. `floor` is shown on the
 * indicator, `dir` adds an arrow (moving), `dim` darkens the cabin (0–1, for a
 * light flicker), `lit` lights that floor's button on the panel.
 */
export const ElevatorBackground: React.FC<{ floor?: number; dir?: "up" | "down" | null; dim?: number; lit?: number | null }> = ({ floor = 1, dir = null, dim = 0, lit = null }) => (
  <Frame>
    <rect width={1080} height={1920} fill="#cfd8e3" />
    {/* ceiling light panel */}
    <rect width={1080} height={150} fill="#e2e8f0" />
    <rect x={180} y={40} width={720} height={70} rx={14} fill="#fefce8" stroke="#cbd5e1" strokeWidth={4} />
    {/* side walls in perspective */}
    <path d="M0,150 L120,210 L120,1130 L0,1220 Z" fill="#b6c2d1" {...O} strokeWidth={3} />
    <path d="M1080,150 L960,210 L960,1130 L1080,1220 Z" fill="#b6c2d1" {...O} strokeWidth={3} />
    {/* brushed steel back wall panels */}
    <rect x={120} y={210} width={840} height={920} fill="#dbe3ec" {...O} strokeWidth={4} />
    {[120, 400, 680].map((x) => (
      <g key={x}>
        <rect x={x + 10} y={222} width={260} height={896} fill="#e5ebf2" stroke="#c2ccd8" strokeWidth={3} />
        {Array.from({ length: 6 }, (_, i) => (
          <line key={i} x1={x + 30 + i * 40} y1={240} x2={x + 30 + i * 40} y2={1100} stroke="#d3dbe5" strokeWidth={2} />
        ))}
      </g>
    ))}
    {/* floor indicator */}
    <g transform="translate(540,300)">
      <rect x={-150} y={-62} width={300} height={124} rx={16} fill="#0f172a" {...O} strokeWidth={5} />
      <text x={dir ? 30 : 0} y={30} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={84} fill="#f87171">
        {floor}
      </text>
      {dir ? <path d={dir === "up" ? "M-90,22 L-60,-28 L-30,22 Z" : "M-90,-22 L-60,28 L-30,-22 Z"} fill="#f87171" /> : null}
    </g>
    {/* button panel (floors 1–12) above head height on the right */}
    <g transform="translate(830,250)">
      <rect width={110} height={300} rx={14} fill="#94a3b8" {...O} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => {
        const n = 12 - i;
        const col = n % 2 === 1 ? 0 : 1;
        const row = Math.floor((12 - n) / 2);
        const on = lit === n;
        return (
          <g key={n} transform={`translate(${32 + col * 46},${36 + row * 44})`}>
            <circle r={17} fill={on ? "#fde68a" : "#f1f5f9"} stroke="#2b2118" strokeWidth={3} />
            <text y={7} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={18} fill="#1f2937">
              {n}
            </text>
          </g>
        );
      })}
    </g>
    {/* handrail */}
    <rect x={140} y={1010} width={800} height={18} rx={9} fill="#e2e8f0" {...O} strokeWidth={3} />
    {[200, 880].map((x) => (
      <rect key={x} x={x} y={1028} width={14} height={40} fill="#94a3b8" />
    ))}
    {/* floor */}
    <path d="M0,1220 L120,1130 L960,1130 L1080,1220 L1080,1920 L0,1920 Z" fill="#475569" />
    {Array.from({ length: 5 }, (_, i) => (
      <line key={i} x1={0} y1={1300 + i * 120} x2={1080} y2={1300 + i * 120} stroke="#526175" strokeWidth={4} />
    ))}
    {dim > 0 ? <rect width={1080} height={1920} fill="#0b1220" opacity={Math.min(0.75, dim)} /> : null}
  </Frame>
);

/**
 * Café near the office (client meetings). Brick wall, street window, chalk menu,
 * pendant lamps. Pair with a desk row (deskTop) for seated scenes: it reads as
 * the café's long wooden table.
 */
export const CafeBackground: React.FC = () => (
  <Frame>
    <rect width={1080} height={1920} fill="#f3e3c8" />
    {/* ceiling + pendant lamps */}
    <rect width={1080} height={130} fill="#3f2a1d" />
    {/* brick accent wall on the left */}
    <rect x={0} y={130} width={420} height={1040} fill="#c2673f" />
    {Array.from({ length: 26 }, (_, r) =>
      Array.from({ length: 5 }, (_, c) => (
        <rect key={`b${r}-${c}`} x={c * 92 + (r % 2 ? 46 : 0) - 46} y={136 + r * 40} width={86} height={34} rx={3} fill={(r + c) % 3 ? "#b85c36" : "#cc7148"} />
      )),
    )}
    {/* chalk menu board */}
    <g transform="translate(70,380)">
      <rect width={290} height={380} rx={10} fill="#1f2a24" stroke="#8b5a2b" strokeWidth={12} />
      <text x={145} y={70} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={48} fill="#fef3c7">MENU</text>
      {["Cà phê sữa", "Bạc xỉu", "Trà đào", "Cacao đá"].map((t, i) => (
        <text key={t} x={30} y={140 + i * 58} fontFamily={FONT_FAMILY} fontWeight={600} fontSize={30} fill="#e2e8f0">{t}</text>
      ))}
    </g>
    {/* big street window on the right */}
    <rect x={480} y={230} width={540} height={700} rx={8} fill="#bfe3f2" {...O} strokeWidth={8} />
    <rect x={480} y={760} width={540} height={170} fill="#9ca3af" />
    <rect x={480} y={740} width={540} height={20} fill="#6b7280" />
    {[560, 760, 950].map((x) => (
      <g key={x}>
        <rect x={x - 8} y={600} width={16} height={150} fill="#7c4a26" />
        <circle cx={x} cy={570} r={70} fill="#4ade80" stroke="#15803d" strokeWidth={4} />
      </g>
    ))}
    <line x1={750} y1={230} x2={750} y2={930} stroke="#2b2118" strokeWidth={8} />
    {/* window lettering */}
    <text x={615} y={300} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={40} fill="#b45309">CÀ PHÊ</text>
    {/* shelf with cups */}
    <rect x={480} y={980} width={540} height={16} fill="#8b5a2b" {...O} strokeWidth={3} />
    {[530, 610, 690, 830, 910, 990].map((x, i) => (
      <rect key={x} x={x - 22} y={934} width={44} height={46} rx={6} fill={i % 2 ? "#fef3c7" : "#fdba74"} {...O} strokeWidth={3} />
    ))}
    {/* pendant lamps (in front of wall and window) */}
    {[200, 540, 880].map((x) => (
      <g key={x}>
        <line x1={x} y1={130} x2={x} y2={250} stroke="#2b2118" strokeWidth={4} />
        <path d={`M${x - 46},300 Q${x},228 ${x + 46},300 Z`} fill="#b45309" {...O} strokeWidth={3} />
        <ellipse cx={x} cy={304} rx={20} ry={8} fill="#fde68a" />
      </g>
    ))}
    {/* wood floor */}
    <rect y={1170} width={1080} height={750} fill="#a87444" />
    {Array.from({ length: 7 }, (_, i) => (
      <line key={i} x1={0} y1={1240 + i * 100} x2={1080} y2={1240 + i * 100} stroke="#94633a" strokeWidth={5} />
    ))}
    <rect y={1170} width={1080} height={10} fill="#7c4a26" />
    <Plant x={440} y={1080} s={0.8} />
  </Frame>
);

/**
 * Hotel room on a business trip: bed with headboard, bedside lamp, wall TV
 * (`tv` 0–1 animates the screen colours for a film playing), city window.
 */
export const HotelBackground: React.FC<{ tv?: number }> = ({ tv = 0 }) => {
  const hue = Math.round((tv * 360) % 360);
  return (
    <Frame>
      <rect width={1080} height={1920} fill="#e9dfd1" />
      {/* wallpaper stripes */}
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={i * 80} y={0} width={40} height={1170} fill="#e2d6c5" />
      ))}
      <rect width={1080} height={110} fill="#d6c7b2" />
      {/* night city window */}
      <rect x={60} y={230} width={330} height={480} rx={8} fill="#1e293b" {...O} strokeWidth={8} />
      {[
        [90, 520, 70, 190],
        [175, 460, 60, 250],
        [250, 560, 110, 150],
      ].map(([x, y, w, h]) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={h} fill="#334155" />
          {Array.from({ length: 6 }, (_, k) => (
            <rect key={k} x={x + 10 + (k % 2) * (w / 2 - 6)} y={y + 16 + Math.floor(k / 2) * 40} width={14} height={18} fill="#fde68a" />
          ))}
        </g>
      ))}
      <circle cx={330} cy={300} r={26} fill="#f8fafc" />
      <line x1={225} y1={230} x2={225} y2={710} stroke="#2b2118" strokeWidth={6} />
      {/* curtain */}
      <path d="M30,210 L110,210 Q90,460 120,730 L30,730 Z" fill="#9f1239" {...O} strokeWidth={3} />
      {/* wall TV playing a film */}
      <g transform="translate(560,250)">
        <rect width={440} height={260} rx={12} fill="#0f172a" {...O} strokeWidth={6} />
        <rect x={18} y={18} width={404} height={224} rx={6} fill={`hsl(${hue},55%,45%)`} />
        <circle cx={150} cy={130} r={46} fill={`hsl(${(hue + 120) % 360},70%,65%)`} />
        <path d={`M240,210 L320,${110 + Math.round(tv * 40) % 40} L400,210 Z`} fill={`hsl(${(hue + 220) % 360},60%,35%)`} />
        <rect x={190} y={260} width={60} height={30} fill="#334155" />
      </g>
      {/* headboard + bed */}
      <rect x={420} y={640} width={640} height={300} rx={20} fill="#7c4a26" {...O} />
      <rect x={440} y={660} width={600} height={260} rx={14} fill="#94633a" />
      <rect x={400} y={900} width={680} height={180} rx={18} fill="#f8fafc" {...O} />
      <rect x={400} y={960} width={680} height={120} rx={10} fill="#93c5fd" {...O} strokeWidth={3} />
      <rect x={470} y={850} width={200} height={90} rx={30} fill="#ffffff" {...O} strokeWidth={3} />
      <rect x={830} y={850} width={200} height={90} rx={30} fill="#ffffff" {...O} strokeWidth={3} />
      {/* bedside table + lamp */}
      <rect x={180} y={880} width={190} height={200} rx={8} fill="#8b5a2b" {...O} />
      <rect x={250} y={800} width={14} height={80} fill="#475569" />
      <path d="M200,800 L314,800 L290,730 L224,730 Z" fill="#fef3c7" {...O} strokeWidth={3} />
      {/* carpet floor */}
      <rect y={1170} width={1080} height={750} fill="#8f8577" />
      <rect y={1080} width={1080} height={90} fill="#a49a8b" />
      <rect y={1170} width={1080} height={8} fill="#6b6357" />
    </Frame>
  );
};

/**
 * Emergency stairwell: concrete walls, zigzag flights with a handrail, a big
 * floor number on the wall, a green exit sign and a fire extinguisher.
 * `floor` is painted on the wall (counts down during an evacuation montage).
 */
export const StairwellBackground: React.FC<{ floor?: number }> = ({ floor = 12 }) => (
  <Frame>
    <rect width={1080} height={1920} fill="#d6d3cd" />
    {/* concrete panel seams */}
    {[0, 360, 720].map((x) => (
      <line key={x} x1={x} y1={0} x2={x} y2={1170} stroke="#c4c0b8" strokeWidth={4} />
    ))}
    {[300, 640, 980].map((y) => (
      <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#c4c0b8" strokeWidth={4} />
    ))}
    {/* ceiling light */}
    <rect x={420} y={40} width={240} height={36} rx={8} fill="#fefce8" stroke="#a8a29e" strokeWidth={4} />
    {/* exit sign */}
    <g transform="translate(70,150)">
      <rect width={300} height={96} rx={10} fill="#15803d" {...O} strokeWidth={4} />
      <text x={150} y={42} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={30} fill="#f0fdf4">LỐI THOÁT</text>
      <text x={150} y={80} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={30} fill="#f0fdf4">HIỂM ➜</text>
    </g>
    {/* painted floor number */}
    <text x={860} y={330} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={190} fill="#facc15" stroke="#2b2118" strokeWidth={6}>
      {floor}
    </text>
    <text x={860} y={390} textAnchor="middle" fontFamily={FONT_FAMILY} fontWeight={800} fontSize={44} fill="#57534e">TẦNG</text>
    {/* upper flight going up to the right (background) */}
    <path d="M420,700 L1080,420 L1080,470 L420,750 Z" fill="#a8a29e" {...O} strokeWidth={3} />
    {Array.from({ length: 9 }, (_, i) => (
      <line key={i} x1={420 + i * 73} y1={700 - i * 31} x2={420 + i * 73} y2={750 - i * 31} stroke="#78716c" strokeWidth={3} />
    ))}
    <path d="M420,600 L1080,320" stroke="#f59e0b" strokeWidth={14} strokeLinecap="round" />
    {[500, 700, 900].map((x) => (
      <line key={x} x1={x} y1={600 - (x - 420) * 0.424} x2={x} y2={700 - (x - 420) * 0.424} stroke="#78716c" strokeWidth={6} />
    ))}
    {/* fire extinguisher */}
    <g transform="translate(150,760)">
      <rect x={0} y={20} width={70} height={170} rx={30} fill="#dc2626" {...O} />
      <rect x={20} y={0} width={30} height={30} fill="#1f2937" />
      <path d="M50,10 Q100,10 96,70" stroke="#1f2937" strokeWidth={8} fill="none" />
      <rect x={12} y={80} width={46} height={40} rx={6} fill="#fef2f2" />
    </g>
    {/* landing floor */}
    <rect y={1170} width={1080} height={750} fill="#a8a29e" />
    <rect y={1170} width={1080} height={14} fill="#facc15" />
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} x={i * 100} y={1170} width={50} height={14} fill="#1f2937" />
    ))}
    {/* lower flight going down to the left (foreground edge) */}
    <path d="M0,1300 L300,1170 L300,1184 L0,1340 Z" fill="#78716c" />
  </Frame>
);

/** A potted plant held in both arms, in rig units (400x800 box), drawn over the torso. */
export const HeldPlant: React.FC<{ skin: string }> = ({ skin }) => (
  <svg viewBox="0 0 400 800" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
    <g transform="translate(200,520)">
      <path d="M0,0 C-60,-40 -70,-120 -30,-170 C-20,-110 -10,-60 0,0 Z" fill="#16a34a" {...O} strokeWidth={3} />
      <path d="M0,0 C50,-50 80,-130 40,-190 C20,-120 10,-70 0,0 Z" fill="#22c55e" {...O} strokeWidth={3} />
      <path d="M0,0 C-10,-60 0,-150 10,-210 C20,-140 16,-60 0,0 Z" fill="#15803d" {...O} strokeWidth={3} />
      <path d="M-62,0 L62,0 L48,104 L-48,104 Z" fill="#c2410c" {...O} />
      {/* hands around the pot */}
      <circle cx={-62} cy={52} r={16} fill={skin} stroke="#2b2118" strokeWidth={3} />
      <circle cx={62} cy={52} r={16} fill={skin} stroke="#2b2118" strokeWidth={3} />
    </g>
  </svg>
);

// ---------------------------------------------------------------------------
// Foreground pieces (drawn in front of characters).

/** Long office desk spanning the frame. `top` = desk surface y in px. */
export const OfficeDeskRow: React.FC<{ top: number; children?: React.ReactNode }> = ({ top, children }) => (
  <svg
    viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`}
    width={VIDEO.width}
    height={VIDEO.height}
    style={{ position: "absolute", inset: 0 }}
  >
    <rect x={-10} y={top} width={1100} height={28} fill="#d6b48c" {...O} />
    <rect x={-10} y={top + 28} width={1100} height={170} fill="#b98d5f" {...O} />
    <line x1={540} y1={top + 28} x2={540} y2={top + 198} stroke="#2b2118" strokeWidth={4} />
    <rect x={-10} y={top + 198} width={1100} height={14} fill="#8b6a46" />
    {children}
  </svg>
);

export const DeskMug: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-24} y={-56} width={48} height={56} rx={6} fill={color} {...O} strokeWidth={3} />
    <path d="M24,-44 q18,0 18,14 t-18,14" fill="none" stroke="#2b2118" strokeWidth={4} />
  </g>
);

export const DeskPapers: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-60} y={-24} width={120} height={24} fill="#ffffff" {...O} strokeWidth={3} />
    <rect x={-54} y={-46} width={110} height={22} fill="#f1f5f9" {...O} strokeWidth={3} transform="rotate(-4)" />
  </g>
);
