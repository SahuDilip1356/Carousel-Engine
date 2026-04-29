'use client';

import { BrandComplianceReport } from '@/lib/slides/types';
import { ScoreGauge } from './ScoreGauge';
import { ComplianceChecklist } from './ComplianceChecklist';

interface QualityDashboardProps {
  compliance?: BrandComplianceReport;
}

export function QualityDashboard({ compliance }: QualityDashboardProps) {
  if (!compliance) {
    return <EmptyDashboard />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-[#121A2E] mb-2">
          Brand Compliance
        </h2>
        <p className="text-sm text-[#94A3B8]">
          Automated quality check against v3 brand guidelines
        </p>
      </div>

      <ScoreGauge score={compliance.score} passed={compliance.passed} />

      <ComplianceChecklist checks={compliance.checks} issues={compliance.issues} />

      {compliance.issues.length > 0 && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <h4 className="text-sm font-semibold text-amber-800 mb-2">
            ⚠️ Issues to Review ({compliance.issues.length})
          </h4>
          <ul className="space-y-2">
            {compliance.issues.slice(0, 3).map((issue, i) => (
              <li key={i} className="text-sm text-amber-700">
                <span className="font-medium">Slide {issue.slideNumber}:</span>{' '}
                {issue.message}
                {issue.suggestion && (
                  <span className="block text-amber-600 text-xs mt-0.5">
                    💡 {issue.suggestion}
                  </span>
                )}
              </li>
            ))}
            {compliance.issues.length > 3 && (
              <li className="text-sm text-amber-600 italic">
                +{compliance.issues.length - 3} more issues...
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

function EmptyDashboard() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-8">
      <div className="w-16 h-16 bg-[#F7F9FC] rounded-2xl flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-[#94A3B8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-[#334155] mb-2">
        Quality Check Ready
      </h3>
      <p className="text-sm text-[#94A3B8] max-w-xs">
        Generate a carousel to see brand compliance score and recommendations
      </p>
    </div>
  );
}
