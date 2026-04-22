import { useState } from "react";
import { motion } from "motion/react";
import {
  Music2,
  Users,
  MapPin,
  Clock,
  ChevronRight,
  Flame,
  Disc3,
  Star,
  CalendarDays,
} from "lucide-react";
import { PageHeader } from "./PageHeader";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const FEATURED_IMAGE =
  "https://images.unsplash.com/photo-1765738042644-a290f0a4a29f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwbmlnaHRjbHViJTIwREolMjBjcm93ZCUyMGNvbmNlcnQlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc3NjI5MzIxNnww&ixlib=rb-4.1.0&q=80&w=1080";

const TECHNO_IMAGE =
  "https://images.unsplash.com/photo-1732682940642-4f14719d20ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm8lMjByYXZlJTIwd2FyZWhvdXNlJTIwcGFydHklMjBldmVudCUyMG5pZ2h0fGVufDF8fHx8MTc3NjI5MzIxNnww&ixlib=rb-4.1.0&q=80&w=1080";

const AFTERPARTY_IMAGE =
  "https://images.unsplash.com/photo-1757705270650-60989682e229?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMG11c2ljJTIwYWZ0ZXJwYXJ0eSUyMHJvb2Z0b3AlMjBuaWdodCUyMGV2ZW50fGVufDF8fHx8MTc3NjI5MzIxNnww&ixlib=rb-4.1.0&q=80&w=1080";

const DJ_AVATAR =
  "https://images.unsplash.com/photo-1622631628339-58012229b743?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESiUyMHBvcnRyYWl0JTIweW91bmclMjBtYWxlJTIwbXVzaWMlMjBwcm9kdWNlciUyMHN0dWRpb3xlbnwxfHx8fDE3NzYyOTMyMTl8MA&ixlib=rb-4.1.0&q=80&w=1080";

const AVATAR_F =
  "https://images.unsplash.com/photo-1595289766724-d0ff644f7bbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwYXNpYW4lMjBwcm9maWxlJTIwYXZhdGFyJTIwc21hbGwlMjBwaG90b3xlbnwxfHx8fDE3NzYyOTMyMTl8MA&ixlib=rb-4.1.0&q=80&w=1080";

// Dates around April 15, 2026
const days = [
  { day: "Sun", date: 12, month: "Apr" },
  { day: "Mon", date: 13, month: "Apr" },
  { day: "Tue", date: 14, month: "Apr" },
  { day: "Wed", date: 15, month: "Apr" },
  { day: "Thu", date: 16, month: "Apr" },
  { day: "Fri", date: 17, month: "Apr" },
  { day: "Sat", date: 18, month: "Apr" },
  { day: "Sun", date: 19, month: "Apr" },
  { day: "Mon", date: 20, month: "Apr" },
];

const events = [
  {
    id: 1,
    name: "Boiler Room",
    subtitle: "Underground Techno Night",
    date: "Wed, 15 Apr",
    time: "22:00 – 05:00",
    location: "A5 Room, Bandung",
    genre: "Techno",
    genreColor: { bg: "rgba(251,146,60,0.15)", border: "rgba(251,146,60,0.4)", text: "#fb923c" },
    glow: "rgba(251,146,60,0.18)",
    image: TECHNO_IMAGE,
    djName: "DJ Kontain",
    going: 142,
    friends: 4,
    isLarge: true,
  },
  {
    id: 2,
    name: "Solar Afterparty",
    subtitle: "House & Deep Vibes",
    date: "Wed, 15 Apr",
    time: "02:00 – 07:00",
    location: "Rooftop 88, Bandung",
    genre: "House",
    genreColor: { bg: "rgba(59,130,246,0.15)", border: "rgba(59,130,246,0.4)", text: "#60a5fa" },
    glow: "rgba(59,130,246,0.18)",
    image: AFTERPARTY_IMAGE,
    djName: "Nadia Sol",
    going: 87,
    friends: 2,
    isLarge: false,
  },
];

const avatarGradients = [
  "linear-gradient(135deg, #3b82f6, #8b5cf6)",
  "linear-gradient(135deg, #ec4899, #f43f5e)",
  "linear-gradient(135deg, #10b981, #3b82f6)",
];

export function HomeScreen() {
  const [activeDay, setActiveDay] = useState(15);

  return (
    <div className="h-full flex flex-col">
      <PageHeader searchPlaceholder="Search events, artists, venues..." />

      {/* Scrollable content */}
      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
      >
        {/* ── FEATURED EVENT BANNER ── */}
        <div className="mx-4 mb-4">
          <div
            className="relative overflow-hidden border"
            style={{
              height: "192px",
              borderRadius: "24px",
              borderColor: "rgba(255,255,255,0.08)",
            }}
          >
            <ImageWithFallback
              src={FEATURED_IMAGE}
              alt="Warehouse Techno Party"
              className="w-full h-full object-cover"
            />
            {/* Dark gradient overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, #0B0D17 0%, rgba(11,13,23,0.7) 50%, rgba(11,13,23,0.15) 100%)",
              }}
            />

            {/* Tonight's Top Pick label */}
            <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Flame className="w-3 h-3 text-purple-400" />
                  <span
                    className="text-xs font-semibold tracking-wider uppercase"
                    style={{
                      color: "#c084fc",
                      textShadow: "0 0 12px rgba(192,132,252,0.6)",
                    }}
                  >
                    Tonight's Top Pick
                  </span>
                </div>
                <h2 className="text-white text-xl font-bold leading-tight drop-shadow-lg">
                  Warehouse Techno Party
                </h2>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-gray-400" />
                  <span className="text-gray-400 text-xs">Gudang Sarinah, Bandung</span>
                </div>
              </div>

              {/* Friends going cluster */}
              <div className="flex flex-col items-end gap-1">
                <div className="flex items-center">
                  {/* Avatar stack */}
                  {[AVATAR_F, null, null].map((src, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full overflow-hidden border-2 border-[#0B0D17] flex-shrink-0"
                      style={{ marginLeft: i > 0 ? "-8px" : "0", zIndex: 3 - i }}
                    >
                      {src ? (
                        <ImageWithFallback
                          src={src}
                          alt="friend"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center"
                          style={{ background: avatarGradients[i] }}
                        >
                          <span className="text-white text-[8px] font-bold">R</span>
                        </div>
                      )}
                    </div>
                  ))}
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center border-2 border-[#0B0D17] flex-shrink-0"
                    style={{ marginLeft: "-8px", background: "rgba(59,130,246,0.3)", zIndex: 0 }}
                  >
                    <span className="text-blue-300 text-[7px] font-bold">+4</span>
                  </div>
                </div>
                <span className="text-gray-400 text-[9px]">friends going</span>
              </div>
            </div>

            {/* LIVE pill top-right */}
            <div
              className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full border backdrop-blur-md"
              style={{
                background: "rgba(239,68,68,0.2)",
                borderColor: "rgba(239,68,68,0.4)",
                boxShadow: "0 0 10px rgba(239,68,68,0.3)",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              <span className="text-red-300 text-[9px] font-bold tracking-wider">TONIGHT</span>
            </div>
          </div>
        </div>

        {/* ── DATE SELECTOR ── */}
        <div className="mb-4">
          <div
            className="flex gap-2 px-4 overflow-x-auto"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
          >
            {days.map((d) => {
              const active = d.date === activeDay;
              return (
                <motion.button
                  key={d.date}
                  onClick={() => setActiveDay(d.date)}
                  className="flex-shrink-0 flex flex-col items-center px-3 py-2.5 rounded-2xl border transition-all"
                  style={{
                    background: active ? "#2563eb" : "rgba(255,255,255,0.04)",
                    borderColor: active ? "rgba(59,130,246,0.7)" : "rgba(255,255,255,0.08)",
                    boxShadow: active
                      ? "0 0 16px rgba(59,130,246,0.6), 0 0 32px rgba(59,130,246,0.2)"
                      : "none",
                    minWidth: "52px",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span
                    className="text-[10px] font-medium uppercase tracking-wider"
                    style={{ color: active ? "rgba(219,234,254,0.8)" : "rgba(255,255,255,0.35)" }}
                  >
                    {d.day}
                  </span>
                  <span
                    className="text-base font-bold mt-0.5"
                    style={{ color: active ? "#fff" : "rgba(255,255,255,0.7)" }}
                  >
                    {d.date}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* ── UPCOMING EVENTS ── */}
        <div className="mx-4 mb-6">
          {/* Section header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h3 className="text-white font-bold" style={{ fontSize: "17px" }}>
                Upcoming Events
              </h3>
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background: "#3b82f6",
                  boxShadow: "0 0 6px rgba(59,130,246,0.9), 0 0 12px rgba(59,130,246,0.5)",
                }}
              />
            </div>
            <button className="flex items-center gap-0.5 text-blue-400 text-xs font-medium">
              See all <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Event cards */}
          <div className="flex flex-col gap-3">
            {events.map((event) => (
              <motion.div
                key={event.id}
                className="relative overflow-hidden rounded-3xl border backdrop-blur-lg cursor-pointer"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  borderColor: "rgba(255,255,255,0.09)",
                  boxShadow: `0 0 20px ${event.glow}, inset 0 1px 0 rgba(255,255,255,0.05)`,
                }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {/* Card image strip */}
                <div
                  className="relative overflow-hidden"
                  style={{ height: event.isLarge ? "140px" : "110px" }}
                >
                  <ImageWithFallback
                    src={event.image}
                    alt={event.name}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(11,13,23,0.7) 100%)",
                    }}
                  />

                  {/* Genre tag */}
                  <div
                    className="absolute top-3 left-3 px-2.5 py-1 rounded-full border backdrop-blur-md"
                    style={{
                      background: event.genreColor.bg,
                      borderColor: event.genreColor.border,
                    }}
                  >
                    <span
                      className="text-[10px] font-bold tracking-wider uppercase"
                      style={{ color: event.genreColor.text }}
                    >
                      {event.genre}
                    </span>
                  </div>

                  {/* Friends going badge */}
                  <div
                    className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full border backdrop-blur-md"
                    style={{
                      background: "rgba(0,0,0,0.45)",
                      borderColor: "rgba(255,255,255,0.1)",
                    }}
                  >
                    <Users className="w-2.5 h-2.5 text-gray-300" />
                    <span className="text-gray-200 text-[9px] font-medium">
                      +{event.friends} friends
                    </span>
                  </div>

                  {/* DJ info overlay */}
                  <div className="absolute bottom-2.5 left-3 flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded-full overflow-hidden border"
                      style={{ borderColor: "rgba(255,255,255,0.2)" }}
                    >
                      <ImageWithFallback
                        src={DJ_AVATAR}
                        alt={event.djName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-white text-[10px] font-semibold drop-shadow-lg">
                      {event.djName}
                    </span>
                  </div>
                </div>

                {/* Card info */}
                <div className="px-4 py-3">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-white font-bold" style={{ fontSize: "15px" }}>
                        {event.name}
                      </h4>
                      <p className="text-gray-500 text-xs mt-0.5">{event.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-white/5 rounded-xl px-2.5 py-1.5 border border-white/8">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      <span className="text-white text-xs font-semibold">{event.going}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <CalendarDays className="w-3 h-3 text-gray-500" />
                      <span className="text-gray-400 text-xs">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <span className="text-gray-400 text-xs">{event.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-gray-500" />
                      <span className="text-gray-400 text-xs">{event.location}</span>
                    </div>
                  </div>

                  {/* RSVP button */}
                  <motion.button
                    className="mt-3 w-full py-2 rounded-2xl border text-sm font-semibold"
                    style={{
                      background: "rgba(59,130,246,0.12)",
                      borderColor: "rgba(59,130,246,0.3)",
                      color: "#93c5fd",
                      boxShadow: "0 0 12px rgba(59,130,246,0.15)",
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    I'm Going →
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom padding so content clears the nav */}
        <div className="h-2" />
      </div>
    </div>
  );
}
