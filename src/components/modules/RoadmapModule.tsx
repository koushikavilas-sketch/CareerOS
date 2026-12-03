import { Check } from 'lucide-react';
import { TRACKS } from '../../data/careerData';
import type { PaceMode, TrackId, WorkspaceTabId } from '../../types/career';

interface RoadmapModuleProps {
  activeTrack: TrackId;
  pace: PaceMode;
  completedRoadmaps: Record<string, boolean>;
  onSetPace: (pace: PaceMode) => void;
  onToggleMilestone: (id: string, skill: string, title: string) => void;
  onNavigate: (tab: WorkspaceTabId) => void;
}

export function RoadmapModule({
  activeTrack,
  pace,
  completedRoadmaps,
  onSetPace,
  onToggleMilestone,
  onNavigate,
}: RoadmapModuleProps) {
  const track = TRACKS[activeTrack];
  const items = track.roadmap;
  const doneCount = items.filter((item) => completedRoadmaps[item.id]).length;
  const paceMultiplier = pace === 'sprint' ? 0.65 : pace === 'exam' ? 1.5 : 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-indigo-400">02. Living Roadmap</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            {track.name}
          </h1>
          <p className="text-sm text-slate-400 mt-1 tabular-nums">
            {doneCount} of {items.length} milestones completed · Completing a node verifies its
            skill across your Career Graph.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#101520] border border-[#1E293B] self-start">
          {(
            [
              { id: 'sprint', label: 'Sprint 15h/wk' },
              { id: 'balanced', label: 'Balanced 8h/wk' },
              { id: 'exam', label: 'Exam 4h/wk' },
            ] as { id: PaceMode; label: string }[]
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onSetPace(option.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                pace === option.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const done = !!completedRoadmaps[item.id];
          const adjHours = Math.round(item.hours * paceMultiplier);
          return (
            <div
              key={item.id}
              className={`p-4 rounded-xl border transition-colors ${
                done
                  ? 'bg-emerald-500/5 border-emerald-500/30'
                  : 'bg-[#101520] border-[#1E293B] hover:border-slate-700'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs tabular-nums shrink-0 mt-0.5 ${
                      done
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-[#0D111A] text-slate-400 border border-[#1E293B]'
                    }`}
                  >
                    {done ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : `0${idx + 1}`}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
                      <span className="text-indigo-300">{item.phase}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{adjHours}h est.</span>
                      <span aria-hidden="true">·</span>
                      <span>Unlocks {item.skill}</span>
                    </div>
                    <h3
                      className={`text-sm font-semibold mt-1 ${
                        done ? 'line-through text-slate-400' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 pl-10 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('learn')}
                    className="px-3 py-1.5 rounded-lg bg-[#0D111A] hover:bg-[#161D2B] border border-[#1E293B] text-xs text-slate-300 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Study Lab
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleMilestone(item.id, item.skill, item.title)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                      done
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    }`}
                  >
                    {done && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{done ? 'Completed' : 'Mark Complete'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
