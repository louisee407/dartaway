import { NextRequest, NextResponse } from "next/server";
import { COUNTRY_FACTS, generateSlackMessage } from "@/lib/countryFacts";

export interface CountryInfoRequest {
  countryCode: string;
  countryName: string;
  capital: string;
  temperature: number;
  weatherDescription: string;
}

export interface CountryInfoResponse {
  funFact: string;
  slackMessage: string;
}

export async function POST(request: NextRequest) {
  let body: CountryInfoRequest;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps de requête JSON invalide" }, { status: 400 });
  }

  const { countryCode, countryName, temperature, weatherDescription } = body;

  if (!countryCode || !countryName) {
    return NextResponse.json(
      { error: "countryCode et countryName sont requis" },
      { status: 400 }
    );
  }

  const fact = COUNTRY_FACTS[countryCode];

  const response: CountryInfoResponse = {
    funFact: fact?.funFact ?? `${countryName} est une destination fascinante aux mille surprises. Les voyageurs qui s'y aventurent en reviennent souvent transformés.`,
    slackMessage: generateSlackMessage(countryName, temperature, weatherDescription),
  };

  return NextResponse.json(response);
}
