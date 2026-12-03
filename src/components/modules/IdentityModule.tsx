import { useRef } from 'react';
import { Copy, Printer } from 'lucide-react';
import { TRACKS } from '../../data/careerData';
import type { SyncedProject, TrackId } from '../../types/career';

interface IdentityModuleProps {
  resumeRole: TrackId;
  verifiedSkills: string[];
  syncedProjects: SyncedProject[];
  readiness: number;
  onChangeResumeRole: (role: TrackId) => void;
  onNotify: (message: string, variant?: 'success' | 'info') => void;
}

export function IdentityModule({
  resumeRole,
  verifiedSkills,
  syncedProjects,
  readiness,
  onChangeResumeRole,
  onNotify,
}: IdentityModuleProps) {
  const resumeRef = useRef<HTMLDivElement>(null);
  const roleObj = TRACKS[resumeRole];

  const handleCopyText = () => {
    const text = resumeRef.current?.innerText;
    if (!text) return;
    navigator.clipboard
      ?.writeText(text)
      .then(() => onNotify('ATS resume text copied to clipboard.'))
      .catch(() => onNotify('Use Print / Save PDF to export your resume.', 'info'));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-indigo-400">06. Professional Identity</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            How do I present myself?
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Live ATS-formatted resume synthesized directly from your verified Career Graph.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={resumeRole}
            onChange={(e) => onChangeResumeRole(e.target.value as TrackId)}
            aria-label="Tailor resume for target role"
            className="bg-[#101520] border border-[#1E293B] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="ai_eng">Tailor: AI / ML Engineer</option>
            <option value="fullstack">Tailor: Full-Stack Engineer</option>
            <option value="data_prod">Tailor: Data / Product Analyst</option>
          </select>

          <button
            type="button"
            onClick={handleCopyText}
            className="px-3.5 py-2 rounded-lg bg-[#101520] hover:bg-[#161D2B] border border-[#1E293B] text-xs text-white font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy Text</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs text-white font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Printable ATS Resume Sheet */}
      <div
        id="printable-resume"
        ref={resumeRef}
        className="p-6 sm:p-8 rounded-xl bg-white text-slate-900 border border-slate-200"
      >
        <div className="border-b border-slate-300 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
              AARAV SHARMA
            </h2>
            <p className="text-sm font-semibold text-indigo-700">{roleObj.name} Candidate</p>
          </div>
          <p className="text-xs text-slate-600 font-mono">
            Bengaluru, India · github.com/aarav-dev · Verified via CareerOS
          </p>
        </div>

        <div className="mt-4">
          <h3 className="text-xs font-bold tracking-wide text-slate-500 mb-1">
            Tailored Professional Summary
          </h3>
          <p className="text-xs leading-relaxed text-slate-700">
            3rd-year B.Tech Computer Science student specializing in{' '}
            <strong>{roleObj.name}</strong>. {roleObj.summary} Proven builder with{' '}
            <span className="tabular-nums">{syncedProjects.length}</span> verified repository case
            study(s) and <span className="tabular-nums">{verifiedSkills.length}</span> audited
            technical competencies.
          </p>
        </div>

        <div className="mt-4">
          <h3 className="text-xs font-bold tracking-wide text-slate-500 mb-1">
            Verified Technical Skills
          </h3>
          <p className="text-xs font-mono text-slate-800 leading-relaxed">
            {verifiedSkills.join(' · ')}
          </p>
        </div>

        <div className="mt-5">
          <h3 className="text-xs font-bold tracking-wide text-slate-500 mb-2">
            Verified Proof-of-Work Projects
          </h3>
          <div className="space-y-3">
            {syncedProjects.map((project) => (
              <div key={project.id}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-sm font-bold text-slate-900">{project.title}</span>
                  <span className="text-xs font-mono text-slate-500">
                    {project.skills.join(' · ')}
                  </span>
                </div>
                <ul className="list-disc list-inside text-xs text-slate-700 mt-1 space-y-0.5">
                  <li>{project.summary}</li>
                  <li>
                    <strong>Measurable Impact:</strong> {project.impact}
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:justify-between gap-1 text-xs text-slate-500 tabular-nums">
          <span>B.Tech Computer Science & Engineering (2024–2028)</span>
          <span>Career Readiness Index: {readiness}%</span>
        </div>
      </div>
    </div>
  );
}
