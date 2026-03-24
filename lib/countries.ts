export interface Country {
  code: string;
  name: string;
  capital: string;
  lat: number;
  lng: number;
}

export const COUNTRIES: Country[] = [
  // Europe
  { code: "FR", name: "France", capital: "Paris", lat: 46.2276, lng: 2.2137 },
  { code: "DE", name: "Allemagne", capital: "Berlin", lat: 51.1657, lng: 10.4515 },
  { code: "IT", name: "Italie", capital: "Rome", lat: 41.8719, lng: 12.5674 },
  { code: "ES", name: "Espagne", capital: "Madrid", lat: 40.4637, lng: -3.7492 },
  { code: "PT", name: "Portugal", capital: "Lisbonne", lat: 39.3999, lng: -8.2245 },
  { code: "GB", name: "Royaume-Uni", capital: "Londres", lat: 55.3781, lng: -3.436 },
  { code: "SE", name: "Suède", capital: "Stockholm", lat: 60.1282, lng: 18.6435 },
  { code: "NO", name: "Norvège", capital: "Oslo", lat: 60.472, lng: 8.4689 },
  { code: "FI", name: "Finlande", capital: "Helsinki", lat: 61.9241, lng: 25.7482 },
  { code: "GR", name: "Grèce", capital: "Athènes", lat: 39.0742, lng: 21.8243 },
  { code: "PL", name: "Pologne", capital: "Varsovie", lat: 51.9194, lng: 19.1451 },
  { code: "NL", name: "Pays-Bas", capital: "Amsterdam", lat: 52.1326, lng: 5.2913 },
  { code: "CH", name: "Suisse", capital: "Berne", lat: 46.8182, lng: 8.2275 },
  { code: "IS", name: "Islande", capital: "Reykjavik", lat: 64.9631, lng: -19.0208 },

  // Afrique
  { code: "MA", name: "Maroc", capital: "Rabat", lat: 31.7917, lng: -7.0926 },
  { code: "EG", name: "Égypte", capital: "Le Caire", lat: 26.8206, lng: 30.8025 },
  { code: "NG", name: "Nigéria", capital: "Abuja", lat: 9.082, lng: 8.6753 },
  { code: "ZA", name: "Afrique du Sud", capital: "Pretoria", lat: -30.5595, lng: 22.9375 },
  { code: "ET", name: "Éthiopie", capital: "Addis-Abeba", lat: 9.145, lng: 40.4897 },
  { code: "KE", name: "Kenya", capital: "Nairobi", lat: -0.0236, lng: 37.9062 },
  { code: "GH", name: "Ghana", capital: "Accra", lat: 7.9465, lng: -1.0232 },
  { code: "TN", name: "Tunisie", capital: "Tunis", lat: 33.8869, lng: 9.5375 },
  { code: "MG", name: "Madagascar", capital: "Antananarivo", lat: -18.7669, lng: 46.8691 },

  // Amériques
  { code: "US", name: "États-Unis", capital: "Washington D.C.", lat: 37.0902, lng: -95.7129 },
  { code: "CA", name: "Canada", capital: "Ottawa", lat: 56.1304, lng: -106.3468 },
  { code: "BR", name: "Brésil", capital: "Brasília", lat: -14.235, lng: -51.9253 },
  { code: "MX", name: "Mexique", capital: "Mexico", lat: 23.6345, lng: -102.5528 },
  { code: "AR", name: "Argentine", capital: "Buenos Aires", lat: -38.4161, lng: -63.6167 },
  { code: "CL", name: "Chili", capital: "Santiago", lat: -35.6751, lng: -71.543 },
  { code: "CO", name: "Colombie", capital: "Bogotá", lat: 4.5709, lng: -74.2973 },
  { code: "PE", name: "Pérou", capital: "Lima", lat: -9.19, lng: -75.0152 },
  { code: "CU", name: "Cuba", capital: "La Havane", lat: 21.5218, lng: -77.7812 },

  // Asie
  { code: "JP", name: "Japon", capital: "Tokyo", lat: 36.2048, lng: 138.2529 },
  { code: "CN", name: "Chine", capital: "Pékin", lat: 35.8617, lng: 104.1954 },
  { code: "IN", name: "Inde", capital: "New Delhi", lat: 20.5937, lng: 78.9629 },
  { code: "KR", name: "Corée du Sud", capital: "Séoul", lat: 35.9078, lng: 127.7669 },
  { code: "TH", name: "Thaïlande", capital: "Bangkok", lat: 15.87, lng: 100.9925 },
  { code: "VN", name: "Viêt Nam", capital: "Hanoï", lat: 14.0583, lng: 108.2772 },
  { code: "ID", name: "Indonésie", capital: "Jakarta", lat: -0.7893, lng: 113.9213 },
  { code: "SA", name: "Arabie Saoudite", capital: "Riyad", lat: 23.8859, lng: 45.0792 },
  { code: "TR", name: "Turquie", capital: "Ankara", lat: 38.9637, lng: 35.2433 },
  { code: "IR", name: "Iran", capital: "Téhéran", lat: 32.4279, lng: 53.688 },
  { code: "PH", name: "Philippines", capital: "Manille", lat: 12.8797, lng: 121.774 },
  { code: "MN", name: "Mongolie", capital: "Oulan-Bator", lat: 46.8625, lng: 103.8467 },

  // Océanie
  { code: "AU", name: "Australie", capital: "Canberra", lat: -25.2744, lng: 133.7751 },
  { code: "NZ", name: "Nouvelle-Zélande", capital: "Wellington", lat: -40.9006, lng: 174.886 },
  { code: "FJ", name: "Fidji", capital: "Suva", lat: -17.7134, lng: 178.065 },

  // Caraïbes / Pacifique
  { code: "PG", name: "Papouasie-Nouvelle-Guinée", capital: "Port Moresby", lat: -6.315, lng: 143.9555 },
];
