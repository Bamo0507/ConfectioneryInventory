/**
 * Shared mock utilities for all API files.
 * Replace individual functions with real API calls when backend is ready.
 */

/** Simulates network latency with a random 200–600ms delay */
export async function mockDelay(ms?: number): Promise<void> {
  const delay = ms ?? Math.floor(Math.random() * 400) + 200;
  await new Promise((resolve) => setTimeout(resolve, delay));
}

/** Generates a MongoDB ObjectId-like string */
export function mockId(): string {
  const timestamp = Math.floor(Date.now() / 1000).toString(16).padStart(8, "0");
  const random = Array.from({ length: 16 }, () =>
    Math.floor(Math.random() * 16).toString(16),
  ).join("");
  return timestamp + random;
}

/** Paginates an array, returning data + total count */
export function mockPaginated<T>(
  items: T[],
  page: number,
  pageSize: number,
): { data: T[]; total: number } {
  const start = (page - 1) * pageSize;
  const data = items.slice(start, start + pageSize);
  return { data, total: items.length };
}

/** Returns a random item from an array */
export function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Returns a random integer between min and max (inclusive) */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Returns a random float between min and max, rounded to 2 decimals */
export function randomFloat(min: number, max: number): number {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

/** Generates a date string N days in the past */
export function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

/** Generates a date string N hours in the past */
export function hoursAgo(n: number): string {
  const d = new Date();
  d.setHours(d.getHours() - n);
  return d.toISOString();
}
