import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import { Home, Search, Zap, MessageCircle, User } from "lucide-react";

const tabs = [
  { id: "home", path: "/", icon: Home, label: "Home" },
  { id: "search", path: "/search", icon: Search, label: "Search" },
  { id: "match", path: "/swipe", icon: Zap, label: "Match", isMain: true },
  { id: "messages", path: "/messages", icon: MessageCircle, label: "Chat" },
  { id: "profile", path: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => {
    if (path === "/") return currentPath === "/";
    // Messages tab stays active on /matches too
    if (path === "/messages") return currentPath === "/messages" || currentPath === "/matches";
    // Profile tab stays active on /profile-view too
    if (path === "/profile") return currentPath === "/profile" || currentPath === "/profile-view";
    return currentPath.startsWith(path);
  };

  return (
    <div className="flex-shrink-0 mx-4 mb-5">
      <div
        className="flex items-center justify-between px-3 py-2.5 rounded-3xl border backdrop-blur-2xl"
        style={{
          background: "rgba(13,16,32,0.85)",
          borderColor: "rgba(255,255,255,0.08)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {tabs.map((tab) => {
          const active = isActive(tab.path);

          if (tab.isMain) {
            return (
              <motion.button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className="flex items-center gap-1.5 px-5 py-2 rounded-full border"
                style={{
                  background: active ? "rgba(59,130,246,0.22)" : "rgba(59,130,246,0.1)",
                  borderColor: active ? "rgba(59,130,246,0.55)" : "rgba(59,130,246,0.22)",
                  boxShadow: active
                    ? "0 0 18px rgba(59,130,246,0.55), 0 0 36px rgba(59,130,246,0.18)"
                    : "0 0 10px rgba(59,130,246,0.18)",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Zap
                  className="w-3.5 h-3.5"
                  style={{ color: "#93c5fd" }}
                  fill={active ? "#93c5fd" : "none"}
                />
                <span
                  className="text-xs font-bold tracking-widest uppercase"
                  style={{ color: "#93c5fd" }}
                >
                  Match
                </span>
              </motion.button>
            );
          }

          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className="w-9 h-9 flex items-center justify-center rounded-full"
              style={{
                background: active ? "rgba(59,130,246,0.15)" : "transparent",
                boxShadow: active ? "0 0 12px rgba(59,130,246,0.3)" : "none",
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon
                className="w-5 h-5"
                style={{ color: active ? "#60a5fa" : "rgba(255,255,255,0.3)" }}
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}