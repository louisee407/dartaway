"use client";

import { useEffect } from "react";
import { ComposableMap, Geographies, Geography, useMapContext } from "react-simple-maps";
import { motion } from "framer-motion";

const GEO_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const ALPHA2_TO_NUMERIC: Record<string, string> = {
  FR: "250", DE: "276", IT: "380", ES: "724", PT: "620", GB: "826",
  SE: "752", NO: "578", FI: "246", GR: "300", PL: "616", NL: "528",
  CH: "756", IS: "352",
  MA: "504", EG: "818", NG: "566", ZA: "710", ET: "231", KE: "404",
  GH: "288", TN: "788", MG: "450",
  US: "840", CA: "124", BR: "076", MX: "484", AR: "032", CL: "152",
  CO: "170", PE: "604", CU: "192",
  JP: "392", CN: "156", IN: "356", KR: "410", TH: "764", VN: "704",
  ID: "360", SA: "682", TR: "792", IR: "364", PH: "608", MN: "496",
  AU: "036", NZ: "554", FJ: "242", PG: "598",
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MotionGeography = motion(Geography as any);

export interface WorldMapProps {
  selectedCountryCode: string | null;
  dartPosition: { lat: number; lng: number } | null;
  isAnimating: boolean;
  /** Called with the SVG-space coordinates and the internal SVG dimensions */
  onCountryProjected?: (svgX: number, svgY: number, svgWidth: number, svgHeight: number) => void;
}

/**
 * Renders inside ComposableMap so it has access to the live projection.
 * Fires onProjected whenever lat/lng changes.
 */
function ProjectionBridge({
  lat,
  lng,
  onProjected,
}: {
  lat: number;
  lng: number;
  onProjected: (svgX: number, svgY: number, w: number, h: number) => void;
}) {
  // useMapContext is only valid inside ComposableMap
  const { projection, width, height } = useMapContext();

  useEffect(() => {
    const coords = projection([lng, lat]);
    if (coords) onProjected(coords[0], coords[1], width, height);
  }, [lat, lng, projection, onProjected, width, height]);

  return null;
}

export default function WorldMap({
  selectedCountryCode,
  dartPosition,
  onCountryProjected,
}: WorldMapProps) {
  const selectedNumeric = selectedCountryCode
    ? (ALPHA2_TO_NUMERIC[selectedCountryCode] ?? null)
    : null;

  return (
    <div className="w-full h-full">
      <ComposableMap
        projection="geoNaturalEarth1"
        projectionConfig={{ scale: 185, center: [0, 10] }}
        style={{ width: "100%", height: "100%", display: "block", background: "#1a1a2e" }}
      >
        {/* Bridge uses the live projection to compute exact pixel coords */}
        {dartPosition && onCountryProjected && (
          <ProjectionBridge
            lat={dartPosition.lat}
            lng={dartPosition.lng}
            onProjected={onCountryProjected}
          />
        )}

        <Geographies geography={GEO_URL}>
          {({ geographies }) => (
            <>
              {geographies
                .filter((geo) => geo.id !== selectedNumeric)
                .map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#2d2d4a"
                    stroke="#3d3d6a"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { fill: "#3d3d7a", outline: "none", cursor: "default" },
                      pressed: { outline: "none" },
                    }}
                  />
                ))}

              {selectedNumeric &&
                geographies
                  .filter((geo) => geo.id === selectedNumeric)
                  .map((geo) => (
                    <MotionGeography
                      key={geo.rsmKey}
                      geography={geo}
                      stroke="#fed7aa"
                      strokeWidth={1}
                      animate={{ fill: ["#f97316", "#fbbf24", "#f97316"] }}
                      transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                      style={{ outline: "none", cursor: "default" }}
                    />
                  ))}
            </>
          )}
        </Geographies>
      </ComposableMap>
    </div>
  );
}
