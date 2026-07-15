import {
  ShieldAlert,
  ShieldCheck,
  Info,
  Swords,
  Award,
  Radar,
  ListChecks,
  BookOpen,
  ExternalLink,
  AlertTriangle,
  ArrowRight,
  ServerCrash,
  Link,
  FileWarning,
  Globe,
  ShieldOff,
  Navigation,
  Server,
  UserCheck,
  FileText,
  TestTube,
  Code,
  Crosshair,
  Search,
  MousePointerClick,
  CheckCircle2,
  Circle,
  ChevronRight,
  Zap,
} from 'lucide-react';

import SectionCard from '../components/SectionCard';
import CodeBlock from '../components/CodeBlock';
import RiskBadge from '../components/RiskBadge';

import {
  heroContent,
  overviewContent,
  attackExamples,
  unsafeCodeExample,
  secureCodeExample,
  bestPractices,
  detectionMethods,
  checklist as checklistData,
  references,
} from '../data/content';

const causeIconMap = { ServerCrash, Link, FileWarning, Globe, ShieldOff, Navigation };
const practiceIconMap = { Server, ShieldCheck, ShieldAlert, UserCheck, FileText, TestTube };
const detectionIconMap = { Code, Crosshair, Radar, Search, MousePointerClick };

const practiceColorMap = {
  indigo: {
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    icon: 'text-indigo-400',
    hover: 'hover:border-indigo-500/40',
  },
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    icon: 'text-blue-400',
    hover: 'hover:border-blue-500/40',
  },
  red: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/20',
    icon: 'text-red-400',
    hover: 'hover:border-red-500/40',
  },
  green: {
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
    icon: 'text-green-400',
    hover: 'hover:border-green-500/40',
  },
  amber: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    icon: 'text-amber-400',
    hover: 'hover:border-amber-500/40',
  },
};

export default function BrokenAccessControl() {
  return (
    <div className="space-y-8 pb-12">
      {/* ============================================================
          HERO SECTION
          ============================================================ */}
      <section id="hero" className="relative overflow-hidden rounded-2xl border border-slate-800/60 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/30">
        {/* Background glow */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl animate-glow-pulse" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-red-500/8 blur-3xl animate-glow-pulse" />

        <div className="relative px-6 py-10 sm:px-10 sm:py-14">
          {/* Badge row */}
          <div className="flex flex-wrap items-center gap-3 animate-fade-in-up">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400">
              <Zap className="h-3 w-3" />
              {heroContent.badge}
            </span>
            <RiskBadge level="critical" size="md" pulse />
            <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1 text-xs font-semibold text-slate-400">
              {heroContent.cwe}
            </span>
          </div>

          {/* Title */}
          <h1 className="mt-6 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl animate-fade-in-up delay-100">
            <span className="bg-gradient-to-r from-white via-white to-indigo-200 bg-clip-text text-transparent">
              {heroContent.title}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-400 sm:text-lg animate-fade-in-up delay-200">
            {heroContent.subtitle}
          </p>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 animate-fade-in-up delay-300">
            {heroContent.stats.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-xl border border-slate-800/60 bg-slate-800/30 p-4 text-center transition-colors duration-200 hover:border-slate-700"
              >
                <p className="text-xl font-black text-white sm:text-2xl">
                  {value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          OVERVIEW SECTION
          ============================================================ */}
      <SectionCard
        id="overview"
        title={overviewContent.title}
        subtitle="Understanding the most common web application vulnerability"
        icon={Info}
        variant="info"
      >
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          {overviewContent.description}
        </p>

        <h3 className="mt-8 mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
          Common Causes
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {overviewContent.causes.map(({ title, description, icon }) => {
            const Icon = causeIconMap[icon];
            return (
              <div
                key={title}
                className="group rounded-xl border border-slate-800/60 bg-slate-800/20 p-4 transition-all duration-200 hover:border-slate-700 hover:bg-slate-800/40"
              >
                <div className="flex items-center gap-2.5">
                  {Icon && (
                    <Icon className="h-4 w-4 text-blue-400 transition-transform duration-200 group-hover:scale-110" />
                  )}
                  <h4 className="text-sm font-semibold text-white">
                    {title}
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {description}
                </p>
              </div>
            );
          })}
        </div>
      </SectionCard>

      {/* ============================================================
          ATTACK EXAMPLES SECTION
          ============================================================ */}
      <SectionCard
        id="attacks"
        title="Attack Scenarios"
        subtitle="Common exploitation patterns described in plain language"
        icon={Swords}
        variant="danger"
      >
        <div className="space-y-4">
          {attackExamples.map(({ id, title, scenario, impact, riskLevel }, index) => (
            <div
              key={id}
              className={`group rounded-xl border border-slate-800/60 bg-slate-800/20 p-5 transition-all duration-300 hover:border-slate-700 hover:bg-slate-800/30 animate-fade-in-up delay-${(index + 1) * 100}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700/50 text-xs font-bold text-slate-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h4 className="text-sm font-bold text-white sm:text-base">
                    {title}
                  </h4>
                </div>
                <RiskBadge level={riskLevel} size="sm" />
              </div>

              <div className="mt-4 space-y-3 pl-11">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Scenario
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {scenario}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Potential Impact
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-red-300/80">
                    {impact}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* ============================================================
          UNSAFE PATTERN (text only)
          ============================================================ */}
      <section id="unsafe">
        <SectionCard
          title="Unsafe Pattern"
          subtitle="Non-runnable example shown as formatted text only"
          icon={ShieldAlert}
          variant="danger"
        >
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-950/30 px-4 py-3">
            <AlertTriangle className="h-4 w-4 flex-shrink-0 text-red-400" />
            <p className="text-xs font-medium text-red-300">
              The following code is displayed as <strong>static text</strong>{' '}
              for educational reference only. It is NOT executable and must
              never be used in production.
            </p>
          </div>

          <CodeBlock
            code={unsafeCodeExample.code}
            language={unsafeCodeExample.language}
            title={unsafeCodeExample.title}
            variant="unsafe"
            description={unsafeCodeExample.description}
          />
        </SectionCard>
      </section>

      {/* ============================================================
          SECURE PATTERN
          ============================================================ */}
      <section id="secure">
        <SectionCard
          title="Secure Pattern"
          subtitle="Recommended implementation approach"
          icon={ShieldCheck}
          variant="success"
        >
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-950/30 px-4 py-3">
            <ShieldCheck className="h-4 w-4 flex-shrink-0 text-green-400" />
            <p className="text-xs font-medium text-green-300">
              This example demonstrates proper access control with server-side
              authorization, ownership validation, and audit logging.
            </p>
          </div>

          <CodeBlock
            code={secureCodeExample.code}
            language={secureCodeExample.language}
            title={secureCodeExample.title}
            variant="secure"
            description={secureCodeExample.description}
          />
        </SectionCard>
      </section>

      {/* ============================================================
          BEST PRACTICES
          ============================================================ */}
      <SectionCard
        id="best-practices"
        title="Best Practices"
        subtitle="Essential security measures for access control"
        icon={Award}
        variant="indigo"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bestPractices.map(({ title, description, icon, color }, index) => {
            const Icon = practiceIconMap[icon];
            const colors = practiceColorMap[color] || practiceColorMap.indigo;

            return (
              <div
                key={title}
                className={`group relative rounded-xl border p-5 transition-all duration-300 ${colors.border} ${colors.bg} ${colors.hover} animate-fade-in-up delay-${(index + 1) * 100}`}
              >
                <div className="flex items-center gap-3">
                  {Icon && (
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/60 ${colors.icon} transition-transform duration-200 group-hover:scale-110`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  )}
                  <h4 className="text-sm font-bold text-white">{title}</h4>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  {description}
                </p>
                <ArrowRight className="absolute bottom-4 right-4 h-4 w-4 text-slate-700 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-slate-500" />
              </div>
            );
          })}
        </div>
      </SectionCard>

      {/* ============================================================
          DETECTION METHODS
          ============================================================ */}
      <SectionCard
        id="detection"
        title="Detection Methods"
        subtitle="How to identify broken access control vulnerabilities"
        icon={Radar}
        variant="default"
      >
        <div className="space-y-4">
          {detectionMethods.map(({ title, description, icon }, index) => {
            const Icon = detectionIconMap[icon];
            return (
              <div
                key={title}
                className="group flex items-start gap-4 rounded-xl border border-slate-800/40 bg-slate-800/20 p-4 transition-all duration-200 hover:border-slate-700 hover:bg-slate-800/30"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-slate-800/80 text-slate-400 transition-colors duration-200 group-hover:text-indigo-400">
                  {Icon ? <Icon className="h-5 w-5" /> : <Search className="h-5 w-5" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{title}</h4>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-slate-400" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </SectionCard>

      {/* ============================================================
          DEVELOPER CHECKLIST
          ============================================================ */}
      <SectionCard
        id="checklist"
        title="Developer Checklist"
        subtitle="Security verification items for access control"
        icon={ListChecks}
        variant="default"
      >
        <div className="space-y-2">
          {checklistData.map(({ text }, index) => (
            <label
              key={index}
              className="group flex cursor-pointer items-start gap-3 rounded-lg border border-transparent px-3 py-2.5 transition-all duration-200 hover:border-slate-800/60 hover:bg-slate-800/20"
            >
              <div className="mt-0.5 flex-shrink-0">
                <Circle className="h-5 w-5 text-slate-600 transition-colors duration-200 group-hover:text-indigo-500" />
              </div>
              <span className="text-sm leading-relaxed text-slate-300 transition-colors duration-200 group-hover:text-white">
                {text}
              </span>
            </label>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-lg border border-slate-800/40 bg-slate-800/20 px-4 py-3">
          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-indigo-400" />
          <p className="text-xs text-slate-400">
            Complete all items before deploying to production. Integrate these
            checks into your CI/CD pipeline for continuous verification.
          </p>
        </div>
      </SectionCard>

      {/* ============================================================
          REFERENCES
          ============================================================ */}
      <SectionCard
        id="references"
        title="References"
        subtitle="Official resources and further reading"
        icon={BookOpen}
        variant="default"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {references.map(({ title, url, description }) => (
            <a
              key={title}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-slate-800/60 bg-slate-800/20 p-4 transition-all duration-200 hover:border-indigo-500/30 hover:bg-slate-800/40"
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-semibold text-white transition-colors duration-200 group-hover:text-indigo-400">
                  {title}
                </h4>
                <ExternalLink className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-slate-600 transition-colors duration-200 group-hover:text-indigo-400" />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                {description}
              </p>
            </a>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
