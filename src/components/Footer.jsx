import { Shield, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 bg-slate-950/80">
      {/* Educational Notice */}
      <div className="mx-auto max-w-screen-2xl px-6 py-6 sm:px-8">
        <div className="rounded-xl border border-amber-500/20 bg-amber-950/20 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
              <Shield className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-amber-300">
                Educational Notice
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-amber-200/70">
                This module is intended for security awareness and developer
                education. Code examples are illustrative only and are not
                functional implementations. They demonstrate patterns to
                understand and avoid — never use insecure patterns in production
                environments.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800/40">
        <div className="mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-3 px-6 py-4 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Shield className="h-4 w-4" />
            <span>OWASP Security Lab — A01 Module</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-slate-600">
            Built with <Heart className="h-3.5 w-3.5 text-red-500" /> for secure
            software engineering
          </div>
        </div>
      </div>
    </footer>
  );
}
