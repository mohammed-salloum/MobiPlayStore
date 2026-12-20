
import NodeCache from "node-cache";
import process from "node:process";

// ===== Cache configuration =====
const DEFAULT_TTL = 3600; // 1 hour
const CHECK_PERIOD = 120; // 2 minutes

const cache = new NodeCache({
  stdTTL: DEFAULT_TTL,
  checkperiod: CHECK_PERIOD,
});

// ===== Debug logger =====
function debugLog(...args) {
  if (process.env.NODE_ENV !== "production") {
    console.log("[CACHE DEBUG]:", ...args);
  }
}

// ===== Event listeners =====
cache.on("expired", (key, value) => {
  debugLog(`Expired key: ${key}, type: ${typeof value}`);
});

// ===== Cache API =====

export function setCache(key, value, ttl) {
  try {
    cache.set(key, value, ttl ?? DEFAULT_TTL);
    debugLog(`Set key "${key}"`);
  } catch (err) {
    console.error(`❌ Failed to set cache for key "${key}":`, err.message);
  }
}

export function getCache(key, fallback = null) {
  try {
    const val = cache.get(key);
    return val !== undefined ? val : fallback;
  } catch (err) {
    console.error(`❌ Failed to get cache for key "${key}":`, err.message);
    return fallback;
  }
}

export function deleteCache(key) {
  try {
    cache.del(key);
    debugLog(`Deleted key "${key}"`);
  } catch (err) {
    console.error(`❌ Failed to delete cache key "${key}":`, err.message);
  }
}

export function clearCache() {
  try {
    cache.flushAll();
    debugLog("Cache cleared");
  } catch (err) {
    console.error("❌ Failed to clear cache:", err.message);
  }
}