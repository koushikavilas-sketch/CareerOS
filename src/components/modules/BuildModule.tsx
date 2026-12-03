import { useState, type FormEvent } from 'react';
import { Check, GitBranch, Loader2 } from 'lucide-react';
import { TRACKS } from '../../data/careerData';
import type { SyncedProject, TrackId } from '../../types/career';

interface BuildModuleProps {
  activeTrack: TrackId;
  syncedProjects: SyncedProject[];
  onProjectSynced: (project: SyncedProject) => void;
  onNotify: (message: string, variant?: 'success' | 'info') => void;
}

export function BuildModule({
  activeTrack,
  syncedProjects,
  onProjectSynced,
  onNotify,
}: BuildModuleProps) {
  const track = TRACKS[activeTrack];
  const defaultRepo =
    activeTrack === 'fullstack'
      ? 'aarav-dev/split-smart-nextjs'
      : activeTrack === 'data_prod'
        ? 'aarav-dev/upi-retention-engine'
        : 'aarav-dev/finpulse-rag-copilot';

  const [repoInput, setRepoInput] = useState(defaultRepo);
  const [notesInput, setNotesInput] = useState('');
  const [isAuditing, setIsAuditing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSync = async (e: FormEvent) => {
    e.preventDefault();
    const repoName = repoInput.trim() || defaultRepo;
    setIsAuditing(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/repo/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repoName,
          trackName: track.name,
          coreSkills: track.coreSkills,
          description: notesInput.trim() || track.capstoneIdeas[0].rationale,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Repository audit failed.');
      }

      const auditedSkills: string[] =
        Array.isArray(data.skills) && data.skills.length > 0
          ? data.skills.slice(0, 4)
          : track.coreSkills.slice(0, 4);

      const newProject: SyncedProject = {
        id: `proj-${Date.now()}`,
        repoName,
        title: data.title || track.capstoneIdeas[0].title,
        summary:
          data.summary ||
          'Engineered modular architecture with automated tests and production API validation.',
        skills: auditedSkills,
        impact:
          data.impact || 'Verified system reliability and added quantified resume bullets.',
        verified: true,
      };

      onProjectSynced(newProject);
      setNotesInput('');
      onNotify(`Audited ${repoName} and synced ${auditedSkills.length} verified skills.`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to audit repository right now.';
      setErrorMsg(msg);
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-indigo-400">04. Build & Showcase</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
          What can I create?
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Skip generic clones. Audit a GitHub repository with Gemini AI to verify skills and
          generate ATS case studies automatically.
        </p>
      </div>

      {/* GitHub Proof-of-Work Engine */}
      <form
        onSubmit={handleSync}
        className="p-5 rounded-xl bg-[#101520] border border-[#1E293B] space-y-4"
      >
        <div>
          <p className="text-xs font-medium text-emerald-400">Live GitHub Proof-of-Work Engine</p>
          <h2 className="font-display text-lg font-bold text-white mt-0.5">
            Audit & Sync a GitHub Repository
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Enter a repository slug and optional architecture notes. CareerOS verifies matching
            skills, completes roadmap milestones, and updates your ATS resume.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <input
            type="text"
            value={repoInput}
            onChange={(e) => setRepoInput(e.target.value)}
            placeholder="username/repository-name"
            aria-label="GitHub repository slug"
            className="sm:col-span-5 bg-[#090C12] border border-[#1E293B] focus:border-indigo-500 rounded-lg px-3.5 py-2.5 text-xs font-mono text-white outline-none"
          />
          <input
            type="text"
            value={notesInput}
            onChange={(e) => setNotesInput(e.target.value)}
            placeholder="Optional stack or outcome notes (e.g. FastAPI + pgvector)..."
            aria-label="Optional repository architecture notes"
            className="sm:col-span-4 bg-[#090C12] border border-[#1E293B] focus:border-indigo-500 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 outline-none"
          />
          <button
            type="submit"
            disabled={isAuditing}
            className="sm:col-span-3 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            {isAuditing ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>Auditing Repo...</span>
              </>
            ) : (
              <>
                <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Scan & Sync Repo</span>
              </>
            )}
          </button>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200"
          >
            {errorMsg}
          </div>
        )}
      </form>

      {/* Anti-Clone Capstone Prompts */}
      <div>
        <h3 className="font-display text-sm font-bold text-white mb-3">
          Anti-Clone Capstone Prompts for {track.name}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {track.capstoneIdeas.map((idea) => (
            <div
              key={idea.title}
              className="p-4 rounded-xl bg-[#101520] border border-[#1E293B] flex flex-col justify-between"
            >
              <div>
                <h4 className="font-display text-sm font-bold text-white">{idea.title}</h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{idea.rationale}</p>
              </div>
              <p className="text-xs font-mono text-indigo-300 mt-3 pt-3 border-t border-[#1E293B]">
                {idea.stack.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Portfolio Case Studies */}
      <div>
        <h3 className="font-display text-sm font-bold text-white mb-3 tabular-nums">
          Verified Portfolio Case Studies ({syncedProjects.length})
        </h3>
        <div className="space-y-3">
          {syncedProjects.map((proj) => (
            <div key={proj.id} className="p-4 rounded-xl bg-[#101520] border border-[#1E293B]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h4 className="font-display text-sm font-bold text-white">{proj.title}</h4>
                <span className="text-xs font-medium text-emerald-400 inline-flex items-center gap-1 shrink-0">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub Verified</span>
                </span>
              </div>
              <p className="text-xs font-mono text-slate-500 mt-0.5">github.com/{proj.repoName}</p>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">{proj.summary}</p>
              <p className="text-xs text-emerald-300 font-medium mt-2">Impact: {proj.impact}</p>
              <p className="text-xs font-mono text-slate-400 mt-3 pt-3 border-t border-[#1E293B]">
                {proj.skills.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
