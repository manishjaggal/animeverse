"use client";

import React from "react";
import Slider from "./Slider";
import ListItems from "./ListItems";
import Navbar from "./NavBar";
import Footer from "./Footer";
import { FiTrendingUp, FiStar, FiHeart, FiClock, FiZap } from "react-icons/fi";
import Link from "next/link";

const QuickGenres = () => {
  const genres = [
    { name: "Action", color: "from-red-500 to-orange-500", icon: "⚔️" },
    { name: "Romance", color: "from-pink-500 to-rose-500", icon: "💕" },
    { name: "Comedy", color: "from-yellow-500 to-amber-500", icon: "😂" },
    { name: "Fantasy", color: "from-purple-500 to-indigo-500", icon: "🔮" },
    { name: "Horror", color: "from-gray-600 to-slate-800", icon: "👻" },
    { name: "Sci-Fi", color: "from-cyan-500 to-blue-500", icon: "🚀" },
  ];

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-cyan-500 to-blue-500" />
        <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
          Browse by Genre
          <span className="text-lg">🎭</span>
        </h2>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {genres.map((genre) => (
          <Link
            key={genre.name}
            href={`/search?genre=${encodeURIComponent(genre.name)}`}
            className="group relative overflow-hidden rounded-2xl p-4 sm:p-6 text-center transition-all duration-300 hover:scale-105"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${genre.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
            <div className={`absolute inset-0 bg-gradient-to-br ${genre.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity`} />
            <div className="relative">
              <span className="text-2xl sm:text-3xl mb-2 block">{genre.icon}</span>
              <span className="text-xs sm:text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                {genre.name}
              </span>
            </div>
            <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-white/20 transition-all" />
          </Link>
        ))}
      </div>
    </section>
  );
};

const StatsSection = () => {
  const stats = [
    { label: "Anime Titles", value: "10K+", icon: FiZap },
    { label: "Episodes", value: "500K+", icon: FiClock },
    { label: "Active Users", value: "1M+", icon: FiHeart },
    { label: "Daily Views", value: "5M+", icon: FiTrendingUp },
  ];

  return (
    <section className="py-12 mb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="relative group p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-white/10 transition-all duration-300"
          >
            <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <stat.icon size={40} />
            </div>
            <div className="relative">
              <p className="text-2xl sm:text-3xl font-bold gradient-text mb-1">{stat.value}</p>
              <p className="text-sm text-zinc-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-12 mb-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-900/30 via-purple-900/20 to-pink-900/30 border border-white/10">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] opacity-10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl" />
        
        <div className="relative px-6 py-12 sm:px-12 sm:py-16 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
            Join the <span className="gradient-text">Animeverse</span> Community
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-8">
            Create an account to save your favorites, track your watch history, and get personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-violet-600 to-pink-500 text-white font-semibold rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Create Free Account
            </button>
            <button className="w-full sm:w-auto px-8 py-3.5 bg-white/10 text-white font-medium rounded-xl border border-white/10 hover:bg-white/15 hover:border-white/20 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const FirstPage = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Navbar */}
      <Navbar />
      
      {/* Main Content */}
      <main>
        {/* Hero/Featured Section */}
        <section>
          <Slider />
        </section>
        
        {/* Content Sections */}
        <div className="relative z-10 -mt-20 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
            
            {/* Trending Section */}
            <section id="trending" className="pt-4">
              <ListItems 
                geners="Trending Now" 
                apiPath="/api/trending-anime" 
                emoji="🔥"
              />
            </section>
            
            {/* Quick Genre Browse */}
            <QuickGenres />
            
            {/* Top Rated Section */}
            <section>
              <ListItems 
                geners="Top Rated" 
                apiPath="/api/top-anime" 
                emoji="⭐"
                showRank={true}
              />
            </section>
            
            {/* Stats */}
            <StatsSection />
            
            {/* Popular Section */}
            <section id="popular">
              <ListItems
                geners="Most Popular"
                apiPath="/api/favorites-anime"
                emoji="💜"
              />
            </section>

            {/* New Releases Section */}
            <section>
              <ListItems
                geners="New Releases"
                apiPath="/api/popular-anime"
                emoji="✨"
              />
            </section>
            
            {/* CTA Section */}
            <CTASection />
            
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default FirstPage;
