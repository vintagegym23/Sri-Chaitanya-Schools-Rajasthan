import type { Branch } from '../data';

/**
 * What to pin: coordinates if set, else the school name and address.
 * Coordinates (branch.map.lat/lng) override vague addresses.
 */
function query(b: Branch): string {
  if (b.map.lat !== null && b.map.lng !== null) return `${b.map.lat},${b.map.lng}`;
  return `Sri Chaitanya School, ${b.address}`;
}

/** "Open in Google Maps" link. branch.map.url overrides it. */
export function mapsLink(b: Branch): string {
  return b.map.url ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query(b))}`;
}

/** Embed address for the map iframe. Needs no API key. */
export function mapsEmbed(b: Branch): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query(b))}&z=15&output=embed`;
}
