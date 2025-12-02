"use client";

import Image from "next/image";
import { useState } from "react";
import { HiSwitchHorizontal } from "react-icons/hi";

interface CharacterCardProps {
  character: { id: number; name: { full: string }; image: { large: string } };
  voiceActor?: { id: number; name: { full: string }; image: { large: string } };
  role: string;
}

const CharacterCard = ({ character, voiceActor, role }: CharacterCardProps) => {
  const [flipped, setFlipped] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const charImg = character?.image?.large
    ? `/api/proxy?url=${encodeURIComponent(character.image.large)}`
    : "/images/placeholder.jpg";
  const vaImg = voiceActor?.image?.large
    ? `/api/proxy?url=${encodeURIComponent(voiceActor.image.large)}`
    : null;

  const currentImg = flipped && vaImg ? vaImg : charImg;
  const currentName = flipped ? voiceActor?.name?.full : character?.name?.full;
  const currentLabel = flipped ? "Voice Actor" : role;

  return (
    <div
      className="anime-card group cursor-pointer"
      onMouseEnter={() => vaImg && setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      {!loaded && <div className="absolute inset-0 skeleton rounded-2xl" />}

      <Image
        key={currentImg}
        src={currentImg}
        alt=""
        fill
        className={`object-cover transition-all duration-500 ${loaded ? "opacity-100" : "opacity-0"} group-hover:scale-105`}
        onLoad={() => setLoaded(true)}
        sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, 20vw"
      />

      <div className="anime-card-overlay" />

      {/* Flip Indicator */}
      {vaImg && (
        <div className={`absolute top-2.5 right-2.5 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
          flipped ? "bg-pink-500/80" : "bg-violet-500/80"
        }`}>
          <HiSwitchHorizontal size={12} className={`text-white transition-transform ${flipped ? "rotate-180" : ""}`} />
        </div>
      )}

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <span className={`inline-block text-[9px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded mb-1.5 ${
          flipped
            ? "bg-pink-500/20 text-pink-300"
            : role === "MAIN"
            ? "bg-yellow-500/20 text-yellow-300"
            : "bg-white/10 text-zinc-400"
        }`}>
          {currentLabel}
        </span>
        <h3 className="text-[13px] font-semibold text-white line-clamp-2 leading-snug">
          {currentName || "Unknown"}
        </h3>
      </div>

      <div className="absolute inset-0 rounded-2xl ring-1 ring-white/5 group-hover:ring-violet-500/30 pointer-events-none transition-all" />
    </div>
  );
};

export default CharacterCard;
