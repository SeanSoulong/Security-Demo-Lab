import { AlertTriangle, TrendingUp } from 'lucide-react';

const severityConfig = {
  critical: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/40',
    text: 'text-red-400',
    glow: 'shadow-red-500/20',
    dot: 'bg-red-500',
    label: 'Critical',
    icon: AlertTriangle,
  },
  high: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/40',
    text: 'text-amber-400',
    glow: 'shadow-amber-500/20',
    dot: 'bg-amber-500',
    label: 'High',
    icon: TrendingUp,
  },
  medium: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/40',
    text: 'text-blue-400',
    glow: 'shadow-blue-500/20',
    dot: 'bg-blue-500',
    label: 'Medium',
    icon: TrendingUp,
  },
  low: {
    bg: 'bg-green-500/10',
    border: 'border-green-500/40',
    text: 'text-green-400',
    glow: 'shadow-green-500/20',
    dot: 'bg-green-500',
    label: 'Low',
    icon: TrendingUp,
  },
};

export default function RiskBadge({ level = 'critical', size = 'md', pulse = false }) {
  const config = severityConfig[level] || severityConfig.critical;
  const Icon = config.icon;

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px] gap-1',
    md: 'px-3 py-1 text-xs gap-1.5',
    lg: 'px-4 py-1.5 text-sm gap-2',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border font-bold uppercase tracking-wider shadow-lg ${
        config.bg
      } ${config.border} ${config.text} ${config.glow} ${sizes[size]}`}
    >
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${config.dot}`}
          />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${config.dot}`}
        />
      </span>
      <Icon className={size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
      {config.label}
    </span>
  );
}
