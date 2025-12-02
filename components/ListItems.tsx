"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import Link from "next/link";
import "swiper/css/navigation";
import "swiper/css/free-mode";
import "swiper/css";
import DiscoverCard from "./CardsComp/DiscoverCard";
import { useQuery } from "@tanstack/react-query";
import { FiChevronRight, FiArrowRight } from "react-icons/fi";

interface ListItemsProps {
  geners: string;
  apiPath: string;
  emoji?: string;
  showRank?: boolean;
}

interface Anime {
  id: number;
  title: { english: string | null; romaji: string | null };
  format: string;
  episodes: number;
  coverImage: { large: string | null; extraLarge: string };
  averageScore: number | null;
  startDate: { year: number } | null;
  status: string;
  genres: string[];
}

const fetchAnimeList = async (apiPath: string) => {
  const response = await fetch(apiPath);
  if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
  const data = await response.json();
  return data.Page?.media.slice(0, 20) || [];
};

const ListItems = ({ geners, apiPath, emoji, showRank }: ListItemsProps) => {
  const { data: animeList, isLoading } = useQuery<Anime[], Error>({
    queryKey: ["animeList", apiPath],
    queryFn: () => fetchAnimeList(apiPath),
  });

  return (
    <div className="animate-fade-in">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-violet-500 to-pink-500" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              {geners}
              {emoji && <span className="text-lg">{emoji}</span>}
            </h2>
          </div>
        </div>
        <Link 
          href={`/search?category=${encodeURIComponent(geners)}`}
          className="group flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 hover:border-white/10 transition-all"
        >
          View All
          <FiArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Carousel */}
      <Swiper
        modules={[Navigation, FreeMode]}
        slidesPerView={2}
        spaceBetween={12}
        navigation={true}
        freeMode={{ enabled: true, momentumRatio: 0.25, minimumVelocity: 0.1 }}
        breakpoints={{
          480: { slidesPerView: 2.5, spaceBetween: 14 },
          640: { slidesPerView: 3.5, spaceBetween: 16 },
          768: { slidesPerView: 4.5, spaceBetween: 16 },
          1024: { slidesPerView: 5.5, spaceBetween: 18 },
          1280: { slidesPerView: 6.5, spaceBetween: 20 },
        }}
        className="!overflow-visible"
      >
        {isLoading
          ? Array.from({ length: 7 }).map((_, i) => (
              <SwiperSlide key={`skeleton-${i}`}>
                <div className="anime-card">
                  <div className="absolute inset-0 skeleton rounded-2xl" />
                </div>
              </SwiperSlide>
            ))
          : animeList?.map((anime, index) => (
              <SwiperSlide key={`${anime.id}-${index}`}>
                <Link href={`/anime/info/${anime.id}`} className="block">
                  <DiscoverCard
                    title={anime.title.english || anime.title.romaji || "Unknown"}
                    img={anime.coverImage.large || anime.coverImage.extraLarge}
                    rating={anime.averageScore ? (anime.averageScore / 10).toFixed(1) : null}
                    status={anime.status}
                    format={anime.format}
                    year={anime.startDate?.year}
                    episodes={anime.episodes}
                    rank={showRank ? index + 1 : undefined}
                    genres={anime.genres?.slice(0, 2)}
                  />
                </Link>
              </SwiperSlide>
            ))}
      </Swiper>
    </div>
  );
};

export default ListItems;
