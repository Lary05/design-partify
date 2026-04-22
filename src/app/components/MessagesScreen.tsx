import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Search, Sparkles, Check, CheckCheck, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const A1 = "https://images.unsplash.com/photo-1762324858811-6b63afd48a87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFzaWFuJTIwd29tYW4lMjBwb3J0cmFpdCUyMGZhc2hpb24lMjBkYXJrJTIwYWVzdGhldGljfGVufDF8fHx8MTc3NjU1NjA3MHww&ixlib=rb-4.1.0&q=80&w=1080";
const A2 = "https://images.unsplash.com/photo-1760050516416-5013f983b941?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHVyYmFuJTIwc3RyZWV0d2VhciUyMHBvcnRyYWl0JTIwY29uZmlkZW50fGVufDF8fHx8MTc3NjU1NjA3MHww&ixlib=rb-4.1.0&q=80&w=1080";
const A3 = "https://images.unsplash.com/photo-1769650795757-c901425aefbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGN1cmx5JTIwaGFpciUyMHBvcnRyYWl0JTIwc3R1ZGlvJTIwZGFyayUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzc2NTU2MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080";
const A4 = "https://images.unsplash.com/photo-1702579454530-a121c1742c15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwbXVzaWNpYW4lMjBjcmVhdGl2ZSUyMHBvcnRyYWl0JTIwbmlnaHR8ZW58MXx8fHwxNzc2NTU2MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080";
const A5 = "https://images.unsplash.com/photo-1587526345205-4c9ee20d1073?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3aXRoJTIwZ2xhc3NlcyUyMGNyZWF0aXZlJTIwcG9ydHJhaXQlMjBkYXJrJTIwbW9vZHl8ZW58MXx8fHwxNzc2NTU2MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080";
const A6 = "https://images.unsplash.com/photo-1768845431912-a5b1861767af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJvbGQlMjBtYWtldXAlMjBlZGl0b3JpYWwlMjBkYXJrJTIwZmFzaGlvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjU1NjA3NHww&ixlib=rb-4.1.0&q=80&w=1080";

const chats = [
  {
    id: 1,
    name: "Citra",
    handle: "@citra_techno",
    avatar: A1,
    lastMessage: "omg the lineup is insane 🔥 you going?",
    time: "2m",
    unread: 3,
    online: true,
    read: false,
  },
  {
    id: 2,
    name: "Rafi",
    handle: "@rafi.wav",
    avatar: A2,
    lastMessage: "Saved you a spot near the stage 👀",
    time: "14m",
    unread: 1,
    online: true,
    read: false,
  },
  {
    id: 3,
    name: "Mira",
    handle: "@mira_loops",
    avatar: A3,
    lastMessage: "haha yes let's go early this time",
    time: "1h",
    unread: 0,
    online: false,
    read: true,
  },
  {
    id: 4,
    name: "Luna",
    handle: "@luna.soundscape",
    avatar: A4,
    lastMessage: "That set was unreal — found new fav DJ",
    time: "3h",
    unread: 0,
    online: true,
    read: true,
  },
  {
    id: 5,
    name: "Bram",
    handle: "@bram_studiocraft",
    avatar: A5,
    lastMessage: "You: sent you the ticket link 🎟",
    time: "Yesterday",
    unread: 0,
    online: false,
    read: true,
  },
  {
    id: 6,
    name: "Defina",
    handle: "@defina.noire",
    avatar: A6,
    lastMessage: "Can't wait!! Counting down the days 💜",
    time: "Yesterday",
    unread: 0,
    online: false,
    read: true,
  },
];

export function MessagesScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeChat, setActiveChat] = useState<number | null>(null);

  const filtered = chats.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.handle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      {/* ── HEADER ── */}
      <div className="flex-shrink-0 px-5 pt-7 pb-3">
        <div className="flex items-center justify-between mb-5">
          <h1
            className="text-white"
            style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px" }}
          >
            Messages
          </h1>
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border backdrop-blur-md"
            style={{
              background: "rgba(59,130,246,0.1)",
              borderColor: "rgba(59,130,246,0.25)",
            }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#3b82f6", boxShadow: "0 0 6px rgba(59,130,246,0.9)" }}
            />
            <span className="text-blue-300 text-xs font-medium">
              {chats.filter((c) => c.online).length} online
            </span>
          </div>
        </div>

        {/* Search bar */}
        <div
          className="flex items-center gap-3 rounded-2xl px-4 py-3 border backdrop-blur-xl mb-4"
          style={{
            background: "rgba(255,255,255,0.04)",
            borderColor: "rgba(255,255,255,0.08)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
        >
          <Search className="w-4 h-4 text-gray-600 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search by @username..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-white text-sm outline-none placeholder-gray-600"
          />
          {query && (
            <button onClick={() => setQuery("")} className="text-gray-600 text-xs">✕</button>
          )}
        </div>

        {/* View New Matches CTA */}
        <motion.button
          onClick={() => navigate("/matches")}
          className="w-full flex items-center justify-between rounded-3xl px-4 py-3.5 border backdrop-blur-xl overflow-hidden relative"
          style={{
            background: "linear-gradient(120deg, rgba(59,130,246,0.14) 0%, rgba(139,92,246,0.14) 100%)",
            borderColor: "rgba(139,92,246,0.35)",
            boxShadow:
              "0 0 24px rgba(139,92,246,0.2), 0 0 48px rgba(59,130,246,0.1), inset 0 1px 0 rgba(255,255,255,0.07)",
          }}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Shimmer orb */}
          <div
            className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{
              width: "80px",
              height: "80px",
              background: "radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)",
              borderRadius: "50%",
            }}
          />

          <div className="flex items-center gap-3 relative">
            <div
              className="w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 border"
              style={{
                background: "linear-gradient(135deg, rgba(59,130,246,0.3), rgba(139,92,246,0.3))",
                borderColor: "rgba(139,92,246,0.4)",
              }}
            >
              <Sparkles className="w-4 h-4 text-purple-300" />
            </div>
            <div className="text-left">
              <p className="text-white text-sm font-bold">View New Matches ✨</p>
              <p className="text-purple-300/70 text-[10px] mt-0.5">
                7 people liked your profile
              </p>
            </div>
          </div>

          <div className="relative flex items-center gap-1.5">
            {/* Mini avatar stack */}
            <div className="flex items-center">
              {[A1, A3, A4].map((src, i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full overflow-hidden border-2 border-[#0B0D17]"
                  style={{ marginLeft: i > 0 ? "-6px" : "0", zIndex: 3 - i }}
                >
                  <ImageWithFallback src={src} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <ChevronRight className="w-4 h-4 text-purple-400" />
          </div>
        </motion.button>
      </div>

      {/* ── CHAT LIST ── */}
      <div
        className="flex-1 overflow-y-auto px-4 pb-2"
        style={{ scrollbarWidth: "none" } as React.CSSProperties}
      >
        <p className="text-gray-600 text-xs font-medium uppercase tracking-wider mb-3 px-1">
          Recent Chats
        </p>

        <AnimatePresence>
          {filtered.map((chat, idx) => (
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ delay: idx * 0.04 }}
              onClick={() => setActiveChat(activeChat === chat.id ? null : chat.id)}
              className="flex items-center gap-3.5 rounded-3xl px-3.5 py-3 mb-2 border cursor-pointer transition-all"
              style={{
                background:
                  activeChat === chat.id
                    ? "rgba(59,130,246,0.1)"
                    : "rgba(255,255,255,0.03)",
                borderColor:
                  activeChat === chat.id
                    ? "rgba(59,130,246,0.28)"
                    : "rgba(255,255,255,0.06)",
                boxShadow:
                  activeChat === chat.id
                    ? "0 0 16px rgba(59,130,246,0.12)"
                    : "none",
              }}
            >
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div
                  className="w-12 h-12 rounded-full overflow-hidden"
                  style={{ border: "2px solid rgba(255,255,255,0.1)" }}
                >
                  <ImageWithFallback
                    src={chat.avatar}
                    alt={chat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {chat.online && (
                  <div
                    className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#0B0D17]"
                    style={{
                      background: "#22c55e",
                      boxShadow: "0 0 6px rgba(34,197,94,0.8)",
                    }}
                  />
                )}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5 mb-0.5">
                  <span className="text-white text-sm font-bold truncate">{chat.name}</span>
                  <span className="text-gray-600 text-[10px] truncate flex-shrink-0">
                    {chat.handle}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {chat.read && chat.lastMessage.startsWith("You:") && (
                    <CheckCheck className="w-3 h-3 text-blue-400 flex-shrink-0" />
                  )}
                  {chat.read && !chat.lastMessage.startsWith("You:") && !chat.unread && (
                    <Check className="w-3 h-3 text-gray-600 flex-shrink-0" />
                  )}
                  <p
                    className="text-xs truncate"
                    style={{
                      color: chat.unread > 0 ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.28)",
                      fontWeight: chat.unread > 0 ? 500 : 400,
                    }}
                  >
                    {chat.lastMessage}
                  </p>
                </div>
              </div>

              {/* Right side: time + badge */}
              <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                <span
                  className="text-[10px]"
                  style={{ color: chat.unread > 0 ? "#60a5fa" : "rgba(255,255,255,0.22)" }}
                >
                  {chat.time}
                </span>
                {chat.unread > 0 ? (
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center"
                    style={{
                      background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                      boxShadow: "0 0 8px rgba(59,130,246,0.6)",
                    }}
                  >
                    <span className="text-white text-[9px] font-bold">{chat.unread}</span>
                  </div>
                ) : (
                  <div className="w-5 h-5" />
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center border"
              style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}
            >
              <Search className="w-6 h-6 text-gray-600" />
            </div>
            <p className="text-gray-600 text-sm">No chats matching "{query}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
