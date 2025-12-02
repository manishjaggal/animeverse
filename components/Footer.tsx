"use client";

import React from "react";
import Link from "next/link";
import { HiSparkles } from "react-icons/hi2";
import { FiGithub, FiTwitter, FiHeart, FiMail, FiMessageCircle } from "react-icons/fi";
import { SiDiscord, SiReddit } from "react-icons/si";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    browse: [
      { label: "Home", href: "/" },
      { label: "Trending", href: "/#trending" },
      { label: "Popular", href: "/#popular" },
      { label: "New Releases", href: "/search?sort=NEW" },
      { label: "Random", href: "/random" },
    ],
    genres: [
      { label: "Action", href: "/search?genre=Action" },
      { label: "Romance", href: "/search?genre=Romance" },
      { label: "Comedy", href: "/search?genre=Comedy" },
      { label: "Fantasy", href: "/search?genre=Fantasy" },
      { label: "Slice of Life", href: "/search?genre=Slice%20of%20Life" },
    ],
    support: [
      { label: "Help Center", href: "#" },
      { label: "FAQ", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Report Issue", href: "#" },
    ],
    legal: [
      { label: "Terms of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "DMCA", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: FiGithub, href: "https://github.com", label: "GitHub" },
    { icon: FiTwitter, href: "https://twitter.com", label: "Twitter" },
    { icon: SiDiscord, href: "https://discord.com", label: "Discord" },
    { icon: SiReddit, href: "https://reddit.com", label: "Reddit" },
  ];

  return (
    <footer className="relative border-t border-white/5 bg-[#0a0a0f]">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-violet-900/5 to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Brand Section */}
            <div className="col-span-2 md:col-span-6 lg:col-span-4 space-y-6">
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-500 rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity" />
                  <div className="relative w-10 h-10 bg-gradient-to-br from-violet-600 to-pink-500 rounded-xl flex items-center justify-center">
                    <HiSparkles className="text-white" size={20} />
                  </div>
                </div>
                <span className="text-xl font-bold">
                  <span className="text-white">Anime</span>
                  <span className="gradient-text">verse</span>
                </span>
              </Link>
              
              <p className="text-sm text-zinc-500 leading-relaxed max-w-sm">
                Your premium destination for streaming anime. Discover new shows, 
                track your favorites, and connect with fellow anime enthusiasts.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-500 hover:text-white border border-white/5 hover:border-white/10 transition-all duration-200"
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>

              {/* Newsletter */}
              <div className="pt-4">
                <p className="text-sm font-medium text-zinc-400 mb-3">Subscribe to updates</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 h-11 px-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10 transition-all"
                  />
                  <button className="h-11 px-5 bg-gradient-to-r from-violet-600 to-pink-500 text-white text-sm font-medium rounded-xl hover:opacity-90 transition-opacity">
                    <FiMail size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Links Sections */}
            <div className="col-span-1 md:col-span-2 lg:col-span-2">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
                Browse
              </h4>
              <ul className="space-y-3">
                {footerLinks.browse.map((item) => (
                  <li key={item.label}>
                    <Link 
                      href={item.href} 
                      className="text-sm text-zinc-500 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-1 md:col-span-2 lg:col-span-2">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
                Genres
              </h4>
              <ul className="space-y-3">
                {footerLinks.genres.map((item) => (
                  <li key={item.label}>
                    <Link 
                      href={item.href} 
                      className="text-sm text-zinc-500 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-1 md:col-span-2 lg:col-span-2">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
                Support
              </h4>
              <ul className="space-y-3">
                {footerLinks.support.map((item) => (
                  <li key={item.label}>
                    <Link 
                      href={item.href} 
                      className="text-sm text-zinc-500 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-1 md:col-span-2 lg:col-span-2">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
                Legal
              </h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((item) => (
                  <li key={item.label}>
                    <Link 
                      href={item.href} 
                      className="text-sm text-zinc-500 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-600">
              © {currentYear} Animeverse. All rights reserved. We do not store any files.
            </p>
            <div className="flex items-center gap-4">
              <p className="text-xs text-zinc-600 flex items-center gap-1.5">
                Made with <FiHeart className="text-pink-500 animate-pulse" size={12} /> for anime fans
              </p>
              <span className="text-zinc-700">•</span>
              <a 
                href="#" 
                className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors flex items-center gap-1.5"
              >
                <FiMessageCircle size={12} /> Feedback
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
