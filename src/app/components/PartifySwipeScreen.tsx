import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, useMotionValue, useTransform, PanInfo } from "motion/react";
import { MapPin, Music2, Users, X, Heart, GraduationCap } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const CITRA_IMAGE =
  "https://images.unsplash.com/photo-1759853900346-8d1ee0af7ca8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFzaWFuJTIwd29tYW4lMjBwb3J0cmFpdCUyMGRhcmslMjBqYWNrZXQlMjBmYXNoaW9ufGVufDF8fHx8MTc3NjI5MjQ3NHww&ixlib=rb-4.1.0&q=80&w=1080";

const PROFILE_2 =
  "https://images.unsplash.com/photo-1588072719654-9a95b5bb42d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwcG9ydHJhaXQlMjBtdXNpYyUyMGZlc3RpdmFsJTIwbmlnaHR8ZW58MXx8fHwxNzc2MjkyNTE0fDA&ixlib=rb-4.1.0&q=80&w=1080";

const PROFILE_3 =
  "https://images.unsplash.com/photo-1724118135600-35009a8d6a89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHBvcnRyYWl0JTIwdXJiYW4lMjBzdHlsZXxlbnwxfHx8fDE3NzYyOTI1MTR8MA&ixlib=rb-4.1.0&q=80&w=1080";

const profiles = [
  {
    id: 1,
    name: "Citra",
    age: 23,
    distance: "2.5 km away",
    education: "Master of Information Technology, 2025",
    likesYou: true,
    image: CITRA_IMAGE,
    event: { name: "Boiler Room", date: "25 Nov" },
    mutuals: 3,
  },
  {
    id: 2,
    name: "Alya",
    age: 24,
    distance: "3.1 km away",
    education: "Bachelor of Fine Arts, 2024",
    likesYou: false,
    image: PROFILE_2,
    event: { name: "Djakarta Warehouse", date: "02 Dec" },
    mutuals: 5,
  },
  {
    id: 3,
    name: "Dano",
    age: 27,
    distance: "1.8 km away",
    education: "MBA Business Design, 2023",
    likesYou: false,
    image: PROFILE_3,
    event: { name: "We The Fest", date: "14 Dec" },
    mutuals: 2,
  },
];

interface Profile {
  id: number;
  name: string;
  age: number;
  distance: string;
  education: string;
  likesYou: boolean;
  image: string;
  event: { name: string; date: string };
  mutuals: number;
}

interface CardProps {
  profile: Profile;
  onSwipe: (direction: "left" | "right") => void;
  isTop: boolean;
  onTap?: () => void;
}

function ProfileCard({ profile, onSwipe, isTop, onTap }: CardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-18, 18]);
  const cardOpacity = useTransform(x, [-220, -120, 0, 120, 220], [0, 1, 1, 1, 0]);
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const passOpacity = useTransform(x, [-100, -20], [1, 0]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      onSwipe(info.offset.x > 0 ? "right" : "left");
    }
  };

  if (!isTop) {
    return (
      <div
        className="absolute inset-0 rounded-3xl overflow-hidden border border-white/10"
        style={{
          backgroundImage: `url(${profile.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>
    );
  }

  return (
    <motion.div
      style={{ x, rotate, opacity: cardOpacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.6}
      onDragEnd={handleDragEnd}
      onTap={() => {
        // Only navigate on tap (no drag)
        if (onTap) onTap();
      }}
      className="absolute inset-0 cursor-grab active:cursor-grabbing touch-none"
    >
      <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
        <ImageWithFallback
          src={profile.image}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

        {/* GOING stamp */}
        <motion.div
          style={{ opacity: likeOpacity, rotate: "15deg", boxShadow: "0 0 16px rgba(74,222,128,0.5)" }}
          className="absolute top-10 right-6 border-2 border-green-400 rounded-xl px-3 py-1.5"
        >
          <span className="text-green-400 text-xl font-black tracking-wider">GOING</span>
        </motion.div>

        {/* PASS stamp */}
        <motion.div
          style={{ opacity: passOpacity, rotate: "-15deg", boxShadow: "0 0 16px rgba(248,113,113,0.5)" }}
          className="absolute top-10 left-6 border-2 border-red-400 rounded-xl px-3 py-1.5"
        >
          <span className="text-red-400 text-xl font-black tracking-wider">PASS</span>
        </motion.div>

        {/* Likes you badge */}
        {profile.likesYou && (
          <div
            className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 border border-purple-400/30 backdrop-blur-md"
            style={{ background: "rgba(126,63,241,0.75)", boxShadow: "0 0 20px rgba(126,63,241,0.4)" }}
          >
            <Heart className="w-3.5 h-3.5 text-white fill-white" />
            <span className="text-white text-xs font-semibold tracking-wide">She likes you</span>
          </div>
        )}

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="mb-1">
            <div className="flex items-center gap-2 mb-0.5">
              <h2 className="text-white text-2xl font-bold drop-shadow-lg">
                {profile.name}, {profile.age}
              </h2>
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "#3b82f6", boxShadow: "0 0 8px rgba(59,130,246,0.8)" }}
              >
                <span className="text-white text-[9px] font-bold">✓</span>
              </div>
            </div>
            <div className="flex items-center gap-1 mb-0.5">
              <MapPin className="w-3 h-3 text-gray-400" />
              <span className="text-xs text-gray-300">{profile.distance}</span>
            </div>
            <div className="flex items-center gap-1">
              <GraduationCap className="w-3 h-3 text-gray-400" />
              <span className="text-xs text-gray-400">{profile.education}</span>
            </div>
          </div>

          {/* Widgets */}
          <div className="flex gap-2 mt-3">
            <div
              className="flex-1 rounded-2xl p-2.5 backdrop-blur-lg border"
              style={{
                background: "rgba(0,0,0,0.5)",
                borderColor: "rgba(59,130,246,0.5)",
                boxShadow: "0 0 14px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.05)",
              }}
            >
              <div className="flex items-center gap-1.5 mb-1.5">
                <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "rgba(59,130,246,0.25)" }}>
                  <Music2 className="w-2.5 h-2.5 text-blue-400" />
                </div>
                <span className="text-gray-400 text-[9px] uppercase tracking-wider font-medium">Top Event</span>
              </div>
              <p className="text-white text-xs font-bold leading-tight">{profile.event.name}</p>
              <p className="text-gray-400 text-[9px] mt-0.5">{profile.event.date} · Bandung</p>
            </div>

            <div
              className="flex-1 rounded-2xl p-2.5 backdrop-blur-lg border"
              style={{
                background: "rgba(0,0,0,0.5)",
                borderColor: "rgba(168,85,247,0.5)",
                boxShadow: "0 0 14px rgba(168,85,247,0.25), inset 0 1px 0 rgba(255,255,255,0.05)",
              }}
            >
              <div className="flex items-center gap-1.5 mb-1.5">
                <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "rgba(168,85,247,0.25)" }}>
                  <Users className="w-2.5 h-2.5 text-purple-400" />
                </div>
                <span className="text-gray-400 text-[9px] uppercase tracking-wider font-medium">Mutuals</span>
              </div>
              <p className="text-white text-xs font-bold leading-tight">{profile.mutuals} Friends</p>
              <p className="text-gray-400 text-[9px] mt-0.5">Going to this event</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function PartifySwipeScreen() {
  const navigate = useNavigate();
  const [cards, setCards] = useState(profiles);
  const [removed, setRemoved] = useState<Profile[]>([]);
  const [swipeAction, setSwipeAction] = useState<"like" | "pass" | null>(null);

  const handleSwipe = (direction: "left" | "right") => {
    if (cards.length === 0) return;
    const [top, ...rest] = cards;
    setRemoved((r) => [top, ...r]);
    setCards(rest);
    setSwipeAction(direction === "right" ? "like" : "pass");
    setTimeout(() => setSwipeAction(null), 700);
  };

  const handleReset = () => {
    setCards([...removed].reverse());
    setRemoved([]);
  };

  return (
    <div className="h-full flex flex-col">
      <PageHeader searchPlaceholder="Enter what you are looking for..." />

      {/* Card stack */}
      <div className="relative flex-1 min-h-0 mx-4">
        {cards.length === 0 ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-4">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center border mb-2"
              style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}
            >
              <span className="text-4xl">🎉</span>
            </div>
            <h2 className="text-white text-xl font-bold">You're all caught up!</h2>
            <p className="text-gray-500 text-sm text-center px-8">
              No more profiles nearby. Check back later!
            </p>
            {removed.length > 0 && (
              <motion.button
                onClick={handleReset}
                className="mt-2 px-6 py-2.5 rounded-full text-white text-sm font-semibold border"
                style={{
                  background: "rgba(59,130,246,0.15)",
                  borderColor: "rgba(59,130,246,0.4)",
                  boxShadow: "0 0 20px rgba(59,130,246,0.2)",
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                See them again
              </motion.button>
            )}
          </div>
        ) : (
          <div className="relative w-full h-full">
            {cards.slice(1, 3).map((profile, idx) => (
              <motion.div
                key={profile.id}
                className="absolute inset-0"
                animate={{ scale: 1 - (idx + 1) * 0.045, y: (idx + 1) * 16 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                style={{ zIndex: cards.length - (idx + 1) }}
              >
                <ProfileCard profile={profile} onSwipe={handleSwipe} isTop={false} />
              </motion.div>
            ))}
            <motion.div
              key={cards[0].id}
              className="absolute inset-0"
              style={{ zIndex: cards.length }}
            >
              <ProfileCard
                profile={cards[0]}
                onSwipe={handleSwipe}
                isTop={true}
                onTap={() => navigate("/profile-view")}
              />
            </motion.div>
          </div>
        )}
      </div>

      {/* Action buttons */}
      {cards.length > 0 && (
        <div className="flex-shrink-0 flex items-center justify-center gap-8 py-4">
          <motion.button
            onClick={() => handleSwipe("left")}
            className="w-16 h-16 rounded-full flex items-center justify-center border backdrop-blur-sm"
            style={{
              background: "rgba(239,68,68,0.1)",
              borderColor: "rgba(239,68,68,0.3)",
              boxShadow: "0 0 22px rgba(239,68,68,0.35), 0 0 44px rgba(239,68,68,0.12)",
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X className="w-7 h-7 text-red-400" />
          </motion.button>

          <motion.button
            onClick={() => handleSwipe("right")}
            className="w-16 h-16 rounded-full flex items-center justify-center border backdrop-blur-sm"
            style={{
              background: "rgba(34,197,94,0.1)",
              borderColor: "rgba(34,197,94,0.3)",
              boxShadow: "0 0 22px rgba(34,197,94,0.4), 0 0 44px rgba(34,197,94,0.15)",
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart className="w-7 h-7 text-green-400" />
          </motion.button>
        </div>
      )}

      {/* Swipe flash */}
      {swipeAction && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            background:
              swipeAction === "like"
                ? "radial-gradient(ellipse at 85% 50%, rgba(34,197,94,0.22) 0%, transparent 60%)"
                : "radial-gradient(ellipse at 15% 50%, rgba(239,68,68,0.22) 0%, transparent 60%)",
          }}
        />
      )}
    </div>
  );
}