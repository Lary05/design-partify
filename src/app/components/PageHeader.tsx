import { Bell, SlidersHorizontal, Search, MapPin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const RAMA_AVATAR =
  "https://images.unsplash.com/photo-1769142899668-5816cf1d920a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMGF2YXRhciUyMHByb2ZpbGUlMjBwaG90b3xlbnwxfHx8fDE3NzYyOTI0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080";

interface PageHeaderProps {
  searchPlaceholder?: string;
}

export function PageHeader({ searchPlaceholder = "Enter what you are looking for..." }: PageHeaderProps) {
  return (
    <>
      {/* Header */}
      <div
        className="flex-shrink-0 mx-4 mt-6 mb-2 rounded-3xl px-4 py-3 border backdrop-blur-xl"
        style={{
          background: "rgba(255,255,255,0.04)",
          borderColor: "rgba(255,255,255,0.07)",
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0"
              style={{ border: "2px solid rgba(255,255,255,0.18)" }}
            >
              <ImageWithFallback
                src={RAMA_AVATAR}
                alt="Rama"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-gray-400 text-xs">Hi,</span>
                <span className="text-white text-sm font-semibold">Rama</span>
                <span className="text-sm">👋</span>
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin className="w-2.5 h-2.5 text-blue-400" />
                <span className="text-gray-500 text-[10px]">Bandung, Indonesia</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="w-8 h-8 rounded-full flex items-center justify-center border backdrop-blur-sm"
              style={{
                background: "rgba(255,255,255,0.06)",
                borderColor: "rgba(255,255,255,0.09)",
              }}
            >
              <Bell className="w-4 h-4 text-gray-400" />
            </button>
            <button
              className="w-8 h-8 rounded-full flex items-center justify-center border backdrop-blur-sm"
              style={{
                background: "rgba(255,255,255,0.06)",
                borderColor: "rgba(255,255,255,0.09)",
              }}
            >
              <SlidersHorizontal className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div className="flex-shrink-0 mx-4 mb-3">
        <div
          className="flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 border backdrop-blur-xl"
          style={{
            background: "rgba(255,255,255,0.04)",
            borderColor: "rgba(255,255,255,0.07)",
          }}
        >
          <Search className="w-4 h-4 text-gray-600 flex-shrink-0" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            className="flex-1 bg-transparent text-gray-400 text-xs outline-none placeholder-gray-600"
          />
          <button
            className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 border"
            style={{
              background: "rgba(59,130,246,0.18)",
              borderColor: "rgba(59,130,246,0.3)",
            }}
          >
            <SlidersHorizontal className="w-3 h-3 text-blue-400" />
          </button>
        </div>
      </div>
    </>
  );
}
