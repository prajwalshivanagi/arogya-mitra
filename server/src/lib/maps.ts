import { env } from "../config/env.js";

// OpenStreetMap helpers: find a place by name (Nominatim) and find nearby
// hospitals and clinics (Overpass API). Both are free and need no API key.

const USER_AGENT = "ArogyaMitra/1.0 (college health project)";

export class MapsError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = "MapsError";
    this.code = code;
  }
}

export type Place = { label: string; latitude: number; longitude: number };

export type HealthPlaceType = "hospital" | "clinic" | "health_post";

export type HealthPlace = {
  id: string;
  name: string;
  type: HealthPlaceType;
  government: boolean;
  address: string | null;
  phone: string | null;
  openingHours: string | null;
  latitude: number;
  longitude: number;
  distanceKm: number;
  mapUrl: string;
};

type NominatimHit = { lat?: string; lon?: string; display_name?: string };

type NominatimPlace = NominatimHit & {
  place_id?: number;
  name?: string;
  category?: string;
  type?: string;
  extratags?: Record<string, string> | null;
};

// Animal hospitals are tagged as hospitals in OpenStreetMap. Skip them.
const VETERINARY_PATTERN = /veterinar|ಪಶು|पशु/i;

async function nominatimSearch(query: string): Promise<NominatimHit | null> {
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("limit", "1");
  url.searchParams.set("countrycodes", "in");
  url.searchParams.set("q", query);

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, "Accept-Language": "en" },
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new MapsError("MAPS_UNAVAILABLE", "The map service did not answer.");
  }

  if (!response.ok) {
    throw new MapsError("MAPS_UNAVAILABLE", "The map service returned an error.");
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new MapsError("MAPS_UNAVAILABLE", "The map service sent data we could not read.");
  }

  return Array.isArray(data) ? ((data[0] as NominatimHit | undefined) ?? null) : null;
}

// "Kalale, Nanjangud, Mysuru, Karnataka" is often too long for the free
// search. Try shorter forms before giving up: first drop the middle parts,
// then try the village or town name alone.
function candidateQueries(query: string): string[] {
  const candidates = [query];
  const parts = query
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length >= 3) {
    const state = parts[parts.length - 1];
    candidates.push(
      `${parts[0]}, ${parts[parts.length - 2]}, ${state}`,
      `${parts[0]}, ${state}`,
      parts[0],
    );
  } else if (parts.length === 2) {
    candidates.push(parts[0]);
  }
  return [...new Set(candidates)];
}

export async function geocodePlace(query: string): Promise<Place | null> {
  const candidates = candidateQueries(query);
  for (let i = 0; i < candidates.length; i += 1) {
    if (i > 0) {
      // Be gentle with the free Nominatim service (about one call per second).
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
    const hit = await nominatimSearch(candidates[i]);
    if (!hit) continue;

    const latitude = Number(hit.lat);
    const longitude = Number(hit.lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;

    const label = (hit.display_name ?? candidates[i])
      .split(",")
      .slice(0, 3)
      .join(", ")
      .replace(/\s+/g, " ")
      .trim();
    return { label: label || candidates[i], latitude, longitude };
  }
  return null;
}

type OverpassElement = {
  id: number;
  type: string;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

const GOVERNMENT_PATTERN =
  /(government|govt\.?|ಸರ್ಕಾರಿ|primary health|health centre|health center|\bphc\b|\bchc\b|\buphc\b|community health|taluk hospital|district hospital|general hospital|maternity hospital|maternal|public health)/i;

function classify(tags: Record<string, string>): { type: HealthPlaceType; government: boolean } {
  const rawType = (tags.amenity ?? tags.healthcare ?? "").toLowerCase();
  const type: HealthPlaceType =
    rawType === "hospital" || rawType === "health_post" ? rawType : "clinic";

  const haystack = [tags.name, tags.operator, tags["operator:type"]].filter(Boolean).join(" ");
  const government =
    tags["operator:type"] === "government" || GOVERNMENT_PATTERN.test(haystack);

  return { type, government };
}

function buildAddress(tags: Record<string, string>): string | null {
  if (tags["addr:full"]) return tags["addr:full"];
  const parts = [
    tags["addr:housenumber"],
    tags["addr:street"],
    tags["addr:village"] ?? tags["addr:town"] ?? tags["addr:city"],
    tags["addr:district"],
    tags["addr:postcode"],
  ].filter((part): part is string => Boolean(part));
  return parts.length > 0 ? parts.join(", ") : null;
}

function distanceKm(
  fromLat: number,
  fromLng: number,
  toLat: number,
  toLng: number,
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const earthKm = 6371;
  const dLat = toRad(toLat - fromLat);
  const dLng = toRad(toLng - fromLng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(fromLat)) * Math.cos(toRad(toLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * earthKm * Math.asin(Math.min(1, Math.sqrt(a)));
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// The main Overpass server is busy often. A second public Overpass server is
// tried before we give up.
const OVERPASS_ENDPOINTS = [
  env.OVERPASS_URL,
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
];

function buildOverpassQuery(place: Place, radiusKm: number): string {
  const radiusM = Math.round(radiusKm * 1000);
  const around = `around:${radiusM},${place.latitude.toFixed(5)},${place.longitude.toFixed(5)}`;
  // Simple filters are much faster on the free servers than exact regexes.
  return (
    `[out:json][timeout:20];` +
    `(` +
    `nwr["amenity"~"hospital|clinic|doctors|health_post"](${around});` +
    `nwr["healthcare"~"hospital|clinic|doctor|centre|health_post"](${around});` +
    `);` +
    `out center 80;`
  );
}

// Ask each Overpass server, twice per server, with a short pause.
async function fetchOverpass(query: string): Promise<{ elements?: OverpassElement[] } | null> {
  const body = new URLSearchParams({ data: query }).toString();
  const endpoints = [...new Set(OVERPASS_ENDPOINTS)];

  for (const endpoint of endpoints) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      if (attempt > 0) await delay(1000);
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "User-Agent": USER_AGENT,
            Accept: "*/*",
          },
          body,
          signal: AbortSignal.timeout(20_000),
        });
        if (!response.ok) continue;
        const data = (await response.json()) as { elements?: OverpassElement[] };
        if (Array.isArray(data.elements)) return data;
      } catch {
        // Server did not answer in time. Try the next one.
      }
    }
  }
  return null;
}

function mapFromOverpass(
  elements: OverpassElement[],
  place: Place,
  radiusKm: number,
): HealthPlace[] {
  const seen = new Set<string>();
  const places: HealthPlace[] = [];

  for (const element of elements) {
    const tags = element.tags ?? {};
    const name = (tags.name ?? tags["name:en"] ?? tags["name:kn"] ?? "").trim();
    if (!name || VETERINARY_PATTERN.test(name)) continue;

    const latitude = element.lat ?? element.center?.lat;
    const longitude = element.lon ?? element.center?.lon;
    if (latitude === undefined || longitude === undefined) continue;

    const km = distanceKm(place.latitude, place.longitude, latitude, longitude);
    if (km > radiusKm + 0.5) continue;

    // The same hospital can be mapped as a node and as an area. Keep the nearest one.
    const dedupeKey = `${name.toLowerCase()}|${latitude.toFixed(2)}|${longitude.toFixed(2)}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const { type, government } = classify(tags);
    const phone = tags.phone ?? tags["contact:phone"] ?? tags["contact:mobile"] ?? null;

    places.push({
      id: `${element.type}/${element.id}`,
      name,
      type,
      government,
      address: buildAddress(tags),
      phone: phone ? phone.trim() : null,
      openingHours: tags.opening_hours ?? null,
      latitude,
      longitude,
      distanceKm: Math.round(km * 10) / 10,
      mapUrl: `https://www.openstreetmap.org/?mlat=${latitude.toFixed(5)}&mlon=${longitude.toFixed(5)}#map=16/${latitude.toFixed(5)}/${longitude.toFixed(5)}`,
    });
  }

  places.sort((a, b) => a.distanceKm - b.distanceKm);
  return places.slice(0, 30);
}

// Fallback when every Overpass server is busy: Nominatim (the same free map
// service used for place search) can list places inside a map box.
async function nominatimBoxSearch(
  term: string,
  place: Place,
  radiusKm: number,
): Promise<NominatimPlace[]> {
  const latDelta = radiusKm / 111 + 0.02;
  const cosLat = Math.max(0.2, Math.cos((place.latitude * Math.PI) / 180));
  const lonDelta = radiusKm / (111 * cosLat) + 0.02;
  const west = Math.min(180, place.longitude - lonDelta);
  const east = place.longitude + lonDelta;
  const north = Math.min(90, place.latitude + latDelta);
  const south = Math.max(-90, place.latitude - latDelta);

  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("limit", "40");
  url.searchParams.set("extratags", "1");
  url.searchParams.set("bounded", "1");
  url.searchParams.set("countrycodes", "in");
  url.searchParams.set("q", term);
  url.searchParams.set("viewbox", `${west},${north},${east},${south}`);

  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, "Accept-Language": "en" },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) return [];
  const data: unknown = await response.json();
  return Array.isArray(data) ? (data as NominatimPlace[]) : [];
}

function mapFromNominatim(
  rows: NominatimPlace[],
  place: Place,
  radiusKm: number,
  seen: Set<string>,
): HealthPlace[] {
  const places: HealthPlace[] = [];

  for (const row of rows) {
    const name = (row.name ?? "").trim();
    if (!name || VETERINARY_PATTERN.test(name)) continue;
    if (/veterinar/i.test(row.type ?? "")) continue;

    const latitude = Number(row.lat);
    const longitude = Number(row.lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;

    const km = distanceKm(place.latitude, place.longitude, latitude, longitude);
    if (km > radiusKm + 0.5) continue;

    const dedupeKey = `${name.toLowerCase()}|${latitude.toFixed(2)}|${longitude.toFixed(2)}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const ext = row.extratags ?? {};
    const tags: Record<string, string> = {
      name,
      amenity: row.category === "amenity" ? (row.type ?? "") : (ext.amenity ?? ""),
      healthcare: row.category === "healthcare" ? (row.type ?? "") : (ext.healthcare ?? ""),
    };
    if (ext.operator) tags.operator = ext.operator;
    if (ext["operator:type"]) tags["operator:type"] = ext["operator:type"];

    const { type, government } = classify(tags);
    const phone = ext.phone ?? ext["contact:phone"] ?? ext["contact:mobile"] ?? null;
    const address =
      (row.display_name ?? "")
        .replace(name, "")
        .replace(/^[,\s]+/, "")
        .trim() || null;

    places.push({
      id: `nominatim/${row.place_id ?? dedupeKey}`,
      name,
      type,
      government,
      address,
      phone: phone ? phone.trim() : null,
      openingHours: ext.opening_hours ?? null,
      latitude,
      longitude,
      distanceKm: Math.round(km * 10) / 10,
      mapUrl: `https://www.openstreetmap.org/?mlat=${latitude.toFixed(5)}&mlon=${longitude.toFixed(5)}#map=16/${latitude.toFixed(5)}/${longitude.toFixed(5)}`,
    });
  }

  return places;
}

async function findNearbyViaNominatim(place: Place, radiusKm: number): Promise<HealthPlace[] | null> {
  const terms = ["hospital", "clinic", "health centre"];
  const seen = new Set<string>();
  const places: HealthPlace[] = [];
  let answered = false;

  for (let i = 0; i < terms.length; i += 1) {
    if (i > 0) await delay(1100); // Nominatim allows about one call per second.
    try {
      const rows = await nominatimBoxSearch(terms[i], place, radiusKm);
      answered = true;
      places.push(...mapFromNominatim(rows, place, radiusKm, seen));
    } catch {
      // Try the next word.
    }
  }

  if (!answered) return null;
  places.sort((a, b) => a.distanceKm - b.distanceKm);
  return places.slice(0, 30);
}

export async function findNearbyHealthPlaces(
  place: Place,
  radiusKm: number,
): Promise<HealthPlace[]> {
  const data = await fetchOverpass(buildOverpassQuery(place, radiusKm));
  if (data) return mapFromOverpass(data.elements ?? [], place, radiusKm);

  // All Overpass servers are busy. Use the Nominatim map search instead.
  const places = await findNearbyViaNominatim(place, radiusKm);
  if (places) return places;

  throw new MapsError("MAPS_UNAVAILABLE", "The map service did not answer.");
}

// OpenStreetMap directions link. With no start point, OSM asks for it.
export function directionsUrl(toLat: number, toLon: number, from?: { latitude: number; longitude: number }): string {
  const toPart = `${toLat.toFixed(5)}%2C${toLon.toFixed(5)}`;
  if (from) {
    const fromPart = `${from.latitude.toFixed(5)}%2C${from.longitude.toFixed(6)}`;
    return `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${fromPart}%3B${toPart}`;
  }
  return `https://www.openstreetmap.org/directions?from=&to=${toPart}`;
}
