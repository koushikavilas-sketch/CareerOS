import { Check } from 'lucide-react';
import { TRACKS } from '../../data/careerData';
import type { DiscoverAnswers, TrackId } from '../../types/career';

interface DiscoverModuleProps {
  answers: DiscoverAnswers;
  activeTrack: TrackId;
  onSetAnswer: (question: 'q1' | 'q2', value: string) => void;
  onSelectTrack: (trackId: TrackId) => void;
}

export function DiscoverModule({
  answers,
  activeTrack,
  onSetAnswer,
  onSelectTrack,
}: DiscoverModuleProps) {
  const scores: Record<TrackId, number> = {
    ai_eng: 74,
    fullstack: 72,
    data_prod: 68,
  };

  if (answers.q1 === 'systems') {
    scores.ai_eng += 16;
    scores.fullstack += 10;
  }
  if (answers.q1 === 'ui') {
    scores.fullstack += 20;
  }
  if (answers.q1 === 'insights') {
    scores.data_prod += 22;
  }
  if (answers.q2 === 'llm') {
    scores.ai_eng += 12;
  }
  if (answers.q2 === 'product') {
    scores.fullstack += 10;
    scores.data_prod += 8;
  }
  if (answers.q2 === 'metrics') {
    scores.data_prod += 14;
  }

  const ranked = (Object.entries(scores) as [TrackId, number][]).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-indigo-400">01. Discover</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
          Where should I start?
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Answer two scenario prompts to calibrate your Career Fit Matrix and synchronize your
          roadmap.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-xl bg-[#101520] border border-[#1E293B]">
          <p className="font-mono text-xs text-slate-400 mb-2">Scenario 01 · Natural instinct</p>
          <p className="text-sm font-semibold text-white mb-3.5">
            A product starts losing active users. What do you inspect first?
          </p>
          <div className="space-y-2">
            {[
              { val: 'systems', label: 'The backend API, model accuracy, and latency bottlenecks' },
              { val: 'ui', label: 'The onboarding flow, layout friction, and frontend speed' },
              { val: 'insights', label: 'The SQL funnel drop-offs, cohorts, and retention metrics' },
            ].map((opt) => {
              const selected = answers.q1 === opt.val;
              return (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => onSetAnswer('q1', opt.val)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-indigo-600/20 border-indigo-500 text-white font-medium'
                      : 'bg-[#0D111A] border-[#1E293B] text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 rounded-xl bg-[#101520] border border-[#1E293B]">
          <p className="font-mono text-xs text-slate-400 mb-2">Scenario 02 · Build preference</p>
          <p className="text-sm font-semibold text-white mb-3.5">
            Which weekend hackathon build excites you most?
          </p>
          <div className="space-y-2">
            {[
              { val: 'llm', label: 'An autonomous research copilot with RAG and vector search' },
              { val: 'product', label: 'A collaborative SaaS web tool teams can ship with today' },
              { val: 'metrics', label: 'A market intelligence engine predicting user churn' },
            ].map((opt) => {
              const selected = answers.q2 === opt.val;
              return (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => onSetAnswer('q2', opt.val)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-indigo-600/20 border-indigo-500 text-white font-medium'
                      : 'bg-[#0D111A] border-[#1E293B] text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-6 rounded-xl bg-[#101520] border border-[#1E293B]">
        <div className="mb-4">
          <h2 className="font-display text-lg font-bold text-white">Career Fit Matrix</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Select a track to recalibrate your Roadmap, Capstone Ideas, ATS Resume, and Job Matches.
          </p>
        </div>

        <div className="divide-y divide-[#1E293B]">
          {ranked.map(([key, pct], idx) => {
            const track = TRACKS[key];
            const isActive = activeTrack === key;
            return (
              <div
                key={key}
                className="py-4 first:pt-2 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {idx === 0 && (
                      <span className="font-mono text-emerald-400 font-semibold">Top Match</span>
                    )}
                    {idx === 0 && <span className="text-slate-600">·</span>}
                    <span className="font-display font-bold text-white text-sm">{track.name}</span>
                    <span className="text-slate-600">·</span>
                    <span className="font-mono text-indigo-300 font-semibold tabular-nums">
                      {Math.min(98, pct)}% Fit
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 max-w-2xl">{track.summary}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-slate-300 tabular-nums">
                    <span>Comp: {track.salary}</span>
                    <span className="text-slate-600">·</span>
                    <span>Demand: {track.demand}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTrack(key)}
                  className={`shrink-0 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  }`}
                >
                  {isActive && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{isActive ? 'Active Track' : 'Set as My Track'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
