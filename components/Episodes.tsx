"use client";

import React, { useEffect, useState } from "react";
import EpisodeCard from "./CardsComp/EpisodesCard";
import { FiSearch, FiX } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface Episode {
  id: string;
  number: number;
  title: string;
  description: string;
  img: string;
}

interface EpisodesProps {
  episodes: Episode[];
  imgbackup: string;
  anilistId: number | string;
  type: string;
}

const Episodes: React.FC<EpisodesProps> = ({ episodes, imgbackup, anilistId, type }) => {
  const router = useRouter();
  const [showSearch, setShowSearch] = useState(false);
  const [search, setSearch] = useState("");
  const [tmdbId, setTmdbId] = useState<number | null>(null);
  const [season, setSeason] = useState<number>(1);

  useEffect(() => {
    const fetchTmdb = async () => {
      try {
        const res = await fetch(`/api/anime-id?id=${anilistId}`);
        const data = await res.json();
        setTmdbId(data.tmdb_id);
        setSeason(data.current_season || 1);
      } catch (e) {
        console.error(e);
      }
    };
    fetchTmdb();
  }, [anilistId]);

  const filtered = (episodes || []).filter((ep) =>
    ep.number?.toString().includes(search)
  );

  const handleClick = (ep: Episode) => {
    if (tmdbId) {
      router.push(
        `/player?tmdbId=${tmdbId}&type=${type}&season=${season}&episode=${ep.number}&anilistId=${anilistId}`
      );
    }
  };

  if (!episodes?.length) return null;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="section-header mb-0">
          <div className="section-indicator" />
          <h2 className="section-title">
            {type === "MOVIE" ? "Movie" : "Episodes"}
            <span className="text-zinc-600 font-normal ml-2">({episodes.length})</span>
          </h2>
        </div>
        {type !== "MOVIE" && (
          <button
            onClick={() => setShowSearch(!showSearch)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              showSearch ? "bg-violet-500/20 text-violet-400" : "bg-white/5 text-zinc-500 hover:bg-white/10"
            }`}
          >
            {showSearch ? <FiX size={18} /> : <FiSearch size={18} />}
          </button>
        )}
      </div>

      {/* Search */}
      <AnimatePresence>
        {showSearch && type !== "MOVIE" && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
              <input
                type="text"
                inputMode="numeric"
                placeholder="Search episode..."
                value={search}
                onChange={(e) => setSearch(e.target.value.replace(/\D/g, ""))}
                className="w-full bg-[#0e0e14] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500/50 transition-colors"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List */}
      <div className="relative max-h-[420px] overflow-y-auto space-y-2 pr-2 scrollbar-thin">
        {(type === "MOVIE"
          ? [{ id: "movie", number: 1, title: "Watch Movie", description: "", img: "" }]
          : filtered
        ).map((ep, i) => (
          <motion.div
            key={ep.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.02 }}
            onClick={() => handleClick(ep)}
            className="cursor-pointer"
          >
            <EpisodeCard
              title={ep.title}
              description={ep.description}
              image={ep.img}
              number={ep.number}
              imgbup={imgbackup}
            />
          </motion.div>
        ))}
      </div>

      {search && !filtered.length && (
        <p className="text-center text-zinc-600 py-8">No episodes found</p>
      )}
    </div>
  );
};

export default Episodes;
