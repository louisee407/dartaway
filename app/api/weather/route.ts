import { NextRequest, NextResponse } from "next/server";

export interface WeatherResponse {
  temperature: number;
  windspeed: number;
  weathercode: number;
  description: string;
  emoji: string;
}

interface WeatherInfo {
  description: string;
  emoji: string;
}

function weatherCodeToDescription(code: number): WeatherInfo {
  // WMO Weather interpretation codes
  // https://open-meteo.com/en/docs#weathervariables
  if (code === 0)              return { description: "Ciel dégagé",          emoji: "☀️" };
  if (code === 1)              return { description: "Principalement dégagé", emoji: "🌤️" };
  if (code === 2)              return { description: "Partiellement nuageux", emoji: "⛅" };
  if (code === 3)              return { description: "Couvert",               emoji: "☁️" };
  if (code === 45)             return { description: "Brouillard",            emoji: "🌫️" };
  if (code === 48)             return { description: "Brouillard givrant",    emoji: "🌫️" };
  if (code === 51)             return { description: "Bruine légère",         emoji: "🌦️" };
  if (code === 53)             return { description: "Bruine modérée",        emoji: "🌦️" };
  if (code === 55)             return { description: "Bruine dense",          emoji: "🌧️" };
  if (code === 61)             return { description: "Pluie légère",          emoji: "🌧️" };
  if (code === 63)             return { description: "Pluie modérée",         emoji: "🌧️" };
  if (code === 65)             return { description: "Pluie forte",           emoji: "🌧️" };
  if (code === 71)             return { description: "Neige légère",          emoji: "🌨️" };
  if (code === 73)             return { description: "Neige modérée",         emoji: "❄️" };
  if (code === 75)             return { description: "Neige forte",           emoji: "❄️" };
  if (code === 77)             return { description: "Grains de neige",       emoji: "🌨️" };
  if (code === 80)             return { description: "Averses légères",       emoji: "🌦️" };
  if (code === 81)             return { description: "Averses modérées",      emoji: "🌧️" };
  if (code === 82)             return { description: "Averses violentes",     emoji: "⛈️" };
  if (code === 85)             return { description: "Averses de neige",      emoji: "🌨️" };
  if (code === 86)             return { description: "Fortes averses de neige", emoji: "❄️" };
  if (code === 95)             return { description: "Orage",                 emoji: "⛈️" };
  if (code === 96 || code === 99) return { description: "Orage avec grêle",  emoji: "⛈️" };
  return { description: "Conditions inconnues", emoji: "🌡️" };
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  if (!lat || !lng) {
    return NextResponse.json(
      { error: "Paramètres lat et lng requis" },
      { status: 400 }
    );
  }

  const latNum = parseFloat(lat);
  const lngNum = parseFloat(lng);

  if (isNaN(latNum) || isNaN(lngNum)) {
    return NextResponse.json(
      { error: "lat et lng doivent être des nombres" },
      { status: 400 }
    );
  }

  try {
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", latNum.toString());
    url.searchParams.set("longitude", lngNum.toString());
    url.searchParams.set("current_weather", "true");
    url.searchParams.set("hourly", "temperature_2m,relativehumidity_2m,windspeed_10m");
    url.searchParams.set("forecast_days", "1");

    const res = await fetch(url.toString(), {
      next: { revalidate: 1800 }, // cache 30 min
    });

    if (!res.ok) {
      throw new Error(`Open-Meteo a répondu avec le statut ${res.status}`);
    }

    const data = await res.json();
    const cw = data?.current_weather;

    if (!cw) {
      throw new Error("Réponse Open-Meteo invalide : champ current_weather absent");
    }

    const { description, emoji } = weatherCodeToDescription(cw.weathercode);

    const response: WeatherResponse = {
      temperature: Math.round(cw.temperature),
      windspeed: Math.round(cw.windspeed),
      weathercode: cw.weathercode,
      description,
      emoji,
    };

    return NextResponse.json(response);
  } catch (err) {
    console.error("[/api/weather] Erreur:", err);

    // Fallback gracieux — le client peut afficher "météo indisponible"
    return NextResponse.json(
      {
        error: "Impossible de récupérer la météo",
        details: err instanceof Error ? err.message : "Erreur inconnue",
      },
      { status: 502 }
    );
  }
}
