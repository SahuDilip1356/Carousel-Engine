'use client';

interface TopicInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function TopicInput({ value, onChange, placeholder }: TopicInputProps) {
  const charCount = value.length;
  const minChars = 20;
  const isValid = charCount >= minChars;

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[#334155]">
        Topic Description
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={8}
        className={`
          w-full p-4 rounded-xl border-2 resize-none
          focus:outline-none focus:ring-0 transition-colors
          ${isValid 
            ? 'border-[#07B981] bg-white' 
            : 'border-[#E5E7EB] focus:border-[#35B6AE] bg-white'
          }
        `}
      />
      <div className="flex justify-between text-sm">
        <span className={isValid ? 'text-[#07B981]' : 'text-[#94A3B8]'}>
          {isValid ? '✓ Valid input' : `Minimum ${minChars} characters`}
        </span>
        <span className="text-[#94A3B8]">
          {charCount} chars
        </span>
      </div>
      
      {/* Example prompt */}
      <div className="p-3 bg-[#F7F9FC] rounded-lg text-sm text-[#94A3B8]">
        <span className="font-medium text-[#334155]">Example: </span>
        DPDPA consent compliance issues for D2C brands. Most companies bundle consent with T&Cs and use pre-ticked boxes.
      </div>
    </div>
  );
}
