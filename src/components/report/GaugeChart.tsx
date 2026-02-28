'use client';

import { useEffect, useState } from 'react';

interface GaugeChartProps {
  score: number;
  size?: number;
}

function getScoreColor(score: number): string {
  if (score <= 3) return '#E74C3C';
  if (score <= 6) return '#F5A623';
  return '#006B5B';
}

function getScoreLabel(score: number): string {
  if (score <= 3) return 'Требует внимания';
  if (score <= 6) return 'Есть над чем работать';
  return 'Хорошее состояние';
}

export default function GaugeChart({ score, size = 220 }: GaugeChartProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(eased * score);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score]);

  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2 + 10;

  // Semicircle from 180deg to 0deg (left to right, top half)
  const startAngle = Math.PI;
  const endAngle = 0;
  const totalAngle = Math.PI;

  // Background arc path
  const bgStartX = cx + radius * Math.cos(startAngle);
  const bgStartY = cy - radius * Math.sin(startAngle);
  const bgEndX = cx + radius * Math.cos(endAngle);
  const bgEndY = cy - radius * Math.sin(endAngle);

  const bgPath = `M ${bgStartX} ${bgStartY} A ${radius} ${radius} 0 0 1 ${bgEndX} ${bgEndY}`;

  // Progress arc
  const progressAngle = startAngle - (animatedScore / 10) * totalAngle;
  const progEndX = cx + radius * Math.cos(progressAngle);
  const progEndY = cy - radius * Math.sin(progressAngle);
  const largeArc = animatedScore / 10 > 0.5 ? 1 : 0;

  const progressPath =
    animatedScore > 0
      ? `M ${bgStartX} ${bgStartY} A ${radius} ${radius} 0 ${largeArc} 1 ${progEndX} ${progEndY}`
      : '';

  const color = getScoreColor(score);
  const label = getScoreLabel(score);

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size / 2 + 40} viewBox={`0 0 ${size} ${size / 2 + 40}`}>
        {/* Color zone indicators */}
        {/* Red zone: 0-30% */}
        {(() => {
          const zoneEnd = startAngle - 0.3 * totalAngle;
          const zEndX = cx + (radius + 8) * Math.cos(zoneEnd);
          const zEndY = cy - (radius + 8) * Math.sin(zoneEnd);
          const zStartX = cx + (radius + 8) * Math.cos(startAngle);
          const zStartY = cy - (radius + 8) * Math.sin(startAngle);
          return (
            <path
              d={`M ${zStartX} ${zStartY} A ${radius + 8} ${radius + 8} 0 0 1 ${zEndX} ${zEndY}`}
              fill="none"
              stroke="#E74C3C"
              strokeWidth={3}
              opacity={0.2}
              strokeLinecap="round"
            />
          );
        })()}
        {/* Yellow zone: 30-60% */}
        {(() => {
          const zoneStart = startAngle - 0.3 * totalAngle;
          const zoneEnd = startAngle - 0.6 * totalAngle;
          const zStartX = cx + (radius + 8) * Math.cos(zoneStart);
          const zStartY = cy - (radius + 8) * Math.sin(zoneStart);
          const zEndX = cx + (radius + 8) * Math.cos(zoneEnd);
          const zEndY = cy - (radius + 8) * Math.sin(zoneEnd);
          return (
            <path
              d={`M ${zStartX} ${zStartY} A ${radius + 8} ${radius + 8} 0 0 1 ${zEndX} ${zEndY}`}
              fill="none"
              stroke="#F5A623"
              strokeWidth={3}
              opacity={0.2}
              strokeLinecap="round"
            />
          );
        })()}
        {/* Green zone: 60-100% */}
        {(() => {
          const zoneStart = startAngle - 0.6 * totalAngle;
          const zStartX = cx + (radius + 8) * Math.cos(zoneStart);
          const zStartY = cy - (radius + 8) * Math.sin(zoneStart);
          const zEndX = cx + (radius + 8) * Math.cos(endAngle);
          const zEndY = cy - (radius + 8) * Math.sin(endAngle);
          return (
            <path
              d={`M ${zStartX} ${zStartY} A ${radius + 8} ${radius + 8} 0 0 1 ${zEndX} ${zEndY}`}
              fill="none"
              stroke="#006B5B"
              strokeWidth={3}
              opacity={0.2}
              strokeLinecap="round"
            />
          );
        })()}

        {/* Background track */}
        <path
          d={bgPath}
          fill="none"
          stroke="#EEEEEE"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Progress */}
        {animatedScore > 0.05 && (
          <path
            d={progressPath}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        )}

        {/* Score text */}
        <text
          x={cx}
          y={cy - 15}
          textAnchor="middle"
          fontFamily="'Bebas Neue', sans-serif"
          fontWeight="400"
          fontSize={size * 0.25}
          fill="#36424C"
        >
          {animatedScore.toFixed(1)}
        </text>
        <text
          x={cx}
          y={cy + 12}
          textAnchor="middle"
          fontFamily="'Roboto', sans-serif"
          fontSize={size * 0.07}
          fill="#8A949D"
        >
          из 10
        </text>
      </svg>
      <p
        className="mt-1 text-sm font-medium"
        style={{ color }}
      >
        {label}
      </p>
    </div>
  );
}
