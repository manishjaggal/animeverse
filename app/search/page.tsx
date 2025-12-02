"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { FiSearch, FiFilter, FiX, FiGrid, FiList, FiChevronDown } from "react-icons/fi";
import { FaStar, FaPlay } from "react-icons/fa";
import { BsPlayFill } from "react-icons/bs";

interface Anime {
  id: number;
  title: { english: string | null; romaji: string | null };
  coverImage: { extraLarge: string; large: string; color: string | null };
  bannerImage: string | null;
  description: string | null;
  format: string;
  episodes: number | null;
  status: string;
  averageScore: number | null;
  genres: string[];
  seasonYear: number | null;
  studios: { nodes: { name: string }[] };
}

interface PageInfo {
  total: number;
  currentPage: number;
  lastPage: number;
  hasNextPage: boolean;
}

const GENRES = [
  "Action", "Adventure", "Comedy", "Drama", "Fantasy", "Horror", 
  "Mecha", "Music", "Mystery", "Psychological", "Romance", "Sci-Fi",
  "Slice of Life", "Sports", "Supernatural", "Thriller"
];

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") || "";
  const genreParam = searchParams.get("genre") || "";
  
  const [results, setResults] = useState<Anime[]>([]);
  const [pageInfo, setPageInfo] = useState<PageInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState(query);
  const [selectedGenre, setSelectedGenre] = useState(genreParam);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setSearchQuery(query);
    setSelectedGenre(genreParam);
    setPage(1);
  }, [query, genreParam]);

  useEffect(() => {
    const fetchResults = async () => {
      if (!searchQuery && !selectedGenre) {
        setResults([]);
        return;
      }
      
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (searchQuery) params.set("q", searchQuery);
        if (selectedGenre) params.set("genre", selectedGenre);
        params.set("page", page.toString());
        params.set("perPage", "24");
        
        const response = await fetch(`/api/search?${params}`);
        if (response.ok) {
          const data = await response.json();
          if (page === 1) {
            setResults(data.Page?.media || []);
          } else {
            setResults(prev => [...prev, ...(data.Page?.media || [])]);
          }
          setPageInfo(data.Page?.pageInfo || null);
        }
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [searchQuery, selectedGenre, page]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (selectedGenre) params.set("genre", selectedGenre);
    router.push(`/search?${params}`);
  };

  const handleGenreSelect = (genre: string) => {
    const newGenre = genre === selectedGenre ? "" : genre;
    setSelectedGenre(newGenre);
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (newGenre) params.set("genre", newGenre);
    router.push(`/search?${params}`);
  };

  const stripHtml = (html: string | null) => {
    if (!html) return "";
    return html.replace(/<[^>]*>/g, "").substring(0, 150) + "...";
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Search Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              {selectedGenre ? `${selectedGenre} Anime` : query ? `Search: "${query}"` : "Search Anime"}
            </h1>
            {pageInfo && (
              <p className="text-zinc-500">
                Found {pageInfo.total.toLocaleString()} results
              </p>
            )}
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search anime titles..."
                  className="w-full h-14 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 transition-all"
                />
              </div>
            </form>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`h-14 px-5 flex items-center gap-2 rounded-2xl border transition-all ${
                  showFilters || selectedGenre 
                    ? "bg-violet-600/20 border-violet-500/30 text-violet-400" 
                    : "bg-white/5 border-white/10 text-zinc-400 hover:border-white/20"
                }`}
              >
                <FiFilter size={18} />
                Filters
                {selectedGenre && (
                  <span className="w-5 h-5 rounded-full bg-violet-500 text-white text-xs flex items-center justify-center">1</span>
                )}
              </button>
              
              <div className="flex rounded-2xl border border-white/10 overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`w-12 h-14 flex items-center justify-center transition-colors ${
                    viewMode === "grid" ? "bg-white/10 text-white" : "text-zinc-500 hover:text-white"
                  }`}
                >
                  <FiGrid size={18} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`w-12 h-14 flex items-center justify-center transition-colors ${
                    viewMode === "list" ? "bg-white/10 text-white" : "text-zinc-500 hover:text-white"
                  }`}
                >
                  <FiList size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Genre Filters */}
          {showFilters && (
            <div className="mb-8 p-6 bg-white/[0.02] rounded-2xl border border-white/5 animate-slide-down">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Genres</h3>
                {selectedGenre && (
                  <button
                    onClick={() => handleGenreSelect("")}
                    className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1"
                  >
                    <FiX size={12} /> Clear
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {GENRES.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => handleGenreSelect(genre)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      selectedGenre === genre
                        ? "bg-violet-600 text-white"
                        : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/5"
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results */}
          {loading && page === 1 ? (
            <div className={viewMode === "grid" 
              ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
              : "space-y-4"
            }>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className={viewMode === "grid" ? "anime-card" : "h-32 rounded-2xl"}>
                  <div className="skeleton w-full h-full rounded-2xl" />
                </div>
              ))}
            </div>
          ) : results.length > 0 ? (
            <>
              {viewMode === "grid" ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                  {results.map((anime) => (
                    <Link key={anime.id} href={`/anime/info/${anime.id}`} className="block">
                      <div className="anime-card group cursor-pointer">
                        <Image
                          src={`/api/proxy?url=${encodeURIComponent(anime.coverImage.large || anime.coverImage.extraLarge)}`}
                          alt={anime.title.english || anime.title.romaji || ""}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                        />
                        <div className="anime-card-overlay" />
                        
                        {/* Rating */}
                        {anime.averageScore && (
                          <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md">
                            <FaStar className="text-yellow-400" size={10} />
                            <span className="text-[11px] font-bold text-white">{(anime.averageScore / 10).toFixed(1)}</span>
                          </div>
                        )}

                        {/* Status */}
                        {anime.status === "RELEASING" && (
                          <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30">
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
                            </span>
                            <span className="text-[10px] font-semibold text-emerald-400">AIRING</span>
                          </div>
                        )}

                        {/* Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform">
                            <BsPlayFill className="text-white ml-0.5" size={28} />
                          </div>
                        </div>

                        {/* Bottom Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
                          <div className="flex items-center gap-2 mb-1.5">
                            {anime.episodes && (
                              <span className="text-[10px] font-semibold text-violet-300 bg-violet-500/20 px-2 py-0.5 rounded-md">
                                {anime.episodes} EP
                              </span>
                            )}
                            {anime.format && (
                              <span className="text-[10px] text-zinc-400">{anime.format}</span>
                            )}
                          </div>
                          <h3 className="text-sm font-semibold text-white line-clamp-2 leading-snug">
                            {anime.title.english || anime.title.romaji}
                          </h3>
                        </div>
                        
                        <div className="absolute inset-0 rounded-2xl ring-1 ring-white/5 group-hover:ring-violet-500/40 transition-all" />
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {results.map((anime) => (
                    <Link key={anime.id} href={`/anime/info/${anime.id}`} className="block">
                      <div className="flex gap-4 p-4 bg-white/[0.02] rounded-2xl border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all group">
                        <div className="relative w-24 sm:w-32 aspect-[2/3] rounded-xl overflow-hidden flex-shrink-0">
                          <Image
                            src={`/api/proxy?url=${encodeURIComponent(anime.coverImage.large || anime.coverImage.extraLarge)}`}
                            alt={anime.title.english || anime.title.romaji || ""}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex-1 py-1">
                          <h3 className="text-lg font-semibold text-white group-hover:text-violet-400 transition-colors line-clamp-1 mb-2">
                            {anime.title.english || anime.title.romaji}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            {anime.averageScore && (
                              <span className="flex items-center gap-1 text-xs text-yellow-400">
                                <FaStar size={10} /> {(anime.averageScore / 10).toFixed(1)}
                              </span>
                            )}
                            {anime.format && (
                              <span className="text-xs text-zinc-500">{anime.format}</span>
                            )}
                            {anime.episodes && (
                              <span className="text-xs text-zinc-500">{anime.episodes} Episodes</span>
                            )}
                            {anime.seasonYear && (
                              <span className="text-xs text-zinc-500">{anime.seasonYear}</span>
                            )}
                            {anime.status === "RELEASING" && (
                              <span className="text-xs text-emerald-400">Airing</span>
                            )}
                          </div>
                          <p className="text-sm text-zinc-500 line-clamp-2 hidden sm:block">
                            {stripHtml(anime.description)}
                          </p>
                          <div className="flex flex-wrap gap-1.5 mt-3 hidden sm:flex">
                            {anime.genres?.slice(0, 3).map((genre) => (
                              <span key={genre} className="text-[10px] text-zinc-400 bg-white/5 px-2 py-1 rounded-md">
                                {genre}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Load More */}
              {pageInfo?.hasNextPage && (
                <div className="mt-12 text-center">
                  <button
                    onClick={() => setPage(p => p + 1)}
                    disabled={loading}
                    className="px-8 py-3.5 bg-white/5 text-white font-medium rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all disabled:opacity-50 flex items-center gap-2 mx-auto"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Loading...
                      </>
                    ) : (
                      <>
                        Load More
                        <FiChevronDown size={18} />
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          ) : !loading && (searchQuery || selectedGenre) ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                <FiSearch size={32} className="text-zinc-600" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-400 mb-2">No results found</h3>
              <p className="text-zinc-600">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                <FiSearch size={32} className="text-zinc-600" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-400 mb-2">Start searching</h3>
              <p className="text-zinc-600">Enter a search term or select a genre to find anime</p>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
