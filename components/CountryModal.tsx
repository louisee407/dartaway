"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export interface CountryModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: {
    name: string;
    capital: string;
    code: string;
  } | null;
  weather: {
    temperature: number;
    description: string;
    emoji: string;
    windspeed: number;
  } | null;
  funFact: string | null;
  slackMessage: string | null;
  isLoading: boolean;
}

export default function CountryModal({
  isOpen,
  onClose,
  country,
  weather,
  funFact,
  slackMessage,
  isLoading,
}: CountryModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!slackMessage) return;
    await navigator.clipboard.writeText(slackMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && country && (
        <>
          {/* ── Backdrop ─────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* ── Modal ────────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", damping: 22, stiffness: 280 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            // Stop overlay click from bubbling through the modal
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl"
              style={{
                background: "#1a1a2e",
                border: "1px solid transparent",
                backgroundClip: "padding-box",
                boxShadow:
                  "0 0 0 1px rgba(249,115,22,0.4), 0 0 40px rgba(249,115,22,0.15), 0 25px 50px rgba(0,0,0,0.6)",
              }}
            >
              {/* Gradient border overlay */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(249,115,22,0.3) 0%, rgba(139,92,246,0.2) 100%)",
                  zIndex: -1,
                }}
              />

              {/* ── Close button ───────────────────────────────────────── */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center
                  rounded-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white
                  transition-all duration-150 text-lg leading-none"
                aria-label="Fermer"
              >
                ×
              </button>

              <div className="p-6 space-y-5">
                {/* ── Header ─────────────────────────────────────────── */}
                <div className="flex items-center gap-4">
                  <div className="shrink-0 w-12 h-8 rounded overflow-hidden shadow-md">
                    <Image
                      src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                      alt={`Drapeau ${country.name}`}
                      width={40}
                      height={27}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white leading-tight">
                      {country.name}
                    </h2>
                    <p className="text-slate-400 text-sm mt-0.5">
                      🏛️ {country.capital}
                    </p>
                  </div>
                </div>

                {/* ── Weather ────────────────────────────────────────── */}
                <div className="rounded-xl bg-white/5 border border-white/8 p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    Météo actuelle
                  </p>
                  {isLoading || !weather ? (
                    <SkeletonWeather />
                  ) : (
                    <div className="flex items-center gap-4">
                      <span className="text-4xl">{weather.emoji}</span>
                      <div>
                        <p className="text-2xl font-bold text-white">
                          {weather.temperature}°C
                        </p>
                        <p className="text-slate-400 text-sm">{weather.description}</p>
                      </div>
                      <div className="ml-auto text-right">
                        <p className="text-white font-semibold">{weather.windspeed} km/h</p>
                        <p className="text-slate-500 text-xs">vent</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* ── Fun fact ───────────────────────────────────────── */}
                <div className="rounded-xl bg-white/5 border border-white/8 p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    Le saviez-vous 🧠
                  </p>
                  {isLoading || !funFact ? (
                    <SkeletonText lines={3} />
                  ) : (
                    <p className="text-slate-200 text-sm leading-relaxed">{funFact}</p>
                  )}
                </div>

                {/* ── Slack message ──────────────────────────────────── */}
                <div className="rounded-xl bg-white/5 border border-white/8 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Message Slack 💬
                    </p>
                    {!isLoading && slackMessage && (
                      <button
                        onClick={handleCopy}
                        className={`text-xs px-3 py-1 rounded-full font-medium transition-all duration-200
                          ${copied
                            ? "bg-green-500/20 text-green-400 border border-green-500/30"
                            : "bg-white/10 text-slate-300 hover:bg-white/20 border border-white/10"
                          }`}
                      >
                        {copied ? "✓ Copié !" : "Copier"}
                      </button>
                    )}
                  </div>
                  {isLoading || !slackMessage ? (
                    <SkeletonText lines={5} />
                  ) : (
                    <pre
                      className="text-slate-200 text-xs leading-relaxed whitespace-pre-wrap font-mono
                        bg-black/30 rounded-lg p-3 border border-white/5"
                    >
                      {slackMessage}
                    </pre>
                  )}
                </div>

                {/* ── CTA ────────────────────────────────────────────── */}
                <button
                  onClick={onClose}
                  className="w-full py-3 rounded-full font-bold text-white
                    bg-orange-500 hover:bg-orange-400 active:scale-[0.98]
                    transition-all duration-150 shadow-lg shadow-orange-500/25"
                >
                  Relancer une fléchette 🎯
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ── Skeleton loaders ─────────────────────────────────────────────────────── */

function SkeletonWeather() {
  return (
    <div className="flex items-center gap-4 animate-pulse">
      <div className="w-10 h-10 rounded-full bg-white/10" />
      <div className="space-y-2">
        <div className="h-6 w-16 rounded bg-white/10" />
        <div className="h-3 w-28 rounded bg-white/10" />
      </div>
    </div>
  );
}

function SkeletonText({ lines }: { lines: number }) {
  return (
    <div className="space-y-2 animate-pulse">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3 rounded bg-white/10"
          style={{ width: i === lines - 1 ? "60%" : "100%" }}
        />
      ))}
    </div>
  );
}
