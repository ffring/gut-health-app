'use client';

interface ScoreCardProps {
  icon: string;
  label: string;
  score: number;
}

function getScoreColor(score: number): { accent: string; border: string } {
  if (score <= 3) return { accent: 'bg-danger', border: 'border-danger' };
  if (score <= 6) return { accent: 'bg-warning', border: 'border-warning' };
  return { accent: 'bg-success', border: 'border-success' };
}

export default function ScoreCard({ icon, label, score }: ScoreCardProps) {
  const colors = getScoreColor(score);

  return (
    <div className="relative bg-surface border border-[#EEEEEE] overflow-hidden min-w-[130px]">
      {/* Top accent line */}
      <div className={`h-[2px] w-full ${colors.accent}`} />

      <div className="p-4 flex flex-col items-center gap-2">
        {/* Icon */}
        <span className="text-2xl">{icon}</span>

        {/* Score — large, Bebas Neue style */}
        <div className="flex items-baseline gap-0.5">
          <span className="font-heading text-3xl leading-none text-text">
            {score}
          </span>
          <span className="text-xs text-text-secondary font-body">/10</span>
        </div>

        {/* Label */}
        <p className="text-[11px] uppercase tracking-wider text-text-secondary font-medium text-center leading-tight">
          {label}
        </p>
      </div>
    </div>
  );
}
