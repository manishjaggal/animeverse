"use client";

import Image from "next/image";
import React, { useState } from "react";
import { FaStar, FaPlay, FaCalendar } from "react-icons/fa";
import { BsPlayFill } from "react-icons/bs";

interface DiscoverCardProps {
  title: string;
  img: string;
  rating: string | null;
  status: string;
  format?: string;
  year?: number;
  episodes?: number;
  rank?: number;
  genres?: string[];
}

const DiscoverCard = ({
  title,
  img,
  rating,
  status,
  format,
  year,
  episodes,
  rank,
  genres,
}: DiscoverCardProps) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="anime-card group cursor-pointer">
      {/* Rank Badge */}
      {rank && (
        <div className="absolute -left-2 -top-2 z-20">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-pink-500 blur-lg opacity-60" />
            <div className="relative w-10 h-10 bg-gradient-to-br from-violet-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg transform -rotate-6 group-hover:rotate-0 transition-transform">
              <span className="text-white font-bold text-sm">#{rank}</span>
            </div>
          </div>
        </div>
      )}

      {/* Skeleton */}
      {!loaded && !error && (
        <div className="absolute inset-0 skeleton rounded-2xl" />
      )}

      {/* Image */}
      <Image
        src={error ? "/images/placeholder.jpg" : `/api/proxy?url=${encodeURIComponent(img)}`}
        alt={title}
        fill
        className={`object-cover transition-all duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        } group-hover:scale-110`}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 20vw, 15vw"
      />

      {/* Overlay */}
      <div className="anime-card-overlay" />

      {/* Shine Effect on Hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Rating Badge */}
      {rating && (
        <div className="absolute top-2.5 right-2.5 z-10">
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10">
            <FaStar className="text-yellow-400" size={10} />
            <span className="text-[11px] font-bold text-white">{rating}</span>
          </div>
        </div>
      )}

      {/* Status Indicator */}
      {!rank && (
        <div className="absolute top-2.5 left-2.5 z-10">
          {status === "RELEASING" ? (
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
              </span>
              <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wide">Airing</span>
            </div>
          ) : status === "NOT_YET_RELEASED" ? (
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-amber-500/20 backdrop-blur-md border border-amber-500/30">
              <span className="text-[10px] font-semibold text-amber-400 uppercase tracking-wide">Upcoming</span>
            </div>
          ) : null}
        </div>
      )}

      {/* Play Button */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-pink-500 rounded-full blur-xl opacity-60 scale-150" />
          <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-all duration-300 group-hover:shadow-violet-500/50">
            <BsPlayFill className="text-white ml-0.5" size={28} />
          </div>
        </div>
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
        {/* Episode Count & Format */}
        <div className="flex items-center gap-2 mb-2">
          {episodes && (
            <span className="text-[10px] font-semibold text-violet-300 bg-violet-500/20 px-2 py-0.5 rounded-md border border-violet-500/20">
              {episodes} EP
            </span>
          )}
          {format && (
            <span className="text-[10px] font-medium text-zinc-400 bg-white/5 px-2 py-0.5 rounded-md">
              {format}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-white line-clamp-2 leading-snug group-hover:text-violet-300 transition-colors duration-300">
          {title}
        </h3>

        {/* Genres (on hover) */}
        {genres && genres.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
            {genres.map((genre) => (
              <span key={genre} className="text-[9px] text-zinc-400 bg-white/5 px-1.5 py-0.5 rounded">
                {genre}
              </span>
            ))}
          </div>
        )}

        {/* Year */}
        {year && !genres?.length && (
          <div className="flex items-center gap-1 mt-1.5 text-[11px] text-zinc-500">
            <FaCalendar size={9} />
            <span>{year}</span>
          </div>
        )}
      </div>

      {/* Gradient Border on Hover */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-white/5 group-hover:ring-2 group-hover:ring-violet-500/40 pointer-events-none transition-all duration-300" />
      
      {/* Corner Accent */}
      <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl pointer-events-none">
        <div className="absolute -right-10 -top-10 w-20 h-20 bg-gradient-to-br from-violet-500/20 to-transparent rotate-45 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  );
};

export default DiscoverCard;
