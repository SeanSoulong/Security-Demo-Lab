export default function SectionCard({
  children,
  title,
  subtitle,
  icon: Icon,
  variant = 'default',
  className = '',
  id,
}) {
  const variants = {
    default:
      'border-slate-800/60 bg-slate-900/50',
    danger:
      'border-red-500/20 bg-red-950/20',
    success:
      'border-green-500/20 bg-green-950/20',
    warning:
      'border-amber-500/20 bg-amber-950/20',
    info:
      'border-blue-500/20 bg-blue-950/20',
    indigo:
      'border-indigo-500/20 bg-indigo-950/20',
  };

  const iconColors = {
    default: 'text-slate-400',
    danger: 'text-red-400',
    success: 'text-green-400',
    warning: 'text-amber-400',
    info: 'text-blue-400',
    indigo: 'text-indigo-400',
  };

  return (
    <section
      id={id}
      className={`rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:border-slate-700/80 ${variants[variant]} ${className}`}
    >
      {(title || subtitle) && (
        <div className="border-b border-slate-800/40 px-6 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            {Icon && (
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/60 ${iconColors[variant]}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            )}
            <div>
              {title && (
                <h2 className="text-lg font-bold text-white sm:text-xl">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-0.5 text-sm text-slate-400">{subtitle}</p>
              )}
            </div>
          </div>
        </div>
      )}
      <div className="px-6 py-5 sm:px-8">{children}</div>
    </section>
  );
}
