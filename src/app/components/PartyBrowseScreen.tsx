import { useState, useEffect } from "react";
import { motion, useMotionValue, animate, useDragControls } from "motion/react";
import {
  Search,
  Pencil,
  SlidersHorizontal,
  ArrowUpDown,
  MapPin,
  Users,
  X,
  ChevronDown,
  Star,
  Navigation,
  Clock,
  Flame,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

/* ── Accent constants ─────────────────────────────────────────── */
const T = "#0DD3C5";
const T_GLOW = "rgba(13,211,197,0.38)";
const T_BORDER = "rgba(13,211,197,0.45)";
const T_BG = "rgba(13,211,197,0.10)";
const T_DARK = "rgba(13,211,197,0.07)";

/* ── Images ───────────────────────────────────────────────────── */
const IMG_CONCERT =
  "https://images.unsplash.com/photo-1763854492868-a0679273ccfe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm93ZGVkJTIwaW5kb29yJTIwY29uY2VydCUyMHZlbnVlJTIwc3RhZ2UlMjBsaWdodHMlMjByYXZlJTIwcGFydHl8ZW58MXx8fHwxNzc2ODA3NzEwfDA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_ROOFTOP =
  "https://images.unsplash.com/photo-1684285746670-3d2eeed72192?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb29mdG9wJTIwYmFyJTIwb3V0ZG9vciUyMHRlcnJhY2UlMjBuaWdodCUyMGNpdHklMjBsaWdodHMlMjBwYXJ0eXxlbnwxfHx8fDE3NzY4MDc3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_COURTYARD =
  "https://images.unsplash.com/photo-1773591015438-be9940ea7d28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwY291cnR5YXJkJTIwYmFyJTIwcGVvcGxlJTIwZHJpbmtpbmclMjBuaWdodCUyMHVyYmFufGVufDF8fHx8MTc3NjgwNzcxMnww&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_CLUB =
  "https://images.unsplash.com/photo-1768885514740-d64d25ac9a64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbHViJTIwZGFyayUyMG5lb24lMjBsaWdodCUyMGRhbmNlJTIwcGFydHklMjBjcm93ZCUyMGVsZWN0cm9uaWMlMjBtdXNpY3xlbnwxfHx8fDE3NzY4MDc3MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_BAR =
  "https://images.unsplash.com/photo-1637082365288-3469a20499ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjBiYXIlMjBkYXJrJTIwaW50ZXJpb3IlMjBuZW9uJTIwc2lnbnMlMjBjb2NrdGFpbCUyMG5pZ2h0fGVufDF8fHx8MTc3NjgwNzcxNnww&ixlib=rb-4.1.0&q=80&w=1080";

/* ── Panel constants ──────────────────────────────────────────── */
const PANEL_PEEK = 320;
const PANEL_HEIGHT = 660;
const PANEL_PEEK_Y = PANEL_HEIGHT - PANEL_PEEK; // 340 — default translateY

/* ── Party data ───────────────────────────────────────────────── */
interface Party {
  id: number;
  name: string;
  fullName: string;
  interested: number;
  distance: string;
  time: string;
  tags: string[];
  image: string;
  mapX: number;
  mapY: number;
  highlight?: boolean;
}

const parties: Party[] = [
  {
    id: 1, name: "Akvárium", fullName: "Akvárium Klub - Nagyterem",
    interested: 500, distance: "1.2 km", time: "22:00", tags: ["Techno", "Live"],
    image: IMG_CONCERT, mapX: 146, mapY: 196, highlight: true,
  },
  {
    id: 2, name: "Ötkert", fullName: "Ötkert",
    interested: 342, distance: "0.8 km", time: "20:00", tags: ["Bar", "Open Air"],
    image: IMG_ROOFTOP, mapX: 104, mapY: 163,
  },
  {
    id: 3, name: "Pontoon", fullName: "Pontoon Club",
    interested: 218, distance: "2.1 km", time: "23:00", tags: ["House", "Duna"],
    image: IMG_COURTYARD, mapX: 308, mapY: 262,
  },
  {
    id: 4, name: "Gozsdurk", fullName: "Gozsdu Udvar",
    interested: 156, distance: "0.5 km", time: "19:00", tags: ["Ruin Bar", "Mix"],
    image: IMG_CLUB, mapX: 228, mapY: 186,
  },
  {
    id: 5, name: "Lyina", fullName: "Lyina Bar",
    interested: 89, distance: "1.5 km", time: "21:00", tags: ["Cocktails", "DJ"],
    image: IMG_BAR, mapX: 268, mapY: 218,
  },
  {
    id: 6, name: "Tütü", fullName: "Tütü Bar",
    interested: 67, distance: "0.9 km", time: "22:30", tags: ["Indie", "Terasz"],
    image: IMG_ROOFTOP, mapX: 181, mapY: 242,
  },
];

/* ══════════════════════════════════════════════════════════════ */
/*  Budapest SVG Map                                              */
/* ══════════════════════════════════════════════════════════════ */
function BudapestMapSVG() {
  return (
    <svg
      viewBox="0 0 390 480"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block" }}
    >
      <defs>
        <radialGradient id="userGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={T} stopOpacity="0.45" />
          <stop offset="100%" stopColor={T} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="akvGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={T} stopOpacity="0.12" />
          <stop offset="100%" stopColor={T} stopOpacity="0" />
        </radialGradient>
        <filter id="pinGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        {/* Subtle grid texture for building blocks */}
        <pattern id="blockPattern" x="0" y="0" width="42" height="42" patternUnits="userSpaceOnUse">
          <rect width="42" height="42" fill="#070B1E" />
          <rect width="40" height="40" fill="#080D20" />
        </pattern>
      </defs>

      {/* ── Ground / block mass ── */}
      <rect width="390" height="480" fill="#06091A" />
      {/* Subtle block texture overlay */}
      <rect width="390" height="480" fill="url(#blockPattern)" opacity="0.6" />

      {/* ── Right edge: Danube suggestion ── */}
      <rect x="358" y="0" width="32" height="480" fill="#060D22" />
      <rect x="370" y="0" width="20" height="480" fill="#060A1E" />

      {/* ── Major roads (widest) ── */}
      {/* Bajcsy-Zsilinszky út — major N-S */}
      <rect x="58" y="0" width="10" height="480" fill="#152844" />
      {/* Rákóczi út — major E-W */}
      <rect x="0" y="298" width="390" height="11" fill="#152844" />
      {/* Andrássy út — diagonal NE boulevard */}
      <line x1="58" y1="204" x2="390" y2="16" stroke="#122038" strokeWidth="9" />

      {/* ── Körút (inner ring) — slight curve ── */}
      <path
        d="M132 0 Q128 55 126 110 Q122 165 121 204 Q120 250 127 298 Q132 335 135 370 L135 480"
        stroke="#122038" strokeWidth="7" fill="none"
      />

      {/* ── Medium E-W streets ── */}
      {[96, 140, 176, 210, 241, 267, 328, 362, 402, 440].map((y) => (
        <rect key={y} x="0" y={y} width="390" height={y < 270 ? 5 : 4} fill="#0D1C35" />
      ))}

      {/* ── Medium N-S streets ── */}
      {[97, 138, 177, 220, 261, 301, 340, 375].map((x) => (
        <rect key={x} x={x} y="0" width={x < 260 ? 5 : 4} height="480" fill="#0D1C35" />
      ))}

      {/* ── Parks ── */}
      {/* Erzsébet tér */}
      <ellipse cx="83" cy="201" rx="34" ry="27" fill="#091710" />
      <ellipse cx="83" cy="201" rx="27" ry="21" fill="#0A1C12" />
      <ellipse cx="83" cy="201" rx="18" ry="14" fill="#0B2015" />
      {/* Small squares */}
      <rect x="160" y="250" width="28" height="20" rx="4" fill="#091710" />
      <rect x="287" y="163" width="24" height="18" rx="4" fill="#091710" />
      <rect x="232" y="365" width="30" height="22" rx="4" fill="#091710" />

      {/* ── Turquoise glow under Akvárium area ── */}
      <ellipse cx="146" cy="196" rx="55" ry="42" fill="url(#akvGlow)" />

      {/* ── Metro indicators (subtle dashed) ── */}
      {/* M1 (along Andrássy) */}
      <line x1="58" y1="204" x2="390" y2="16" stroke="#1A2A08" strokeWidth="2.5" strokeDasharray="5,7" opacity="0.55" />
      {/* M2 (along Rákóczi) */}
      <line x1="0" y1="303" x2="390" y2="303" stroke="#221808" strokeWidth="2.5" strokeDasharray="5,7" opacity="0.55" />
      {/* M3 (along Bajcsy) */}
      <line x1="63" y1="0" x2="63" y2="480" stroke="#08152A" strokeWidth="2.5" strokeDasharray="5,7" opacity="0.55" />

      {/* ── Deák tér metro interchange ── */}
      <circle cx="63" cy="204" r="6" fill="#0C1C36" stroke="#1E3A62" strokeWidth="1.5" />
      <circle cx="63" cy="204" r="3" fill="#1E3A62" />

      {/* ── Map labels ── */}
      <text x="30" y="170" fill="#132030" fontSize="7.5" fontFamily="sans-serif" letterSpacing="0.3">Deák</text>
      <text x="30" y="180" fill="#132030" fontSize="7.5" fontFamily="sans-serif" letterSpacing="0.3">Ferenc tér</text>
      <text x="195" y="253" fill="#0F1C2E" fontSize="7" fontFamily="sans-serif">Gozsdu Udvar</text>
      <text x="90" y="55" fill="#0D1A2C" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" letterSpacing="1.2">V. KER.</text>
      <text x="200" y="55" fill="#0D1A2C" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" letterSpacing="1.2">VII. KER.</text>
      <text x="72" y="440" fill="#0D1A2C" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" letterSpacing="1.2">VIII. KER.</text>
      <text
        fill="#0D1A2E" fontSize="7" fontFamily="sans-serif" letterSpacing="1"
        transform="rotate(-18 220 115)" x="120" y="115"
      >
        ANDRÁSSY ÚT
      </text>
      <text
        fill="#0D1A2E" fontSize="7" fontFamily="sans-serif" letterSpacing="0.8"
        x="155" y="295"
      >
        RÁKÓCZI ÚT
      </text>

      {/* ── User location indicator ── */}
      <circle cx="130" cy="215" r="20" fill="url(#userGlow)" />
      <circle cx="130" cy="215" r="7" fill={T} opacity="0.85" />
      <circle cx="130" cy="215" r="3.5" fill="white" />
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════ */
/*  Map Venue Pin                                                  */
/* ══════════════════════════════════════════════════════════════ */
function VenuePin({
  party,
  selected,
  onClick,
}: {
  party: Party;
  selected: boolean;
  onClick: () => void;
}) {
  const isHighlight = party.highlight;
  return (
    <motion.button
      onClick={onClick}
      className="absolute flex items-center gap-1 px-2.5 py-1.5 rounded-full border backdrop-blur-md"
      style={{
        left: party.mapX,
        top: party.mapY,
        transform: "translate(-50%, -50%)",
        zIndex: isHighlight ? 10 : selected ? 8 : 5,
        background: selected || isHighlight
          ? `linear-gradient(135deg, rgba(13,211,197,0.22), rgba(13,211,197,0.12))`
          : "rgba(8,14,32,0.9)",
        borderColor: selected || isHighlight ? T_BORDER : "rgba(255,255,255,0.18)",
        boxShadow: isHighlight
          ? `0 0 16px ${T_GLOW}, 0 0 32px rgba(13,211,197,0.2)`
          : selected
          ? `0 0 10px ${T_GLOW}`
          : "0 2px 12px rgba(0,0,0,0.5)",
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.93 }}
      animate={isHighlight ? { scale: [1, 1.04, 1] } : {}}
      transition={isHighlight ? { repeat: Infinity, duration: 2.5, ease: "easeInOut" } : {}}
    >
      {isHighlight && (
        <div
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ background: T, boxShadow: `0 0 5px ${T}` }}
        />
      )}
      <span
        className="text-[10px] font-bold"
        style={{ color: selected || isHighlight ? T : "rgba(255,255,255,0.85)" }}
      >
        {party.name}
      </span>
    </motion.button>
  );
}

/* ══════════════════════════════════════════════════════════════ */
/*  Featured Party Card                                            */
/* ══════════════════════════════════════════════════════════════ */
function FeaturedCard({ party }: { party: Party }) {
  const [dot, setDot] = useState(0);
  return (
    <div
      className="rounded-3xl overflow-hidden border mb-3"
      style={{
        background: "rgba(8,12,28,0.95)",
        borderColor: party.highlight ? T_BORDER : "rgba(255,255,255,0.09)",
        boxShadow: party.highlight
          ? `0 0 24px ${T_GLOW}, 0 0 48px rgba(13,211,197,0.1)`
          : "0 4px 24px rgba(0,0,0,0.5)",
      }}
    >
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <ImageWithFallback src={party.image} alt={party.name} className="w-full h-full object-cover" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, transparent 40%, rgba(8,12,28,0.8) 100%)",
          }}
        />
        {/* Live badge */}
        <div
          className="absolute top-2.5 left-3 flex items-center gap-1.5 px-2 py-1 rounded-full border backdrop-blur-sm"
          style={{ background: "rgba(239,68,68,0.22)", borderColor: "rgba(239,68,68,0.4)" }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-red-300 text-[9px] font-bold tracking-wider">TONIGHT</span>
        </div>
        {/* Distance badge */}
        <div
          className="absolute top-2.5 right-3 flex items-center gap-1 px-2 py-1 rounded-full border backdrop-blur-sm"
          style={{ background: "rgba(0,0,0,0.45)", borderColor: "rgba(255,255,255,0.15)" }}
        >
          <Navigation className="w-2.5 h-2.5 text-gray-300" />
          <span className="text-gray-200 text-[9px]">{party.distance}</span>
        </div>
      </div>

      {/* Carousel dots */}
      <div className="flex justify-center gap-1.5 py-2">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            onClick={() => setDot(i)}
            className="rounded-full transition-all"
            style={{
              width: i === dot ? "16px" : "5px",
              height: "5px",
              background: i === dot ? T : "rgba(255,255,255,0.2)",
              boxShadow: i === dot ? `0 0 6px ${T_GLOW}` : "none",
            }}
          />
        ))}
      </div>

      {/* Details */}
      <div className="px-4 pb-4">
        <div className="flex items-start justify-between mb-1.5">
          <div>
            <h3 className="text-white font-bold" style={{ fontSize: "15px" }}>
              {party.fullName}
            </h3>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3 text-gray-500" />
                <span className="text-gray-400 text-xs">({party.interested} érdeklődő)</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-gray-500" />
                <span className="text-gray-400 text-xs">{party.time}</span>
              </div>
            </div>
          </div>
          {/* Tags */}
          <div className="flex flex-col items-end gap-1">
            {party.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full text-[9px] font-semibold border"
                style={{ color: T, borderColor: T_BORDER, background: T_BG }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Kiválasztás button */}
        <motion.button
          className="w-full mt-2 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 border"
          style={{
            background: `linear-gradient(135deg, rgba(13,211,197,0.22) 0%, rgba(13,211,197,0.12) 100%)`,
            borderColor: T_BORDER,
            color: T,
            boxShadow: `0 0 20px ${T_GLOW}, 0 0 40px rgba(13,211,197,0.1), inset 0 1px 0 rgba(255,255,255,0.08)`,
            letterSpacing: "0.5px",
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          <Flame className="w-4 h-4" />
          Kiválasztás
        </motion.button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════ */
/*  Compact Party Card (list rows)                                 */
/* ══════════════════════════════════════════════════════════════ */
function CompactCard({ party }: { party: Party }) {
  return (
    <motion.div
      className="flex gap-3 p-3 rounded-2xl border mb-2.5"
      style={{
        background: "rgba(8,12,28,0.92)",
        borderColor: party.highlight ? T_BORDER : "rgba(255,255,255,0.07)",
        boxShadow: party.highlight ? `0 0 14px ${T_GLOW}` : "none",
      }}
      whileHover={{ scale: 1.012 }}
      whileTap={{ scale: 0.988 }}
    >
      {/* Image */}
      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
        <ImageWithFallback src={party.image} alt={party.name} className="w-full h-full object-cover" />
      </div>
      {/* Text */}
      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
        <div>
          <p className="text-white text-sm font-bold truncate">{party.fullName}</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {party.tags.map((t) => (
              <span
                key={t}
                className="px-1.5 py-0.5 rounded-full text-[9px] font-medium border"
                style={{ color: T, borderColor: T_BORDER, background: T_BG }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Users className="w-2.5 h-2.5 text-gray-600" />
            <span className="text-gray-500 text-[10px]">{party.interested}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-2.5 h-2.5 text-gray-600" />
            <span className="text-gray-500 text-[10px]">{party.distance}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-2.5 h-2.5 text-gray-600" />
            <span className="text-gray-500 text-[10px]">{party.time}</span>
          </div>
        </div>
      </div>
      {/* Action */}
      <div className="flex items-center flex-shrink-0">
        <motion.button
          className="w-9 h-9 rounded-xl flex items-center justify-center border"
          style={{
            background: T_DARK,
            borderColor: T_BORDER,
            boxShadow: `0 0 10px rgba(13,211,197,0.2)`,
          }}
          whileTap={{ scale: 0.88 }}
        >
          <Star className="w-4 h-4" style={{ color: T }} />
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════ */
/*  Draggable Panel                                                */
/* ══════════════════════════════════════════════════════════════ */
interface DraggablePanelProps {
  searchActive: boolean;
  selectedParty: Party;
  onSelectParty: (p: Party) => void;
}

function DraggablePanel({ searchActive, selectedParty, onSelectParty }: DraggablePanelProps) {
  const y = useMotionValue(PANEL_PEEK_Y);
  const dragControls = useDragControls();
  const [expanded, setExpanded] = useState(false);

  const snapTo = (target: number, expand: boolean) => {
    animate(y, target, { type: "spring", stiffness: 300, damping: 32 });
    setExpanded(expand);
  };

  // React to search state changes
  useEffect(() => {
    if (searchActive) {
      snapTo(0, true);
    } else {
      snapTo(PANEL_PEEK_Y, false);
    }
  }, [searchActive]);

  const handleDragEnd = (_: unknown, info: { offset: { y: number }; velocity: { y: number } }) => {
    const currentY = y.get();
    if (currentY < PANEL_PEEK_Y * 0.45 || info.velocity.y < -600) {
      snapTo(0, true);
    } else {
      snapTo(PANEL_PEEK_Y, false);
    }
  };

  return (
    <motion.div
      className="absolute left-0 right-0 bottom-0"
      style={{
        height: PANEL_HEIGHT,
        y,
        borderRadius: "28px 28px 0 0",
        background: "rgba(7,10,22,0.97)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        borderLeft: "1px solid rgba(255,255,255,0.05)",
        borderRight: "1px solid rgba(255,255,255,0.05)",
        backdropFilter: "blur(24px)",
        boxShadow: "0 -8px 40px rgba(0,0,0,0.7)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
      drag="y"
      dragControls={dragControls}
      dragListener={false}
      dragConstraints={{ top: 0, bottom: PANEL_PEEK_Y }}
      dragElastic={0.08}
      onDragEnd={handleDragEnd}
    >
      {/* ── Pull handle area ── */}
      <div
        className="flex-shrink-0 flex flex-col items-center pt-3 pb-2 cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => dragControls.start(e)}
      >
        <div
          className="rounded-full"
          style={{ width: "38px", height: "4px", background: "rgba(255,255,255,0.18)" }}
        />
        {/* Panel header row */}
        <div className="w-full flex items-center justify-between px-5 mt-3">
          <div>
            <p className="text-white font-bold" style={{ fontSize: "15px" }}>
              {searchActive ? "Keresési eredmények" : "Közelben ma este"}
            </p>
            <p className="text-gray-600 text-xs mt-0.5">
              {parties.length} buli • Budapest
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border"
              style={{ background: T_DARK, borderColor: T_BORDER }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: T, boxShadow: `0 0 5px ${T}` }}
              />
              <span className="text-[10px] font-semibold" style={{ color: T }}>
                Ma este
              </span>
            </div>
            <motion.button
              className="w-7 h-7 flex items-center justify-center rounded-full border"
              style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}
              onClick={() => (expanded ? snapTo(PANEL_PEEK_Y, false) : snapTo(0, true))}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronDown
                className="w-3.5 h-3.5 text-gray-500 transition-transform"
                style={{ transform: expanded ? "rotate(0deg)" : "rotate(180deg)" }}
              />
            </motion.button>
          </div>
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div
        className="flex-1 overflow-y-auto px-4 pb-4"
        style={{ scrollbarWidth: "none" } as React.CSSProperties}
        onPointerDown={(e) => {
          if (expanded) e.stopPropagation();
        }}
      >
        {/* Featured card */}
        <FeaturedCard party={parties[0]} />

        {/* Section label */}
        <p
          className="text-gray-600 text-xs font-medium uppercase tracking-wider mb-2.5 px-1"
          style={{ letterSpacing: "0.08em" }}
        >
          Egyéb bulik közelben
        </p>

        {/* Other cards */}
        {parties.slice(1).map((p) => (
          <div key={p.id} onClick={() => onSelectParty(p)}>
            <CompactCard party={p} />
          </div>
        ))}

        <div className="h-2" />
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════ */
/*  Main Screen                                                    */
/* ══════════════════════════════════════════════════════════════ */
export function PartyBrowseScreen() {
  const [searchText, setSearchText] = useState("");
  const [searchActive, setSearchActive] = useState(false);
  const [selectedParty, setSelectedParty] = useState<Party>(parties[0]);

  const handleSearchFocus = () => setSearchActive(true);
  const handleSearchBlur = () => {
    if (!searchText) setSearchActive(false);
  };
  const clearSearch = () => {
    setSearchText("");
    setSearchActive(false);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden relative">
      {/* ── Deep blue gradient bg ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "linear-gradient(175deg, #050C20 0%, #070C1C 40%, #060915 100%)",
        }}
      />

      {/* ── SEARCH / FILTER HEADER ── */}
      <div className="flex-shrink-0 relative z-10 px-4 pt-5 pb-3">
        {/* Search input */}
        <motion.div
          className="flex items-center gap-3 rounded-2xl px-4 py-3 border backdrop-blur-2xl mb-3"
          animate={{
            borderColor: searchActive ? T_BORDER : "rgba(255,255,255,0.1)",
            boxShadow: searchActive
              ? `0 0 20px ${T_GLOW}, 0 0 40px rgba(13,211,197,0.1), inset 0 1px 0 rgba(13,211,197,0.06)`
              : "0 2px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
          style={{
            background: "rgba(8,13,28,0.92)",
          }}
          transition={{ duration: 0.25 }}
        >
          <Search
            className="w-4 h-4 flex-shrink-0"
            style={{ color: searchActive ? T : "rgba(255,255,255,0.35)" }}
          />
          <div className="flex-1 min-w-0">
            <input
              type="text"
              placeholder="Helyszín keresés..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              className="w-full bg-transparent text-white text-sm outline-none placeholder-gray-600"
            />
            <p className="text-gray-600 text-[10px] mt-0.5">Ma este • 2 fő</p>
          </div>
          {searchActive ? (
            <motion.button
              onClick={clearSearch}
              className="w-7 h-7 rounded-full flex items-center justify-center border flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.12)" }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileTap={{ scale: 0.85 }}
            >
              <X className="w-3.5 h-3.5 text-gray-400" />
            </motion.button>
          ) : (
            <Pencil className="w-4 h-4 flex-shrink-0" style={{ color: "rgba(255,255,255,0.35)" }} />
          )}
        </motion.div>

        {/* Filter chips */}
        <div className="flex gap-2.5">
          <motion.button
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl border backdrop-blur-sm"
            style={{
              background: "rgba(8,13,28,0.88)",
              borderColor: "rgba(255,255,255,0.1)",
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: T, boxShadow: `0 0 5px ${T}` }}
            />
            <SlidersHorizontal className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-300 text-xs font-medium">Szűrők</span>
          </motion.button>

          <motion.button
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl border backdrop-blur-sm"
            style={{
              background: "rgba(8,13,28,0.88)",
              borderColor: "rgba(255,255,255,0.1)",
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: "#8b5cf6", boxShadow: "0 0 5px rgba(139,92,246,0.8)" }}
            />
            <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-300 text-xs font-medium">Rendezés</span>
          </motion.button>

          {/* Active count */}
          <div
            className="ml-auto flex items-center gap-1.5 px-3 py-2 rounded-xl border"
            style={{ background: T_DARK, borderColor: T_BORDER }}
          >
            <Flame className="w-3.5 h-3.5" style={{ color: T }} />
            <span className="text-xs font-bold" style={{ color: T }}>
              {parties.length}
            </span>
          </div>
        </div>
      </div>

      {/* ── MAP + PANEL AREA ── */}
      <div className="flex-1 relative overflow-hidden z-0">
        {/* Map (hidden when searching) */}
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: searchActive ? 0 : 1, scale: searchActive ? 1.04 : 1 }}
          transition={{ duration: 0.3 }}
          style={{ pointerEvents: searchActive ? "none" : "auto" }}
        >
          <BudapestMapSVG />

          {/* Venue pins — overlaid absolutely on the SVG's coordinate space */}
          <div className="absolute inset-0">
            {parties.map((p) => (
              <VenuePin
                key={p.id}
                party={p}
                selected={selectedParty.id === p.id}
                onClick={() => setSelectedParty(p)}
              />
            ))}
          </div>

          {/* Top-right: locate me */}
          <motion.button
            className="absolute right-4 top-4 w-9 h-9 rounded-2xl flex items-center justify-center border backdrop-blur-sm"
            style={{
              background: "rgba(8,13,28,0.88)",
              borderColor: "rgba(255,255,255,0.12)",
            }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <Navigation className="w-4 h-4" style={{ color: T }} />
          </motion.button>
        </motion.div>

        {/* Draggable panel */}
        <DraggablePanel
          searchActive={searchActive}
          selectedParty={selectedParty}
          onSelectParty={setSelectedParty}
        />
      </div>
    </div>
  );
}
