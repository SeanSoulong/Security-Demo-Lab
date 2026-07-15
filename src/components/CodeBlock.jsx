import { useState } from 'react';
import { Copy, Check, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function CodeBlock({
  code,
  language = 'javascript',
  title,
  variant = 'neutral',
  description,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const variantStyles = {
    unsafe: {
      border: 'border-red-500/30',
      headerBg: 'bg-red-950/40',
      headerBorder: 'border-red-500/20',
      badge: 'bg-red-500/20 text-red-400',
      badgeIcon: <AlertTriangle className="h-3.5 w-3.5" />,
      badgeText: 'VULNERABLE — Do Not Use',
      glow: 'shadow-red-500/5',
    },
    secure: {
      border: 'border-green-500/30',
      headerBg: 'bg-green-950/40',
      headerBorder: 'border-green-500/20',
      badge: 'bg-green-500/20 text-green-400',
      badgeIcon: <ShieldCheck className="h-3.5 w-3.5" />,
      badgeText: 'Secure Implementation',
      glow: 'shadow-green-500/5',
    },
    neutral: {
      border: 'border-slate-700/60',
      headerBg: 'bg-slate-800/40',
      headerBorder: 'border-slate-700/40',
      badge: 'bg-slate-700/40 text-slate-400',
      badgeIcon: null,
      badgeText: language,
      glow: '',
    },
  };

  const style = variantStyles[variant] || variantStyles.neutral;

  return (
    <div
      className={`overflow-hidden rounded-xl border shadow-lg ${style.border} ${style.glow}`}
    >
      {/* Header */}
      <div
        className={`flex items-center justify-between border-b px-4 py-3 ${style.headerBg} ${style.headerBorder}`}
      >
        <div className="flex items-center gap-3">
          {/* Dots */}
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-slate-600/60" />
            <span className="h-3 w-3 rounded-full bg-slate-600/60" />
            <span className="h-3 w-3 rounded-full bg-slate-600/60" />
          </div>
          {/* Title */}
          {title && (
            <span className="text-xs font-semibold text-slate-300">
              {title}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Badge */}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${style.badge}`}
          >
            {style.badgeIcon}
            {style.badgeText}
          </span>
          {/* Copy */}
          <button
            onClick={handleCopy}
            className="flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-700/60 hover:text-white"
            aria-label="Copy code"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-green-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Description */}
      {description && (
        <div
          className={`border-b px-4 py-2.5 text-xs text-slate-400 ${style.headerBorder} ${
            variant === 'unsafe' ? 'bg-red-950/20' : variant === 'secure' ? 'bg-green-950/20' : 'bg-slate-900/40'
          }`}
        >
          {description}
        </div>
      )}

      {/* Code */}
      <div className="overflow-x-auto bg-slate-950/80 p-4">
        <pre className="text-sm leading-relaxed">
          <code className="font-mono text-slate-300">{code}</code>
        </pre>
      </div>
    </div>
  );
}
