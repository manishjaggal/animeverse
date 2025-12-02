"use client";

import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import { useState } from "react";
import { FiChevronRight } from "react-icons/fi";

interface EpisodeCardProps {
  title: string;
  description: string;
  image: string;
  number: number;
  imgbup: string;
}

const EpisodeCard = ({ title, description, image, number, imgbup }: EpisodeCardProps) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const realImg = image?.startsWith("https://") ? image : imgbup;
  const proxied = realImg ? `/api/proxy?url=${encodeURIComponent(realImg)}` : imgbup;
  const safeDesc = description?.includes("$undefined") ? "" : description || "";

  return (
    <div className="episode-card group flex items-center gap-3 p-2.5">
      {/* Thumbnail */}
      <div className="relative w-28 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-[#14141c]">
        {!loaded && !error && <div className="absolute inset-0 skeleton" />}
        <Image
          src={error ? "/images/placeholder.jpg" : proxied}
          alt=""
          fill
          className={`object-cover transition-all duration-300 ${loaded ? "opacity-100" : "opacity-0"} group-hover:scale-105`}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          sizes="112px"
        />
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center">
            <FaPlay size={8} className="text-white ml-0.5" />
          </div>
        </div>
        {/* Episode Badge */}
        <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-sm">
          <span className="text-[9px] font-bold text-white">EP {number}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 py-0.5">
        <h4 className="text-sm font-medium text-white truncate group-hover:text-violet-300 transition-colors">
          {title || `Episode ${number}`}
        </h4>
        {safeDesc && (
          <p className="text-xs text-zinc-600 line-clamp-1 mt-0.5">{safeDesc}</p>
        )}
      </div>

      {/* Arrow */}
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/[0.02] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
        <FiChevronRight size={16} className="text-zinc-500" />
      </div>
    </div>
  );
};

export default EpisodeCard;
