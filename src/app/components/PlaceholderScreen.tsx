import { useLocation } from "react-router";
import { Search, MessageCircle, User } from "lucide-react";

const screenMeta: Record<string, { icon: React.ElementType; label: string; color: string }> = {
  "/search": { icon: Search, label: "Discover", color: "#3b82f6" },
  "/messages": { icon: MessageCircle, label: "Messages", color: "#8b5cf6" },
  "/profile": { icon: User, label: "Profile", color: "#10b981" },
};

export function PlaceholderScreen() {
  const { pathname } = useLocation();
  const meta = screenMeta[pathname] ?? { icon: Search, label: "Coming Soon", color: "#3b82f6" };
  const Icon = meta.icon;

  return (
    <div className="h-full flex flex-col items-center justify-center gap-5 px-8">
      <div
        className="w-20 h-20 rounded-3xl flex items-center justify-center border"
        style={{
          background: `${meta.color}18`,
          borderColor: `${meta.color}30`,
          boxShadow: `0 0 30px ${meta.color}25`,
        }}
      >
        <Icon className="w-8 h-8" style={{ color: meta.color }} />
      </div>
      <div className="text-center">
        <h2 className="text-white font-bold mb-1" style={{ fontSize: "20px" }}>
          {meta.label}
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed">
          This screen is coming soon.{"\n"}Stay tuned for the next update!
        </p>
      </div>
      <div
        className="flex items-center gap-2 px-4 py-2 rounded-full border"
        style={{
          background: `${meta.color}12`,
          borderColor: `${meta.color}28`,
        }}
      >
        <div
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ background: meta.color }}
        />
        <span className="text-xs font-medium" style={{ color: meta.color }}>
          In development
        </span>
      </div>
    </div>
  );
}
