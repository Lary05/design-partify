import { motion, useMotionValue, useTransform, PanInfo } from "motion/react";
import { Heart, X } from "lucide-react";

interface SwipeCardProps {
  profile: {
    name: string;
    age: number;
    bio: string;
    image: string;
  };
  onSwipe: (direction: "left" | "right") => void;
  isTop: boolean;
}

export function SwipeCard({ profile, onSwipe, isTop }: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (_: any, info: PanInfo) => {
    const threshold = 100;
    if (Math.abs(info.offset.x) > threshold) {
      onSwipe(info.offset.x > 0 ? "right" : "left");
    }
  };

  return (
    <motion.div
      style={{
        x,
        rotate,
        opacity,
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute w-full h-full cursor-grab active:cursor-grabbing"
      whileDrag={{ cursor: "grabbing" }}
    >
      <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
        <img
          src={profile.image}
          alt={profile.name}
          className="w-full h-full object-cover"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Like/Nope indicators */}
        <motion.div
          className="absolute top-12 right-12 border-4 border-green-500 text-green-500 px-6 py-3 rounded-lg rotate-[20deg]"
          style={{
            opacity: useTransform(x, [0, 100], [0, 1]),
          }}
        >
          <span className="text-4xl font-black">LIKE</span>
        </motion.div>

        <motion.div
          className="absolute top-12 left-12 border-4 border-red-500 text-red-500 px-6 py-3 rounded-lg -rotate-[20deg]"
          style={{
            opacity: useTransform(x, [-100, 0], [1, 0]),
          }}
        >
          <span className="text-4xl font-black">NOPE</span>
        </motion.div>

        {/* Profile info */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <h2 className="text-5xl font-bold mb-2">
            {profile.name}, {profile.age}
          </h2>
          <p className="text-xl opacity-90">{profile.bio}</p>
        </div>
      </div>
    </motion.div>
  );
}
