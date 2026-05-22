import { useCallback, useEffect, useState } from "react";
import styled from "@emotion/styled";
import { MenuList, Typography, Box } from "@mui/material";
import { Map } from "@/features/map";
import { GpxLayer } from "@/features/map-layers/gpx-layer";
import {
  MenuItemRecordStart,
  MenuItemRecordStop,
  MenuItemCancel,
  MenuItemTextField,
  MenuItemSave,
} from "@/entities/menu-items";
import { generateGpxFromPoints, saveFileToOPFS, GpsPoint } from "@/shared/utils";

const RecordPanel = styled.div`
  width: 100%;
  background: #ffffff;
  border-top: 1px solid #e2e8f0;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  margin-bottom: 56px;
  overflow-y: auto;
  max-height: 40vh;
`;

const StatisticsBox = styled.div`
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  flex-wrap: wrap;
`;

const StatisticItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const RecordPage = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [points, setPoints] = useState<GpsPoint[]>([]);
  const [gpx, setGpx] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [watchId, setWatchId] = useState<number | null>(null);

  const startRecording = useCallback(() => {
    setError(null);
    setPoints([]);
    setGpx(null);

    if (!navigator.geolocation) {
      setError("Геолокация не поддерживается вашим браузером");
      return;
    }

    const id = navigator.geolocation.watchPosition(
      (position) => {
        const point: GpsPoint = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          timestamp: position.timestamp,
          accuracy: position.coords.accuracy || undefined,
        };

        setPoints((prev) => [...prev, point]);
      },
      (error) => {
        setError(`Ошибка геолокации: ${error.message}`);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );

    setWatchId(id);
    setIsRecording(true);
  }, []);

  const stopRecording = useCallback(() => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    setIsRecording(false);
  }, [watchId]);

  const onCancel = useCallback(() => {
    stopRecording();
    setPoints([]);
    setGpx(null);
    setFileName("");
    setError(null);
  }, [stopRecording]);

  const onSave = useCallback(() => {
    if (points.length > 0 && fileName.trim()) {
      const generatedGpx = generateGpxFromPoints(points, fileName);
      saveFileToOPFS(`${fileName}.gpx`, generatedGpx);
      setFileName("");
      setPoints([]);
      setGpx(null);
    }
  }, [points, fileName]);

  const onNameChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFileName(event.target.value);
    },
    []
  );

  // Generate GPX when recording stops and we have points
  useEffect(() => {
    if (!isRecording && points.length > 0 && !gpx) {
      try {
        const generated = generateGpxFromPoints(points);
        setGpx(generated);
      } catch (err) {
        setError("Ошибка при создании маршрута");
      }
    }
  }, [isRecording, points, gpx]);

  const distance = calculateDistance(points);
  const duration = points.length > 1
    ? Math.round((points[points.length - 1].timestamp - points[0].timestamp) / 1000)
    : 0;

  return (
    <>
      <Map>{gpx && <GpxLayer gpx={gpx} />}</Map>
      <RecordPanel>
        {error && (
          <Box
            sx={{
              p: 1.5,
              mx: 1,
              mt: 1,
              backgroundColor: "#fef2f2",
              border: "1px solid #fee2e2",
              borderRadius: 1,
              color: "#ef4444",
            }}
          >
            <Typography variant="body2">{error}</Typography>
          </Box>
        )}

        {isRecording && points.length > 0 && (
          <StatisticsBox>
            <StatisticItem>
              <Typography variant="caption" sx={{ color: "#64748b" }}>
                Расстояние
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {(distance / 1000).toFixed(2)} км
              </Typography>
            </StatisticItem>
            <StatisticItem>
              <Typography variant="caption" sx={{ color: "#64748b" }}>
                Длительность
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {formatDuration(duration)}
              </Typography>
            </StatisticItem>
            <StatisticItem>
              <Typography variant="caption" sx={{ color: "#64748b" }}>
                Точек
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {points.length}
              </Typography>
            </StatisticItem>
          </StatisticsBox>
        )}

        <MenuList sx={{ p: 2 }}>
          {!isRecording && points.length === 0 && (
            <MenuItemRecordStart onClick={startRecording} />
          )}

          {isRecording && <MenuItemRecordStop onClick={stopRecording} />}

          {!isRecording && points.length > 0 && (
            <>
              <MenuItemTextField
                value={fileName}
                onChange={onNameChange}
                label="Имя маршрута"
                placeholder="Введите название маршрута"
              />
              <MenuItemSave onClick={onSave} />
              <MenuItemCancel onClick={onCancel} />
            </>
          )}
        </MenuList>
      </RecordPanel>
    </>
  );
};

function calculateDistance(points: GpsPoint[]): number {
  if (points.length < 2) return 0;

  let distance = 0;
  for (let i = 1; i < points.length; i++) {
    distance += getDistanceBetweenCoords(
      points[i - 1].latitude,
      points[i - 1].longitude,
      points[i].latitude,
      points[i].longitude
    );
  }

  return distance;
}

function getDistanceBetweenCoords(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000; // Earth's radius in meters
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}ч ${minutes}м`;
  } else if (minutes > 0) {
    return `${minutes}м ${secs}с`;
  } else {
    return `${secs}с`;
  }
}
