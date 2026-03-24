"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import WorldMap from "@/components/WorldMap";
import DartAnimation from "@/components/DartAnimation";
import CountryModal from "@/components/CountryModal";
import ThrowButton from "@/components/ThrowButton";
import { COUNTRIES, type Country } from "@/lib/countries";
import type { WeatherResponse } from "@/app/api/weather/route";
import type { CountryInfoResponse } from "@/app/api/country-info/route";

// ─── Types ───────────────────────────────────────────────────────────────────

type Phase = "idle" | "preparing" | "flying" | "landed";

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Home() {
  // Refs
  const mapRef = useRef<HTMLDivElement>(null);
  const pendingThrow = useRef(false);

  // Core state
  const [phase, setPhase] = useState<Phase>("idle");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [dartTarget, setDartTarget] = useState({ x: 0, y: 0 });

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  // API data
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [funFact, setFunFact] = useState<string | null>(null);
  const [slackMessage, setSlackMessage] = useState<string | null>(null);
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);
  const [isLoadingInfo, setIsLoadingInfo] = useState(false);

  // ── Start fetching as soon as the dart is in flight ────────────────────────
  useEffect(() => {
    if (phase !== "flying" || !selectedCountry) return;

    setWeatherData(null);
    setFunFact(null);
    setSlackMessage(null);
    setIsLoadingWeather(true);
    setIsLoadingInfo(true);

    fetch(`/api/weather?lat=${selectedCountry.lat}&lng=${selectedCountry.lng}`)
      .then((r) => r.json() as Promise<WeatherResponse>)
      .then((w) => {
        setWeatherData(w);
        setIsLoadingWeather(false);

        // Chain: country-info needs weather data
        return fetch("/api/country-info", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            countryCode: selectedCountry.code,
            countryName: selectedCountry.name,
            capital: selectedCountry.capital,
            temperature: w.temperature,
            weatherDescription: w.description,
          }),
        });
      })
      .then((r) => r.json() as Promise<CountryInfoResponse>)
      .then((info) => {
        setFunFact(info.funFact);
        setSlackMessage(info.slackMessage);
      })
      .catch(() => {})
      .finally(() => setIsLoadingInfo(false));
  }, [phase, selectedCountry]);

  // ── Throw: pick random country, wait for projection ────────────────────────
  const throwDart = useCallback(() => {
    if (phase === "flying" || phase === "preparing") return;

    const country = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
    pendingThrow.current = true;
    setSelectedCountry(country);
    setPhase("preparing");
  }, [phase]);

  // Called by WorldMap's ProjectionBridge with the exact SVG coordinates
  const handleCountryProjected = useCallback(
    (svgX: number, svgY: number, svgWidth: number, svgHeight: number) => {
      if (!pendingThrow.current) return;
      pendingThrow.current = false;

      const rect = mapRef.current?.getBoundingClientRect();
      if (!rect) return;

      // The SVG uses preserveAspectRatio="xMidYMid meet" by default.
      // If the container aspect ratio ≠ svgWidth/svgHeight, the SVG is
      // letterboxed (centred with empty bands). We must account for that
      // offset, otherwise the dart lands beside the country.
      const containerAspect = rect.width / rect.height;
      const svgAspect = svgWidth / svgHeight;

      let renderedW: number, renderedH: number, offsetX: number, offsetY: number;

      if (containerAspect > svgAspect) {
        // Wider container → bands on left & right
        renderedH = rect.height;
        renderedW = renderedH * svgAspect;
        offsetX = (rect.width - renderedW) / 2;
        offsetY = 0;
      } else {
        // Taller container → bands on top & bottom
        renderedW = rect.width;
        renderedH = renderedW / svgAspect;
        offsetX = 0;
        offsetY = (rect.height - renderedH) / 2;
      }

      setDartTarget({
        x: rect.left + offsetX + (svgX / svgWidth) * renderedW,
        y: rect.top + offsetY + (svgY / svgHeight) * renderedH,
      });
      setPhase("flying");
    },
    []
  );

  // Called by DartAnimation when it finishes
  const handleLanded = useCallback(() => {
    setPhase("landed");
    setIsModalOpen(true);
  }, []);

  // Called by CountryModal "Relancer" or close button
  const handleClose = useCallback(() => {
    setIsModalOpen(false);
    setPhase("idle");
    setSelectedCountry(null);
  }, []);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <main
      className="relative h-screen flex flex-col overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #0f0f1a 0%, #1a1a2e 60%, #0f0f23 100%)",
      }}
    >
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="shrink-0 text-center pt-6 pb-3 px-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          DartAway 🎯
        </h1>
        <p className="text-slate-400 mt-1 text-sm sm:text-base">
          Laisse le destin choisir ta prochaine destination
        </p>
      </header>

      {/* ── World Map — 70 vh ───────────────────────────────────────────────── */}
      <div
        ref={mapRef}
        className="mx-4 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
        style={{ height: "70vh" }}
      >
        <WorldMap
          selectedCountryCode={
            phase !== "idle" ? (selectedCountry?.code ?? null) : null
          }
          dartPosition={
            selectedCountry
              ? { lat: selectedCountry.lat, lng: selectedCountry.lng }
              : null
          }
          isAnimating={phase === "flying"}
          onCountryProjected={handleCountryProjected}
        />
      </div>

      {/* ── Throw button — fixed bottom centre ─────────────────────────────── */}
      <div className="fixed bottom-6 left-0 right-0 flex justify-center z-30 pointer-events-none">
        <div className="pointer-events-auto">
          <ThrowButton
            onThrow={throwDart}
            isAnimating={phase === "flying" || phase === "preparing"}
            disabled={isModalOpen}
          />
        </div>
      </div>

      {/* ── Dart animation — global overlay ────────────────────────────────── */}
      <DartAnimation
        targetX={dartTarget.x}
        targetY={dartTarget.y}
        isVisible={phase === "flying"}
        onLanded={handleLanded}
      />

      {/* ── Country modal ──────────────────────────────────────────────────── */}
      <CountryModal
        isOpen={isModalOpen}
        onClose={handleClose}
        country={selectedCountry}
        weather={weatherData}
        funFact={funFact}
        slackMessage={slackMessage}
        isLoading={isLoadingWeather || isLoadingInfo}
      />
    </main>
  );
}
