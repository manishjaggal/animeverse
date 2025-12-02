"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { FiArrowRight } from "react-icons/fi";

const GENRES = [
  { name: "Action", icon: "⚔️", color: "from-red-500 to-orange-500", description: "High-energy battles and thrilling combat sequences" },
  { name: "Adventure", icon: "🗺️", color: "from-emerald-500 to-teal-500", description: "Epic journeys and exciting explorations" },
  { name: "Comedy", icon: "😂", color: "from-yellow-500 to-amber-500", description: "Hilarious moments and laugh-out-loud humor" },
  { name: "Drama", icon: "🎭", color: "from-blue-500 to-indigo-500", description: "Emotional stories that touch the heart" },
  { name: "Fantasy", icon: "🔮", color: "from-purple-500 to-violet-500", description: "Magical worlds and mystical adventures" },
  { name: "Horror", icon: "👻", color: "from-gray-600 to-slate-800", description: "Spine-chilling tales of terror" },
  { name: "Mecha", icon: "🤖", color: "from-cyan-500 to-blue-500", description: "Giant robots and mechanical warfare" },
  { name: "Music", icon: "🎵", color: "from-pink-500 to-rose-500", description: "Stories centered around music and performance" },
  { name: "Mystery", icon: "🔍", color: "from-slate-500 to-zinc-600", description: "Puzzling plots and detective stories" },
  { name: "Psychological", icon: "🧠", color: "from-violet-600 to-purple-800", description: "Mind-bending psychological narratives" },
  { name: "Romance", icon: "💕", color: "from-pink-400 to-rose-500", description: "Heartwarming love stories" },
  { name: "Sci-Fi", icon: "🚀", color: "from-cyan-400 to-blue-600", description: "Futuristic technology and space exploration" },
  { name: "Slice of Life", icon: "☕", color: "from-amber-400 to-orange-400", description: "Everyday moments and relatable experiences" },
  { name: "Sports", icon: "⚽", color: "from-green-500 to-emerald-600", description: "Athletic competitions and team spirit" },
  { name: "Supernatural", icon: "✨", color: "from-indigo-500 to-purple-600", description: "Otherworldly powers and beings" },
  { name: "Thriller", icon: "🔪", color: "from-red-600 to-rose-800", description: "Suspenseful and edge-of-your-seat stories" },
];

export default function GenresPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Browse by <span className="gradient-text">Genre</span>
            </h1>
            <p className="text-zinc-500 max-w-2xl mx-auto">
              Discover anime by your favorite genres. From action-packed adventures to heartwarming romances, 
              find the perfect show for your mood.
            </p>
          </div>

          {/* Genre Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {GENRES.map((genre, index) => (
              <Link
                key={genre.name}
                href={`/search?genre=${encodeURIComponent(genre.name)}`}
                className="group relative overflow-hidden rounded-2xl p-6 bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-500 animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${genre.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                <div className={`absolute -right-20 -top-20 w-40 h-40 bg-gradient-to-br ${genre.color} opacity-5 rounded-full blur-3xl group-hover:opacity-20 transition-opacity duration-500`} />
                
                <div className="relative">
                  {/* Icon */}
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {genre.icon}
                  </div>
                  
                  {/* Title */}
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-violet-300 transition-all">
                    {genre.name}
                  </h2>
                  
                  {/* Description */}
                  <p className="text-sm text-zinc-500 mb-4 line-clamp-2">
                    {genre.description}
                  </p>
                  
                  {/* Arrow */}
                  <div className="flex items-center gap-2 text-sm font-medium text-zinc-400 group-hover:text-violet-400 transition-colors">
                    Explore
                    <FiArrowRight className="transform group-hover:translate-x-1 transition-transform" size={16} />
                  </div>
                </div>
                
                {/* Border Glow on Hover */}
                <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}>
                  <div className={`absolute inset-0 rounded-2xl ring-1 ring-inset bg-gradient-to-br ${genre.color} opacity-20`} />
                </div>
              </Link>
            ))}
          </div>

          {/* Popular Combinations */}
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Popular Combinations</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Action + Fantasy",
                "Romance + Comedy", 
                "Sci-Fi + Mecha",
                "Supernatural + Horror",
                "Drama + Slice of Life",
                "Adventure + Fantasy"
              ].map((combo) => (
                <button
                  key={combo}
                  className="px-5 py-2.5 bg-white/5 text-zinc-400 rounded-xl border border-white/5 hover:bg-white/10 hover:border-white/10 hover:text-white transition-all"
                >
                  {combo}
                </button>
              ))}
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

