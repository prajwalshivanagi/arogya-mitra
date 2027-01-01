import { Router, type Request, type Response } from "express";
import { requireAuth } from "../lib/requireAuth.js";
import {
  directionsUrl,
  findNearbyHealthPlaces,
  geocodePlace,
  MapsError,
  type HealthPlace,
  type Place,
} from "../lib/maps.js";

export const hospitalsRouter = Router();

const CACHE_TTL_MS = 10 * 60 * 1000;
const cache = new Map<string, { at: number; places: HealthPlace[] }>();

type NearbyReply = {
  place: { label: string; latitude: number; longitude: number; fromGps: boolean };
  radiusKm: number;
  count: number;
  results: Array<HealthPlace & { directionsUrl: string }>;
};

function readNumber(value: unknown): number | null {
  if (typeof value !== "string" || value.trim() === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

// GET /api/hospitals/nearby?lat=..&lng=..&radius=8   (or)   ?q=Kalale&radius=8
// Finds hospitals, clinics and health centres around a GPS point or a place name.
hospitalsRouter.get("/nearby", requireAuth, async (req: Request, res: Response) => {
  const lat = readNumber(req.query.lat);
  const lng = readNumber(req.query.lng);
  const hasCoords = lat !== null && lng !== null && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;

  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const radiusRaw = readNumber(req.query.radius);
  const radiusKm = radiusRaw === null ? 8 : Math.min(30, Math.max(1, radiusRaw));

  if (!hasCoords && q.length < 2) {
    res.status(400).json({
      error: "Share your location or type a village, town or PIN code.",
      code: "LOCATION_REQUIRED",
    });
    return;
  }

  try {
    let place: Place;
    if (hasCoords) {
      place = { label: "", latitude: lat, longitude: lng };
    } else {
      const found = await geocodePlace(q);
      if (!found) {
        res.status(404).json({
          error: "We could not find this place. Check the spelling and try again.",
          code: "PLACE_NOT_FOUND",
        });
        return;
      }
      place = found;
    }

    const cacheKey = `${place.latitude.toFixed(2)},${place.longitude.toFixed(2)},${radiusKm}`;
    const cached = cache.get(cacheKey);
    let places: HealthPlace[];
    if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
      places = cached.places;
    } else {
      places = await findNearbyHealthPlaces(place, radiusKm);
      if (cache.size > 150) {
        const now = Date.now();
        for (const [key, entry] of cache) {
          if (now - entry.at > CACHE_TTL_MS) cache.delete(key);
        }
      }
      cache.set(cacheKey, { at: Date.now(), places });
    }

    const origin = { latitude: place.latitude, longitude: place.longitude };
    const reply: NearbyReply = {
      place: {
        label: place.label,
        latitude: place.latitude,
        longitude: place.longitude,
        fromGps: hasCoords,
      },
      radiusKm,
      count: places.length,
      results: places.map((item) => ({
        ...item,
        directionsUrl: directionsUrl(item.latitude, item.longitude, origin),
      })),
    };
    res.json(reply);
  } catch (error) {
    if (error instanceof MapsError) {
      res.status(502).json({ error: error.message, code: error.code });
      return;
    }
    throw error;
  }
});
