"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Episodes from "../../components/Episodes";
import parse from "html-react-parser";
import { useQuery } from "@tanstack/react-query";
import { FaStar } from "react-icons/fa";
import { IoMdArrowRoundBack } from "react-icons/io";
import { HiSparkles } from "react-icons/hi2";
import { FiServer, FiInfo, FiAlertTriangle } from "react-icons/fi";
import EpisodeServers from "./../../components/EpisodeServers";

const fetchEpisodes = async (id: string) => {
  const res = await fetch(`/api/anime-episodes?id=${id}`);
  if (!res.ok) throw new Error("Failed");
  const data = await res.json();
  return Array.isArray(data)
    ? data.map((ep: any) => ({
        id: ep.number ?? null,
        number: ep.number ?? null,
        title: ep.title ?? "",
        img: ep.image ?? "",
        description: ep.description ?? "",
        isFiller: ep.isFiller ?? false,
      }))
    : [];
};

const fetchDetails = async (id: string) => {
  const res = await fetch(`/api/anime-info?id=${id}`);
  if (!res.ok) throw new Error("Failed");
  return (await res.json()).Media;
};

const servers = [
  { id: "server1", name: "VidsrcMe" },
  { id: "server2", name: "VidSrc CC" },
  { id: "server3", name: "Videasy" },
  { id: "server4", name: "111Movies" },
  { id: "server5", name: "GDrive" },
  { id: "server6", name: "VidSrc CX" },
  { id: "server7", name: "VidZee" },
  { id: "server8", name: "NonTonGo" },
  { id: "server9", name: "VidFast" },
  { id: "server10", name: "VidLink" },
  { id: "server11", name: "NetPlayz" },
  { id: "server12", name: "Mapple" },
  { id: "built-ar", name: "Built Sub" },
];

const serverLinks: Record<string, (id: string, s: string, e: string, t: string) => string> = {
  server1: (id, s, e, t) => t === "MOVIE" ? `https://vidsrcme.ru/embed/movie?tmdb=${id}` : `https://vidsrcme.ru/embed/tv?tmdb=${id}&season=${s}&episode=${e}`,
  server2: (id, s, e, t) => t === "MOVIE" ? `https://vidsrc.cc/v2/embed/movie/${id}` : `https://vidsrc.cc/v2/embed/tv/${id}/${s}/${e}`,
  server3: (id, s, e, t) => t === "MOVIE" ? `https://player.videasy.net/movie/${id}` : `https://player.videasy.net/tv/${id}/${s}/${e}`,
  server4: (id, s, e, t) => t === "MOVIE" ? `https://111movies.com/movie/${id}` : `https://111movies.com/tv/${id}/${s}/${e}`,
  server5: (id, s, e, t) => t === "MOVIE" ? `https://godriveplayer.com/player.php?tmdb=${id}` : `https://godriveplayer.com/player.php?type=series&tmdb=${id}&season=${s}&episode=${e}`,
  server6: (id, s, e, t) => t === "MOVIE" ? `https://vidsrc.cx/embed/movie/${id}` : `https://vidsrc.cx/embed/tv/${id}/${s}/${e}`,
  server7: (id, s, e, t) => t === "MOVIE" ? `https://player.vidzee.wtf/embed/movie/${id}` : `https://player.vidzee.wtf/embed/tv/${id}/${s}/${e}`,
  server8: (id, s, e, t) => t === "MOVIE" ? `https://www.nontongo.win/embed/movie/${id}` : `https://www.nontongo.win/embed/tv/${id}/${s}/${e}`,
  server9: (id, s, e, t) => t === "MOVIE" ? `https://vidfast.pro/movie/${id}?autoPlay=true` : `https://vidfast.pro/tv/${id}/${s}/${e}?autoPlay=true`,
  server10: (id, s, e, t) => t === "MOVIE" ? `https://vidlink.pro/movie/${id}` : `https://vidlink.pro/tv/${id}/${s}/${e}`,
  server11: (id, s, e, t) => t === "MOVIE" ? `https://netplayz.live/watch?type=movie&id=${id}&play=true` : `https://netplayz.live/watch?type=tv&id=${id}&s=${s}&e=${e}&play=true`,
  server12: (id, s, e, t) => t === "MOVIE" ? `https://mapple.uk/watch/movie/${id}` : `https://mapple.uk/watch/tv/${id}-${s}-${e}`,
};

const PlayerContent = () => {
  const params = useSearchParams();
  const router = useRouter();
  const [server, setServer] = useState("server1");
  const [iframe, setIframe] = useState("");
  const [fetchedTmdbId, setFetchedTmdbId] = useState<string | null>(null);
  const [fetchedSeason, setFetchedSeason] = useState<string | null>(null);

  const urlTmdbId = params.get("tmdbId");
  const type = params.get("type");
  const urlSeason = params.get("season");
  const episode = params.get("episode");
  const anilistId = params.get("anilistId");

  // Use fetched values if URL values are missing/empty
  const tmdbId = urlTmdbId || fetchedTmdbId;
  const season = urlSeason || fetchedSeason || "1";

  const { data: episodes } = useQuery({
    queryKey: ["ep", anilistId],
    queryFn: () => fetchEpisodes(anilistId!),
    enabled: !!anilistId,
  });

  const { data: anime } = useQuery({
    queryKey: ["details", anilistId],
    queryFn: () => fetchDetails(anilistId!),
    enabled: !!anilistId,
  });

  // Fetch tmdbId if not provided in URL
  useEffect(() => {
    const fetchTmdbId = async () => {
      if (!urlTmdbId && anilistId) {
        try {
          const res = await fetch(`/api/anime-id?id=${anilistId}`);
          if (res.ok) {
            const data = await res.json();
            if (data.tmdb_id) {
              setFetchedTmdbId(String(data.tmdb_id));
              setFetchedSeason(String(data.current_season || 1));
            }
          }
        } catch (e) {
          console.error("Failed to fetch tmdbId:", e);
        }
      }
    };
    fetchTmdbId();
  }, [urlTmdbId, anilistId]);

  useEffect(() => {
    if (server === "built-ar") {
      setIframe("");
      return;
    }
    if (tmdbId && serverLinks[server]) {
      setIframe(serverLinks[server](tmdbId, season, episode || "1", type || "TV"));
    }
  }, [tmdbId, type, season, episode, server]);

  const getSeason = (title: string | null) => {
    if (!title) return 1;
    const m = title.match(/Season\s+(\d+)/i);
    return m ? parseInt(m[1], 10) : 1;
  };

  return (
    <div className="min-h-screen bg-[#08080c]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 nav-solid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center transition-colors"
          >
            <IoMdArrowRoundBack size={20} className="text-white" />
          </button>

          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-pink-500 rounded-lg flex items-center justify-center">
              <HiSparkles className="text-white" size={14} />
            </div>
          </Link>

          {/* Server Selector */}
          <div className="relative">
            <FiServer className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
            <select
              value={server}
              onChange={(e) => setServer(e.target.value)}
              className="appearance-none bg-[#0e0e14] border border-white/5 text-white text-sm pl-9 pr-8 py-2 rounded-xl focus:outline-none focus:border-violet-500/50 cursor-pointer"
            >
              {servers.map((s) => (
                <option key={s.id} value={s.id} className="bg-[#14141c]">
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </nav>

      {/* Main */}
      <div className="pt-20 pb-12 max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Player */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black ring-1 ring-white/10 shadow-2xl">
          {server === "built-ar" ? (
            <EpisodeServers animeName={anime?.title?.romaji} episodeNumber={episode} />
          ) : iframe ? (
            <iframe
              src={iframe}
              title="Player"
              className="w-full h-full"
              frameBorder="0"
              referrerPolicy="origin"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>

        {/* Now Playing Card */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="p-4 bg-gradient-to-r from-violet-500/10 to-pink-500/10 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="live-indicator" />
              <div>
                <p className="font-semibold text-white">Now Watching</p>
                <p className="text-sm text-violet-300">
                  {type === "MOVIE" ? "Movie" : `Episode ${episode || 1}`}
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-3 text-sm">
            <div className="flex items-start gap-2 text-zinc-500">
              <FiInfo size={14} className="mt-0.5 flex-shrink-0" />
              <p>If the current server doesn't work, try switching to another one.</p>
            </div>
            <div className="flex items-start gap-2 text-amber-500/80">
              <FiAlertTriangle size={14} className="mt-0.5 flex-shrink-0" />
              <p>Servers are third-party. We have no control over their ads.</p>
            </div>
          </div>

          {anime && (
            <div className="p-4 border-t border-white/5">
              <div className="flex gap-4">
                <div className="relative w-24 h-36 rounded-xl overflow-hidden flex-shrink-0 ring-1 ring-white/10">
                  {anime?.coverImage?.extraLarge && (
                    <img src={anime.coverImage.extraLarge} alt="" className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="flex-1 min-w-0 space-y-2">
                  <h2 className="text-lg font-semibold text-white line-clamp-2">
                    {anime?.title?.english || anime?.title?.romaji}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    {anime?.averageScore && (
                      <span className="badge badge-rating">
                        <FaStar size={10} />
                        {(anime.averageScore / 10).toFixed(1)}
                      </span>
                    )}
                    <span className={`badge ${anime?.status === "RELEASING" ? "badge-status-airing" : "badge-status-finished"}`}>
                      {anime?.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 line-clamp-1">
                    {anime?.genres?.join(" • ")}
                  </p>
                </div>
              </div>
              {anime?.description && (
                <p className="mt-4 text-sm text-zinc-500 line-clamp-3 leading-relaxed">
                  {parse(anime.description.replace(/<[^>]*>/g, ""))}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Episodes */}
        {anilistId && episodes && anime && (
          <Episodes
            episodes={episodes.map((ep: any) => ({ ...ep, season: getSeason(anime?.title?.english) }))}
            imgbackup={anime?.coverImage?.extraLarge}
            anilistId={parseInt(anilistId, 10)}
            type={type || "TV"}
          />
        )}
      </div>
    </div>
  );
};

const PlayerPage = () => (
  <Suspense
    fallback={
      <div className="min-h-screen bg-[#08080c] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }
  >
    <PlayerContent />
  </Suspense>
);

export default PlayerPage;
