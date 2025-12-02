"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import Link from "next/link";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";
import DiscoverCard from "./CardsComp/DiscoverCard";
import { FiChevronRight } from "react-icons/fi";

interface RelationNode {
  relationType: string;
  node: {
    id: number;
    title: { romaji: string | null; english: string | null };
    format: string;
    coverImage: { large?: string; extraLarge: string };
    episodes: number;
    averageScore: number;
    startDate?: { year: number };
    status: string;
  };
}

interface RecommendListProps {
  geners: string;
  data: RelationNode[];
}

const RecommendList = ({ geners, data }: RecommendListProps) => {
  if (!data?.length) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="section-header mb-0">
          <div className="section-indicator" />
          <h2 className="section-title">{geners}</h2>
        </div>
        <button className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-white transition-colors group">
          View all
          <FiChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      <Swiper
        modules={[Navigation, FreeMode]}
        slidesPerView={2}
        spaceBetween={12}
        navigation={true}
        freeMode={{ enabled: true, momentumRatio: 0.3 }}
        breakpoints={{
          480: { slidesPerView: 3, spaceBetween: 14 },
          640: { slidesPerView: 4, spaceBetween: 16 },
          768: { slidesPerView: 5, spaceBetween: 16 },
          1024: { slidesPerView: 6, spaceBetween: 18 },
        }}
      >
        {data.map((edge, i) => {
          const anime = edge.node;
          if (!anime?.id) return null;

          return (
            <SwiperSlide key={`${anime.id}-${i}`}>
              <Link href={`/anime/info/${anime.id}`}>
                <div className="relative">
                  {edge.relationType && edge.relationType !== "RECOMMENDATION" && (
                    <div className="absolute -top-1.5 left-2 z-10">
                      <span className="text-[9px] font-semibold px-2 py-0.5 rounded bg-violet-500/80 text-white uppercase tracking-wide">
                        {edge.relationType.replace(/_/g, " ")}
                      </span>
                    </div>
                  )}
                  <DiscoverCard
                    title={anime.title.english || anime.title.romaji || "Unknown"}
                    img={anime.coverImage.large || anime.coverImage.extraLarge}
                    rating={anime.averageScore ? (anime.averageScore / 10).toFixed(1) : null}
                    status={anime.status}
                    format={anime.format}
                    year={anime.startDate?.year}
                    episodes={anime.episodes}
                  />
                </div>
              </Link>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default RecommendList;
