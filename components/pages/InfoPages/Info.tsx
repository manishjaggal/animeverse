"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import Link from "next/link";
import parse from "html-react-parser";
import { motion, AnimatePresence } from "framer-motion";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FaStar, FaPlay, FaBookmark, FaShare, FaHeart } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import { FiCalendar, FiFilm, FiGlobe, FiClock, FiUsers, FiChevronDown, FiChevronUp, FiExternalLink, FiTv } from "react-icons/fi";
import { BsPlayCircleFill } from "react-icons/bs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RecommendList from "../../Recommend";
import Episodes from "../../Episodes";
import Characters from "../../Characters";

const fetchAnimeDetails = async (id: string) => {
  const response = await fetch(`/api/anime-info?id=${id}`);
  if (!response.ok) throw new Error("Failed to fetch");
  return (await response.json()).Media;
};

const fetchAnimeEpisodes = async (id: string) => {
  const response = await fetch(`/api/anime-episodes?id=${id}`);
  if (!response.ok) throw new Error("Failed to fetch episodes");
  const data = await response.json();
  return Array.isArray(data)
    ? data.map((ep) => ({
        id: ep.number ?? null,
        number: ep.number ?? null,
        title: ep.title ?? "",
        img: ep.image ?? "",
        description: ep.description ?? "",
        isFiller: ep.isFiller ?? false,
      }))
    : [];
};

function Info({ id }: { id: string }) {
  const router = useRouter();
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const { data: anime, isLoading } = useQuery({
    queryKey: ["animeDetails", id],
    queryFn: () => fetchAnimeDetails(id),
    enabled: !!id,
  });

  const { data: episodes } = useQuery({
    queryKey: ["animeEpisodes", id],
    queryFn: () => fetchAnimeEpisodes(id),
    enabled: !!id,
  });

  const description = anime?.description || "";
  const shortDesc = description.slice(0, 400);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zinc-500 text-sm">Loading anime details...</p>
        </div>
      </div>
    );
  }

  const mainTitle = anime?.title?.english || anime?.title?.romaji;
  const subTitle = anime?.title?.english && anime?.title?.romaji ? anime.title.romaji : anime?.title?.native;

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Hero Banner */}
      <div className="relative h-[400px] md:h-[450px] lg:h-[500px]">
        {anime?.bannerImage || anime?.coverImage?.extraLarge ? (
          <>
            <img
              src={anime.bannerImage || anime.coverImage.extraLarge}
              alt=""
              className="w-full h-full object-cover"
            />
            {/* Animated Ken Burns effect */}
            <div 
              className="absolute inset-0 bg-cover bg-center animate-slow-zoom opacity-0"
              style={{ backgroundImage: `url(${anime.bannerImage || anime.coverImage.extraLarge})` }}
            />
          </>
        ) : (
          <div className="w-full h-full skeleton" />
        )}
        {/* Multi-layer gradients for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/40 to-transparent" />
        <div className="absolute inset-0 bg-[#0a0a0f]/30" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all"
          >
            <IoMdArrowRoundBack size={18} className="text-white group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm text-zinc-400 hidden sm:inline">Back</span>
          </button>
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-500 rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity" />
              <div className="relative w-9 h-9 bg-gradient-to-br from-violet-600 to-pink-500 rounded-xl flex items-center justify-center">
                <HiSparkles className="text-white" size={16} />
              </div>
            </div>
            <span className="text-lg font-bold hidden sm:flex">
              <span className="text-white">Anime</span>
              <span className="gradient-text">verse</span>
            </span>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 -mt-56 md:-mt-64 lg:-mt-72 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
          
          {/* Poster Section */}
          <div className="flex-shrink-0 mx-auto lg:mx-0">
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-3 bg-gradient-to-br from-violet-600/20 to-pink-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Poster */}
              <div className="relative w-48 md:w-56 lg:w-64 rounded-2xl overflow-hidden shadow-2xl shadow-black/60 ring-1 ring-white/10">
                {anime?.coverImage?.extraLarge ? (
                  <img
                    src={anime.coverImage.extraLarge}
                    alt=""
                    className="w-full aspect-[2/3] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full aspect-[2/3] skeleton" />
                )}
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  {episodes && episodes.length > 0 && (
                    <Link href={`/player?anilistId=${id}&episode=1&type=${anime?.format === "MOVIE" ? "MOVIE" : "TV"}&season=1&tmdbId=`}>
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform cursor-pointer">
                        <FaPlay className="text-white ml-1" size={24} />
                      </div>
                    </Link>
                  )}
                </div>
              </div>

              {/* Quick Actions under poster */}
              <div className="flex gap-2 mt-4 justify-center lg:justify-start">
                <button 
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className={`flex-1 h-11 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-all ${
                    isBookmarked 
                      ? "bg-violet-500/20 text-violet-400 border border-violet-500/30" 
                      : "bg-white/5 text-zinc-400 border border-white/10 hover:border-white/20"
                  }`}
                >
                  <FaBookmark size={12} />
                  <span className="hidden sm:inline">{isBookmarked ? "Saved" : "Save"}</span>
                </button>
                <button className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 flex items-center justify-center text-zinc-400 hover:text-white transition-all">
                  <FaShare size={14} />
                </button>
                <button className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 flex items-center justify-center text-zinc-400 hover:text-pink-400 transition-all">
                  <FaHeart size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="flex-1 space-y-5 text-center lg:text-left">
            {/* Top Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 animate-slide-up">
              {anime?.averageScore && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/20">
                  <FaStar className="text-yellow-400" size={12} />
                  <span className="text-sm font-bold text-yellow-400">{(anime.averageScore / 10).toFixed(1)}</span>
                </div>
              )}
              {anime?.status === "RELEASING" && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                  </span>
                  <span className="text-sm font-medium text-emerald-400">Airing</span>
                </div>
              )}
              {anime?.status === "FINISHED" && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-400/10 border border-zinc-400/20">
                  <span className="text-sm font-medium text-zinc-400">Completed</span>
                </div>
              )}
              {anime?.format && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                  <FiTv size={12} className="text-zinc-400" />
                  <span className="text-sm font-medium text-zinc-400">{anime.format}</span>
                </div>
              )}
            </div>

            {/* Title */}
            <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
                {mainTitle}
              </h1>
              {subTitle && subTitle !== mainTitle && (
                <p className="text-lg text-zinc-500 mt-2">{subTitle}</p>
              )}
            </div>

            {/* Genres */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              {anime?.genres?.slice(0, 6).map((genre: string) => (
                <Link 
                  key={genre} 
                  href={`/search?genre=${encodeURIComponent(genre)}`}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20 hover:border-violet-500/40 transition-all"
                >
                  {genre}
                </Link>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm animate-slide-up" style={{ animationDelay: "0.3s" }}>
              {anime?.episodes && (
                <div className="flex items-center gap-2 text-zinc-400">
                  <BsPlayCircleFill className="text-violet-400" size={16} />
                  <span><span className="text-white font-medium">{anime.episodes}</span> Episodes</span>
                </div>
              )}
              {anime?.duration && (
                <div className="flex items-center gap-2 text-zinc-400">
                  <FiClock className="text-violet-400" size={16} />
                  <span><span className="text-white font-medium">{anime.duration}</span> min/ep</span>
                </div>
              )}
              {anime?.startDate?.year && (
                <div className="flex items-center gap-2 text-zinc-400">
                  <FiCalendar className="text-violet-400" size={16} />
                  <span className="text-white font-medium">{anime.startDate.year}</span>
                </div>
              )}
              {anime?.popularity && (
                <div className="flex items-center gap-2 text-zinc-400">
                  <FiUsers className="text-violet-400" size={16} />
                  <span><span className="text-white font-medium">{(anime.popularity / 1000).toFixed(0)}K</span> fans</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {episodes && episodes.length > 0 && (
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2 animate-slide-up" style={{ animationDelay: "0.4s" }}>
                <Link href={`/player?anilistId=${id}&episode=1&type=${anime?.format === "MOVIE" ? "MOVIE" : "TV"}&season=1&tmdbId=`}>
                  <button className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-violet-600 to-pink-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all">
                    <FaPlay size={12} className="group-hover:scale-110 transition-transform" />
                    Start Watching
                  </button>
                </Link>
                {anime?.trailer?.site === "youtube" && (
                  <a 
                    href={`https://youtube.com/watch?v=${anime.trailer.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white/10 text-white text-sm font-medium rounded-xl border border-white/10 hover:bg-white/15 hover:border-white/20 transition-all"
                  >
                    <FiExternalLink size={16} />
                    Watch Trailer
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="w-full md:w-auto bg-[#0e0e14]/80 backdrop-blur-sm border border-white/5 p-1.5 rounded-2xl inline-flex overflow-x-auto">
              <TabsTrigger value="overview" className="rounded-xl px-6 py-3 text-sm font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-pink-500 data-[state=active]:text-white">
                Overview
              </TabsTrigger>
              <TabsTrigger value="episodes" className="rounded-xl px-6 py-3 text-sm font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-pink-500 data-[state=active]:text-white">
                Episodes
              </TabsTrigger>
              <TabsTrigger value="characters" className="rounded-xl px-6 py-3 text-sm font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-pink-500 data-[state=active]:text-white">
                Characters
              </TabsTrigger>
              <TabsTrigger value="related" className="rounded-xl px-6 py-3 text-sm font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-pink-500 data-[state=active]:text-white">
                Related
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-8 space-y-8">
              {/* Synopsis */}
              <div className="glass-card rounded-2xl p-6 md:p-8">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 rounded-full bg-gradient-to-b from-violet-500 to-pink-500" />
                  Synopsis
                </h3>
                <div className="text-sm md:text-base text-zinc-400 leading-relaxed">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={showFullDesc ? "full" : "short"}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {showFullDesc ? parse(description) : parse(shortDesc + (description.length > 400 ? "..." : ""))}
                    </motion.div>
                  </AnimatePresence>
                  {description.length > 400 && (
                    <button
                      onClick={() => setShowFullDesc(!showFullDesc)}
                      className="flex items-center gap-1.5 mt-4 text-violet-400 hover:text-violet-300 text-sm font-medium transition-colors"
                    >
                      {showFullDesc ? <>Show Less <FiChevronUp size={16} /></> : <>Read More <FiChevronDown size={16} /></>}
                    </button>
                  )}
                </div>
              </div>

              {/* Information Grid */}
              <div className="glass-card rounded-2xl p-6 md:p-8">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <span className="w-1 h-6 rounded-full bg-gradient-to-b from-violet-500 to-pink-500" />
                  Information
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <InfoItem icon={<FiCalendar />} label="Aired" value={`${anime?.season || ''} ${anime?.seasonYear || 'N/A'}`} />
                  <InfoItem icon={<FiFilm />} label="Type" value={anime?.format || "Unknown"} />
                  <InfoItem icon={<FiGlobe />} label="Country" value={anime?.countryOfOrigin || "Unknown"} />
                  <InfoItem icon={<FiClock />} label="Duration" value={anime?.duration ? `${anime.duration} min` : "N/A"} />
                  <InfoItem icon={<FiUsers />} label="Popularity" value={anime?.popularity?.toLocaleString() || "N/A"} />
                  <InfoItem icon={<FaStar />} label="Score" value={anime?.meanScore ? `${anime.meanScore}%` : "N/A"} />
                  <InfoItem icon={<BsPlayCircleFill />} label="Episodes" value={anime?.episodes || "N/A"} />
                  <InfoItem icon={<HiSparkles />} label="Source" value={anime?.source?.replace(/_/g, " ") || "Unknown"} />
                </div>
                
                {anime?.studios?.nodes?.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-white/5">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Studios</p>
                    <div className="flex flex-wrap gap-2">
                      {anime.studios.nodes.map((s: any) => (
                        <span key={s.name} className="text-sm text-zinc-300 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl border border-white/5 transition-colors cursor-pointer">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {anime?.externalLinks?.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-white/5">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">External Links</p>
                    <div className="flex flex-wrap gap-2">
                      {anime.externalLinks.slice(0, 5).map((link: any) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl border border-white/5 hover:border-white/10 transition-all flex items-center gap-2"
                        >
                          {link.site}
                          <FiExternalLink size={12} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="episodes" className="mt-8">
              <Episodes
                episodes={episodes}
                imgbackup={anime?.coverImage?.extraLarge}
                anilistId={id}
                type={anime?.format === "MOVIE" ? "MOVIE" : "TV"}
              />
            </TabsContent>

            <TabsContent value="characters" className="mt-8">
              {anime?.characters?.edges && (
                <Characters characters={anime.characters.edges} />
              )}
            </TabsContent>

            <TabsContent value="related" className="mt-8">
              <RecommendList
                geners="Related Anime"
                data={anime?.relations?.edges || []}
              />
            </TabsContent>
          </Tabs>
        </div>

        {/* Recommendations */}
        <div className="mt-12 space-y-8 pb-16">
          <RecommendList
            geners="You Might Also Like"
            data={anime?.recommendations?.nodes?.map((r: any) => ({
              relationType: "RECOMMENDATION",
              node: r.mediaRecommendation,
            })) || []}
          />
        </div>
      </div>
    </div>
  );
}

const InfoItem = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) => (
  <div className="group flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/10 transition-all">
    <div className="text-violet-400 mt-0.5 group-hover:scale-110 transition-transform">{icon}</div>
    <div>
      <p className="text-[10px] text-zinc-600 uppercase tracking-wider font-medium">{label}</p>
      <p className="text-sm font-semibold text-white mt-0.5">{value}</p>
    </div>
  </div>
);

export default Info;
