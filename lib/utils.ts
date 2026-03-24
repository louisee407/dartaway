import { geoNaturalEarth1 } from "d3-geo";

/**
 * react-simple-maps renders into a fixed internal SVG viewport of 800×600
 * before CSS scales it to the container size. These constants mirror that.
 */
const RSM_INTERNAL_WIDTH = 800;
const RSM_INTERNAL_HEIGHT = 600;

/**
 * Converts geographic coordinates to pixel coordinates in the rendered map,
 * using the same geoNaturalEarth1 projection config as WorldMap.tsx
 * (scale: 185, center: [0, 10]).
 *
 * @param lat       Latitude  (-90 → +90)
 * @param lng       Longitude (-180 → +180)
 * @param mapWidth  Rendered width  of the SVG container in px
 * @param mapHeight Rendered height of the SVG container in px
 * @returns { x, y } pixel position within the rendered map element
 */
export function geoToScreenCoords(
  lat: number,
  lng: number,
  mapWidth: number,
  mapHeight: number
): { x: number; y: number } {
  const projection = geoNaturalEarth1()
    .scale(185)
    .center([0, 10])
    .translate([RSM_INTERNAL_WIDTH / 2, RSM_INTERNAL_HEIGHT / 2]);

  const projected = projection([lng, lat]);

  if (!projected) {
    return { x: mapWidth / 2, y: mapHeight / 2 };
  }

  const [svgX, svgY] = projected;

  // Scale from internal SVG space (800×600) to actual rendered pixel space
  return {
    x: (svgX / RSM_INTERNAL_WIDTH) * mapWidth,
    y: (svgY / RSM_INTERNAL_HEIGHT) * mapHeight,
  };
}
