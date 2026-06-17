import { useState } from "react";
import { Brush } from "recharts";

type ZoomWindow = {
  startIndex: number;
  endIndex: number;
};

type BrushRange = {
  startIndex?: number;
  endIndex?: number;
};

type ChartZoomRenderProps = {
  startIndex: number;
  endIndex: number;
  canZoomIn: boolean;
  canZoomOut: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onBrushChange: (range: BrushRange) => void;
};

type ChartZoomControlsProps = {
  totalPoints: number;
  children: (controls: ChartZoomRenderProps) => React.ReactNode;
};

export const ChartZoomControls = ({
  totalPoints,
  children,
}: ChartZoomControlsProps) => {
  const [zoomWindow, setZoomWindow] = useState<ZoomWindow>({
    startIndex: 0,
    endIndex: Math.max(totalPoints - 1, 0),
  });

  const clampWindow = (desiredStart: number, desiredSize: number): ZoomWindow => {
    const maxSize = Math.max(totalPoints, 1);
    const safeSize = Math.min(Math.max(desiredSize, 1), maxSize);
    const maxStart = Math.max(totalPoints - safeSize, 0);
    const startIndex = Math.min(Math.max(desiredStart, 0), maxStart);
    const endIndex = Math.min(startIndex + safeSize - 1, totalPoints - 1);

    return { startIndex, endIndex };
  };

  const activeWindow =
    totalPoints > 0
      ? clampWindow(
          zoomWindow.startIndex,
          zoomWindow.endIndex - zoomWindow.startIndex + 1,
        )
      : { startIndex: 0, endIndex: 0 };

  const visiblePoints =
    totalPoints > 0 ? activeWindow.endIndex - activeWindow.startIndex + 1 : 0;
  const canZoomIn = totalPoints > 1 && visiblePoints > 1;
  const canZoomOut = totalPoints > 1 && visiblePoints < totalPoints;

  const onZoomIn = () => {
    if (!canZoomIn) return;

    const visiblePoints = activeWindow.endIndex - activeWindow.startIndex + 1;
    const targetPoints = Math.max(visiblePoints - 1, 1);
    const center = Math.floor((activeWindow.startIndex + activeWindow.endIndex) / 2);
    const nextStart = center - Math.floor(targetPoints / 2);

    setZoomWindow(clampWindow(nextStart, targetPoints));
  };

  const onZoomOut = () => {
    if (!canZoomOut) return;

    const visiblePoints = activeWindow.endIndex - activeWindow.startIndex + 1;
    const targetPoints = Math.min(visiblePoints + 1, totalPoints);
    const center = Math.floor((activeWindow.startIndex + activeWindow.endIndex) / 2);
    const nextStart = center - Math.floor(targetPoints / 2);

    setZoomWindow(clampWindow(nextStart, targetPoints));
  };

  const onBrushChange = (range: BrushRange) => {
    if (
      typeof range.startIndex !== "number" ||
      typeof range.endIndex !== "number"
    ) {
      return;
    }

    const nextStart = Math.max(0, Math.min(range.startIndex, range.endIndex));
    const nextEnd = Math.min(
      totalPoints - 1,
      Math.max(range.startIndex, range.endIndex),
    );

    setZoomWindow({
      startIndex: nextStart,
      endIndex: nextEnd,
    });
  };

  return children({
    startIndex: activeWindow.startIndex,
    endIndex: activeWindow.endIndex,
    canZoomIn,
    canZoomOut,
    onZoomIn,
    onZoomOut,
    onBrushChange,
  });
};

type PerformanceBrushProps = {
  startIndex: number;
  endIndex: number;
  onChange: (range: BrushRange) => void;
};

export const PerformanceBrush = ({
  startIndex,
  endIndex,
  onChange,
}: PerformanceBrushProps) => {
  return (
    <Brush
      dataKey="label"
      height={24}
      startIndex={startIndex}
      endIndex={endIndex}
      onChange={onChange}
      travellerWidth={10}
      stroke="var(--color-text-muted)"
      fill="var(--color-surface-soft)"
    />
  );
};
