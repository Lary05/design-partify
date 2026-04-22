import { useNavigate } from "react-router";
import { motion } from "motion/react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { ArrowLeft, MapPin, Flame } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const IMG_1 = "https://images.unsplash.com/photo-1762324858811-6b63afd48a87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFzaWFuJTIwd29tYW4lMjBwb3J0cmFpdCUyMGZhc2hpb24lMjBkYXJrJTIwYWVzdGhldGljfGVufDF8fHx8MTc3NjU1NjA3MHww&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_2 = "https://images.unsplash.com/photo-1760050516416-5013f983b941?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHVyYmFuJTIwc3RyZWV0d2VhciUyMHBvcnRyYWl0JTIwY29uZmlkZW50fGVufDF8fHx8MTc3NjU1NjA3MHww&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_3 = "https://images.unsplash.com/photo-1769650795757-c901425aefbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGN1cmx5JTIwaGFpciUyMHBvcnRyYWl0JTIwc3R1ZGlvJTIwZGFyayUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzc2NTU2MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_4 = "https://images.unsplash.com/photo-1702579454530-a121c1742c15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwbXVzaWNpYW4lMjBjcmVhdGl2ZSUyMHBvcnRyYWl0JTIwbmlnaHR8ZW58MXx8fHwxNzc2NTU2MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_5 = "https://images.unsplash.com/photo-1587526345205-4c9ee20d1073?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3aXRoJTIwZ2xhc3NlcyUyMGNyZWF0aXZlJTIwcG9ydHJhaXQlMjBkYXJrJTIwbW9vZHl8ZW58MXx8fHwxNzc2NTU2MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_6 = "https://images.unsplash.com/photo-1768845431912-a5b1861767af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJvbGQlMjBtYWtldXAlMjBlZGl0b3JpYWwlMjBkYXJrJTIwZmFzaGlvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjU1NjA3NHww&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_7 = "https://images.unsplash.com/photo-1769329426751-ef72533d01cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwb3V0ZG9vciUyMGNpdHklMjBwb3J0cmFpdCUyMHNtaWxlJTIwc29mdHxlbnwxfHx8fDE3NzY1NTYwNzV8MA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_8 = "https://images.unsplash.com/photo-1770055204250-f756f10e1ebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBhcnRpc3RpYyUyMGNyZWF0aXZlJTIwZGFyayUyMGJhY2tncm91bmQlMjBwb3J0cmFpdCUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzc2NTU2MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_9 = "https://images.unsplash.com/photo-1762968897033-866a0c870c67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHZpbnRhZ2UlMjBhZXN0aGV0aWMlMjBmaWxtJTIwcGhvdG9ncmFwaHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzY1NTYwNzV8MA&ixlib=rb-4.1.0&q=80&w=1080";

const matches = [
  { id: 1, name: "Citra", age: 23, distance: "2.5 km", image: IMG_1, height: "260px", hot: true },
  { id: 2, name: "Rafi", age: 27, distance: "4.1 km", image: IMG_2, height: "200px", hot: false },
  { id: 3, name: "Mira", age: 25, distance: "1.8 km", image: IMG_3, height: "220px", hot: false },
  { id: 4, name: "Luna", age: 24, distance: "6.3 km", image: IMG_4, height: "280px", hot: true },
  { id: 5, name: "Bram", age: 28, distance: "3.0 km", image: IMG_5, height: "200px", hot: false },
  { id: 6, name: "Defina", age: 25, distance: "5.2 km", image: IMG_6, height: "260px", hot: true },
  { id: 7, name: "Sari", age: 22, distance: "7.4 km", image: IMG_7, height: "220px", hot: false },
  { id: 8, name: "Dano", age: 26, distance: "2.1 km", image: IMG_8, height: "240px", hot: false },
  { id: 9, name: "Elara", age: 23, distance: "3.8 km", image: IMG_9, height: "200px", hot: false },
];

interface MatchCardProps {
  match: (typeof matches)[0];
  index: number;
}

function MatchCard({ match, index }: MatchCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 260, damping: 22 }}
      className="relative overflow-hidden cursor-pointer group"
      style={{
        height: match.height,
        borderRadius: "24px",
        border: "1px solid rgba(255,255,255,0.09)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.45)",
      }}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.975 }}
    >
      <ImageWithFallback
        src={match.image}
        alt={match.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.3) 45%, transparent 100%)",
        }}
      />

      {/* Hot badge */}
      {match.hot && (
        <div
          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center border backdrop-blur-sm"
          style={{
            background: "rgba(239,68,68,0.25)",
            borderColor: "rgba(239,68,68,0.45)",
            boxShadow: "0 0 10px rgba(239,68,68,0.4)",
          }}
        >
          <Flame className="w-3.5 h-3.5 text-red-400" />
        </div>
      )}

      {/* Content at bottom */}
      <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="text-white text-sm font-bold drop-shadow-lg">
            {match.name}, {match.age}
          </span>
          {/* Blue verified checkmark */}
          <div
            className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, #2563eb, #3b82f6)",
              boxShadow: "0 0 6px rgba(59,130,246,0.7)",
            }}
          >
            <span className="text-white text-[7px] font-black">✓</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <MapPin className="w-2.5 h-2.5 text-gray-400" />
          <span className="text-gray-400 text-[10px]">{match.distance} away</span>
        </div>
      </div>
    </motion.div>
  );
}

export function MatchesScreen() {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col">
      {/* ── HEADER ── */}
      <div className="flex-shrink-0 px-5 pt-7 pb-4">
        <div className="flex items-center gap-3 mb-1">
          <motion.button
            onClick={() => navigate("/messages")}
            className="w-9 h-9 rounded-2xl flex items-center justify-center border flex-shrink-0"
            style={{
              background: "rgba(255,255,255,0.05)",
              borderColor: "rgba(255,255,255,0.1)",
            }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <ArrowLeft className="w-4 h-4 text-gray-300" />
          </motion.button>

          <div>
            <h1
              className="text-white"
              style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.4px" }}
            >
              New Matches ✨
            </h1>
          </div>
        </div>

        {/* Count pill */}
        <div className="flex items-center gap-2 ml-12 -mt-0.5">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border backdrop-blur-sm"
            style={{
              background: "linear-gradient(120deg, rgba(59,130,246,0.12), rgba(139,92,246,0.12))",
              borderColor: "rgba(139,92,246,0.28)",
            }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "#c084fc", boxShadow: "0 0 6px rgba(192,132,252,0.9)" }}
            />
            <span className="text-purple-300 text-[10px] font-semibold tracking-wide">
              {matches.length} people liked your profile
            </span>
          </div>
        </div>
      </div>

      {/* ── MASONRY GRID ── */}
      <div
        className="flex-1 overflow-y-auto px-4 pb-2"
        style={{ scrollbarWidth: "none" } as React.CSSProperties}
      >
        <Masonry columnsCount={2} gutter="12px">
          {matches.map((match, i) => (
            <MatchCard key={match.id} match={match} index={i} />
          ))}
        </Masonry>

        <div className="h-3" />
      </div>
    </div>
  );
}
