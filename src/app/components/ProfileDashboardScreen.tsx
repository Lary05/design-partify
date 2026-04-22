import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Settings,
  SlidersHorizontal,
  Pencil,
  Eye,
  Crown,
  ChevronRight,
  Shield,
  Music2,
  Tag,
  Zap,
  Heart,
  Star,
  MapPin,
  Bell,
  ToggleLeft,
  ToggleRight,
  X,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const RAMA_AVATAR =
  "https://images.unsplash.com/photo-1769142899668-5816cf1d920a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMGF2YXRhciUyMHByb2ZpbGUlMjBwaG90b3xlbnwxfHx8fDE3NzYyOTI0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080";

/* ── Progress Ring ───────────────────────────────────────────── */
function ProgressRing({
  percent,
  radius = 52,
  stroke = 3.5,
}: {
  percent: number;
  radius?: number;
  stroke?: number;
}) {
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percent / 100);
  const size = (radius + stroke + 4) * 2;

  return (
    <svg
      width={size}
      height={size}
      className="absolute inset-0"
      style={{ transform: "rotate(-90deg)" }}
    >
      <defs>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <filter id="ringGlow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Track */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.07)"
        strokeWidth={stroke}
      />
      {/* Progress */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="url(#ringGrad)"
        strokeWidth={stroke}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        filter="url(#ringGlow)"
      />
    </svg>
  );
}

/* ── Stat pill ───────────────────────────────────────────────── */
function StatPill({
  icon: Icon,
  value,
  label,
  color,
}: {
  icon: typeof Heart;
  value: string;
  label: string;
  color: string;
}) {
  return (
    <div
      className="flex-1 flex flex-col items-center gap-1 py-3 rounded-2xl border backdrop-blur-xl"
      style={{
        background: "rgba(255,255,255,0.03)",
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <Icon className="w-4 h-4" style={{ color }} />
      <span className="text-white text-base font-bold">{value}</span>
      <span className="text-gray-600 text-[10px] font-medium tracking-wide uppercase">{label}</span>
    </div>
  );
}

/* ── Settings Drawer ──────────────────────────────────────────── */
function SettingsDrawer({ onClose }: { onClose: () => void }) {
  const [notifications, setNotifications] = useState(true);
  const [hideStatus, setHideStatus] = useState(false);
  const [discoverable, setDiscoverable] = useState(true);

  const Toggle = ({
    value,
    onChange,
  }: {
    value: boolean;
    onChange: () => void;
  }) => (
    <button onClick={onChange}>
      {value ? (
        <ToggleRight className="w-7 h-7 text-blue-400" />
      ) : (
        <ToggleLeft className="w-7 h-7 text-gray-600" />
      )}
    </button>
  );

  const items = [
    {
      label: "Push Notifications",
      desc: "Matches, messages, events",
      value: notifications,
      toggle: () => setNotifications((v) => !v),
    },
    {
      label: "Hide Active Status",
      desc: "Others won't see you online",
      value: hideStatus,
      toggle: () => setHideStatus((v) => !v),
    },
    {
      label: "Discoverable",
      desc: "Appear in other users' feeds",
      value: discoverable,
      toggle: () => setDiscoverable((v) => !v),
    },
  ];

  return (
    <motion.div
      className="absolute inset-0 z-50 flex flex-col"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      style={{ background: "#0B0D17" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-7 pb-4 flex-shrink-0">
        <h2 className="text-white font-bold" style={{ fontSize: "22px" }}>
          Settings
        </h2>
        <motion.button
          onClick={onClose}
          className="w-9 h-9 rounded-2xl flex items-center justify-center border"
          style={{
            background: "rgba(255,255,255,0.05)",
            borderColor: "rgba(255,255,255,0.09)",
          }}
          whileTap={{ scale: 0.9 }}
        >
          <X className="w-4 h-4 text-gray-400" />
        </motion.button>
      </div>

      <div
        className="flex-1 overflow-y-auto px-4 pb-6"
        style={{ scrollbarWidth: "none" } as React.CSSProperties}
      >
        {/* Toggles */}
        <div
          className="rounded-3xl border overflow-hidden mb-4"
          style={{
            background: "rgba(255,255,255,0.03)",
            borderColor: "rgba(255,255,255,0.07)",
          }}
        >
          {items.map((item, i) => (
            <div
              key={item.label}
              className="flex items-center justify-between px-4 py-3.5"
              style={{
                borderBottom:
                  i < items.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
              }}
            >
              <div>
                <p className="text-white text-sm font-medium">{item.label}</p>
                <p className="text-gray-600 text-xs mt-0.5">{item.desc}</p>
              </div>
              <Toggle value={item.value} onChange={item.toggle} />
            </div>
          ))}
        </div>

        {/* Other settings */}
        {["Account & Security", "Blocked Users", "Delete Account"].map((label, i) => (
          <div
            key={label}
            className="flex items-center justify-between px-4 py-3.5 rounded-2xl border mb-2.5"
            style={{
              background: "rgba(255,255,255,0.03)",
              borderColor: "rgba(255,255,255,0.07)",
              color: label === "Delete Account" ? "#f87171" : "rgba(255,255,255,0.75)",
            }}
          >
            <span className="text-sm font-medium">{label}</span>
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </div>
        ))}

        <div className="mt-6 text-center">
          <p className="text-gray-700 text-xs">PartyFinder v2.4.1</p>
          <p className="text-gray-700 text-[10px] mt-1">Made with ♥ for night owls</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ── List Item ───────────────────────────────────────────────── */
function ListItem({
  icon: Icon,
  iconColor,
  iconBg,
  label,
  right,
  glow,
  onClick,
}: {
  icon: typeof Tag;
  iconColor: string;
  iconBg: string;
  label: string;
  right: React.ReactNode;
  glow?: string;
  onClick?: () => void;
}) {
  return (
    <motion.div
      onClick={onClick}
      className="flex items-center gap-3.5 px-4 py-3.5 rounded-3xl border cursor-pointer"
      style={{
        background: "rgba(255,255,255,0.03)",
        borderColor: glow ? glow : "rgba(255,255,255,0.07)",
        boxShadow: glow ? `0 0 16px ${glow}40` : "none",
      }}
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
    >
      <div
        className="w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0"
        style={{ background: iconBg }}
      >
        <Icon className="w-4 h-4" style={{ color: iconColor }} />
      </div>
      <span className="flex-1 text-white text-sm font-medium">{label}</span>
      {right}
    </motion.div>
  );
}

/* ── Main Component ──────────────────────────────────────────── */
export function ProfileDashboardScreen() {
  const [showSettings, setShowSettings] = useState(false);
  const completeness = 85;

  const vibeTagColors = [
    { label: "Techno", color: "#c084fc" },
    { label: "Night Owl", color: "#60a5fa" },
    { label: "Raves", color: "#a78bfa" },
  ];

  return (
    <div className="h-full relative flex flex-col">
      {/* ── SCROLLABLE BODY ── */}
      <div
        className="flex-1 min-h-0 overflow-y-auto px-4 pt-7 pb-4"
        style={{ scrollbarWidth: "none" } as React.CSSProperties}
      >
        {/* ── TOP ROW: title + gear ── */}
        <div className="flex items-center justify-between mb-5">
          <h1
            className="text-white"
            style={{ fontSize: "24px", fontWeight: 800, letterSpacing: "-0.5px" }}
          >
            My Profile
          </h1>
          <div className="flex items-center gap-2">
            <motion.button
              className="w-9 h-9 rounded-2xl flex items-center justify-center border backdrop-blur-xl"
              style={{
                background: "rgba(255,255,255,0.05)",
                borderColor: "rgba(255,255,255,0.09)",
              }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <Bell className="w-4 h-4 text-gray-400" />
            </motion.button>
            <motion.button
              onClick={() => setShowSettings(true)}
              className="w-9 h-9 rounded-2xl flex items-center justify-center border backdrop-blur-xl"
              style={{
                background: "rgba(255,255,255,0.05)",
                borderColor: "rgba(255,255,255,0.09)",
              }}
              whileHover={{ scale: 1.08, rotate: 30 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Settings className="w-4 h-4 text-gray-400" />
            </motion.button>
          </div>
        </div>

        {/* ── AVATAR + PROGRESS RING ── */}
        <div className="flex flex-col items-center mb-5">
          {/* Ring wrapper */}
          <div className="relative flex items-center justify-center mb-3" style={{ width: 120, height: 120 }}>
            <ProgressRing percent={completeness} radius={52} stroke={3.5} />

            {/* Avatar */}
            <div
              className="w-[104px] h-[104px] rounded-full overflow-hidden relative z-10"
              style={{
                border: "3px solid rgba(255,255,255,0.08)",
                boxShadow:
                  "0 0 30px rgba(59,130,246,0.25), 0 0 60px rgba(139,92,246,0.12)",
              }}
            >
              <ImageWithFallback
                src={RAMA_AVATAR}
                alt="Rama"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Completeness badge */}
            <div
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 px-2 py-0.5 rounded-full border backdrop-blur-sm"
              style={{
                background: "rgba(11,13,23,0.9)",
                borderColor: "rgba(245,158,11,0.45)",
                boxShadow: "0 0 10px rgba(245,158,11,0.3)",
                whiteSpace: "nowrap",
              }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#f59e0b", boxShadow: "0 0 5px rgba(245,158,11,0.9)" }}
              />
              <span className="text-amber-400 text-[9px] font-bold">{completeness}% Complete</span>
            </div>
          </div>

          {/* Name + handle */}
          <h2
            className="text-white"
            style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.4px" }}
          >
            Rama, 24
          </h2>
          <p className="text-gray-600 text-sm mt-0.5">@rama.beats</p>
          <div className="flex items-center gap-1.5 mt-1.5">
            <MapPin className="w-3 h-3 text-blue-400" />
            <span className="text-gray-500 text-xs">Bandung, Indonesia</span>
          </div>
        </div>

        {/* ── STATS ROW ── */}
        <div className="flex gap-2.5 mb-4">
          <StatPill icon={Heart} value="142" label="Likes" color="#f87171" />
          <StatPill icon={Zap} value="38" label="Matches" color="#60a5fa" />
          <StatPill icon={Star} value="7" label="Super Likes" color="#c084fc" />
        </div>

        {/* ── PRIMARY ACTION ROW ── */}
        <div className="flex gap-3 mb-4">
          {/* Settings */}
          <motion.button
            className="flex-1 flex flex-col items-center gap-2 py-3.5 rounded-3xl border backdrop-blur-xl"
            style={{
              background: "rgba(255,255,255,0.04)",
              borderColor: "rgba(255,255,255,0.09)",
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
          >
            <SlidersHorizontal className="w-5 h-5 text-gray-400" />
            <span className="text-gray-400 text-xs font-medium">Settings</span>
          </motion.button>

          {/* Edit Profile — PROMINENT */}
          <motion.button
            className="flex-[1.6] flex flex-col items-center gap-2 py-3.5 rounded-3xl border backdrop-blur-xl"
            style={{
              background: "linear-gradient(135deg, rgba(59,130,246,0.18) 0%, rgba(139,92,246,0.18) 100%)",
              borderColor: "rgba(99,102,241,0.4)",
              boxShadow:
                "0 0 24px rgba(99,102,241,0.25), 0 0 48px rgba(59,130,246,0.1), inset 0 1px 0 rgba(255,255,255,0.07)",
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                boxShadow: "0 0 14px rgba(59,130,246,0.5)",
              }}
            >
              <Pencil className="w-4 h-4 text-white" />
            </div>
            <span className="text-blue-300 text-xs font-bold">Edit Profile</span>
          </motion.button>

          {/* Preview */}
          <motion.button
            className="flex-1 flex flex-col items-center gap-2 py-3.5 rounded-3xl border backdrop-blur-xl"
            style={{
              background: "rgba(255,255,255,0.04)",
              borderColor: "rgba(255,255,255,0.09)",
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
          >
            <Eye className="w-5 h-5 text-gray-400" />
            <span className="text-gray-400 text-xs font-medium">Preview</span>
          </motion.button>
        </div>

        {/* ── PREMIUM UPSELL CARD ── */}
        <div
          className="relative overflow-hidden rounded-3xl border mb-4 px-4 py-4"
          style={{
            background:
              "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(168,85,247,0.1) 50%, rgba(59,130,246,0.08) 100%)",
            borderColor: "rgba(245,158,11,0.35)",
            boxShadow:
              "0 0 32px rgba(245,158,11,0.15), 0 0 64px rgba(168,85,247,0.1), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          {/* Background orbs */}
          <div
            className="absolute -top-6 -right-6 pointer-events-none"
            style={{
              width: "100px",
              height: "100px",
              background: "radial-gradient(circle, rgba(245,158,11,0.2) 0%, transparent 70%)",
              borderRadius: "50%",
            }}
          />
          <div
            className="absolute -bottom-4 right-24 pointer-events-none"
            style={{
              width: "80px",
              height: "80px",
              background: "radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 70%)",
              borderRadius: "50%",
            }}
          />

          <div className="flex items-center justify-between relative">
            <div className="flex items-start gap-3">
              {/* Crown icon */}
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 border"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(245,158,11,0.25), rgba(168,85,247,0.2))",
                  borderColor: "rgba(245,158,11,0.4)",
                  boxShadow: "0 0 16px rgba(245,158,11,0.3)",
                }}
              >
                <Crown className="w-5 h-5 text-amber-400" />
              </div>

              <div>
                <p className="text-white font-bold" style={{ fontSize: "14px" }}>
                  Get PartyFinder PRO ✨
                </p>
                <p className="text-gray-400 text-xs mt-0.5 leading-relaxed" style={{ maxWidth: "180px" }}>
                  See who liked you, unlimited swipes & hide active status.
                </p>
              </div>
            </div>
          </div>

          {/* Upgrade button */}
          <motion.button
            className="mt-3.5 w-full flex items-center justify-center gap-2 py-3 rounded-2xl border font-bold text-sm"
            style={{
              background:
                "linear-gradient(135deg, rgba(245,158,11,0.25) 0%, rgba(168,85,247,0.25) 100%)",
              borderColor: "rgba(245,158,11,0.45)",
              color: "#fde68a",
              boxShadow:
                "0 0 20px rgba(245,158,11,0.2), inset 0 1px 0 rgba(255,255,255,0.08)",
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <Crown className="w-4 h-4 text-amber-400" />
            Upgrade Now — $9.99/mo
          </motion.button>
        </div>

        {/* ── QUICK EDIT LIST ── */}
        <div className="flex flex-col gap-2.5 mb-3">
          <p className="text-gray-600 text-xs font-medium uppercase tracking-wider px-1 mb-0.5">
            Quick Edit
          </p>

          {/* My Vibe Tags */}
          <ListItem
            icon={Tag}
            iconColor="#c084fc"
            iconBg="rgba(192,132,252,0.15)"
            label="My Vibe Tags"
            right={
              <div className="flex items-center gap-1.5">
                {vibeTagColors.map((t) => (
                  <span
                    key={t.label}
                    className="px-2 py-0.5 rounded-full text-[9px] font-semibold border"
                    style={{
                      color: t.color,
                      borderColor: `${t.color}50`,
                      background: `${t.color}15`,
                    }}
                  >
                    {t.label}
                  </span>
                ))}
                <ChevronRight className="w-4 h-4 text-gray-700 ml-0.5" />
              </div>
            }
          />

          {/* Spotify Anthem */}
          <ListItem
            icon={Music2}
            iconColor="#1DB954"
            iconBg="rgba(29,185,84,0.12)"
            label="Spotify Anthem"
            right={
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-gray-400 text-[10px] font-medium leading-tight">Closer</p>
                  <p className="text-gray-600 text-[9px] leading-tight">NIN</p>
                </div>
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "#1DB954" }}
                >
                  <Music2 className="w-2.5 h-2.5 text-black" />
                </div>
                <ChevronRight className="w-4 h-4 text-gray-700" />
              </div>
            }
            glow="rgba(29,185,84,0.25)"
          />

          {/* Safety & Privacy */}
          <ListItem
            icon={Shield}
            iconColor="#60a5fa"
            iconBg="rgba(96,165,250,0.12)"
            label="Safety & Privacy"
            right={
              <div className="flex items-center gap-1.5">
                <div
                  className="px-2 py-0.5 rounded-full border"
                  style={{
                    background: "rgba(34,197,94,0.1)",
                    borderColor: "rgba(34,197,94,0.3)",
                  }}
                >
                  <span className="text-green-400 text-[9px] font-semibold">Secure</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-700" />
              </div>
            }
          />

          {/* Notifications */}
          <ListItem
            icon={Bell}
            iconColor="#f59e0b"
            iconBg="rgba(245,158,11,0.12)"
            label="Notifications"
            right={
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "#f59e0b", boxShadow: "0 0 6px rgba(245,158,11,0.8)" }}
                />
                <span className="text-amber-400 text-[10px] font-medium">3 new</span>
                <ChevronRight className="w-4 h-4 text-gray-700" />
              </div>
            }
          />
        </div>

        {/* ── LOG OUT ── */}
        <motion.button
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-3xl border mt-1"
          style={{
            background: "rgba(239,68,68,0.06)",
            borderColor: "rgba(239,68,68,0.2)",
            color: "rgba(248,113,113,0.85)",
          }}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
        >
          <X className="w-4 h-4" />
          <span className="text-sm font-semibold">Log Out</span>
        </motion.button>

        <div className="h-3" />
      </div>

      {/* ── SETTINGS DRAWER OVERLAY ── */}
      <AnimatePresence>
        {showSettings && (
          <SettingsDrawer onClose={() => setShowSettings(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
