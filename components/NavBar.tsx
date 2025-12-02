"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiSearch, FiMenu, FiX, FiUser, FiBookmark, FiSettings, FiLogOut } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";

interface SearchResult {
  id: number;
  title: { english: string | null; romaji: string | null };
  coverImage: { medium: string };
  format: string;
  status: string;
}

const Navbar = () => {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const searchAnime = async () => {
      if (searchQuery.length < 2) {
        setSearchResults([]);
        return;
      }
      setIsSearching(true);
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
        if (response.ok) {
          const data = await response.json();
          setSearchResults(data.Page?.media?.slice(0, 6) || []);
        }
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsSearching(false);
      }
    };

    const debounce = setTimeout(searchAnime, 300);
    return () => clearTimeout(debounce);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "nav-solid py-3" : "nav-blur py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-500 rounded-xl blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-violet-600 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                  <HiSparkles className="text-white" size={20} />
                </div>
              </div>
              <div className="flex items-baseline">
                <span className="text-xl font-bold text-white tracking-tight">Anime</span>
                <span className="text-xl font-bold gradient-text tracking-tight">verse</span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1 bg-white/[0.03] rounded-xl p-1.5">
              {[
                { href: "/", label: "Home" },
                { href: "/#trending", label: "Trending" },
                { href: "/#popular", label: "Popular" },
                { href: "/genres", label: "Genres" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white rounded-lg hover:bg-white/10 transition-all duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 flex items-center justify-center transition-all duration-200 group"
              >
                <FiSearch size={18} className="text-zinc-400 group-hover:text-white transition-colors" />
              </button>

              {/* Profile Dropdown */}
              <div className="relative" ref={profileRef}>
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="relative group"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-pink-500 rounded-xl blur opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                  <img
                    src="https://raw.githubusercontent.com/bestwall2/AniBox/refs/heads/main/app/images/profile.jpg"
                    alt="Profile"
                    className="relative w-10 h-10 rounded-xl object-cover ring-2 ring-white/10 group-hover:ring-violet-500/50 transition-all duration-300"
                  />
                </button>

                {/* Profile Menu */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-[#14141c] border border-white/10 rounded-2xl shadow-xl shadow-black/40 overflow-hidden animate-scale-in origin-top-right">
                    <div className="p-4 border-b border-white/5">
                      <p className="font-semibold text-white">Guest User</p>
                      <p className="text-xs text-zinc-500 mt-0.5">Welcome to Animeverse</p>
                    </div>
                    <div className="p-2">
                      {[
                        { icon: FiUser, label: "Profile", href: "#" },
                        { icon: FiBookmark, label: "Watchlist", href: "#" },
                        { icon: FiSettings, label: "Settings", href: "#" },
                      ].map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="flex items-center gap-3 px-3 py-2.5 text-sm text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <item.icon size={16} />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <div className="p-2 border-t border-white/5">
                      <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
                        <FiLogOut size={16} />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <FiX size={20} className="text-zinc-400" />
                ) : (
                  <FiMenu size={20} className="text-zinc-400" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              isMobileMenuOpen ? "max-h-64 mt-4" : "max-h-0"
            }`}
          >
            <div className="py-2 space-y-1 border-t border-white/5">
              {[
                { href: "/", label: "Home" },
                { href: "/#trending", label: "Trending" },
                { href: "/#popular", label: "Popular" },
                { href: "/genres", label: "Genres" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-20 px-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsSearchOpen(false)}
          />
          
          {/* Search Container */}
          <div ref={searchRef} className="relative w-full max-w-2xl animate-slide-down">
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className="relative">
                <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500" size={22} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search anime..."
                  autoFocus
                  className="w-full h-16 pl-14 pr-14 bg-[#14141c] border border-white/10 rounded-2xl text-white placeholder-zinc-500 text-lg focus:outline-none focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-xl hover:bg-white/10 transition-colors"
                >
                  <IoClose className="text-zinc-500" size={24} />
                </button>
              </div>
            </form>

            {/* Search Results */}
            {(searchResults.length > 0 || isSearching) && (
              <div className="mt-3 bg-[#14141c] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
                {isSearching ? (
                  <div className="p-6 text-center text-zinc-500">
                    <div className="w-6 h-6 border-2 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Searching...
                  </div>
                ) : (
                  <div className="p-2">
                    {searchResults.map((anime) => (
                      <Link
                        key={anime.id}
                        href={`/anime/info/${anime.id}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-xl transition-colors"
                      >
                        <img
                          src={anime.coverImage.medium}
                          alt={anime.title.english || anime.title.romaji || ""}
                          className="w-12 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-white truncate">
                            {anime.title.english || anime.title.romaji}
                          </h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-zinc-500">{anime.format}</span>
                            <span className="text-xs text-zinc-600">•</span>
                            <span className={`text-xs ${anime.status === "RELEASING" ? "text-emerald-400" : "text-zinc-500"}`}>
                              {anime.status === "RELEASING" ? "Airing" : "Finished"}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                    {searchQuery.length >= 2 && (
                      <button
                        onClick={() => {
                          router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
                          setIsSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="w-full mt-2 p-3 text-sm text-violet-400 hover:bg-violet-500/10 rounded-xl transition-colors text-center"
                      >
                        View all results for "{searchQuery}"
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Quick Links */}
            {searchQuery.length < 2 && !searchResults.length && (
              <div className="mt-3 p-4 bg-[#14141c]/50 border border-white/5 rounded-2xl">
                <p className="text-xs text-zinc-600 uppercase tracking-wider mb-3">Quick Links</p>
                <div className="flex flex-wrap gap-2">
                  {["Action", "Romance", "Comedy", "Fantasy", "Slice of Life", "Horror"].map((genre) => (
                    <button
                      key={genre}
                      onClick={() => {
                        router.push(`/search?genre=${encodeURIComponent(genre)}`);
                        setIsSearchOpen(false);
                      }}
                      className="px-4 py-2 text-sm text-zinc-400 bg-white/5 hover:bg-white/10 rounded-xl transition-colors"
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
