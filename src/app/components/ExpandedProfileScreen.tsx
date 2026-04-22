import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  MoreHorizontal,
  MapPin,
  X,
  Heart,
  Star,
  Music2,
  Ticket,
  Clock,
  Users,
  Wifi,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

/* ── Images ─────────────────────────────────────────────────── */
const HERO =
  "https://images.unsplash.com/photo-1585362606685-c35cd0cc4d4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVubmluZyUyMGFzaWFuJTIwd29tYW4lMjBwb3J0cmFpdCUyMGRhcmslMjBtb29keSUyMGVkaXRvcmlhbCUyMGhpZ2glMjBmYXNoaW9ufGVufDF8fHx8MTc3NjYzODY1NXww&ixlib=rb-4.1.0&q=80&w=1080";
const ALBUM =
  "https://images.unsplash.com/photo-1744908135320-94654608a753?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwbXVzaWMlMjBhbGJ1bSUyMGNvdmVyJTIwdmlueWwlMjBuZW9uJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzc2NjM4NjU2fDA&ixlib=rb-4.1.0&q=80&w=1080";
const EVENT_IMG =
  "https://images.unsplash.com/photo-1765738042644-a290f0a4a29f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodGNsdWIlMjBldmVudCUyMHZlbnVlJTIwZGFyayUyMG1vb2R5JTIwYXRtb3NwaGVyaWMlMjBsaWdodHN8ZW58MXx8fHwxNzc2NjM4NjU3fDA&ixlib=rb-4.1.0&q=80&w=1080";
const PHOTO_1 =
  "https://images.unsplash.com/photo-1758764340872-7c07d883227f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwY2FzdWFsJTIwc3RyZWV0JTIwc3R5bGUlMjB1cmJhbiUyMHBvcnRyYWl0JTIwY2FuZGlkfGVufDF8fHx8MTc3NjYzODY2MHww&ixlib=rb-4.1.0&q=80&w=1080";
const PHOTO_2 =
  "https://images.unsplash.com/photo-1766038803021-88d7cccfa5a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGxhdWdoaW5nJTIwam95ZnVsJTIwb3V0ZG9vciUyMHJvb2Z0b3AlMjBnb2xkZW4lMjBob3VyfGVufDF8fHx8MTc3NjYzODY2MHww&ixlib=rb-4.1.0&q=80&w=1080";
const PHOTO_3 =
  "https://images.unsplash.com/photo-1643325299951-7bdb4de5843b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHRlY2hubyUyMHJhdmUlMjBjbHViJTIwbmVvbiUyMGxpZ2h0cyUyMGRhbmNlfGVufDF8fHx8MTc3NjYzODY2MHww&ixlib=rb-4.1.0&q=80&w=1080";

/* ── Vibe tags ────────────────────────────────────────────────── */
const tags = [
  { label: "Techno", glow: true, color: "purple" },
  { label: "Night Owl", glow: false, color: "blue" },
  { label: "Raves", glow: true, color: "purple" },
  { label: "Drinks 🍸", glow: false, color: "none" },
  { label: "House Music", glow: true, color: "blue" },
  { label: "Early Mornings 🌅", glow: false, color: "none" },
  { label: "DJ Culture", glow: true, color: "purple" },
  { label: "Berlin", glow: false, color: "none" },
  { label: "Photography 📷", glow: false, color: "none" },
  { label: "Festivals", glow: true, color: "blue" },
];

const tagStyles: Record<string, { bg: string; border: string; text: string; shadow: string }> = {
  purple: {
    bg: "rgba(139,92,246,0.12)",
    border: "rgba(139,92,246,0.45)",
    text: "#c4b5fd",
    shadow: "0 0 10px rgba(139,92,246,0.25)",
  },
  blue: {
    bg: "rgba(59,130,246,0.12)",
    border: "rgba(59,130,246,0.45)",
    text: "#93c5fd",
    shadow: "0 0 10px rgba(59,130,246,0.25)",
  },
  none: {
    bg: "rgba(255,255,255,0.05)",
    border: "rgba(255,255,255,0.1)",
    text: "rgba(255,255,255,0.65)",
    shadow: "none",
  },
};

/* ── Spotify track ──────────────────────────────────────────── */
function SpotifyCard() {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(38);

  return (
    <div
      className="rounded-3xl p-4 border backdrop-blur-2xl"
      style={{
        background: "rgba(255,255,255,0.04)",
        borderColor: "rgba(255,255,255,0.08)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
      }}
    >
      <div className="flex items-center gap-3 mb-3">
        {/* Album art */}
        <div
          className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0"
          style={{ border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <ImageWithFallback src={ALBUM} alt="Album" className="w-full h-full object-cover" />
        </div>

        {/* Track info */}
        <div className="flex-1 min-w-0">
          <p className="text-white text-sm font-semibold truncate">Closer (Remastered)</p>
          <p className="text-gray-500 text-xs truncate mt-0.5">Nine Inch Nails</p>
        </div>

        {/* Spotify logo + play */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <motion.button
            onClick={() => setPlaying((p) => !p)}
            className="w-8 h-8 rounded-full flex items-center justify-center border"
            style={{
              background: playing ? "rgba(30,215,96,0.2)" : "rgba(255,255,255,0.06)",
              borderColor: playing ? "rgba(30,215,96,0.4)" : "rgba(255,255,255,0.1)",
              boxShadow: playing ? "0 0 12px rgba(30,215,96,0.35)" : "none",
            }}
            whileTap={{ scale: 0.9 }}
          >
            {playing ? (
              <div className="flex gap-0.5">
                <div className="w-1 h-3 rounded-full bg-green-400 animate-pulse" />
                <div className="w-1 h-3 rounded-full bg-green-400 animate-pulse [animation-delay:150ms]" />
              </div>
            ) : (
              <div
                className="w-0 h-0 ml-0.5"
                style={{
                  borderTop: "5px solid transparent",
                  borderBottom: "5px solid transparent",
                  borderLeft: "8px solid rgba(255,255,255,0.7)",
                }}
              />
            )}
          </motion.button>

          {/* Spotify wordmark-style icon */}
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: "#1DB954" }}
          >
            <Music2 className="w-3 h-3 text-black" />
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="flex items-center gap-2">
        <span className="text-gray-600 text-[9px]">1:43</span>
        <div
          className="flex-1 h-1 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.1)" }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setProgress(Math.round(((e.clientX - rect.left) / rect.width) * 100));
          }}
        >
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, #1DB954, #16a34a)",
              boxShadow: "0 0 8px rgba(29,185,84,0.5)",
            }}
          />
        </div>
        <span className="text-gray-600 text-[9px]">4:29</span>
      </div>
    </div>
  );
}

/* ── Event ticket card ──────────────────────────────────────── */
function EventTicketCard() {
  return (
    <div
      className="relative overflow-hidden rounded-3xl border"
      style={{
        background: "rgba(255,255,255,0.03)",
        borderColor: "rgba(255,255,255,0.08)",
        boxShadow: "0 0 28px rgba(59,130,246,0.1), inset 0 1px 0 rgba(255,255,255,0.05)",
      }}
    >
      {/* Image strip */}
      <div className="relative h-28 overflow-hidden">
        <ImageWithFallback
          src={EVENT_IMG}
          alt="Boiler Room"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(11,13,23,0.55) 0%, rgba(11,13,23,0.1) 50%, rgba(11,13,23,0.55) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, transparent 0%, rgba(11,13,23,0.95) 100%)",
          }}
        />

        {/* LIVE pill */}
        <div
          className="absolute top-2.5 right-3 flex items-center gap-1 px-2 py-1 rounded-full border backdrop-blur-sm"
          style={{
            background: "rgba(59,130,246,0.2)",
            borderColor: "rgba(59,130,246,0.4)",
          }}
        >
          <Wifi className="w-2.5 h-2.5 text-blue-400" />
          <span className="text-blue-300 text-[9px] font-bold tracking-wider">LIVE</span>
        </div>
      </div>

      {/* Perforated divider */}
      <div className="relative flex items-center mx-4">
        <div className="flex-1 border-t border-dashed" style={{ borderColor: "rgba(255,255,255,0.1)" }} />
        <div
          className="w-3 h-3 rounded-full mx-2 flex-shrink-0"
          style={{ background: "#0B0D17", border: "1px solid rgba(255,255,255,0.1)" }}
        />
        <div className="flex-1 border-t border-dashed" style={{ borderColor: "rgba(255,255,255,0.1)" }} />
      </div>

      {/* Ticket body */}
      <div className="px-4 pt-2 pb-4">
        <div className="flex items-start justify-between mb-2.5">
          <div>
            <h4 className="text-white font-bold" style={{ fontSize: "15px" }}>
              Boiler Room Budapest
            </h4>
            <p className="text-gray-500 text-xs mt-0.5">Turbina Arts Center, Budapest</p>
          </div>
          <div
            className="flex-shrink-0 px-2.5 py-1 rounded-xl border"
            style={{
              background: "rgba(59,130,246,0.12)",
              borderColor: "rgba(59,130,246,0.3)",
            }}
          >
            <span className="text-blue-300 text-[10px] font-bold">Going ✓</span>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-gray-600" />
            <span className="text-gray-400 text-xs">Friday, Apr 18</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3 h-3 text-gray-600" />
            <span className="text-gray-400 text-xs">340 going</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Ticket className="w-3 h-3 text-gray-600" />
            <span className="text-gray-400 text-xs">Free entry</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 3-dot options menu ─────────────────────────────────────── */
function OptionsMenu({ onClose }: { onClose: () => void }) {
  const items = ["Report Profile", "Block User", "Share Profile", "Unmatch"];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: -10 }}
      transition={{ type: "spring", stiffness: 320, damping: 25 }}
      className="absolute top-14 right-4 z-50 rounded-2xl border overflow-hidden backdrop-blur-2xl"
      style={{
        background: "rgba(18,22,40,0.95)",
        borderColor: "rgba(255,255,255,0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)",
        minWidth: "160px",
      }}
    >
      {items.map((item, i) => (
        <button
          key={item}
          onClick={onClose}
          className="w-full px-4 py-3 text-left text-sm transition-colors flex items-center gap-3"
          style={{
            color: item === "Report Profile" || item === "Block User" ? "#f87171" : "rgba(255,255,255,0.75)",
            borderBottom: i < items.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
          }}
        >
          {item}
        </button>
      ))}
    </motion.div>
  );
}

/* ── Main component ─────────────────────────────────────────── */
export function ExpandedProfileScreen() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [liked, setLiked] = useState<null | "pass" | "like" | "super">(null);

  const handleAction = (action: "pass" | "like" | "super") => {
    setLiked(action);
    setTimeout(() => navigate(-1), 600);
  };

  return (
    <div className="h-full flex flex-col relative">
      {/* ── Overlay for menu close ── */}
      {menuOpen && (
        <div className="absolute inset-0 z-40" onClick={() => setMenuOpen(false)} />
      )}

      {/* ── SCROLLABLE CONTENT ── */}
      <div
        className="flex-1 min-h-0 overflow-y-auto"
        style={{ scrollbarWidth: "none" } as React.CSSProperties}
      >
        {/* ── HERO SECTION ── */}
        <div className="relative" style={{ height: "520px" }}>
          {/* Portrait image */}
          <ImageWithFallback
            src={HERO}
            alt="Citra"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Top dark vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(11,13,23,0.55) 0%, transparent 28%, transparent 50%, rgba(11,13,23,0.6) 72%, rgba(11,13,23,0.98) 100%)",
            }}
          />

          {/* ── TOP CONTROLS ── */}
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-5 z-10">
            <motion.button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-2xl flex items-center justify-center border backdrop-blur-xl"
              style={{
                background: "rgba(0,0,0,0.35)",
                borderColor: "rgba(255,255,255,0.15)",
              }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </motion.button>

            <motion.button
              onClick={() => setMenuOpen((v) => !v)}
              className="w-10 h-10 rounded-2xl flex items-center justify-center border backdrop-blur-xl"
              style={{
                background: "rgba(0,0,0,0.35)",
                borderColor: "rgba(255,255,255,0.15)",
              }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <MoreHorizontal className="w-5 h-5 text-white" />
            </motion.button>
          </div>

          {/* ── NAME / AGE / LOCATION ── */}
          <div className="absolute bottom-14 left-0 right-0 px-5 z-10">
            <div className="flex items-center gap-2.5 mb-1">
              <h1
                className="text-white drop-shadow-2xl"
                style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-0.5px" }}
              >
                Citra, 23
              </h1>
              {/* Verified */}
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #2563eb, #60a5fa)",
                  boxShadow: "0 0 14px rgba(59,130,246,0.7), 0 0 28px rgba(59,130,246,0.3)",
                }}
              >
                <span className="text-white text-xs font-black">✓</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-300 text-sm">2.5 km away</span>
              <span className="text-gray-600 mx-1">·</span>
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: "#22c55e", boxShadow: "0 0 6px rgba(34,197,94,0.9)" }}
              />
              <span className="text-green-400 text-sm">Online now</span>
            </div>
          </div>

          {/* ── FLOATING ACTION BAR ── (overlapping hero bottom) */}
          <div
            className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-6 pb-0 z-20"
            style={{ transform: "translateY(40px)" }}
          >
            {/* Pass */}
            <motion.button
              onClick={() => handleAction("pass")}
              className="w-16 h-16 rounded-full flex items-center justify-center border backdrop-blur-xl"
              style={{
                background:
                  liked === "pass"
                    ? "rgba(239,68,68,0.4)"
                    : "rgba(239,68,68,0.12)",
                borderColor: "rgba(239,68,68,0.45)",
                boxShadow:
                  "0 0 24px rgba(239,68,68,0.45), 0 0 48px rgba(239,68,68,0.15), inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-7 h-7 text-red-400" strokeWidth={2.5} />
            </motion.button>

            {/* Super Like */}
            <motion.button
              onClick={() => handleAction("super")}
              className="w-12 h-12 rounded-full flex items-center justify-center border backdrop-blur-xl"
              style={{
                background:
                  liked === "super"
                    ? "rgba(168,85,247,0.5)"
                    : "rgba(168,85,247,0.15)",
                borderColor: "rgba(168,85,247,0.5)",
                boxShadow:
                  "0 0 20px rgba(168,85,247,0.5), 0 0 40px rgba(168,85,247,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
            >
              <Star className="w-5 h-5 text-purple-300" fill={liked === "super" ? "#c084fc" : "none"} strokeWidth={2} />
            </motion.button>

            {/* Like */}
            <motion.button
              onClick={() => handleAction("like")}
              className="w-16 h-16 rounded-full flex items-center justify-center border backdrop-blur-xl"
              style={{
                background:
                  liked === "like"
                    ? "rgba(34,197,94,0.4)"
                    : "rgba(34,197,94,0.12)",
                borderColor: "rgba(34,197,94,0.45)",
                boxShadow:
                  "0 0 24px rgba(34,197,94,0.5), 0 0 48px rgba(34,197,94,0.18), inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart
                className="w-7 h-7 text-green-400"
                fill={liked === "like" ? "#4ade80" : "none"}
                strokeWidth={2.5}
              />
            </motion.button>
          </div>
        </div>

        {/* ── DETAILS SECTION ── */}
        <div className="px-5 pt-14 pb-8">

          {/* About Me */}
          <section className="mb-6">
            <h3
              className="text-white font-bold mb-2.5"
              style={{ fontSize: "16px", letterSpacing: "-0.2px" }}
            >
              About Me
            </h3>
            <p
              className="leading-relaxed"
              style={{ color: "rgba(255,255,255,0.5)", fontSize: "13.5px" }}
            >
              Chasing the 4AM feeling in basements, warehouses & rooftops. 
              Into deep kicks, sharp hi-hats, and cold drinks. If you know 
              Boiler Room, you already know me. Always down to discover new 
              sounds, new cities, and new people who dance with their eyes closed. 🖤
            </p>
          </section>

          {/* My Vibe */}
          <section className="mb-6">
            <h3
              className="text-white font-bold mb-3"
              style={{ fontSize: "16px", letterSpacing: "-0.2px" }}
            >
              My Vibe
            </h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => {
                const style = tagStyles[tag.glow ? tag.color : "none"];
                return (
                  <motion.span
                    key={tag.label}
                    className="px-3 py-1.5 rounded-full border text-xs font-medium cursor-default"
                    style={{
                      background: style.bg,
                      borderColor: style.border,
                      color: style.text,
                      boxShadow: style.shadow,
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {tag.label}
                  </motion.span>
                );
              })}
            </div>
          </section>

          {/* Spotify Anthem */}
          <section className="mb-6">
            <h3
              className="text-white font-bold mb-3 flex items-center gap-2"
              style={{ fontSize: "16px", letterSpacing: "-0.2px" }}
            >
              <span>Spotify Anthem</span>
              <span className="text-xs font-normal text-gray-600">— Citra's vibe rn</span>
            </h3>
            <SpotifyCard />
          </section>

          {/* Upcoming Events */}
          <section className="mb-6">
            <h3
              className="text-white font-bold mb-3 flex items-center gap-2"
              style={{ fontSize: "16px", letterSpacing: "-0.2px" }}
            >
              Going to...
              <div
                className="px-2 py-0.5 rounded-full border"
                style={{
                  background: "rgba(59,130,246,0.1)",
                  borderColor: "rgba(59,130,246,0.25)",
                }}
              >
                <span className="text-blue-400 text-[10px] font-semibold">1 event</span>
              </div>
            </h3>
            <EventTicketCard />
          </section>

          {/* More photos */}
          <section className="mb-4">
            <h3
              className="text-white font-bold mb-3"
              style={{ fontSize: "16px", letterSpacing: "-0.2px" }}
            >
              More Photos
            </h3>
            <div className="grid grid-cols-3 gap-2.5">
              {[PHOTO_1, PHOTO_2, PHOTO_3].map((src, i) => (
                <motion.div
                  key={i}
                  className="overflow-hidden border"
                  style={{
                    height: "110px",
                    borderRadius: "20px",
                    borderColor: "rgba(255,255,255,0.08)",
                  }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <ImageWithFallback
                    src={src}
                    alt={`Photo ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* ── OPTIONS MENU (absolute overlay) ── */}
      <AnimatePresence>
        {menuOpen && <OptionsMenu onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>

      {/* ── SWIPE FLASH OVERLAY ── */}
      <AnimatePresence>
        {liked && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-30"
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            style={{
              background:
                liked === "like"
                  ? "radial-gradient(ellipse at 75% 40%, rgba(34,197,94,0.35) 0%, transparent 65%)"
                  : liked === "pass"
                  ? "radial-gradient(ellipse at 25% 40%, rgba(239,68,68,0.35) 0%, transparent 65%)"
                  : "radial-gradient(ellipse at 50% 40%, rgba(168,85,247,0.45) 0%, transparent 65%)",
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
