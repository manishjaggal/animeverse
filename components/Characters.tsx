"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";
import CharacterCard from "./CardsComp/CharacterCard";
import { FiChevronRight } from "react-icons/fi";

interface CharacterEdge {
  node: { id: number; name: { full: string }; image: { large: string } };
  role: string;
  voiceActorRoles?: Array<{
    voiceActor: { id: number; name: { full: string }; image: { large: string } };
  }>;
}

const Characters = ({ characters }: { characters: CharacterEdge[] }) => {
  if (!characters?.length) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="section-header mb-0">
          <div className="section-indicator" />
          <h2 className="section-title">Characters</h2>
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
        {characters.map((edge, i) => (
          <SwiperSlide key={`${edge.node.id}-${i}`}>
            <CharacterCard
              character={edge.node}
              voiceActor={edge.voiceActorRoles?.[0]?.voiceActor}
              role={edge.role}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Characters;
