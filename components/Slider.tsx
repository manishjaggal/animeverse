"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import "swiper/css";
import "swiper/css/effect-fade";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { FaPlay, FaStar, FaBookmark, FaCalendar } from "react-icons/fa";
import { HiOutlineInformationCircle } from "react-icons/hi";
import { BsPlayCircleFill } from "react-icons/bs";
import { MdMovie } from "react-icons/md";

interface Anime {
  id: number;
  title: { english: string | null; romaji: string | null };
  coverImage: { large: string | null; extraLarge: string };
  bannerImage: string | null;
  averageScore: number | null;
  format: string;
  status: string;
  description: string;
  genres: string[];
  episodes: number | null;
  startDate: { year: number } | null;
}

const Slider = () => {
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    fetch("/api/popular-anime")
      .then((res) => res.json())
      .then((data) => {
        const media = data?.Page?.media || [];
        setAnimeList(media.slice(0, 6));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Slider error:", err);
        setLoading(false);
      });
  }, []);

  const stripHtml = (html: string) => {
    if (!html) return "";
    return html.replace(/<[^>]*>/g, "").substring(0, 200) + "...";
  };

  if (loading) {
    return (
      <div className="relative w-full h-[85vh] min-h-[600px] mt-24 bg-[#0a0a0f]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-3 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-zinc-500 text-sm">Loading featured anime...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!animeList.length) {
    return (
      <div className="relative w-full h-[85vh] min-h-[600px] mt-24 bg-gradient-to-b from-violet-900/10 to-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <FaStar className="mx-auto text-violet-400 mb-3" size={32} />
          <p className="text-zinc-400">Explore trending anime below</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[85vh] min-h-[600px] mt-24">
      <Swiper
        modules={[EffectFade, Autoplay, Pagination]}
        effect="fade"
        autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        speed={1000}
        loop={true}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-full w-full"
      >
        {animeList.map((anime, index) => {
          const bgImage = anime.bannerImage || anime.coverImage?.extraLarge;
          const title = anime.title?.english || anime.title?.romaji || "Unknown";
          const score = anime.averageScore ? (anime.averageScore / 10).toFixed(1) : null;
          
          return (
            <SwiperSlide key={anime.id}>
              <div className="relative w-full h-full overflow-hidden">
                {/* Background Image with Ken Burns Effect */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-slow-zoom"
                  style={{ 
                    backgroundImage: `url(${bgImage})`,
                    animationDelay: `${index * 0.2}s`
                  }}
                />
                
                {/* Cinematic Overlays */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/70 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-[#0a0a0f]/50" />
                <div className="absolute inset-0 bg-[#0a0a0f]/20" />
                
                {/* Animated Grain/Noise Overlay */}
                <div className="absolute inset-0 opacity-[0.015] bg-[url('/images/noise.png')] pointer-events-none" />
                
                {/* Content */}
                <div className="relative h-full flex items-end">
                  <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-32 lg:pb-24">
                    <div className="max-w-2xl">
                      {/* Top Badges */}
                      <div className="flex flex-wrap items-center gap-3 mb-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
                        {score && (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-400/10 backdrop-blur-sm border border-yellow-400/20">
                            <FaStar className="text-yellow-400" size={12} />
                            <span className="text-sm font-bold text-yellow-400">{score}</span>
                          </div>
                        )}
                        {anime.status === "RELEASING" && (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-400/10 backdrop-blur-sm border border-emerald-400/20">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                            </span>
                            <span className="text-sm font-medium text-emerald-400">Airing</span>
                          </div>
                        )}
                        <div className="flex items-center gap-4 text-sm text-zinc-400">
                          {anime.format && (
                            <span className="flex items-center gap-1.5">
                              <MdMovie size={14} /> {anime.format}
                            </span>
                          )}
                          {anime.episodes && (
                            <span className="flex items-center gap-1.5">
                              <BsPlayCircleFill size={12} /> {anime.episodes} Episodes
                            </span>
                          )}
                          {anime.startDate?.year && (
                            <span className="flex items-center gap-1.5">
                              <FaCalendar size={11} /> {anime.startDate.year}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Title */}
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-[1.1] tracking-tight animate-slide-up" style={{ animationDelay: "0.2s" }}>
                        {title}
                      </h1>

                      {/* Genres */}
                      {anime.genres?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
                          {anime.genres.slice(0, 4).map((genre) => (
                            <span 
                              key={genre} 
                              className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 text-zinc-300 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors cursor-pointer"
                            >
                              {genre}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Description */}
                      {anime.description && (
                        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed line-clamp-3 mb-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
                          {stripHtml(anime.description)}
                        </p>
                      )}

                      {/* Action Buttons */}
                      <div className="flex flex-wrap gap-3 animate-slide-up" style={{ animationDelay: "0.5s" }}>
                        <Link href={`/anime/info/${anime.id}`}>
                          <button className="group inline-flex items-center gap-2.5 px-6 py-3 bg-gradient-to-r from-violet-600 to-pink-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all">
                            <FaPlay size={12} className="group-hover:scale-110 transition-transform" /> 
                            Watch Now
                          </button>
                        </Link>
                        <Link href={`/anime/info/${anime.id}`}>
                          <button className="inline-flex items-center gap-2.5 px-6 py-3 bg-white/10 text-white text-sm font-medium rounded-xl border border-white/10 hover:bg-white/15 hover:border-white/20 transition-all">
                            <HiOutlineInformationCircle size={18} /> More Info
                          </button>
                        </Link>
                        <button className="w-12 h-12 flex items-center justify-center bg-white/5 text-white rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 hover:text-pink-400 transition-all">
                          <FaBookmark size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Poster Card (Desktop) */}
                <div className="hidden xl:block absolute right-20 bottom-28 transform hover:scale-105 transition-transform duration-500">
                  <div className="relative group">
                    <div className="absolute -inset-2 bg-gradient-to-r from-violet-600 to-pink-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
                    <div className="relative w-48 h-72 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                      <img
                        src={anime.coverImage?.extraLarge}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                            <FaPlay size={10} className="text-white ml-0.5" />
                          </div>
                          <span className="text-xs text-white/80">Start watching</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {animeList.map((anime, index) => (
          <button
            key={anime.id}
            onClick={() => swiperRef.current?.slideToLoop(index)}
            className={`group relative h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
              activeIndex === index ? "w-10 bg-violet-500" : "w-6 bg-white/20 hover:bg-white/40"
            }`}
          >
            {activeIndex === index && (
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-500">
                <div 
                  className="absolute inset-0 bg-white/30 origin-left"
                  style={{
                    animation: "progress 6s linear forwards"
                  }}
                />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Mini Thumbnails (Desktop) */}
      <div className="hidden lg:flex absolute bottom-8 right-8 z-20 gap-2">
        {animeList.slice(0, 4).map((anime, index) => (
          <button
            key={anime.id}
            onClick={() => swiperRef.current?.slideToLoop(index)}
            className={`relative w-14 h-20 rounded-lg overflow-hidden ring-2 transition-all duration-300 ${
              activeIndex === index 
                ? "ring-violet-500 scale-105" 
                : "ring-transparent opacity-50 hover:opacity-100"
            }`}
          >
            <img
              src={anime.coverImage?.large || anime.coverImage?.extraLarge}
              alt=""
              className="w-full h-full object-cover"
            />
            {activeIndex === index && (
              <div className="absolute inset-0 bg-violet-500/20" />
            )}
          </button>
        ))}
      </div>

      {/* Top fade for navbar */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent pointer-events-none z-10" />
      
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none z-10" />
      
      {/* Side Vignettes */}
      <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-[#0a0a0f] to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 bottom-0 right-0 w-20 bg-gradient-to-l from-[#0a0a0f] to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default Slider;
