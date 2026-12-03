import { useState } from 'react';
import { Check, Users, X } from 'lucide-react';
import { OPPORTUNITIES_DATA, SQUAD_CANDIDATES } from '../../data/careerData';
import type { OpportunityItem } from '../../types/career';

interface OpportunitiesModuleProps {
  verifiedSkills: string[];
  joinedSquads: string[];
  onJoinSquad: (opportunityId: string, title: string) => void;
}

export function OpportunitiesModule({
  verifiedSkills,
  joinedSquads,
  onJoinSquad,
}: OpportunitiesModuleProps) {
  const [filterType, setFilterType] = useState<'All' | OpportunityItem['type']>('All');
  const [activeModalOp, setActiveModalOp] = useState<OpportunityItem | null>(null);

  const visibleOpportunities =
    filterType === 'All'
      ? OPPORTUNITIES_DATA
      : OPPORTUNITIES_DATA.filter((op) => op.type === filterType);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-indigo-400">05. Opportunities</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            Where can I compete and contribute?
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Curated hackathons, open-source programs, and fellowships ranked by your verified
            Career Graph.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#101520] border border-[#1E293B] self-start">
          {(['All', 'Hackathon', 'Open Source', 'Fellowship'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filterType === type
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {visibleOpportunities.map((op) => {
          const matchCount = op.tags.filter((t) => verifiedSkills.includes(t)).length;
          const fitPct = Math.min(96, Math.round((matchCount / op.tags.length) * 100) + 20);
          const joined = joinedSquads.includes(op.id);

          return (
            <div
              key={op.id}
              className="p-5 rounded-xl bg-[#101520] border border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono text-amber-300 font-medium">{op.type}</span>
                  <span aria-hidden="true">·</span>
                  <span>{op.org}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-emerald-400 tabular-nums">{fitPct}% Ready</span>
                </div>

                <h3 className="font-display text-base font-bold text-white mt-1.5">{op.title}</h3>

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mt-1.5 tabular-nums">
                  <span>Award: {op.prize}</span>
                  <span className="text-slate-600">·</span>
                  <span>{op.deadline}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-3 text-xs font-mono">
                  {op.tags.map((tag, idx) => {
                    const has = verifiedSkills.includes(tag);
                    return (
                      <span key={tag} className="inline-flex items-center gap-1">
                        {idx > 0 && (
                          <span className="text-slate-600 mr-1" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span className={has ? 'text-emerald-300' : 'text-slate-400'}>
                          {has ? `✓ ${tag}` : tag}
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveModalOp(op)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                    joined
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  }`}
                >
                  {joined ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Squad Matched</span>
                    </>
                  ) : (
                    <>
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Find Squad / Apply</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Teammate Matching Modal */}
      {activeModalOp && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="squad-modal-title"
        >
          <div className="w-full max-w-xl rounded-xl bg-[#101520] border border-[#1E293B] shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-[#1E293B] flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-amber-400">Smart Teammate Matching</p>
                <h3 id="squad-modal-title" className="font-display text-base font-bold text-white mt-0.5">
                  {activeModalOp.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalOp(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#161D2B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3">
              <p className="text-xs text-slate-300">
                CareerOS scanned peer Career Graphs to surface complementary teammates who balance
                your verified skills ({activeModalOp.squadNeeded.join(', ')}):
              </p>

              <div className="divide-y divide-[#1E293B] border border-[#1E293B] rounded-lg bg-[#0D111A]">
                {SQUAD_CANDIDATES.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {candidate.name} · {candidate.role}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{candidate.verified}</p>
                    </div>
                    <span className="font-mono text-xs text-emerald-400 font-semibold tabular-nums shrink-0">
                      {candidate.synergy}% Synergy
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-[#1E293B] bg-[#0D111A] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveModalOp(null)}
                className="px-4 py-2 rounded-lg border border-[#1E293B] text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onJoinSquad(activeModalOp.id, activeModalOp.title);
                  setActiveModalOp(null);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
              >
                Lock Squad & Register
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
