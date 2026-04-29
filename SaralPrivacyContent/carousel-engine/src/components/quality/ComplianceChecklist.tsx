'use client';

import { BrandComplianceReport } from '@/lib/slides/types';

interface ComplianceChecklistProps {
  checks: BrandComplianceReport['checks'];
  issues: BrandComplianceReport['issues'];
}

export function ComplianceChecklist({ checks, issues }: ComplianceChecklistProps) {
  const items = [
    { key: 'structure', label: '8-Slide Structure', description: 'Correct order and count' },
    { key: 'prohibitedPhrases', label: 'Prohibited Phrases', description: 'No "legal compliance" etc.' },
    { key: 'sentenceCase', label: 'Sentence Case', description: 'Headlines properly formatted' },
    { key: 'threeStepFormat', label: '3-Step Format', description: 'Slide 5 has numbered steps' },
    { key: 'backgrounds', label: 'Background Colors', description: 'Trust Navy for 1,7,8' },
    { key: 'ctaFormat', label: 'CTA Format', description: 'Uses "Take Free Assessment"' },
  ] as const;

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold text-[#334155] mb-3">
        Quality Checks
      </h4>
      
      {items.map((item) => {
        const passed = checks[item.key];
        const itemIssues = issues.filter(i => 
          (item.key === 'structure' && i.message.includes('slide')) ||
          (item.key === 'prohibitedPhrases' && i.message.includes('phrase')) ||
          (item.key === 'sentenceCase' && i.message.includes('case')) ||
          (item.key === 'threeStepFormat' && i.slideNumber === 5) ||
          (item.key === 'backgrounds' && i.message.includes('background')) ||
          (item.key === 'ctaFormat' && i.slideNumber === 8)
        );

        return (
          <div 
            key={item.key}
            className={`
              flex items-start gap-3 p-3 rounded-lg transition-colors
              ${passed ? 'bg-[#F0FDF4]' : 'bg-[#FEF2F2]'}
            `}
          >
            <div className={`
              w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5
              ${passed ? 'bg-[#07B981]' : 'bg-[#EF4444]'}
            `}>
              {passed ? (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${passed ? 'text-[#166534]' : 'text-[#991B1B]'}`}>
                  {item.label}
                </span>
                <span className={`text-xs ${passed ? 'text-[#07B981]' : 'text-[#EF4444]'}`}>
                  {passed ? 'Pass' : 'Fail'}
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                {item.description}
              </p>
              
              {itemIssues.length > 0 && (
                <div className="mt-2 space-y-1">
                  {itemIssues.slice(0, 2).map((issue, i) => (
                    <p key={i} className="text-xs text-[#991B1B]">
                      • {issue.message}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
