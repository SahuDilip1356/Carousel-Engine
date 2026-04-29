'use client';

interface ScoreGaugeProps {
  score: number;
  passed: boolean;
}

export function ScoreGauge({ score, passed }: ScoreGaugeProps) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 90) return '#07B981'; // Green
    if (score >= 75) return '#E8AB42'; // Gold
    return '#EF4444'; // Red
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-40">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="45"
            stroke="#E5E7EB"
            strokeWidth="10"
            fill="none"
          />
          {/* Score circle */}
          <circle
            cx="80"
            cy="80"
            r="45"
            stroke={getColor()}
            strokeWidth="10"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span 
            className="text-4xl font-bold"
            style={{ color: getColor() }}
          >
            {score}
          </span>
          <span className="text-sm text-[#94A3B8]">/ 100</span>
        </div>
      </div>

      {/* Status badge */}
      <div 
        className="mt-4 px-4 py-2 rounded-full text-sm font-semibold"
        style={{
          backgroundColor: passed ? 'rgba(7, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
          color: passed ? '#07B981' : '#EF4444'
        }}
      >
        {passed ? '✓ Brand Compliant' : '✗ Needs Review'}
      </div>
    </div>
  );
}
