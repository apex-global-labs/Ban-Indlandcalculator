/**
 * One-shot geolocation helper. Call only from an explicit user action.
 * It never watches, stores, transmits, or requests location in the background.
 */
export function captureCurrentPosition({
  geolocation = globalThis.navigator?.geolocation,
  timeout = 15000
} = {}) {
  if (!geolocation || typeof geolocation.getCurrentPosition !== "function") {
    return Promise.reject(new Error("Location is unavailable in this browser or context."));
  }
  return new Promise((resolve, reject) => {
    geolocation.getCurrentPosition(position => {
      const coords = position?.coords;
      const latitude = coords?.latitude;
      const longitude = coords?.longitude;
      const accuracy = coords?.accuracy;
      if (![latitude, longitude, accuracy].every(Number.isFinite) ||
          latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180 ||
          accuracy <= 0) {
        reject(new Error("The device returned invalid location coordinates or accuracy."));
        return;
      }
      resolve(Object.freeze({
        latitude,
        longitude,
        accuracyMetres: accuracy,
        altitudeMetres: Number.isFinite(coords.altitude) ? coords.altitude : null,
        capturedAt: new Date(Number.isFinite(position.timestamp) ? position.timestamp : Date.now()).toISOString(),
        source: "device GPS/location; browser-reported accuracy"
      }));
    }, error => {
      const messages = {
        1: "Location permission was denied.",
        2: "The device could not determine a location.",
        3: "Location request timed out."
      };
      reject(new Error(messages[error?.code] || "Location could not be obtained."));
    }, { enableHighAccuracy: true, maximumAge: 0, timeout });
  });
}
