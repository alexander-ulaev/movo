export interface GpsPoint {
  latitude: number;
  longitude: number;
  timestamp: number;
  accuracy?: number;
}

export function generateGpxFromPoints(
  points: GpsPoint[],
  routeName: string = "Recorded Route"
): string {
  if (points.length === 0) {
    throw new Error("No GPS points to generate GPX");
  }

  const trackPoints = points
    .map(
      (point) =>
        `    <trkpt lat="${point.latitude}" lon="${point.longitude}">
      <ele>0</ele>
      <time>${new Date(point.timestamp).toISOString()}</time>
    </trkpt>`
    )
    .join("\n");

  const gpx = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="MOVO Route Recorder" xmlns="http://www.topografix.com/GPX/1/1" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
  <metadata>
    <name>${escapeXml(routeName)}</name>
    <time>${new Date().toISOString()}</time>
  </metadata>
  <trk>
    <name>${escapeXml(routeName)}</name>
    <trkseg>
${trackPoints}
    </trkseg>
  </trk>
</gpx>`;

  return gpx;
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
